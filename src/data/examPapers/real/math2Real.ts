import type { ExamPaper } from '../types'

/**
 * 自动生成：/workspace 真题收集脚本输出（原题 + 答案 + 解析）。请勿手改，改源数据后重新生成。
 */
export const MATH2_REAL_EXAM_PAPERS: ExamPaper[] = [
 {
  "id": "paper-math2-2026",
  "year": 2026,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2026 全国统考",
  "title": "2026 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2026 年数二全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2026年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2026年考研数学二答案与解析.md",
   "https://www.yeyulingfeng.com/wendang/523584.html",
   "https://www.yeyulingfeng.com/wendang/523582.html",
   "https://bu.cnies.org/posts/graduate-entrance/math/real/2026-math2/",
   "https://www.5ol.com/atta/202611/16/fde69959bec9d090f38191817ce03fe8.html"
  ],
  "questions": [
   {
    "id": "m2-2026-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "等价无穷小与泰勒公式",
    "type": "choice",
    "question": "已知当 $x\\to0$ 时，$ax^2+bx+\\arcsin x$ 与 $\\sqrt[3]{1+x^2}-1$ 是等价无穷小，则（　　）",
    "options": [
     "A. $a=\\dfrac13$，$b=-1$",
     "B. $a=\\dfrac13$，$b=1$",
     "C. $a=\\dfrac23$，$b=-1$",
     "D. $a=\\dfrac23$，$b=1$"
    ],
    "correctAnswer": "A",
    "explanation": "$\\sqrt[3]{1+x^2}-1\\sim\\frac13x^2$。左边展开：$\\arcsin x=x+\\frac{x^3}6+o(x^3)$，故 $ax^2+bx+\\arcsin x=(b+1)x+ax^2+o(x^2)$。要与 $\\frac13x^2$ 等价，一次项必须消去：$b=-1$，二次项系数相等：$a=\\frac13$。",
    "keyPoints": [
     "等价无穷小",
     "泰勒展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "线性微分方程解的结构",
    "type": "choice",
    "question": "设 $y_1(x),y_2(x)$ 是某 2 阶非齐次线性微分方程的两个特解，若常数 $\\lambda,\\mu$ 使得 $2\\lambda y_1(x)+\\mu y_2(x)$ 是该方程的解，$\\lambda y_1(x)-2\\mu y_2(x)$ 是该方程对应的齐次方程的解，则（　　）",
    "options": [
     "A. $\\lambda=\\dfrac15,\\mu=\\dfrac25$",
     "B. $\\lambda=\\dfrac25,\\mu=\\dfrac15$",
     "C. $\\lambda=\\dfrac14,\\mu=\\dfrac12$",
     "D. $\\lambda=\\dfrac12,\\mu=\\dfrac14$"
    ],
    "correctAnswer": "B",
    "explanation": "设方程为 $L[y]=f$，$L[y_1]=L[y_2]=f\\ne0$。$2\\lambda y_1+\\mu y_2$ 是非齐次方程的解，要求 $(2\\lambda+\\mu)f=f$，即 $2\\lambda+\\mu=1$；$\\lambda y_1-2\\mu y_2$ 是齐次方程的解，要求 $\\lambda-2\\mu=0$。解得 $\\mu=\\frac15$，$\\lambda=\\frac25$。",
    "keyPoints": [
     "线性微分方程解的叠加原理"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数求偏导",
    "type": "choice",
    "question": "设函数 $z=z(x,y)$ 由方程 $x-az=\\mathrm{e}^{y+az}$（$a$ 是非零常数）确定，则（　　）",
    "options": [
     "A. $\\dfrac{\\partial z}{\\partial x}-\\dfrac{\\partial z}{\\partial y}=\\dfrac1a$",
     "B. $\\dfrac{\\partial z}{\\partial x}+\\dfrac{\\partial z}{\\partial y}=\\dfrac1a$",
     "C. $\\dfrac{\\partial z}{\\partial x}-\\dfrac{\\partial z}{\\partial y}=-\\dfrac1a$",
     "D. $\\dfrac{\\partial z}{\\partial x}+\\dfrac{\\partial z}{\\partial y}=-\\dfrac1a$"
    ],
    "correctAnswer": "A",
    "explanation": "令 $F=x-az-\\mathrm e^{y+az}$，$F_x=1$，$F_y=-\\mathrm e^{y+az}$，$F_z=-a(1+\\mathrm e^{y+az})$。于是 $z_x=\\frac{1}{a(1+\\mathrm e^{y+az})}$，$z_y=-\\frac{\\mathrm e^{y+az}}{a(1+\\mathrm e^{y+az})}$，$z_x-z_y=\\frac1a$。",
    "keyPoints": [
     "隐函数求偏导公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的物理应用（引力）",
    "type": "choice",
    "question": "设线密度为 $1$ 的细直棒的两个端点分别位于点 $(-1,0)$ 和点 $(1,0)$ 处，质量为 $m$ 的质点位于点 $(0,1)$ 处，$G$ 为引力常量，则该细直棒对该质点的引力大小为（　　）",
    "options": [
     "A. $2\\displaystyle\\int_0^1\\dfrac{Gmx}{(x^2+1)^{\\frac12}}\\,\\mathrm{d}x$",
     "B. $2\\displaystyle\\int_0^1\\dfrac{Gm}{(x^2+1)^{\\frac12}}\\,\\mathrm{d}x$",
     "C. $2\\displaystyle\\int_0^1\\dfrac{Gmx}{(x^2+1)^{\\frac32}}\\,\\mathrm{d}x$",
     "D. $2\\displaystyle\\int_0^1\\dfrac{Gm}{(x^2+1)^{\\frac32}}\\,\\mathrm{d}x$"
    ],
    "correctAnswer": "D",
    "explanation": "在 $[x,x+\\mathrm dx]$ 上取微元，质量 $\\mathrm dx$，到质点的距离 $\\sqrt{x^2+1}$，引力大小 $\\frac{Gm\\,\\mathrm dx}{x^2+1}$。由对称性水平分量相互抵消，竖直分量为 $\\frac{Gm}{x^2+1}\\cdot\\frac{1}{\\sqrt{x^2+1}}\\mathrm dx$。合力大小 $\\int_{-1}^1\\frac{Gm}{(x^2+1)^{3/2}}\\mathrm dx=2\\int_0^1\\frac{Gm}{(x^2+1)^{3/2}}\\mathrm dx$。",
    "keyPoints": [
     "微元法",
     "对称性"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "极值、单调性与凹凸性",
    "type": "choice",
    "question": "设函数 $f(x)$ 在区间 $[-1,1]$ 上有定义，则（　　）",
    "options": [
     "A. 当 $f(x)$ 在 $(-1,0)$ 单调递减，在 $(0,1)$ 单调递增时，$f(0)$ 是极小值",
     "B. 当 $f(0)$ 是极小值时，$f(x)$ 在 $(-1,0)$ 单调递减，在 $(0,1)$ 单调递增",
     "C. 当 $f(x)$ 的图形在 $[-1,1]$ 是凹的时，$\\dfrac{f(x)-f(1)}{x-1}$ 在 $[-1,1)$ 单调递增",
     "D. 当 $\\dfrac{f(x)-f(1)}{x-1}$ 在 $[-1,1)$ 单调递增时，$f(x)$ 的图形在 $[-1,1]$ 是凹的"
    ],
    "correctAnswer": "C",
    "explanation": "图形凹（即 $f$ 为下凸函数）时，过定点 $(1,f(1))$ 的割线斜率 $\\frac{f(x)-f(1)}{x-1}$ 随 $x$ 单调增加，C 正确。A 错：题设未要求 0 处连续，如 $f(x)=|x|$（$x\\ne0$）、$f(0)=1$，$f(0)$ 是极大值。B 错：如 $f=x^2\\left(2+\\sin\\frac1x\\right)$（补 $f(0)=0$）在 0 取极小值但两侧不单调。D 错：只对一个定点的割线斜率单调不足以推出凹性，如 $f(x)=x^3(x-1)$，斜率为 $x^3$ 单增，但 $f''(x)=12x^2-6x$ 在 $(0,\\frac12)$ 为负。",
    "keyPoints": [
     "凹函数的割线斜率性质",
     "极值与单调性",
     "反例构造"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分与反函数求导",
    "type": "choice",
    "question": "已知函数 $f(x)=\\displaystyle\\int_1^{x^3}\\dfrac{\\mathrm{e}^t}{1+t^2}\\,\\mathrm{d}t$，$f(x)$ 的反函数为 $g(x)$，则（　　）",
    "options": [
     "A. $g(0)=1$，$g'(0)=\\dfrac32\\mathrm{e}$",
     "B. $g(0)=1$，$g'(0)=\\dfrac{2}{3\\mathrm{e}}$",
     "C. $g(1)=0$，$g'(0)=\\dfrac32\\mathrm{e}$",
     "D. $g(1)=0$，$g'(0)=\\dfrac{2}{3\\mathrm{e}}$"
    ],
    "correctAnswer": "B",
    "explanation": "$f(1)=\\int_1^1=0$，故 $g(0)=1$。$f'(x)=\\frac{3x^2\\mathrm e^{x^3}}{1+x^6}$，$f'(1)=\\frac{3\\mathrm e}{2}$，反函数导数 $g'(0)=\\frac1{f'(1)}=\\frac{2}{3\\mathrm e}$。",
    "keyPoints": [
     "反函数求导",
     "变上限积分求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分的定义与对称性",
    "type": "choice",
    "question": "设函数 $f(x,y)$ 在平面区域 $D=\\{(x,y)\\mid 0\\leqslant x\\leqslant1,\\;0\\leqslant y\\leqslant1\\}$ 上连续，$f(x,y)=f(y,x)$，则 $\\displaystyle\\iint_D f(x,y)\\,\\mathrm{d}x\\mathrm{d}y=$（　　）",
    "options": [
     "A. $2\\lim\\limits_{n\\to\\infty}\\sum_{i=1}^{n}\\sum_{j=n+1-i}^{n}f\\left(\\dfrac{i}{n},\\dfrac{j}{n}\\right)\\dfrac{1}{n^2}$",
     "B. $\\dfrac12\\lim\\limits_{n\\to\\infty}\\sum_{i=1}^{n}\\sum_{j=1}^{n}f\\left(\\dfrac{i}{n},\\dfrac{j}{n}\\right)\\dfrac{1}{n^2}$",
     "C. $2\\lim\\limits_{n\\to\\infty}\\sum_{i=1}^{2n}\\sum_{j=1}^{2n+1-i}f\\left(\\dfrac{i}{2n},\\dfrac{j}{2n}\\right)\\dfrac{1}{n^2}$",
     "D. $\\dfrac12\\lim\\limits_{n\\to\\infty}\\sum_{i=1}^{2n}\\sum_{j=1}^{i}f\\left(\\dfrac{i}{2n},\\dfrac{j}{2n}\\right)\\dfrac{1}{n^2}$"
    ],
    "correctAnswer": "D",
    "explanation": "由 $f(x,y)=f(y,x)$，对角线 $y=x$ 两侧三角形上的积分相等，原积分 $=2\\iint_{y\\le x}f$。D 中步长 $h=\\frac1{2n}$，求和范围 $1\\le j\\le i\\le2n$ 对应下三角形 $y\\le x$，而 $\\frac1{n^2}=4h^2$，所以 D $=\\frac12\\cdot4\\iint_{y\\le x}f=2\\iint_{y\\le x}f=\\iint_Df$。B 等于 $\\frac12\\iint_Df$；A 对应 $x+y\\ge1$ 的三角形，C 对应 $x+y\\le1$ 的三角形且系数为 8，这两个三角形不能由 $x\\leftrightarrow y$ 互换得到，一般不成立。",
    "keyPoints": [
     "二重积分的定义（黎曼和）",
     "轮换对称性"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ],
    "answerNote": "wangziyu1234 解析、bu.cnies.org 解析、5ol.com 回忆版答案均为 D，且按选项文字验算 D 正确；yeyulingfeng 上的“2026 真题简版答案”文本给出 (B)。按多数来源与自行验算采用 D。",
    "confidence": "medium"
   },
   {
    "id": "m2-2026-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "置换矩阵与伴随矩阵",
    "type": "choice",
    "question": "单位矩阵经过若干次互换两行得到的矩阵称为置换矩阵。设 $A$ 为 $n$ 阶置换矩阵，$A^*$ 为 $A$ 的伴随矩阵，则（　　）",
    "options": [
     "A. $A^*$ 为置换矩阵",
     "B. $A^{-1}$ 为置换矩阵",
     "C. $A^{-1}=A^*$",
     "D. $A^{-1}=-A^*$"
    ],
    "correctAnswer": "B",
    "explanation": "每个互换两行的初等矩阵 $P_i$ 满足 $P_i^{-1}=P_i$，$A=P_k\\cdots P_1$，则 $A^{-1}=P_1\\cdots P_k$ 也是单位矩阵经若干次换行得到的，为置换矩阵，B 正确。又 $|A|=\\pm1$，$A^*=|A|A^{-1}=\\pm A^{-1}$：$|A|=-1$ 时 $A^*$ 含 $-1$ 元，不是置换矩阵且 $A^{-1}\\ne A^*$；$|A|=1$ 时 $A^{-1}\\ne-A^*$。A、C、D 都不总成立。",
    "keyPoints": [
     "初等矩阵",
     "$A^*=|A|A^{-1}$"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2026-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵方程有解的条件",
    "type": "choice",
    "question": "$A=\\begin{pmatrix}1&0&1\\\\0&0&1\\\\1&1&3\\\\1&1&1\\end{pmatrix}$，$C=\\begin{pmatrix}2&0\\\\1&1\\\\1&1\\\\a&b\\end{pmatrix}$，存在矩阵 $B$ 满足 $AB=C$，则（　　）",
    "options": [
     "A. $a=-1$，$b=-1$",
     "B. $a=2$，$b=2$",
     "C. $a=-1$，$b=2$",
     "D. $a=2$，$b=-1$"
    ],
    "correctAnswer": "A",
    "explanation": "$AB=C$ 有解当且仅当 $C$ 的每一列都能由 $A$ 的列线性表示。设 $A(p,q,s)^{\\mathrm T}=(p+s,\\ s,\\ p+q+3s,\\ p+q+s)^{\\mathrm T}$。对第 1 列 $(2,1,1,a)$：$s=1,p=1,q=-3$，得 $a=p+q+s=-1$；对第 2 列 $(0,1,1,b)$：$s=1,p=-1,q=-1$，得 $b=-1$。",
    "keyPoints": [
     "矩阵方程 $AX=C$ 有解 $\\Leftrightarrow r(A)=r(A\\,|\\,C)$"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2026-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵运算与特征向量",
    "type": "choice",
    "question": "设 3 阶矩阵 $A,B$ 满足 $AB+BA=A^2+B^2$，且 $A\\neq B$，则下列结论中错误的是（　　）",
    "options": [
     "A. $(A-B)^3=O$",
     "B. $A-B$ 只有零特征值",
     "C. $A,B$ 不能都是对角矩阵",
     "D. $A-B$ 只有一个线性无关的特征向量"
    ],
    "correctAnswer": "D",
    "explanation": "条件等价于 $(A-B)^2=A^2-AB-BA+B^2=O$。记 $N=A-B\\ne O$，则 $N^3=O$（A 对），$N$ 的特征值只能为 0（B 对）；若 $A,B$ 都是对角矩阵，$N$ 对角且 $N^2=O$ 推出 $N=O$，矛盾（C 对）。而 $N^2=O$ 给出 $2r(N)\\le3$，$r(N)=1$，$Nx=0$ 的解空间是 2 维，有两个线性无关的特征向量，D 错。",
    "keyPoints": [
     "幂零矩阵",
     "$AB=O$ 时 $r(A)+r(B)\\le n$",
     "特征向量个数 $=n-r(\\lambda E-A)$"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2026-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的敛散性",
    "type": "blank",
    "question": "设 $p$ 为常数，若反常积分 $\\displaystyle\\int_0^{+\\infty}\\dfrac{\\arctan x}{x^p(1+x)}\\,\\mathrm{d}x$ 收敛，则 $p$ 的取值范围是________.",
    "correctAnswer": "$0<p<2$",
    "explanation": "在 0 附近被积函数 $\\sim\\frac{x}{x^p}=x^{1-p}$，收敛要求 $1-p>-1$，即 $p<2$；在 $+\\infty$ 附近被积函数 $\\sim\\frac{\\pi/2}{x^{p+1}}$，收敛要求 $p+1>1$，即 $p>0$。故 $0<p<2$。",
    "keyPoints": [
     "反常积分的比较判别法（两端分别讨论）"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（通分与泰勒展开）",
    "type": "blank",
    "question": "$\\lim\\limits_{x\\to0}\\left(\\dfrac1x-\\dfrac{\\ln(1+x)}{x\\sin x}\\right)=$________.",
    "correctAnswer": "$\\dfrac12$",
    "explanation": "通分得 $\\frac{\\sin x-\\ln(1+x)}{x\\sin x}$。分子 $=\\left(x-\\frac{x^3}6\\right)-\\left(x-\\frac{x^2}2+\\frac{x^3}3\\right)+o(x^3)=\\frac{x^2}2+o(x^2)$，分母 $\\sim x^2$，极限为 $\\frac12$。",
    "keyPoints": [
     "$\\infty-\\infty$ 型极限",
     "泰勒展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲率与曲率半径",
    "type": "blank",
    "question": "曲线 $x^2+2\\sqrt3\\,xy+y^2=1$ 在点 $(0,1)$ 处的曲率半径为________.",
    "correctAnswer": "$4$",
    "explanation": "对 $x^2+2\\sqrt3xy+y^2=1$ 求导：$2x+2\\sqrt3y+2\\sqrt3xy'+2yy'=0$，在 $(0,1)$ 得 $y'=-\\sqrt3$。再求导：$2+4\\sqrt3y'+2\\sqrt3xy''+2y'^2+2yy''=0$，代入得 $2-12+6+2y''=0$，$y''=2$。曲率 $K=\\frac{|y''|}{(1+y'^2)^{3/2}}=\\frac2{8}=\\frac14$，曲率半径 $R=4$。",
    "keyPoints": [
     "隐函数二阶导数",
     "曲率公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "全微分与复合函数求导",
    "type": "blank",
    "question": "已知函数 $f(x,y)$ 可微，且 $\\mathrm{d}f(0,0)=\\pi\\,\\mathrm{d}x+3\\,\\mathrm{d}y$，记 $g(x)=f(\\ln x,\\sin\\pi x)$，则 $g'(1)=$________.",
    "correctAnswer": "$-2\\pi$",
    "explanation": "由 $\\mathrm df(0,0)=\\pi\\mathrm dx+3\\mathrm dy$ 得 $f_x(0,0)=\\pi$，$f_y(0,0)=3$。$x=1$ 时 $(\\ln x,\\sin\\pi x)=(0,0)$，$g'(1)=f_x\\cdot\\frac1x+f_y\\cdot\\pi\\cos\\pi x\\Big|_{x=1}=\\pi+3\\pi\\cdot(-1)=-2\\pi$。",
    "keyPoints": [
     "全微分与偏导数",
     "多元复合函数链式法则"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ],
    "answerNote": "yeyulingfeng 简版答案与 5ol.com 回忆版的 PDF 提取文本显示为“2”，系 PDF 抽取丢失负号与 π（同页题干中的 π 也被丢失）；wangziyu1234 与 bu.cnies.org 均为 $-2\\pi$，自行验算亦为 $-2\\pi$。"
   },
   {
    "id": "m2-2026-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数在区间上的平均值",
    "type": "blank",
    "question": "函数 $f(x)=\\ln(2+x)$ 在区间 $[0,2]$ 上的平均值为________.",
    "correctAnswer": "$3\\ln2-1$",
    "explanation": "平均值 $=\\frac12\\int_0^2\\ln(2+x)\\mathrm dx=\\frac12\\big[(2+x)\\ln(2+x)-(2+x)\\big]_0^2=\\frac12\\big[(4\\ln4-4)-(2\\ln2-2)\\big]=\\frac12(6\\ln2-2)=3\\ln2-1$。",
    "keyPoints": [
     "积分中值（平均值）",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型规范形与矩阵的秩",
    "type": "blank",
    "question": "设矩阵 $A=\\begin{pmatrix}1&b&-1\\\\a+2&3&-3a\\end{pmatrix}$，若二次型 $x^{\\mathrm{T}}(AA^{\\mathrm{T}})x$ 的规范形为 $y_1^2$，则 $a+b=$________.",
    "correctAnswer": "$2$",
    "explanation": "$AA^{\\mathrm T}$ 半正定，规范形为 $y_1^2$ 说明 $r(AA^{\\mathrm T})=r(A)=1$，即 $A$ 的两行成比例：$\\frac{a+2}{1}=\\frac{3}{b}=\\frac{-3a}{-1}$。由 $a+2=3a$ 得 $a=1$，再由 $\\frac3b=3$ 得 $b=1$，$a+b=2$。",
    "keyPoints": [
     "$r(AA^{\\mathrm T})=r(A)$",
     "规范形与秩"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "线性代数"
    ],
    "answerNote": "wangziyu1234 题面第二行第三个元素记作 $-3$；官方试题 PDF 提取文本与 bu.cnies.org 均为 $-3a$，本文采用 $-3a$。两种写法答案都为 2。"
   },
   {
    "id": "m2-2026-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标）",
    "type": "analysis",
    "question": "求积分 $I=\\displaystyle\\int_{-1}^{1}\\mathrm{d}x\\int_{|x|}^{\\sqrt{2-x^2}}y\\sin\\sqrt{x^2+y^2}\\,\\mathrm{d}y$.",
    "correctAnswer": "$4\\sin\\sqrt2-2\\sqrt2$",
    "explanation": "积分区域是两条射线 $y=\\pm x$（$y\\ge0$）与圆 $x^2+y^2=2$ 围成的扇形，用极坐标分离变量。",
    "steps": [
     "区域 $D:\\ -1\\le x\\le1,\\ |x|\\le y\\le\\sqrt{2-x^2}$，即 $\\frac\\pi4\\le\\theta\\le\\frac{3\\pi}4$，$0\\le r\\le\\sqrt2$。",
     "$I=\\int_{\\pi/4}^{3\\pi/4}\\sin\\theta\\,\\mathrm d\\theta\\int_0^{\\sqrt2}r^2\\sin r\\,\\mathrm dr$，其中 $\\int_{\\pi/4}^{3\\pi/4}\\sin\\theta\\,\\mathrm d\\theta=\\sqrt2$。",
     "$\\int r^2\\sin r\\,\\mathrm dr=-r^2\\cos r+2r\\sin r+2\\cos r$，故 $\\int_0^{\\sqrt2}r^2\\sin r\\,\\mathrm dr=-2\\cos\\sqrt2+2\\sqrt2\\sin\\sqrt2+2\\cos\\sqrt2-2=2\\sqrt2\\sin\\sqrt2-2$。",
     "$I=\\sqrt2(2\\sqrt2\\sin\\sqrt2-2)=4\\sin\\sqrt2-2\\sqrt2$。"
    ],
    "keyPoints": [
     "极坐标计算二重积分",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "含参变量积分求导与导函数连续性",
    "type": "analysis",
    "question": "已知函数 $g(x)$ 连续，$f(x)=\\displaystyle\\int_0^{x^2}g(xt)\\,\\mathrm{d}t$，求 $f'(x)$ 的表达式，并判断 $f'(x)$ 在 $x=0$ 处的连续性.",
    "correctAnswer": "$f'(x)=\\begin{cases}\\dfrac{3x^3g(x^3)-\\int_0^{x^3}g(u)\\,\\mathrm du}{x^2},&x\\ne0\\\\0,&x=0\\end{cases}$，$f'(x)$ 在 $x=0$ 处连续",
    "explanation": "$g$ 只连续，不能对被积函数求偏导，先换元 $u=xt$ 把 $x$ 移到积分限上；$x=0$ 处用导数定义，最后求 $\\lim f'(x)$ 比较。",
    "steps": [
     "$x\\ne0$ 时令 $u=xt$：$f(x)=\\frac1x\\int_0^{x^3}g(u)\\,\\mathrm du$；$x=0$ 时 $f(0)=\\int_0^0=0$。",
     "$x\\ne0$：$f'(x)=-\\frac1{x^2}\\int_0^{x^3}g(u)\\mathrm du+\\frac1x\\cdot3x^2g(x^3)=\\frac{3x^3g(x^3)-\\int_0^{x^3}g(u)\\mathrm du}{x^2}$。",
     "$x=0$：$f'(0)=\\lim\\limits_{x\\to0}\\frac{f(x)}{x}=\\lim\\limits_{x\\to0}x\\cdot\\frac{1}{x^3}\\int_0^{x^3}g(u)\\mathrm du$。由积分中值定理 $\\frac1{x^3}\\int_0^{x^3}g\\to g(0)$，故 $f'(0)=0\\cdot g(0)=0$。",
     "连续性：$\\lim\\limits_{x\\to0}f'(x)=\\lim\\limits_{x\\to0}\\left[3xg(x^3)-x\\cdot\\frac1{x^3}\\int_0^{x^3}g(u)\\mathrm du\\right]=0-0\\cdot g(0)=0=f'(0)$，所以 $f'(x)$ 在 $x=0$ 处连续。"
    ],
    "keyPoints": [
     "变量代换",
     "变限积分求导",
     "导数定义",
     "积分中值"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二元函数的极值",
    "type": "analysis",
    "question": "求函数 $f(x,y)=(2x^2-y^2)\\mathrm{e}^x$ 的极值.",
    "correctAnswer": "极大值 $f(-2,0)=8\\mathrm e^{-2}$，无极小值（$(0,0)$ 不是极值点）",
    "explanation": "求两个驻点，分别用 $AC-B^2$ 判别。",
    "steps": [
     "$f_x=(2x^2+4x-y^2)\\mathrm e^x$，$f_y=-2y\\mathrm e^x$。由 $f_y=0$ 得 $y=0$，代入 $f_x=0$ 得 $2x^2+4x=0$，驻点 $(0,0)$、$(-2,0)$。",
     "$A=f_{xx}=(2x^2+8x+4-y^2)\\mathrm e^x$，$B=f_{xy}=-2y\\mathrm e^x$，$C=f_{yy}=-2\\mathrm e^x$。",
     "$(0,0)$：$A=4,B=0,C=-2$，$AC-B^2=-8<0$，不是极值点。",
     "$(-2,0)$：$A=(8-16+4)\\mathrm e^{-2}=-4\\mathrm e^{-2}$，$B=0$，$C=-2\\mathrm e^{-2}$，$AC-B^2=8\\mathrm e^{-4}>0$，$A<0$，取极大值 $f(-2,0)=8\\mathrm e^{-2}$。"
    ],
    "keyPoints": [
     "二元函数极值判别法"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "拐点与旋转体体积（无界区域）",
    "type": "analysis",
    "question": "设 $M(x_0,y_0)$ 为曲线 $y=\\dfrac{1}{1+x^2}\\ (x\\geqslant0)$ 的拐点. $O$ 为坐标原点，设平面区域 $D$ 是由第一象限内的曲线 $y=\\dfrac{1}{1+x^2}\\ (x\\geqslant x_0)$、线段 $OM$ 以及 $x$ 轴正半轴围成的无界区域. 求 $D$ 绕 $x$ 轴所成的旋转体的体积.",
    "correctAnswer": "$\\dfrac{\\pi^2}{6}-\\dfrac{\\sqrt3\\pi}{16}$",
    "explanation": "先求拐点 $M$，体积分成两部分：线段 $OM$ 下方的三角形绕 $x$ 轴得圆锥；曲线下方 $x\\ge x_0$ 部分用反常积分，换元 $x=\\tan t$。",
    "steps": [
     "$y'=-\\frac{2x}{(1+x^2)^2}$，$y''=\\frac{6x^2-2}{(1+x^2)^3}$，$x\\ge0$ 时在 $x_0=\\frac1{\\sqrt3}$ 变号，拐点 $M\\left(\\frac1{\\sqrt3},\\frac34\\right)$。",
     "$0\\le x\\le x_0$ 部分为线段 $OM$ 与 $x$ 轴之间的三角形，绕 $x$ 轴得圆锥，体积 $V_1=\\frac13\\pi\\cdot\\left(\\frac34\\right)^2\\cdot\\frac1{\\sqrt3}=\\frac{3\\pi}{16\\sqrt3}=\\frac{\\sqrt3\\pi}{16}$。",
     "$x\\ge x_0$ 部分：$V_2=\\pi\\int_{1/\\sqrt3}^{+\\infty}\\frac{\\mathrm dx}{(1+x^2)^2}$，令 $x=\\tan t$，$=\\pi\\int_{\\pi/6}^{\\pi/2}\\cos^2t\\,\\mathrm dt=\\pi\\left[\\frac t2+\\frac{\\sin2t}4\\right]_{\\pi/6}^{\\pi/2}=\\pi\\left(\\frac\\pi6-\\frac{\\sqrt3}8\\right)$。",
     "$V=V_1+V_2=\\frac{\\pi^2}6-\\frac{\\sqrt3\\pi}8+\\frac{\\sqrt3\\pi}{16}=\\frac{\\pi^2}6-\\frac{\\sqrt3\\pi}{16}$。"
    ],
    "keyPoints": [
     "拐点",
     "旋转体体积",
     "无穷区间反常积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "可降阶的二阶微分方程（伯努利方程）",
    "type": "analysis",
    "question": "求微分方程 $x^2y''-2xy'-(y')^2=0\\ (x>2)$ 满足条件 $y\\Big|_{x=3}=\\dfrac12$，$y'\\Big|_{x=3}=-9$ 的解.",
    "correctAnswer": "$y=11-2x-\\dfrac{x^2}{2}-4\\ln(x-2)$，$x>2$",
    "explanation": "方程不显含 $y$，令 $p=y'$ 降阶，得到关于 $p$ 的伯努利方程；再令 $w=\\frac1p$ 化为一阶线性方程，最后积分并用初值定常数。",
    "steps": [
     "令 $p=y'$，方程化为 $x^2p'-2xp-p^2=0$。由 $y'(3)=-9\\ne0$，考虑 $p\\ne0$ 的解，令 $w=\\frac1p$，$p'=-\\frac{w'}{w^2}$，代入并除以 $-p^2$ 得 $x^2w'+2xw=-1$。",
     "即 $(x^2w)'=-1$，$x^2w=-x+C_1$，$p=\\frac{x^2}{C_1-x}$。由 $p(3)=\\frac9{C_1-3}=-9$ 得 $C_1=2$，$y'=\\frac{x^2}{2-x}$。",
     "$\\frac{x^2}{2-x}=-\\left(x+2+\\frac4{x-2}\\right)$，积分（$x>2$）：$y=-\\frac{x^2}2-2x-4\\ln(x-2)+C_2$。",
     "由 $y(3)=-\\frac92-6+C_2=\\frac12$ 得 $C_2=11$，所求特解 $y=11-2x-\\frac{x^2}2-4\\ln(x-2)$，$x>2$。"
    ],
    "keyPoints": [
     "不显含 $y$ 的可降阶方程",
     "伯努利方程",
     "初值问题"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2026-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "极大线性无关组、矩阵分解与矩阵的幂",
    "type": "analysis",
    "question": "向量 $\\boldsymbol{\\alpha}_1=\\begin{pmatrix}1\\\\0\\\\-1\\\\-1\\end{pmatrix}$，$\\boldsymbol{\\alpha}_2=\\begin{pmatrix}1\\\\-1\\\\0\\\\-2\\end{pmatrix}$，$\\boldsymbol{\\alpha}_3=\\begin{pmatrix}0\\\\-1\\\\1\\\\-1\\end{pmatrix}$，$\\boldsymbol{\\alpha}_4=\\begin{pmatrix}0\\\\1\\\\-1\\\\1\\end{pmatrix}$. 记 $A=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3,\\boldsymbol{\\alpha}_4)$，$G=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2)$.\n\n（1）证明：$\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2$ 是 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3,\\boldsymbol{\\alpha}_4$ 的极大线性无关组；\n\n（2）求矩阵 $H$ 使得 $A=GH$，并求 $A^{10}$.",
    "correctAnswer": "(1) 证明见步骤；(2) $H=\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}$，$A^{10}=\\begin{pmatrix}1&-8&-9&9\\\\0&-1&-1&1\\\\-1&9&10&-10\\\\-1&7&8&-8\\end{pmatrix}$",
    "explanation": "找出 $\\alpha_3,\\alpha_4$ 用 $\\alpha_1,\\alpha_2$ 的表示即得 $H$；再利用 $A=GH$ 得 $A^{10}=G(HG)^9H$，$HG$ 只是 2 阶矩阵，幂容易算。",
    "steps": [
     "(1) $\\alpha_1,\\alpha_2$ 对应分量不成比例，线性无关。又 $\\alpha_2-\\alpha_1=(0,-1,1,-1)^{\\mathrm T}=\\alpha_3$，$\\alpha_4=-\\alpha_3=\\alpha_1-\\alpha_2$，所以 $\\alpha_3,\\alpha_4$ 都可由 $\\alpha_1,\\alpha_2$ 线性表示，$\\alpha_1,\\alpha_2$ 是极大线性无关组。",
     "(2) 由 $\\alpha_1=G(1,0)^{\\mathrm T}$，$\\alpha_2=G(0,1)^{\\mathrm T}$，$\\alpha_3=G(-1,1)^{\\mathrm T}$，$\\alpha_4=G(1,-1)^{\\mathrm T}$，得 $H=\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}$，$A=GH$。（$G$ 列满秩，$H$ 唯一。）",
     "$HG=\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}\\begin{pmatrix}1&1\\\\0&-1\\\\-1&0\\\\-1&-2\\end{pmatrix}=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}$，$(HG)^9=\\begin{pmatrix}1&-9\\\\0&1\\end{pmatrix}$。",
     "$A^{10}=(GH)^{10}=G(HG)^9H$，$G(HG)^9=\\begin{pmatrix}1&-8\\\\0&-1\\\\-1&9\\\\-1&7\\end{pmatrix}$。",
     "再右乘 $H$：$A^{10}=\\begin{pmatrix}1&-8&-9&9\\\\0&-1&-1&1\\\\-1&9&10&-10\\\\-1&7&8&-8\\end{pmatrix}$。"
    ],
    "keyPoints": [
     "极大线性无关组",
     "秩分解（满秩分解）",
     "矩阵乘法结合律"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2025",
  "year": 2025,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2025 全国统考",
  "title": "2025 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2025 年数二全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2025年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2025年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/HEAD/数学二/历年真题/2025/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/HEAD/数学二/历年真题/2025/答案与解析.md"
  ],
  "questions": [
   {
    "id": "m2-2025-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数求偏导",
    "type": "choice",
    "question": "设函数 $z=z(x,y)$ 由 $z+\\ln z-\\int_y^x\\mathrm{e}^{-t^2}\\,\\mathrm{d}t=0$ 确定，则 $\\dfrac{\\partial z}{\\partial x}+\\dfrac{\\partial z}{\\partial y}=$（　　）",
    "options": [
     "A. $\\dfrac{z}{z+1}(\\mathrm{e}^{-x^2}-\\mathrm{e}^{-y^2})$",
     "B. $\\dfrac{z}{z+1}(\\mathrm{e}^{-x^2}+\\mathrm{e}^{-y^2})$",
     "C. $-\\dfrac{z}{z+1}(\\mathrm{e}^{-x^2}-\\mathrm{e}^{-y^2})$",
     "D. $-\\dfrac{z}{z+1}(\\mathrm{e}^{-x^2}+\\mathrm{e}^{-y^2})$"
    ],
    "correctAnswer": "A",
    "explanation": "记 $F=z+\\ln z-\\int_y^x\\mathrm e^{-t^2}\\mathrm dt$，$F_z=1+\\frac1z=\\frac{z+1}z$，$F_x=-\\mathrm e^{-x^2}$，$F_y=\\mathrm e^{-y^2}$。于是 $z_x=-\\frac{F_x}{F_z}=\\frac{z}{z+1}\\mathrm e^{-x^2}$，$z_y=-\\frac{F_y}{F_z}=-\\frac{z}{z+1}\\mathrm e^{-y^2}$，相加得 $\\frac{z}{z+1}(\\mathrm e^{-x^2}-\\mathrm e^{-y^2})$。",
    "keyPoints": [
     "隐函数求偏导公式",
     "变限积分对上下限求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "极值点与拐点",
    "type": "choice",
    "question": "已知函数 $f(x)=\\int_0^x\\mathrm{e}^{t^2}\\sin t\\,\\mathrm{d}t$，$g(x)=\\int_0^x\\mathrm{e}^{t^2}\\,\\mathrm{d}t\\cdot\\sin^2 x$，则（　　）",
    "options": [
     "A. $x=0$ 是 $f(x)$ 的极值点，也是 $g(x)$ 的极值点",
     "B. $x=0$ 是 $f(x)$ 的极值点，$(0,0)$ 是曲线 $y=g(x)$ 的拐点",
     "C. $x=0$ 是 $f(x)$ 的极值点，$(0,0)$ 是曲线 $y=f(x)$ 的拐点",
     "D. $(0,0)$ 是曲线 $y=f(x)$ 的拐点，也是曲线 $y=g(x)$ 的拐点"
    ],
    "correctAnswer": "B",
    "explanation": "$f'(x)=\\mathrm e^{x^2}\\sin x$ 在 $x=0$ 两侧由负变正，$x=0$ 是 $f$ 的极小值点；而 $f''(0)=1\\ne0$，$(0,0)$ 不是 $y=f(x)$ 的拐点。$g(x)$ 中 $\\int_0^x\\mathrm e^{t^2}\\mathrm dt\\sim x$，$\\sin^2x\\sim x^2$，故 $g(x)=x^3+o(x^3)$，$g'(0)=g''(0)=0$、$g'''(0)=6\\ne0$，$(0,0)$ 是拐点而非极值点。选 B。",
    "keyPoints": [
     "极值的第一充分条件",
     "拐点的判定（高阶导数）"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二阶常系数齐次线性微分方程与反常积分",
    "type": "choice",
    "question": "如果对微分方程 $y''-2ay'+(a+2)y=0$ 的任一解 $y(x)$，反常积分 $\\int_0^{+\\infty}y(x)\\,\\mathrm{d}x$ 均收敛，那么 $a$ 的取值范围是（　　）",
    "options": [
     "A. $(-2,-1]$",
     "B. $(-\\infty,-1]$",
     "C. $(-2,0)$",
     "D. $(-\\infty,0)$"
    ],
    "correctAnswer": "C",
    "explanation": "任一解在 $[0,+\\infty)$ 上可积，当且仅当两个特征根实部都小于 0（有实部 $\\ge0$ 的根就能取到不衰减的解）。特征方程 $r^2-2ar+(a+2)=0$：实根情形要求 $r_1+r_2=2a<0$、$r_1r_2=a+2>0$；复根情形（$-1<a<2$）实部为 $a$，要求 $a<0$。合并得 $-2<a<0$。",
    "keyPoints": [
     "特征根与解的形式",
     "反常积分收敛"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较",
    "type": "choice",
    "question": "设函数 $f(x),g(x)$ 在 $x=0$ 的某去心邻域内有定义且恒不为零. 若当 $x\\to0$ 时，$f(x)$ 是 $g(x)$ 的高阶无穷小，则当 $x\\to0$ 时，（　　）",
    "options": [
     "A. $f(x)+g(x)=o(g(x))$",
     "B. $f(x)g(x)=o(f^2(x))$",
     "C. $f(x)=o(\\mathrm{e}^{g(x)}-1)$",
     "D. $f(x)=o(g^2(x))$"
    ],
    "correctAnswer": "C",
    "explanation": "$f=o(g)$。C：$\\mathrm e^{g}-1\\sim g$，故 $\\frac{f}{\\mathrm e^g-1}=\\frac fg\\cdot\\frac g{\\mathrm e^g-1}\\to0$，正确。A：$\\frac{f+g}{g}\\to1$，错；B：$\\frac{fg}{f^2}=\\frac gf\\to\\infty$，错；D：取 $g=x,\\ f=x^2$，$\\frac f{g^2}=1$，错。",
    "keyPoints": [
     "高阶无穷小的定义",
     "等价无穷小代换"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "交换积分次序",
    "type": "choice",
    "question": "设函数 $f(x,y)$ 连续，则 $\\int_{-2}^{2}\\mathrm{d}x\\int_{4-x^2}^{4} f(x,y)\\,\\mathrm{d}y=$（　　）",
    "options": [
     "A. $\\int_0^4\\left[\\int_{-2}^{-\\sqrt{4-y}}f(x,y)\\,\\mathrm{d}x+\\int_{\\sqrt{4-y}}^2f(x,y)\\,\\mathrm{d}x\\right]\\mathrm{d}y$",
     "B. $\\int_0^4\\left[\\int_{-2}^{\\sqrt{4-y}}f(x,y)\\,\\mathrm{d}x+\\int_{\\sqrt{4-y}}^2f(x,y)\\,\\mathrm{d}x\\right]\\mathrm{d}y$",
     "C. $\\int_0^4\\left[\\int_{-2}^{-\\sqrt{4-y}}f(x,y)\\,\\mathrm{d}x+\\int_2^{\\sqrt{4-y}}f(x,y)\\,\\mathrm{d}x\\right]\\mathrm{d}y$",
     "D. $2\\int_0^4\\mathrm{d}y\\int_{\\sqrt{4-y}}^2f(x,y)\\,\\mathrm{d}x$"
    ],
    "correctAnswer": "A",
    "explanation": "区域为 $-2\\le x\\le2$，$4-x^2\\le y\\le4$，即 $0\\le y\\le4$ 且 $x^2\\ge4-y$，也就是 $|x|\\ge\\sqrt{4-y}$。因此对固定 $y$，$x$ 分成两段 $[-2,-\\sqrt{4-y}]$ 与 $[\\sqrt{4-y},2]$，对应 A。D 需要 $f$ 关于 $x$ 为偶函数才成立。",
    "keyPoints": [
     "交换积分次序",
     "区域的分段描述"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的物理应用（变力做功）",
    "type": "choice",
    "question": "设单位质点 $P,Q$ 分别位于点 $(0,0)$ 和 $(0,1)$ 处. $P$ 从点 $(0,0)$ 出发沿 $x$ 轴正向移动，记 $G$ 为引力常量，则当质点 $P$ 移动到点 $(l,0)$ 时，克服质点 $Q$ 的引力所做的功为（　　）",
    "options": [
     "A. $\\int_0^l\\dfrac{G}{x^2+1}\\,\\mathrm{d}x$",
     "B. $\\int_0^l\\dfrac{Gx}{(x^2+1)^{\\frac{3}{2}}}\\,\\mathrm{d}x$",
     "C. $\\int_0^l\\dfrac{G}{(x^2+1)^{\\frac{3}{2}}}\\,\\mathrm{d}x$",
     "D. $\\int_0^l\\dfrac{G(x+1)}{(x^2+1)^{\\frac{3}{2}}}\\,\\mathrm{d}x$"
    ],
    "correctAnswer": "B",
    "explanation": "$P$ 在 $(x,0)$ 时，$Q$ 对它的引力大小为 $\\frac{G}{x^2+1}$，方向指向 $(0,1)$，其 $x$ 方向分量为 $-\\frac{G}{x^2+1}\\cdot\\frac{x}{\\sqrt{x^2+1}}$。克服引力做功等于该分量反向沿位移积分：$W=\\int_0^l\\frac{Gx}{(x^2+1)^{3/2}}\\mathrm dx$。",
    "keyPoints": [
     "万有引力",
     "变力沿直线做功"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的定义",
    "type": "choice",
    "question": "设函数 $f(x)$ 连续，给出下列四个条件：\n\n① $\\lim\\limits_{x\\to0}\\dfrac{|f(x)|-f(0)}{x}$ 存在；\n\n② $\\lim\\limits_{x\\to0}\\dfrac{f(x)-|f(0)|}{x}$ 存在；\n\n③ $\\lim\\limits_{x\\to0}\\dfrac{|f(x)|}{x}$ 存在；\n\n④ $\\lim\\limits_{x\\to0}\\dfrac{|f(x)|-|f(0)|}{x}$ 存在.\n\n其中能得到“$f(x)$ 在 $x=0$ 处可导”的条件的个数是（　　）",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "D",
    "explanation": "四个条件都能推出可导。①：分子极限 $|f(0)|-f(0)=0$，得 $f(0)\\ge0$；若 $f(0)>0$，附近 $|f|=f$，即为导数定义；若 $f(0)=0$，$\\frac{|f(x)|}{x}$ 左右两侧符号相反，极限只能为 0，从而 $\\frac{f(x)}{x}\\to0$。②：同理得 $f(0)=|f(0)|$，即导数定义。③：推出 $f(0)=0$ 且极限为 0，$f'(0)=0$。④：$f(0)\\ne0$ 时 $f$ 在 0 附近不变号，$|f|=\\pm f$；$f(0)=0$ 时化为③。",
    "keyPoints": [
     "导数的定义",
     "绝对值函数与符号分析"
    ],
    "difficulty": "困难",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型（惯性指数）",
    "type": "choice",
    "question": "设矩阵 $\\begin{pmatrix}1&2&0\\\\2&a&0\\\\0&0&b\\end{pmatrix}$ 有一个正特征值和两个负特征值，则（　　）",
    "options": [
     "A. $a>4,b>0$",
     "B. $a<4,b>0$",
     "C. $a>4,b<0$",
     "D. $a<4,b<0$"
    ],
    "correctAnswer": "D",
    "explanation": "把矩阵看作二次型 $x_1^2+4x_1x_2+ax_2^2+bx_3^2$，配方得 $(x_1+2x_2)^2+(a-4)x_2^2+bx_3^2$。特征值的正负个数等于惯性指数，一正两负要求 $a-4<0$ 且 $b<0$。",
    "keyPoints": [
     "配方法",
     "惯性定理"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2025-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "初等行变换与行最简形",
    "type": "choice",
    "question": "下列矩阵中，可以经过若干初等行变换得到矩阵 $\\begin{pmatrix}1&1&0&1\\\\0&0&1&2\\\\0&0&0&0\\end{pmatrix}$ 的是（　　）",
    "options": [
     "A. $\\begin{pmatrix}1&1&0&1\\\\1&2&1&3\\\\2&3&1&4\\end{pmatrix}$",
     "B. $\\begin{pmatrix}1&1&0&1\\\\1&1&2&5\\\\1&1&1&3\\end{pmatrix}$",
     "C. $\\begin{pmatrix}1&0&0&1\\\\0&1&0&3\\\\0&1&0&0\\end{pmatrix}$",
     "D. $\\begin{pmatrix}1&1&2&3\\\\1&2&2&3\\\\2&3&4&6\\end{pmatrix}$"
    ],
    "correctAnswer": "B",
    "explanation": "能经行变换互化的矩阵行最简形相同。B：$r_2-r_1=(0,0,2,4)$、$r_3-r_1=(0,0,1,2)$，化简后为目标矩阵。A、D 中 $r_2-r_1$ 在第 2 列出现主元，C 的第 3 列全为 0，行最简形都与目标不同。",
    "keyPoints": [
     "行最简形的唯一性",
     "行等价"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2025-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的秩与齐次线性方程组",
    "type": "choice",
    "question": "设3阶矩阵 $\\boldsymbol{A},\\boldsymbol{B}$ 满足 $r(\\boldsymbol{AB})=r(\\boldsymbol{BA})+1$，则（　　）",
    "options": [
     "A. 方程组 $(\\boldsymbol{A}+\\boldsymbol{B})\\boldsymbol{x}=\\boldsymbol{0}$ 只有零解",
     "B. 方程组 $\\boldsymbol{Ax}=\\boldsymbol{0}$ 与方程组 $\\boldsymbol{Bx}=\\boldsymbol{0}$ 均只有零解",
     "C. 方程组 $\\boldsymbol{Ax}=\\boldsymbol{0}$ 与方程组 $\\boldsymbol{Bx}=\\boldsymbol{0}$ 没有公共非零解",
     "D. 方程组 $\\boldsymbol{ABAx}=\\boldsymbol{0}$ 与方程组 $\\boldsymbol{BABx}=\\boldsymbol{0}$ 有公共非零解"
    ],
    "correctAnswer": "D",
    "explanation": "$r(AB)\\ne r(BA)$ 说明 $A,B$ 不全可逆，故 $|AB|=0$，$r(AB)\\le2$，$r(BA)=r(AB)-1\\le1$。而 $r(ABA)\\le r(BA)\\le1$，$r(BAB)\\le r(BA)\\le1$，两个方程组的解空间维数都 $\\ge2$，在 $\\mathbb R^3$ 中必有非零公共向量，D 正确。反例：$A=E_{12},\\ B=E_{22}$ 时 $r(AB)=1,\\ r(BA)=0$，而 $A+B$ 不可逆，$Ax=0$ 与 $Bx=0$ 有公共解 $(1,0,0)^{\\mathrm T}$，排除 A、B、C。",
    "keyPoints": [
     "$r(AB)\\le\\min\\{r(A),r(B)\\}$",
     "子空间维数公式"
    ],
    "difficulty": "困难",
    "tags": [
     "2025真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2025-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的计算",
    "type": "blank",
    "question": "设 $\\int_1^{+\\infty}\\dfrac{a}{x(2x+a)}\\,\\mathrm{d}x=\\ln2$，则 $a=$________.",
    "correctAnswer": "$2$",
    "explanation": "$\\frac{a}{x(2x+a)}=\\frac1x-\\frac{2}{2x+a}$，$\\int_1^{+\\infty}=\\ln\\frac{x}{2x+a}\\Big|_1^{+\\infty}=\\ln\\frac12-\\ln\\frac1{2+a}=\\ln\\frac{2+a}2$。令其等于 $\\ln2$，得 $a=2$。",
    "keyPoints": [
     "部分分式",
     "无穷区间反常积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "渐近线",
    "type": "blank",
    "question": "曲线 $y=\\sqrt[3]{x^3-3x^2+1}$ 的渐近线方程为________.",
    "correctAnswer": "$y=x-1$",
    "explanation": "函数在 $\\mathbb R$ 上连续，无铅直渐近线；$x\\to\\infty$ 时 $\\frac yx\\to1$，无水平渐近线。$y-x=x\\left[\\left(1-\\frac3x+\\frac1{x^3}\\right)^{1/3}-1\\right]\\sim x\\cdot\\frac13\\left(-\\frac3x\\right)=-1$，斜渐近线 $y=x-1$（正负无穷两侧相同）。",
    "keyPoints": [
     "斜渐近线",
     "$(1+u)^\\alpha-1\\sim\\alpha u$"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分定义（黎曼和）",
    "type": "blank",
    "question": "$\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n^2}\\left[\\ln\\dfrac{1}{n}+2\\ln\\dfrac{2}{n}+\\cdots+(n-1)\\ln\\dfrac{n-1}{n}\\right]=$________.",
    "correctAnswer": "$-\\dfrac14$",
    "explanation": "和式为 $\\frac1{n^2}\\sum_{i=1}^{n-1}i\\ln\\frac in=\\frac1n\\sum_{i=1}^{n-1}\\frac in\\ln\\frac in$（补上 $i=n$ 项为 0），极限为 $\\int_0^1x\\ln x\\,\\mathrm dx=\\left[\\frac{x^2}2\\ln x-\\frac{x^2}4\\right]_0^1=-\\frac14$。",
    "keyPoints": [
     "定积分的定义",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程与变限积分求导",
    "type": "blank",
    "question": "已知函数 $y=y(x)$ 由 $\\begin{cases}x=\\ln(1+2t),\\\\[4pt]2t-\\int_1^{y+t^2}\\mathrm{e}^{-u^2}\\,\\mathrm{d}u=0\\end{cases}$ 确定，则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\bigg|_{t=0}=$________.",
    "correctAnswer": "$\\mathrm e$",
    "explanation": "$t=0$ 时 $\\int_1^{y}\\mathrm e^{-u^2}\\mathrm du=0$，得 $y=1$。第二式对 $t$ 求导：$2-\\mathrm e^{-(y+t^2)^2}(y'_t+2t)=0$，代入 $t=0,y=1$ 得 $y'_t=2\\mathrm e$；$x'_t=\\frac2{1+2t}=2$。故 $\\frac{\\mathrm dy}{\\mathrm dx}=\\frac{2\\mathrm e}{2}=\\mathrm e$。",
    "keyPoints": [
     "参数方程求导",
     "变上限积分求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "全微分方程",
    "type": "blank",
    "question": "微分方程 $(2y-3x)\\,\\mathrm{d}x+(2x-5y)\\,\\mathrm{d}y=0$ 满足条件 $y(1)=1$ 的解为________.",
    "correctAnswer": "$3x^2-4xy+5y^2=4$（显式为 $y=\\dfrac{2x+\\sqrt{20-11x^2}}{5}$）",
    "explanation": "$P=2y-3x$，$Q=2x-5y$，$\\frac{\\partial P}{\\partial y}=2=\\frac{\\partial Q}{\\partial x}$，是全微分方程。原函数 $u=2xy-\\frac32x^2-\\frac52y^2$，通解 $u=C$。由 $y(1)=1$ 得 $C=-2$，整理得 $3x^2-4xy+5y^2=4$。",
    "keyPoints": [
     "全微分方程的判定与求解"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "非齐次线性方程组的通解",
    "type": "blank",
    "question": "设矩阵 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3,\\boldsymbol{\\alpha}_4)$，若 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3$ 线性无关，且 $\\boldsymbol{\\alpha}_1+\\boldsymbol{\\alpha}_2=\\boldsymbol{\\alpha}_3+\\boldsymbol{\\alpha}_4$，则方程组 $\\boldsymbol{Ax}=\\boldsymbol{\\alpha}_1+4\\boldsymbol{\\alpha}_4$ 的通解为 $\\boldsymbol{x}=$________.",
    "correctAnswer": "$x=(1,0,0,4)^{\\mathrm T}+k(1,1,-1,-1)^{\\mathrm T}$，$k$ 为任意常数",
    "explanation": "由 $\\alpha_1+\\alpha_2-\\alpha_3-\\alpha_4=0$ 且 $\\alpha_1,\\alpha_2,\\alpha_3$ 无关，得 $r(A)=3$，$Ax=0$ 的基础解系为 $(1,1,-1,-1)^{\\mathrm T}$。右端 $\\alpha_1+4\\alpha_4$ 直接给出特解 $(1,0,0,4)^{\\mathrm T}$。（等价写法：$(5,4,-4,0)^{\\mathrm T}+t(1,1,-1,-1)^{\\mathrm T}$。）",
    "keyPoints": [
     "解的结构",
     "秩与基础解系"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2025-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "有理函数的定积分",
    "type": "analysis",
    "question": "计算 $\\int_0^1\\dfrac{1}{(x+1)(x^2-2x+2)}\\,\\mathrm{d}x$.",
    "correctAnswer": "$\\dfrac{3\\ln2}{10}+\\dfrac{\\pi}{10}$",
    "explanation": "部分分式分解后，分别积出对数项和反正切项。",
    "steps": [
     "设 $\\frac{1}{(x+1)(x^2-2x+2)}=\\frac{A}{x+1}+\\frac{Bx+C}{x^2-2x+2}$。令 $x=-1$ 得 $A=\\frac15$；比较 $x^2$ 系数 $0=A+B$，得 $B=-\\frac15$；比较常数项 $1=2A+C$，得 $C=\\frac35$。",
     "$\\int_0^1\\frac{1/5}{x+1}\\mathrm dx=\\frac{\\ln2}5$。",
     "$\\frac{-\\frac15x+\\frac35}{x^2-2x+2}=-\\frac1{10}\\cdot\\frac{2x-2}{x^2-2x+2}+\\frac25\\cdot\\frac1{(x-1)^2+1}$。",
     "$-\\frac1{10}\\ln(x^2-2x+2)\\Big|_0^1=-\\frac1{10}(0-\\ln2)=\\frac{\\ln2}{10}$；$\\frac25\\arctan(x-1)\\Big|_0^1=\\frac25\\cdot\\frac\\pi4=\\frac\\pi{10}$。",
     "合计 $\\frac{\\ln2}5+\\frac{\\ln2}{10}+\\frac\\pi{10}=\\frac{3\\ln2}{10}+\\frac\\pi{10}$。"
    ],
    "keyPoints": [
     "部分分式",
     "有理函数积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数定义与泰勒展开",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在 $x=0$ 处连续，且 $\\lim\\limits_{x\\to0}\\dfrac{xf(x)-\\mathrm{e}^{2\\sin x}+1}{\\ln(1+x)+\\ln(1-x)}=-3$，证明 $f(x)$ 在 $x=0$ 处可导，并求 $f'(0)$.",
    "correctAnswer": "$f$ 在 $x=0$ 处可导，$f'(0)=5$",
    "explanation": "把分母、指数函数展开到 $x^2$，从已知极限解出 $\\lim\\frac{f(x)-2}{x}=5$，再由连续性得 $f(0)=2$，即得导数。",
    "steps": [
     "分母 $\\ln(1+x)+\\ln(1-x)=\\ln(1-x^2)=-x^2+o(x^2)$。",
     "$2\\sin x=2x+o(x^2)$，$\\mathrm e^{2\\sin x}=1+2x+\\frac{(2x)^2}2+o(x^2)=1+2x+2x^2+o(x^2)$。",
     "分子 $=xf(x)-2x-2x^2+o(x^2)$。由 $\\lim\\frac{xf(x)-2x-2x^2+o(x^2)}{-x^2}=-3$ 得 $\\lim\\frac{xf(x)-2x-2x^2}{x^2}=3$。",
     "即 $\\lim\\limits_{x\\to0}\\left[\\frac{f(x)-2}{x}-2\\right]=3$，故 $\\lim\\limits_{x\\to0}\\frac{f(x)-2}x=5$。",
     "于是 $f(x)-2=x\\cdot\\frac{f(x)-2}{x}\\to0$，由 $f$ 在 0 处连续得 $f(0)=2$。",
     "所以 $\\lim\\limits_{x\\to0}\\frac{f(x)-f(0)}{x}=5$，$f$ 在 0 处可导且 $f'(0)=5$。"
    ],
    "keyPoints": [
     "泰勒公式",
     "导数定义",
     "函数连续性"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "全微分求原函数与二元函数极值",
    "type": "analysis",
    "question": "设函数 $f(x,y)$ 可微且满足 $\\mathrm{d}f(x,y)=-2x\\mathrm{e}^{-y}\\,\\mathrm{d}x+\\mathrm{e}^{-y}(x^2-y-1)\\,\\mathrm{d}y$，$f(0,0)=2$，求 $f(x,y)$，并求 $f(x,y)$ 的极值.",
    "correctAnswer": "$f(x,y)=(2+y-x^2)\\mathrm e^{-y}$；极大值 $f(0,-1)=\\mathrm e$，无极小值",
    "explanation": "由 $f_x$ 对 $x$ 积分得到含 $\\varphi(y)$ 的表达式，再用 $f_y$ 定 $\\varphi$；然后求驻点并用二阶条件判别。",
    "steps": [
     "$f_x=-2x\\mathrm e^{-y}$，对 $x$ 积分：$f=-x^2\\mathrm e^{-y}+\\varphi(y)$。",
     "$f_y=x^2\\mathrm e^{-y}+\\varphi'(y)=\\mathrm e^{-y}(x^2-y-1)$，故 $\\varphi'(y)=-(y+1)\\mathrm e^{-y}$，$\\varphi(y)=(y+2)\\mathrm e^{-y}+C$。",
     "由 $f(0,0)=2+C=2$ 得 $C=0$，$f(x,y)=(2+y-x^2)\\mathrm e^{-y}$。",
     "驻点：$-2x\\mathrm e^{-y}=0$ 且 $x^2-y-1=0$，得 $(0,-1)$。",
     "$A=f_{xx}=-2\\mathrm e^{-y}=-2\\mathrm e$，$B=f_{xy}=2x\\mathrm e^{-y}=0$，$C=f_{yy}=\\mathrm e^{-y}(y+1-x^2)-\\mathrm e^{-y}=-\\mathrm e$（在 $(0,-1)$ 处）。",
     "$AC-B^2=2\\mathrm e^2>0$，$A<0$，故 $f(0,-1)=(2-1)\\mathrm e=\\mathrm e$ 为极大值；唯一驻点，无极小值。"
    ],
    "keyPoints": [
     "由全微分求函数",
     "二元函数极值"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标与对称性）",
    "type": "analysis",
    "question": "已知平面有界区域 $D=\\{(x,y)\\mid x^2+y^2\\leqslant4x,\\;x^2+y^2\\leqslant4y\\}$，计算 $\\iint_D(x-y)^2\\,\\mathrm{d}x\\mathrm{d}y$.",
    "correctAnswer": "$12\\pi-\\dfrac{112}{3}$",
    "explanation": "区域是两个圆的公共部分，关于 $y=x$ 对称，被积函数在交换 $x,y$ 时不变，只算 $\\theta\\in[0,\\frac\\pi4]$ 的一半再乘 2。",
    "steps": [
     "两圆在极坐标下为 $r\\le4\\cos\\theta$ 与 $r\\le4\\sin\\theta$，公共部分在 $\\theta\\in[0,\\frac\\pi2]$；$\\theta\\le\\frac\\pi4$ 时 $\\sin\\theta\\le\\cos\\theta$，上限为 $4\\sin\\theta$。",
     "$(x-y)^2=r^2(1-\\sin2\\theta)$，由对称性 $I=2\\int_0^{\\pi/4}(1-\\sin2\\theta)\\mathrm d\\theta\\int_0^{4\\sin\\theta}r^3\\mathrm dr=128\\int_0^{\\pi/4}(1-\\sin2\\theta)\\sin^4\\theta\\,\\mathrm d\\theta$。",
     "$\\sin^4\\theta=\\frac38-\\frac12\\cos2\\theta+\\frac18\\cos4\\theta$，$\\int_0^{\\pi/4}\\sin^4\\theta\\,\\mathrm d\\theta=\\frac{3\\pi}{32}-\\frac14$。",
     "$\\int_0^{\\pi/4}\\sin2\\theta\\sin^4\\theta\\,\\mathrm d\\theta=2\\int_0^{\\pi/4}\\sin^5\\theta\\cos\\theta\\,\\mathrm d\\theta=\\frac13\\sin^6\\theta\\Big|_0^{\\pi/4}=\\frac13\\cdot\\frac18=\\frac1{24}$。",
     "$I=128\\left(\\frac{3\\pi}{32}-\\frac14-\\frac1{24}\\right)=12\\pi-32-\\frac{16}3=12\\pi-\\frac{112}3$。"
    ],
    "keyPoints": [
     "二重积分的极坐标计算",
     "轮换对称性",
     "三角函数积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "微分中值定理（证明）",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在区间 $(a,b)$ 内可导，证明：导函数 $f'(x)$ 在 $(a,b)$ 内严格单调增加的充分必要条件是对 $(a,b)$ 内任意的 $x_1,x_2,x_3$，当 $x_1<x_2<x_3$ 时，$\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}<\\dfrac{f(x_3)-f(x_2)}{x_3-x_2}$.",
    "correctAnswer": "充要条件成立，证明见步骤",
    "explanation": "必要性用两次拉格朗日中值定理；充分性先由三点斜率不等式推出“割线斜率关于端点单调”，再取极限夹出 $f'(x)<f'(y)$，严格性靠中间一点的严格不等式保证。",
    "steps": [
     "记 $k(s,t)=\\frac{f(t)-f(s)}{t-s}$（$s<t$）。",
     "必要性：设 $f'$ 严格增。对 $x_1<x_2<x_3$，存在 $\\xi_1\\in(x_1,x_2)$、$\\xi_2\\in(x_2,x_3)$，使 $k(x_1,x_2)=f'(\\xi_1)$，$k(x_2,x_3)=f'(\\xi_2)$，因 $\\xi_1<\\xi_2$ 得 $k(x_1,x_2)<k(x_2,x_3)$。",
     "充分性：设对任意 $x_1<x_2<x_3$ 有 $k(x_1,x_2)<k(x_2,x_3)$。由于 $k(x_1,x_3)=\\frac{(x_2-x_1)k(x_1,x_2)+(x_3-x_2)k(x_2,x_3)}{x_3-x_1}$ 是两者的加权平均，得 $k(x_1,x_2)<k(x_1,x_3)<k(x_2,x_3)$。即 $k(s,t)$ 固定一端时关于另一端严格增。",
     "任取 $a<x<y<b$，令 $m=\\frac{x+y}2$。对 $0<h<m-x$：$k(x,x+h)<k(x,m)$，令 $h\\to0^+$ 得 $f'(x)\\le k(x,m)$。",
     "同理对 $0<h<y-m$：$k(m,y)<k(y-h,y)$，令 $h\\to0^+$ 得 $k(m,y)\\le f'(y)$。",
     "又 $k(x,m)<k(m,y)$，于是 $f'(x)\\le k(x,m)<k(m,y)\\le f'(y)$，$f'$ 在 $(a,b)$ 内严格单调增加。"
    ],
    "keyPoints": [
     "拉格朗日中值定理",
     "割线斜率",
     "导数定义"
    ],
    "difficulty": "困难",
    "tags": [
     "2025真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2025-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "合同、正交相似与二次型",
    "type": "analysis",
    "question": "已知矩阵 $\\boldsymbol{A}=\\begin{pmatrix}4&1&-2\\\\1&1&1\\\\-2&1&a\\end{pmatrix}$ 与 $\\boldsymbol{B}=\\begin{pmatrix}k&0&0\\\\0&6&0\\\\0&0&0\\end{pmatrix}$ 合同.\n\n（1）求 $a$ 的值及 $k$ 的取值范围；\n\n（2）若存在正交矩阵 $\\boldsymbol{Q}$，使得 $\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{AQ}=\\boldsymbol{B}$，求 $k$ 及 $\\boldsymbol{Q}$.",
    "correctAnswer": "(1) $a=4$，$k>0$；(2) $k=3$，$Q=\\begin{pmatrix}\\frac1{\\sqrt3}&-\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\\\\\frac1{\\sqrt3}&0&-\\frac2{\\sqrt6}\\\\\\frac1{\\sqrt3}&\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\end{pmatrix}$",
    "explanation": "合同保持秩与正负惯性指数：由 $B$ 有零特征值推出 $|A|=0$ 定 $a$，再由 $A$ 的惯性指数定 $k$ 的符号；正交合同即正交相似，$k$ 必须是 $A$ 的特征值，按 $B$ 的对角顺序排列特征向量。",
    "steps": [
     "(1) $A$ 与 $B$ 合同，$r(A)=r(B)\\le2$，故 $|A|=0$。$|A|=4(a-1)-(a+2)-2\\cdot3=3a-12$，得 $a=4$。",
     "$a=4$ 时 $|\\lambda E-A|=\\lambda(\\lambda-3)(\\lambda-6)$，特征值 $0,3,6$，正惯性指数 2、负惯性指数 0。",
     "$B$ 的特征值为 $k,6,0$，合同要求惯性指数相同，所以 $k>0$。",
     "(2) $Q^{\\mathrm T}AQ=Q^{-1}AQ=B$，$A$ 与 $B$ 相似，特征值相同，故 $k=3$。",
     "特征向量：$\\lambda=3$：$(1,1,1)^{\\mathrm T}$；$\\lambda=6$：$(-1,0,1)^{\\mathrm T}$；$\\lambda=0$：$(1,-2,1)^{\\mathrm T}$，三者两两正交。",
     "按 $B=\\operatorname{diag}(3,6,0)$ 的顺序单位化排列：$Q=\\begin{pmatrix}\\frac1{\\sqrt3}&-\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\\\\\frac1{\\sqrt3}&0&-\\frac2{\\sqrt6}\\\\\\frac1{\\sqrt3}&\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\end{pmatrix}$，则 $Q^{\\mathrm T}AQ=B$。"
    ],
    "keyPoints": [
     "合同与惯性定理",
     "正交相似对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2024",
  "year": 2024,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2024 全国统考",
  "title": "2024 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2024 年数二全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2024年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2024年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/HEAD/数学二/历年真题/2024/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/HEAD/数学二/历年真题/2024/答案与解析.md"
  ],
  "questions": [
   {
    "id": "m2-2024-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "间断点的分类",
    "type": "choice",
    "question": "函数 $f(x)=|x|^{\\frac{1}{(1-x)(x-2)}}$ 的第一类间断点的个数是（　　）",
    "options": [
     "A. 3",
     "B. 2",
     "C. 1",
     "D. 0"
    ],
    "correctAnswer": "C",
    "explanation": "写成 $f=\\mathrm e^{\\frac{\\ln|x|}{(1-x)(x-2)}}$，可疑点为 $x=0,1,2$。$x\\to0$ 时 $\\ln|x|\\to-\\infty$，$(1-x)(x-2)\\to-2$，指数 $\\to+\\infty$，$f\\to+\\infty$，第二类；$x\\to1$ 时 $\\frac{\\ln x}{(1-x)(x-2)}\\sim\\frac{x-1}{(1-x)(x-2)}=\\frac{-1}{x-2}\\to1$，$f\\to\\mathrm e$，可去间断点（第一类）；$x\\to2^-$ 时指数 $\\to+\\infty$，$x\\to2^+$ 时 $\\to-\\infty$，左极限为无穷，第二类。共 1 个第一类间断点。",
    "keyPoints": [
     "幂指函数化指数",
     "间断点分类"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程求导与导数定义",
    "type": "choice",
    "question": "设函数 $y=f(x)$ 由参数方程 $\\begin{cases} x=1+t^3, \\\\ y=\\mathrm{e}^{t^2} \\end{cases}$ 确定，则 $\\lim\\limits_{x\\to+\\infty}x\\left[f\\left(2+\\dfrac{2}{x}\\right)-f(2)\\right]=$（　　）",
    "options": [
     "A. $2\\mathrm{e}$",
     "B. $\\dfrac{4\\mathrm{e}}{3}$",
     "C. $\\dfrac{2\\mathrm{e}}{3}$",
     "D. $\\dfrac{\\mathrm{e}}{3}$"
    ],
    "correctAnswer": "B",
    "explanation": "$x=2$ 对应 $t=1$。$\\frac{\\mathrm dy}{\\mathrm dx}=\\frac{2t\\mathrm e^{t^2}}{3t^2}=\\frac{2\\mathrm e^{t^2}}{3t}$，故 $f'(2)=\\frac{2\\mathrm e}{3}$。原极限 $=\\lim\\limits_{x\\to+\\infty}2\\cdot\\frac{f(2+\\frac2x)-f(2)}{2/x}=2f'(2)=\\frac{4\\mathrm e}3$。",
    "keyPoints": [
     "参数方程求导",
     "导数定义的变形"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分函数的奇偶性",
    "type": "choice",
    "question": "设函数 $f(x)=\\int_0^{\\sin x}\\sin t^3\\,\\mathrm{d}t$，$g(x)=\\int_0^x f(t)\\,\\mathrm{d}t$，则（　　）",
    "options": [
     "A. $f(x)$ 是奇函数，$g(x)$ 是奇函数",
     "B. $f(x)$ 是奇函数，$g(x)$ 是偶函数",
     "C. $f(x)$ 是偶函数，$g(x)$ 是偶函数",
     "D. $f(x)$ 是偶函数，$g(x)$ 是奇函数"
    ],
    "correctAnswer": "D",
    "explanation": "$\\sin t^3$ 是奇函数，所以 $F(u)=\\int_0^u\\sin t^3\\mathrm dt$ 是偶函数，$f(x)=F(\\sin x)$ 满足 $f(-x)=F(-\\sin x)=F(\\sin x)$，为偶函数。偶函数从 0 开始的变上限积分是奇函数，故 $g$ 为奇函数。",
    "keyPoints": [
     "奇函数的变限积分为偶函数",
     "偶函数的变限积分为奇函数"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "数列的敛散性",
    "type": "choice",
    "question": "已知数列 $\\{a_n\\}$（$a_n\\neq0$），若 $\\{a_n\\}$ 发散，则（　　）",
    "options": [
     "A. $\\left\\{a_n+\\dfrac{1}{a_n}\\right\\}$ 发散",
     "B. $\\left\\{a_n-\\dfrac{1}{a_n}\\right\\}$ 发散",
     "C. $\\left\\{\\mathrm{e}^{a_n}+\\dfrac{1}{\\mathrm{e}^{a_n}}\\right\\}$ 发散",
     "D. $\\left\\{\\mathrm{e}^{a_n}-\\dfrac{1}{\\mathrm{e}^{a_n}}\\right\\}$ 发散"
    ],
    "correctAnswer": "D",
    "explanation": "$h(u)=\\mathrm e^u-\\mathrm e^{-u}$ 严格单调递增且是 $\\mathbb R$ 到 $\\mathbb R$ 的连续双射，反函数也连续，所以若 $h(a_n)$ 收敛则 $a_n$ 收敛；逆否即 D 成立。反例：A 取 $a_n$ 在 $2,\\frac12$ 间交替，$a_n+\\frac1{a_n}\\equiv\\frac52$；B 取 $a_n$ 在 $2,-\\frac12$ 间交替，$a_n-\\frac1{a_n}\\equiv\\frac32$；C 取 $a_n=(-1)^n$，$\\mathrm e^{a_n}+\\mathrm e^{-a_n}$ 为常数。",
    "keyPoints": [
     "单调连续函数与数列极限",
     "反例构造"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元函数的可微性与偏导数连续性",
    "type": "choice",
    "question": "已知函数 $f(x,y)=\\begin{cases}(x^2+y^2)\\cdot\\sin\\dfrac{1}{xy},&xy\\neq0,\\\\[4pt]0,&xy=0,\\end{cases}$ 则在点 $(0,0)$ 处（　　）",
    "options": [
     "A. $\\dfrac{\\partial f(x,y)}{\\partial x}$ 连续，$f(x,y)$ 可微",
     "B. $\\dfrac{\\partial f(x,y)}{\\partial x}$ 连续，$f(x,y)$ 不可微",
     "C. $\\dfrac{\\partial f(x,y)}{\\partial x}$ 不连续，$f(x,y)$ 可微",
     "D. $\\dfrac{\\partial f(x,y)}{\\partial x}$ 不连续，$f(x,y)$ 不可微"
    ],
    "correctAnswer": "C",
    "explanation": "坐标轴上 $f=0$，故 $f_x(0,0)=f_y(0,0)=0$。又 $|f(x,y)|\\le x^2+y^2=o(\\sqrt{x^2+y^2})$，所以 $f$ 在原点可微。但 $xy\\ne0$ 时 $f_x=2x\\sin\\frac1{xy}-\\frac{x^2+y^2}{x^2y}\\cos\\frac1{xy}$，沿 $y=x\\to0$ 第二项为 $\\frac2x\\cos\\frac1{x^2}$，无界振荡，$f_x$ 在原点不连续。",
    "keyPoints": [
     "可微的定义",
     "偏导数连续性"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "交换积分次序",
    "type": "choice",
    "question": "设 $f(x,y)$ 是连续函数，则 $\\int_{\\frac{\\pi}{6}}^{\\frac{\\pi}{2}}\\mathrm{d}x\\int_{\\sin x}^1 f(x,y)\\,\\mathrm{d}y=$（　　）",
    "options": [
     "A. $\\int_{\\frac12}^1\\mathrm{d}y\\int_{\\frac{\\pi}{6}}^{\\arcsin y}f(x,y)\\,\\mathrm{d}x$",
     "B. $\\int_{\\frac12}^1\\mathrm{d}y\\int_{\\arcsin y}^{\\frac{\\pi}{2}}f(x,y)\\,\\mathrm{d}x$",
     "C. $\\int_0^{\\frac12}\\mathrm{d}y\\int_{\\frac{\\pi}{6}}^{\\arcsin y}f(x,y)\\,\\mathrm{d}x$",
     "D. $\\int_0^{\\frac12}\\mathrm{d}y\\int_{\\arcsin y}^{\\frac{\\pi}{2}}f(x,y)\\,\\mathrm{d}x$"
    ],
    "correctAnswer": "A",
    "explanation": "区域为 $\\frac\\pi6\\le x\\le\\frac\\pi2$，$\\sin x\\le y\\le1$，$y$ 的范围是 $[\\frac12,1]$。对固定 $y$，$\\sin x\\le y$ 在 $[\\frac\\pi6,\\frac\\pi2]$ 上等价于 $x\\le\\arcsin y$，所以 $x$ 从 $\\frac\\pi6$ 到 $\\arcsin y$，选 A。",
    "keyPoints": [
     "交换积分次序",
     "反三角函数表示边界"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的敛散性",
    "type": "choice",
    "question": "设非负函数 $f(x)$ 在 $[0,+\\infty)$ 上连续，给出以下三个命题：\n\n① 若 $\\int_0^{+\\infty}f^2(x)\\,\\mathrm{d}x$ 收敛，则 $\\int_0^{+\\infty}f(x)\\,\\mathrm{d}x$ 收敛.\n\n② 若存在 $p>1$，使 $\\lim\\limits_{x\\to+\\infty}x^p f(x)$ 存在，则 $\\int_0^{+\\infty}f(x)\\,\\mathrm{d}x$ 收敛.\n\n③ 若 $\\int_0^{+\\infty}f(x)\\,\\mathrm{d}x$ 收敛，则存在 $p>1$，使 $\\lim\\limits_{x\\to+\\infty}x^p f(x)$ 存在.\n\n其中真命题的个数为（　　）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "B",
    "explanation": "① 假：取 $f(x)=\\frac1{1+x}$，$\\int_0^{+\\infty}f^2$ 收敛而 $\\int_0^{+\\infty}f$ 发散。② 真：若 $x^pf(x)\\to L$，则 $x$ 充分大时 $0\\le f(x)\\le\\frac{L+1}{x^p}$，$p>1$ 时由比较判别法收敛。③ 假：取连续非负函数，在 $x\\ge2$ 时 $f(x)=\\frac1{x\\ln^2x}$，积分收敛，但对任意 $p>1$，$x^pf(x)=\\frac{x^{p-1}}{\\ln^2x}\\to+\\infty$。只有②为真。",
    "keyPoints": [
     "比较判别法",
     "反例构造"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵运算与初等矩阵",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为3阶矩阵，$\\boldsymbol{P}=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\1&0&1\\end{pmatrix}$，若 $\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}^2=\\begin{pmatrix}a+2c&0&c\\\\0&b&0\\\\2c&0&c\\end{pmatrix}$，则 $\\boldsymbol{A}=$（　　）",
    "options": [
     "A. $\\begin{pmatrix}c&0&0\\\\0&a&0\\\\0&0&b\\end{pmatrix}$",
     "B. $\\begin{pmatrix}b&0&0\\\\0&c&0\\\\0&0&a\\end{pmatrix}$",
     "C. $\\begin{pmatrix}a&0&0\\\\0&b&0\\\\0&0&c\\end{pmatrix}$",
     "D. $\\begin{pmatrix}c&0&0\\\\0&b&0\\\\0&0&a\\end{pmatrix}$"
    ],
    "correctAnswer": "C",
    "explanation": "$P=E+E_{31}$，$P^2=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\2&0&1\\end{pmatrix}$。可直接把各选项代入验证：取 $A=\\operatorname{diag}(a,b,c)$，$AP^2$ 把第 3 列的 2 倍加到第 1 列得 $\\begin{pmatrix}a&0&0\\\\0&b&0\\\\2c&0&c\\end{pmatrix}$，再左乘 $P^{\\mathrm T}$（把第 3 行加到第 1 行）得 $\\begin{pmatrix}a+2c&0&c\\\\0&b&0\\\\2c&0&c\\end{pmatrix}$，与已知相同；由 $P$ 可逆知 $A$ 唯一。",
    "keyPoints": [
     "初等矩阵的左乘右乘",
     "矩阵方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2024-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "伴随矩阵与矩阵的秩",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为4阶矩阵，$\\boldsymbol{A}^*$ 为 $\\boldsymbol{A}$ 的伴随矩阵，若 $\\boldsymbol{A}(\\boldsymbol{A}-\\boldsymbol{A}^*)=\\boldsymbol{O}$ 且 $\\boldsymbol{A}\\neq\\boldsymbol{A}^*$，则 $r(\\boldsymbol{A})$ 取值为（　　）",
    "options": [
     "A. 0或1",
     "B. 1或3",
     "C. 2或3",
     "D. 1或2"
    ],
    "correctAnswer": "D",
    "explanation": "若 $A$ 可逆，左乘 $A^{-1}$ 得 $A=A^*$，矛盾，故 $r(A)\\le3$，从而 $AA^*=|A|E=O$，条件化为 $A^2=O$，由 $r(A)+r(A)\\le4$ 得 $r(A)\\le2$。此时（4 阶，$r\\le2$）$A^*=O$，$A\\ne A^*$ 等价于 $A\\ne O$，所以 $r(A)=1$ 或 $2$，二者都能取到（如秩为 1、2 的幂零矩阵）。",
    "keyPoints": [
     "伴随矩阵的秩",
     "$AB=O$ 时 $r(A)+r(B)\\le n$"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2024-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似对角化与可交换矩阵",
    "type": "choice",
    "question": "设 $\\boldsymbol{A},\\boldsymbol{B}$ 为2阶矩阵，且 $\\boldsymbol{AB}=\\boldsymbol{BA}$，则“$\\boldsymbol{A}$ 有两个不相等的特征值”是“$\\boldsymbol{B}$ 可对角化”的（　　）",
    "options": [
     "A. 充分必要条件",
     "B. 充分不必要条件",
     "C. 必要不充分条件",
     "D. 既不充分也不必要条件"
    ],
    "correctAnswer": "B",
    "explanation": "充分性：$A$ 有两个不同特征值，存在可逆 $P$ 使 $P^{-1}AP=\\operatorname{diag}(\\lambda_1,\\lambda_2)$；记 $\\tilde B=P^{-1}BP$，由 $AB=BA$ 得 $\\tilde B$ 与 $\\operatorname{diag}(\\lambda_1,\\lambda_2)$ 可交换，比较元素知 $\\tilde B$ 的非对角元为 0，故 $B$ 可对角化。必要性不成立：取 $A=E$，$B$ 为任意可对角化矩阵，$AB=BA$ 但 $A$ 没有两个不同特征值。",
    "keyPoints": [
     "可交换矩阵",
     "与对角矩阵可交换的矩阵"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2024-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲率与曲率圆",
    "type": "blank",
    "question": "曲线 $y^2=x$ 在点 $(0,0)$ 处的曲率圆方程为________.",
    "correctAnswer": "$\\left(x-\\dfrac12\\right)^2+y^2=\\dfrac14$",
    "explanation": "把 $y$ 当自变量：$x=y^2$，$x'=2y$，$x''=2$。在 $(0,0)$ 处 $K=\\frac{|x''|}{(1+x'^2)^{3/2}}=2$，曲率半径 $\\frac12$。曲线在原点切线为 $y$ 轴，开口向 $x$ 正方向，曲率中心为 $(\\frac12,0)$，曲率圆为 $(x-\\frac12)^2+y^2=\\frac14$。",
    "keyPoints": [
     "曲率公式",
     "曲率中心"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二元函数的极值",
    "type": "blank",
    "question": "函数 $f(x,y)=2x^3-9x^2-6y^4+12x+24y$ 的极值点是________.",
    "correctAnswer": "$(1,1)$",
    "explanation": "$f_x=6x^2-18x+12=6(x-1)(x-2)$，$f_y=-24y^3+24$，驻点 $(1,1)$、$(2,1)$。$A=12x-18$，$B=0$，$C=-72y^2$。$(1,1)$：$A=-6,C=-72$，$AC-B^2>0$ 且 $A<0$，是极大值点；$(2,1)$：$A=6,C=-72$，$AC-B^2<0$，非极值点。",
    "keyPoints": [
     "极值判别法"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "可化为可分离变量的微分方程",
    "type": "blank",
    "question": "微分方程 $y'=\\dfrac{1}{(x+y)^2}$ 满足条件 $y(1)=0$ 的解为________.",
    "correctAnswer": "$\\arctan(x+y)=y+\\dfrac\\pi4$（即 $y-\\arctan(x+y)=-\\dfrac\\pi4$）",
    "explanation": "令 $u=x+y$，$u'=1+y'=\\frac{1+u^2}{u^2}$，分离变量 $\\left(1-\\frac1{1+u^2}\\right)\\mathrm du=\\mathrm dx$，积分得 $u-\\arctan u=x+C$，即 $y-\\arctan(x+y)=C$。由 $y(1)=0$ 得 $C=-\\arctan1=-\\frac\\pi4$。",
    "keyPoints": [
     "变量代换",
     "可分离变量方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶导数（莱布尼茨公式）",
    "type": "blank",
    "question": "已知函数 $f(x)=x^2(\\mathrm{e}^x+1)$，则 $f^{(5)}(1)=$________.",
    "correctAnswer": "$31\\mathrm e$",
    "explanation": "$x^2$ 的三阶及以上导数为 0，$(x^2)^{(5)}=0$。对 $x^2\\mathrm e^x$ 用莱布尼茨公式：$(x^2\\mathrm e^x)^{(5)}=\\mathrm e^x(x^2+5\\cdot2x+10\\cdot2)=\\mathrm e^x(x^2+10x+20)$，代入 $x=1$ 得 $31\\mathrm e$。",
    "keyPoints": [
     "莱布尼茨公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的物理应用（平均值）",
    "type": "blank",
    "question": "某物体以速度 $v(t)=t+k\\sin\\pi t$ 作直线运动. 若它从 $t=0$ 到 $t=3$ 的时间段内平均速度是 $\\dfrac{5}{2}$，则 $k=$________.",
    "correctAnswer": "$\\dfrac{3\\pi}{2}$",
    "explanation": "平均速度 $=\\frac13\\int_0^3(t+k\\sin\\pi t)\\mathrm dt=\\frac13\\left(\\frac92+\\frac{2k}{\\pi}\\right)$，其中 $\\int_0^3\\sin\\pi t\\,\\mathrm dt=\\frac{1-\\cos3\\pi}{\\pi}=\\frac2\\pi$。令其等于 $\\frac52$，得 $\\frac{2k}\\pi=3$，$k=\\frac{3\\pi}2$。",
    "keyPoints": [
     "函数在区间上的平均值"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的线性相关性",
    "type": "blank",
    "question": "设向量 $\\boldsymbol{\\alpha}_1=\\begin{pmatrix}a\\\\1\\\\-1\\\\1\\end{pmatrix}$，$\\boldsymbol{\\alpha}_2=\\begin{pmatrix}1\\\\1\\\\b\\\\a\\end{pmatrix}$，$\\boldsymbol{\\alpha}_3=\\begin{pmatrix}1\\\\a\\\\-1\\\\1\\end{pmatrix}$，若 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3$ 线性相关，且其中任意两个向量均线性无关，则 $ab=$________.",
    "correctAnswer": "$-4$",
    "explanation": "三向量线性相关即 $r(\\alpha_1,\\alpha_2,\\alpha_3)\\le2$。$\\alpha_1-\\alpha_3=(a-1,1-a,0,0)^{\\mathrm T}$；若 $a=1$ 则 $\\alpha_1=\\alpha_3$，与“任意两个线性无关”矛盾，故 $a\\ne1$。对矩阵作行变换，要求所有 3 阶子式为 0：由第 1、2、4 行构成的 3 阶子式 $-(a-1)^2(a+2)=0$ 及 $a\\ne1$ 得 $a=-2$；再由含第 3 行的 3 阶子式 $\\pm3(b-2)=0$ 得 $b=2$。验证此时秩为 2 且两两无关，$ab=-4$。",
    "keyPoints": [
     "向量组线性相关的秩判定",
     "含参矩阵的秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2024-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（对称性）",
    "type": "analysis",
    "question": "设平面有界区域 $D$ 位于第一象限，由曲线 $xy=\\dfrac{1}{3}$，$xy=3$ 与直线 $y=\\dfrac{1}{3}x$，$y=3x$ 围成，计算 $\\iint_D(1+x-y)\\,\\mathrm{d}x\\mathrm{d}y$.",
    "correctAnswer": "$\\dfrac83\\ln3$",
    "explanation": "区域关于直线 $y=x$ 对称，交换 $x,y$ 不变，故 $\\iint_D(x-y)=0$，只需计算区域面积。",
    "steps": [
     "$D$ 由 $xy=\\frac13$、$xy=3$、$y=\\frac x3$、$y=3x$ 围成，关于 $y=x$ 对称，所以 $\\iint_D x\\,\\mathrm d\\sigma=\\iint_D y\\,\\mathrm d\\sigma$，原积分 $=\\iint_D1\\,\\mathrm d\\sigma$。",
     "求交点：$y=3x$ 与 $xy=\\frac13$ 交于 $x=\\frac13$，与 $xy=3$ 交于 $x=1$；$y=\\frac x3$ 与 $xy=\\frac13$ 交于 $x=1$，与 $xy=3$ 交于 $x=3$。",
     "面积 $=\\int_{1/3}^{1}\\left(3x-\\frac1{3x}\\right)\\mathrm dx+\\int_1^3\\left(\\frac3x-\\frac x3\\right)\\mathrm dx$。",
     "第一项 $=\\frac32\\left(1-\\frac19\\right)-\\frac13\\ln3=\\frac43-\\frac13\\ln3$；第二项 $=3\\ln3-\\frac16(9-1)=3\\ln3-\\frac43$。",
     "合计 $\\frac83\\ln3$，即原积分 $=\\frac83\\ln3$。"
    ],
    "keyPoints": [
     "轮换对称性",
     "二重积分化累次积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "欧拉方程与定积分计算",
    "type": "analysis",
    "question": "设 $y(x)$ 为微分方程 $x^2y''+xy'-9y=0$ 的解，满足条件 $y\\Big|_{x=1}=2$，$y'\\Big|_{x=1}=6$.\n\n（1）利用变换 $x=\\mathrm{e}^t$ 将上述方程化为常系数线性方程，并求 $y(x)$；\n\n（2）计算 $\\int_1^2 y(x)\\sqrt{4-x^2}\\,\\mathrm{d}x$.",
    "correctAnswer": "(1) $y=2x^3$；(2) $\\dfrac{22\\sqrt3}{5}$",
    "explanation": "(1) 欧拉方程用 $x=\\mathrm e^t$ 化为常系数方程；(2) 代入后用换元 $u=4-x^2$ 计算。",
    "steps": [
     "(1) 令 $x=\\mathrm e^t$，则 $xy'=\\frac{\\mathrm dy}{\\mathrm dt}$，$x^2y''=\\frac{\\mathrm d^2y}{\\mathrm dt^2}-\\frac{\\mathrm dy}{\\mathrm dt}$。代入得 $\\frac{\\mathrm d^2y}{\\mathrm dt^2}-9y=0$。",
     "通解 $y=C_1\\mathrm e^{3t}+C_2\\mathrm e^{-3t}=C_1x^3+C_2x^{-3}$。由 $y(1)=C_1+C_2=2$，$y'(1)=3C_1-3C_2=6$ 得 $C_1=2,\\ C_2=0$，$y=2x^3$。",
     "(2) $\\int_1^22x^3\\sqrt{4-x^2}\\,\\mathrm dx$，令 $u=4-x^2$，$x^2=4-u$，$2x\\,\\mathrm dx=-\\mathrm du$，得 $\\int_0^3(4-u)\\sqrt u\\,\\mathrm du$。",
     "$=\\left[\\frac83u^{3/2}-\\frac25u^{5/2}\\right]_0^3=\\frac83\\cdot3\\sqrt3-\\frac25\\cdot9\\sqrt3=8\\sqrt3-\\frac{18}{5}\\sqrt3=\\frac{22\\sqrt3}5$。"
    ],
    "keyPoints": [
     "欧拉方程",
     "定积分换元"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "旋转体体积与一元函数最值",
    "type": "analysis",
    "question": "设 $t>0$，平面有界区域 $D$ 由曲线 $y=\\sqrt{x}\\,\\mathrm{e}^{-x}$ 与直线 $x=t$，$x=2t$ 及 $x$ 轴围成，$D$ 绕 $x$ 轴旋转一周所成旋转体的体积为 $V(t)$，求 $V(t)$ 的最大值.",
    "correctAnswer": "当 $t=\\ln2$ 时 $V$ 最大，$V_{\\max}=\\dfrac{\\pi\\ln2}{16}+\\dfrac{3\\pi}{64}$",
    "explanation": "写出 $V(t)$ 的积分表达式，用变限积分求导得到 $V'(t)$，求驻点并判断最大值，最后代回计算。",
    "steps": [
     "$V(t)=\\pi\\int_t^{2t}x\\mathrm e^{-2x}\\mathrm dx$，$t>0$。",
     "$V'(t)=\\pi\\left[2\\cdot2t\\mathrm e^{-4t}-t\\mathrm e^{-2t}\\right]=\\pi t\\mathrm e^{-2t}\\left(4\\mathrm e^{-2t}-1\\right)$。",
     "$V'(t)=0\\Rightarrow\\mathrm e^{-2t}=\\frac14$，$t=\\ln2$；$0<t<\\ln2$ 时 $V'>0$，$t>\\ln2$ 时 $V'<0$，故 $t=\\ln2$ 为最大值点。",
     "$\\int x\\mathrm e^{-2x}\\mathrm dx=-\\frac{\\mathrm e^{-2x}}4(2x+1)$，所以 $V(t)=\\frac\\pi4\\left[(2t+1)\\mathrm e^{-2t}-(4t+1)\\mathrm e^{-4t}\\right]$。",
     "代入 $t=\\ln2$：$\\mathrm e^{-2t}=\\frac14$，$\\mathrm e^{-4t}=\\frac1{16}$，$V=\\frac\\pi4\\left[\\frac{2\\ln2+1}4-\\frac{4\\ln2+1}{16}\\right]=\\frac\\pi4\\cdot\\frac{4\\ln2+3}{16}=\\frac{\\pi\\ln2}{16}+\\frac{3\\pi}{64}$。"
    ],
    "keyPoints": [
     "旋转体体积",
     "变限积分求导",
     "最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数的高阶偏导与偏微分方程",
    "type": "analysis",
    "question": "已知函数 $f(u,v)$ 具有2阶连续偏导数，且函数 $g(x,y)=f(2x+y,3x-y)$ 满足 $\\dfrac{\\partial^2 g}{\\partial x^2}+\\dfrac{\\partial^2 g}{\\partial x\\partial y}-6\\dfrac{\\partial^2 g}{\\partial y^2}=1$.\n\n（1）求 $\\dfrac{\\partial^2 f}{\\partial u\\partial v}$；\n\n（2）若 $\\dfrac{\\partial f(u,0)}{\\partial u}=u\\mathrm{e}^{-u}$，$f(0,v)=\\dfrac{1}{50}v^2-1$，求 $f(u,v)$ 的表达式.",
    "correctAnswer": "(1) $\\dfrac{\\partial^2f}{\\partial u\\partial v}=\\dfrac1{25}$；(2) $f(u,v)=-(u+1)\\mathrm e^{-u}+\\dfrac{uv}{25}+\\dfrac{v^2}{50}$",
    "explanation": "(1) 用链式法则算出 $g$ 的三个二阶偏导，组合后 $f_{uu},f_{vv}$ 的系数恰为 0；(2) 先对 $v$ 积分再对 $u$ 积分，用两个已知条件定出任意函数。",
    "steps": [
     "(1) $u=2x+y,\\ v=3x-y$。$g_x=2f_u+3f_v$，$g_y=f_u-f_v$。",
     "$g_{xx}=4f_{uu}+12f_{uv}+9f_{vv}$，$g_{xy}=2f_{uu}+f_{uv}-3f_{vv}$，$g_{yy}=f_{uu}-2f_{uv}+f_{vv}$。",
     "$g_{xx}+g_{xy}-6g_{yy}=(4+2-6)f_{uu}+(12+1+12)f_{uv}+(9-3-6)f_{vv}=25f_{uv}=1$，所以 $f_{uv}=\\frac1{25}$。",
     "(2) 对 $v$ 积分：$f_u(u,v)=\\frac v{25}+\\varphi(u)$；令 $v=0$ 得 $\\varphi(u)=u\\mathrm e^{-u}$。",
     "对 $u$ 积分：$f(u,v)=\\frac{uv}{25}-(u+1)\\mathrm e^{-u}+\\psi(v)$；令 $u=0$：$-1+\\psi(v)=\\frac{v^2}{50}-1$，得 $\\psi(v)=\\frac{v^2}{50}$。",
     "故 $f(u,v)=-(u+1)\\mathrm e^{-u}+\\frac{uv}{25}+\\frac{v^2}{50}$。"
    ],
    "keyPoints": [
     "链式法则求二阶偏导",
     "由混合偏导还原函数"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "凹凸性与积分不等式（证明）",
    "type": "analysis",
    "question": "设函数 $f(x)$ 具有2阶导数，且 $f'(0)=f'(1)$，$|f''(x)|\\leqslant1$. 证明：\n\n（1）当 $x\\in(0,1)$ 时，$|f(x)-f(0)(1-x)-f(1)x|\\leqslant\\dfrac{x(1-x)}{2}$；\n\n（2）$\\left|\\int_0^1f(x)\\,\\mathrm{d}x-\\dfrac{f(0)+f(1)}{2}\\right|\\leqslant\\dfrac{1}{12}$.",
    "correctAnswer": "两个不等式均成立，证明见步骤",
    "explanation": "令 $\\varphi(x)=f(x)-f(0)(1-x)-f(1)x$，它在两端为 0 且 $|\\varphi''|\\le1$。把 $\\varphi$ 与 $\\pm\\frac{x(1-x)}2$ 比较，利用凹（凸）函数在端点为 0 时的符号；第二问对第一问积分即可。",
    "steps": [
     "(1) 令 $\\varphi(x)=f(x)-f(0)(1-x)-f(1)x$，则 $\\varphi(0)=\\varphi(1)=0$，$\\varphi''=f''$，$|\\varphi''|\\le1$。",
     "令 $F_1(x)=\\varphi(x)-\\frac{x(1-x)}2$，$F_1''=\\varphi''+1\\ge0$，$F_1$ 的图形在 $[0,1]$ 上是凹的（曲线位于连接两端点的弦的下方），而 $F_1(0)=F_1(1)=0$，故 $F_1(x)\\le0$，即 $\\varphi(x)\\le\\frac{x(1-x)}2$。",
     "令 $F_2(x)=\\varphi(x)+\\frac{x(1-x)}2$，$F_2''=\\varphi''-1\\le0$，$F_2$ 的图形是凸的（曲线位于弦的上方），端点为 0，故 $F_2(x)\\ge0$，即 $\\varphi(x)\\ge-\\frac{x(1-x)}2$。",
     "合并得 $|f(x)-f(0)(1-x)-f(1)x|\\le\\frac{x(1-x)}2$，$x\\in(0,1)$。（说明：此证明未用到 $f'(0)=f'(1)$，不影响结论。）",
     "(2) $\\int_0^1\\varphi(x)\\mathrm dx=\\int_0^1f(x)\\mathrm dx-\\frac{f(0)}2-\\frac{f(1)}2$。",
     "于是 $\\left|\\int_0^1f(x)\\mathrm dx-\\frac{f(0)+f(1)}2\\right|\\le\\int_0^1|\\varphi(x)|\\mathrm dx\\le\\int_0^1\\frac{x(1-x)}2\\mathrm dx=\\frac1{12}$。"
    ],
    "keyPoints": [
     "辅助函数",
     "凸函数与弦的关系",
     "积分不等式"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2024-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "线性方程组同解与二次型正交变换",
    "type": "analysis",
    "question": "设矩阵 $\\boldsymbol{A}=\\begin{pmatrix}0&1&a\\\\1&0&1\\end{pmatrix}$，$\\boldsymbol{B}=\\begin{pmatrix}1&1\\\\1&1\\\\b&2\\end{pmatrix}$，二次型 $f(x_1,x_2,x_3)=\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{A}\\boldsymbol{x}$. 已知方程组 $\\boldsymbol{Ax}=\\boldsymbol{0}$ 的解均是 $\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{x}=\\boldsymbol{0}$ 的解，但这两个方程组不同解.\n\n（1）求 $a,b$ 的值；\n\n（2）求正交变换 $\\boldsymbol{x}=\\boldsymbol{Qy}$ 将 $f(x_1,x_2,x_3)$ 化为标准形.",
    "correctAnswer": "(1) $a=1,\\ b=2$；(2) $Q=\\begin{pmatrix}-\\frac1{\\sqrt2}&-\\frac1{\\sqrt3}&\\frac1{\\sqrt6}\\\\\\frac1{\\sqrt2}&-\\frac1{\\sqrt3}&\\frac1{\\sqrt6}\\\\0&\\frac1{\\sqrt3}&\\frac2{\\sqrt6}\\end{pmatrix}$，$x=Qy$ 下 $f=6y_3^2$",
    "explanation": "(1) $Ax=0$ 的基础解系只有一个向量，把它代入 $B^{\\mathrm T}x=0$ 求出 $a,b$；(2) 计算 $BA$（此时对称），求特征值与正交特征向量。",
    "steps": [
     "(1) $r(A)=2$，$Ax=0$ 的通解为 $k(-1,-a,1)^{\\mathrm T}$。它满足 $B^{\\mathrm T}x=0$：$B^{\\mathrm T}=\\begin{pmatrix}1&1&b\\\\1&1&2\\end{pmatrix}$，代入得 $-1-a+b=0$，$-1-a+2=0$，所以 $a=1,\\ b=2$。",
     "此时 $r(B^{\\mathrm T})=1$，$B^{\\mathrm T}x=0$ 的解空间是 2 维，与 $Ax=0$ 不同解，符合题意。",
     "(2) $BA=\\begin{pmatrix}1&1\\\\1&1\\\\2&2\\end{pmatrix}\\begin{pmatrix}0&1&1\\\\1&0&1\\end{pmatrix}=\\begin{pmatrix}1&1&2\\\\1&1&2\\\\2&2&4\\end{pmatrix}$，对称，秩 1，迹 6，特征值 $0,0,6$。",
     "$\\lambda=6$：$\\xi_3=(1,1,2)^{\\mathrm T}$；$\\lambda=0$：$x_1+x_2+2x_3=0$，取正交的 $\\xi_1=(-1,1,0)^{\\mathrm T}$、$\\xi_2=(-1,-1,1)^{\\mathrm T}$。",
     "单位化得 $Q=\\begin{pmatrix}-\\frac1{\\sqrt2}&-\\frac1{\\sqrt3}&\\frac1{\\sqrt6}\\\\\\frac1{\\sqrt2}&-\\frac1{\\sqrt3}&\\frac1{\\sqrt6}\\\\0&\\frac1{\\sqrt3}&\\frac2{\\sqrt6}\\end{pmatrix}$，令 $x=Qy$，$f=x^{\\mathrm T}BAx=6y_3^2$。"
    ],
    "keyPoints": [
     "齐次方程组的解集包含关系",
     "实对称矩阵正交对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2023",
  "year": 2023,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2023 全国统考",
  "title": "2023 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2023 年数二全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2023年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2023年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/HEAD/数学二/历年真题/2023/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/HEAD/数学二/历年真题/2023/答案与解析.md"
  ],
  "questions": [
   {
    "id": "m2-2023-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "渐近线",
    "type": "choice",
    "question": "曲线 $y = x\\ln\\left(\\mathrm{e} + \\dfrac{1}{x-1}\\right)$ 的斜渐近线方程为（　　）",
    "options": [
     "A. $y = x + \\mathrm{e}$",
     "B. $y = x + \\dfrac{1}{\\mathrm{e}}$",
     "C. $y = x$",
     "D. $y = x - \\dfrac{1}{\\mathrm{e}}$"
    ],
    "correctAnswer": "B",
    "explanation": "斜率 $k=\\lim\\limits_{x\\to\\infty}\\frac yx=\\ln\\mathrm e=1$。截距 $b=\\lim(y-x)=\\lim x\\ln\\left(1+\\frac{1}{\\mathrm e(x-1)}\\right)=\\lim\\frac{x}{\\mathrm e(x-1)}=\\frac1{\\mathrm e}$，正、负无穷两侧相同，故斜渐近线为 $y=x+\\frac1{\\mathrm e}$。",
    "keyPoints": [
     "斜渐近线 $k,b$ 的求法",
     "$\\ln(1+u)\\sim u$"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "原函数与分段函数",
    "type": "choice",
    "question": "函数 $f(x) = \\begin{cases} \\dfrac{1}{\\sqrt{1+x^2}}, & x \\leqslant 0 \\\\ (x+1)\\cos x, & x > 0 \\end{cases}$ 的一个原函数为（　　）",
    "options": [
     "A. $F(x) = \\begin{cases} \\ln\\left(\\sqrt{1+x^2} - x\\right), & x \\leqslant 0 \\\\ (x+1)\\cos x - \\sin x, & x > 0 \\end{cases}$",
     "B. $F(x) = \\begin{cases} \\ln\\left(\\sqrt{1+x^2} - x\\right) + 1, & x \\leqslant 0 \\\\ (x+1)\\cos x - \\sin x, & x > 0 \\end{cases}$",
     "C. $F(x) = \\begin{cases} \\ln\\left(\\sqrt{1+x^2} + x\\right), & x \\leqslant 0 \\\\ (x+1)\\sin x + \\cos x, & x > 0 \\end{cases}$",
     "D. $F(x) = \\begin{cases} \\ln\\left(\\sqrt{1+x^2} + x\\right) + 1, & x \\leqslant 0 \\\\ (x+1)\\sin x + \\cos x, & x > 0 \\end{cases}$"
    ],
    "correctAnswer": "D",
    "explanation": "原函数必须在 $x=0$ 处连续且各段导数正确。$\\left[\\ln(x+\\sqrt{1+x^2})\\right]'=\\frac1{\\sqrt{1+x^2}}$，而 $\\ln(\\sqrt{1+x^2}-x)$ 的导数是 $-\\frac1{\\sqrt{1+x^2}}$，排除 A、B；$\\left[(x+1)\\sin x+\\cos x\\right]'=(x+1)\\cos x$。左段在 0 处取值需等于右段极限 $1$，所以左段要加常数 1，选 D（C 在 0 处不连续）。",
    "keyPoints": [
     "原函数的连续性",
     "分段函数求原函数"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "数列极限与无穷小比较",
    "type": "choice",
    "question": "已知 $\\{x_n\\}$，$\\{y_n\\}$ 满足：$x_1 = y_1 = \\dfrac{1}{2}$，$x_{n+1} = \\sin x_n$，$y_{n+1} = y_n^2$（$n = 1, 2, \\cdots$），则当 $n \\to \\infty$ 时，（　　）",
    "options": [
     "A. $x_n$ 是 $y_n$ 的高阶无穷小",
     "B. $y_n$ 是 $x_n$ 的高阶无穷小",
     "C. $x_n$ 与 $y_n$ 是等价无穷小",
     "D. $x_n$ 与 $y_n$ 是同阶但不等价的无穷小"
    ],
    "correctAnswer": "B",
    "explanation": "$y_n=\\left(\\frac12\\right)^{2^{n-1}}$，每步指数翻倍，趋于 0 极快。$x_n$ 单调减且 $0<x_n\\le\\frac12$，利用 $\\sin x\\ge\\frac2\\pi x$（$0\\le x\\le\\frac\\pi2$）得 $x_{n+1}\\ge\\frac2\\pi x_n$，故 $x_n\\ge\\frac12\\left(\\frac2\\pi\\right)^{n-1}$。于是 $0<\\frac{y_n}{x_n}\\le2\\left(\\frac\\pi2\\right)^{n-1}2^{-2^{n-1}}\\to0$，$y_n$ 是 $x_n$ 的高阶无穷小。",
    "keyPoints": [
     "递推数列的单调有界",
     "无穷小阶的比较"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二阶常系数齐次线性微分方程",
    "type": "choice",
    "question": "若微分方程 $y'' + ay' + by = 0$ 的解在 $(-\\infty, +\\infty)$ 上有界，则（　　）",
    "options": [
     "A. $a < 0,\\, b > 0$",
     "B. $a > 0,\\, b > 0$",
     "C. $a = 0,\\, b > 0$",
     "D. $a = 0,\\, b < 0$"
    ],
    "correctAnswer": "C",
    "explanation": "若特征根有非零实部，相应解 $\\mathrm e^{rx}$ 在正或负无穷一侧无界；有重根或零根也会出现 $x$、常数以外的无界项。要所有解在整条实轴上有界，特征根必须是一对纯虚根 $\\pm\\mathrm i\\sqrt b$，即 $a=0,\\ b>0$，此时解为 $C_1\\cos\\sqrt bx+C_2\\sin\\sqrt bx$。",
    "keyPoints": [
     "特征根与解的形式",
     "解的有界性"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程求导与分段函数可导性",
    "type": "choice",
    "question": "设函数 $y = f(x)$ 由 $\\begin{cases} x = 2t + |t| \\\\ y = |t|\\sin t \\end{cases}$ 确定，则（　　）",
    "options": [
     "A. $f(x)$ 连续，$f'(0)$ 不存在",
     "B. $f'(0)$ 存在，$f'(x)$ 在 $x = 0$ 处不连续",
     "C. $f'(x)$ 连续，$f''(0)$ 不存在",
     "D. $f''(0)$ 存在，$f''(x)$ 在 $x = 0$ 处不连续"
    ],
    "correctAnswer": "C",
    "explanation": "消去参数：$t\\ge0$ 时 $x=3t$，$f(x)=\\frac x3\\sin\\frac x3$；$t<0$ 时 $x=t$，$f(x)=-x\\sin x$。两侧 $f'(0)=0$；$x>0$ 时 $f'=\\frac13\\sin\\frac x3+\\frac x9\\cos\\frac x3\\to0$，$x<0$ 时 $f'=-\\sin x-x\\cos x\\to0$，故 $f'$ 连续。但 $f''_+(0)=\\lim\\frac{f'(x)}{x}=\\frac19+\\frac19=\\frac29$，$f''_-(0)=\\lim\\frac{-\\sin x-x\\cos x}{x}=-2$，不相等，$f''(0)$ 不存在。",
    "keyPoints": [
     "参数方程化显式",
     "分段函数在分界点的导数"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分与一元函数最值",
    "type": "choice",
    "question": "若函数 $f(\\alpha) = \\int_{2}^{+\\infty}\\frac{1}{x(\\ln x)^{\\alpha+1}}\\,\\mathrm{d}x$ 在 $\\alpha = \\alpha_0$ 处取得最小值，则 $\\alpha_0 =$（　　）",
    "options": [
     "A. $-\\dfrac{1}{\\ln(\\ln 2)}$",
     "B. $-\\ln(\\ln 2)$",
     "C. $\\dfrac{1}{\\ln 2}$",
     "D. $\\ln 2$"
    ],
    "correctAnswer": "A",
    "explanation": "令 $u=\\ln x$，$f(\\alpha)=\\int_{\\ln2}^{+\\infty}u^{-\\alpha-1}\\mathrm du$，仅当 $\\alpha>0$ 收敛，且 $f(\\alpha)=\\frac{(\\ln2)^{-\\alpha}}{\\alpha}$。取对数 $\\ln f=-\\alpha\\ln\\ln2-\\ln\\alpha$，求导得 $-\\ln\\ln2-\\frac1\\alpha=0$，$\\alpha_0=-\\frac{1}{\\ln(\\ln2)}$（$\\ln\\ln2<0$，故 $\\alpha_0>0$），且该点左减右增，为最小值点。",
    "keyPoints": [
     "反常积分计算",
     "对数求导求最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "极值与拐点",
    "type": "choice",
    "question": "设函数 $f(x) = (x^2 + a)\\mathrm{e}^x$，若 $f(x)$ 没有极值点，但曲线 $y = f(x)$ 有拐点，则 $a$ 的取值范围是（　　）",
    "options": [
     "A. $[0, 1)$",
     "B. $[1, +\\infty)$",
     "C. $[1, 2)$",
     "D. $[2, +\\infty)$"
    ],
    "correctAnswer": "C",
    "explanation": "$f'(x)=(x^2+2x+a)\\mathrm e^x$，无极值点要求 $f'$ 不变号，即 $\\Delta=4-4a\\le0$，$a\\ge1$（$a=1$ 时 $(x+1)^2$ 不变号）。$f''(x)=(x^2+4x+a+2)\\mathrm e^x$，有拐点要求 $f''$ 变号，即 $16-4(a+2)>0$，$a<2$。综合得 $1\\le a<2$。",
    "keyPoints": [
     "极值的必要条件与变号",
     "拐点的判定"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "伴随矩阵与分块矩阵的逆",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$，$\\boldsymbol{B}$ 为 $n$ 阶可逆矩阵，$\\boldsymbol{E}$ 为 $n$ 阶单位矩阵，$\\boldsymbol{M}^*$ 为矩阵 $\\boldsymbol{M}$ 的伴随矩阵，则 $\\begin{pmatrix} \\boldsymbol{A} & \\boldsymbol{E} \\\\ \\boldsymbol{O} & \\boldsymbol{B} \\end{pmatrix}^* =$（　　）",
    "options": [
     "A. $\\begin{pmatrix} |\\boldsymbol{A}|\\boldsymbol{B}^* & -\\boldsymbol{B}^*\\boldsymbol{A}^* \\\\ \\boldsymbol{O} & |\\boldsymbol{B}|\\boldsymbol{A}^* \\end{pmatrix}$",
     "B. $\\begin{pmatrix} |\\boldsymbol{A}|\\boldsymbol{B}^* & -\\boldsymbol{A}^*\\boldsymbol{B}^* \\\\ \\boldsymbol{O} & |\\boldsymbol{B}|\\boldsymbol{A}^* \\end{pmatrix}$",
     "C. $\\begin{pmatrix} |\\boldsymbol{B}|\\boldsymbol{A}^* & -\\boldsymbol{B}^*\\boldsymbol{A}^* \\\\ \\boldsymbol{O} & |\\boldsymbol{A}|\\boldsymbol{B}^* \\end{pmatrix}$",
     "D. $\\begin{pmatrix} |\\boldsymbol{B}|\\boldsymbol{A}^* & -\\boldsymbol{A}^*\\boldsymbol{B}^* \\\\ \\boldsymbol{O} & |\\boldsymbol{A}|\\boldsymbol{B}^* \\end{pmatrix}$"
    ],
    "correctAnswer": "D",
    "explanation": "记 $M=\\begin{pmatrix}A&E\\\\O&B\\end{pmatrix}$，$|M|=|A||B|\\ne0$，$M^{-1}=\\begin{pmatrix}A^{-1}&-A^{-1}B^{-1}\\\\O&B^{-1}\\end{pmatrix}$。于是 $M^*=|A||B|M^{-1}$，左上块 $|B|\\cdot|A|A^{-1}=|B|A^*$，右上块 $-(|A|A^{-1})(|B|B^{-1})=-A^*B^*$，右下块 $|A|B^*$，对应 D。",
    "keyPoints": [
     "$M^*=|M|M^{-1}$",
     "分块上三角矩阵求逆"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2023-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的规范形",
    "type": "choice",
    "question": "二次型 $f(x_1, x_2, x_3) = (x_1 + x_2)^2 + (x_1 + x_3)^2 - 4(x_2 - x_3)^2$ 的规范形为（　　）",
    "options": [
     "A. $y_1^2 + y_2^2$",
     "B. $y_1^2 - y_2^2$",
     "C. $y_1^2 + y_2^2 - 4y_3^2$",
     "D. $y_1^2 + y_2^2 - y_3^2$"
    ],
    "correctAnswer": "B",
    "explanation": "不能直接把三个括号当新变量（变换不可逆）。展开得 $f=2x_1^2-3x_2^2-3x_3^2+2x_1x_2+2x_1x_3+8x_2x_3$，矩阵 $\\begin{pmatrix}2&1&1\\\\1&-3&4\\\\1&4&-3\\end{pmatrix}$ 的特征值为 $3,-7,0$，正、负惯性指数各为 1，规范形为 $y_1^2-y_2^2$。",
    "keyPoints": [
     "规范形与惯性指数",
     "可逆线性变换的陷阱"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2023-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的线性表示（公共向量）",
    "type": "choice",
    "question": "已知向量 $\\boldsymbol{\\alpha}_1 = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$，$\\boldsymbol{\\alpha}_2 = \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix}$，$\\boldsymbol{\\beta}_1 = \\begin{pmatrix} 2 \\\\ 5 \\\\ 9 \\end{pmatrix}$，$\\boldsymbol{\\beta}_2 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$。若 $\\boldsymbol{\\gamma}$ 既可由 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2$ 线性表示，也可由 $\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2$ 线性表示，则 $\\boldsymbol{\\gamma} =$（　　）",
    "options": [
     "A. $k\\begin{pmatrix} 3 \\\\ 3 \\\\ 4 \\end{pmatrix},\\, k \\in \\boldsymbol{R}$",
     "B. $k\\begin{pmatrix} 3 \\\\ 5 \\\\ 10 \\end{pmatrix},\\, k \\in \\boldsymbol{R}$",
     "C. $k\\begin{pmatrix} -1 \\\\ 1 \\\\ 2 \\end{pmatrix},\\, k \\in \\boldsymbol{R}$",
     "D. $k\\begin{pmatrix} 1 \\\\ 5 \\\\ 8 \\end{pmatrix},\\, k \\in \\boldsymbol{R}$"
    ],
    "correctAnswer": "D",
    "explanation": "设 $\\gamma=k_1\\alpha_1+k_2\\alpha_2=l_1\\beta_1+l_2\\beta_2$，解齐次方程组 $(\\alpha_1,\\alpha_2,-\\beta_1,-\\beta_2)\\boldsymbol{k}=0$，得基础解系 $(k_1,k_2,l_1,l_2)=c(-3,1,-1,1)$。于是 $\\gamma=c(-3\\alpha_1+\\alpha_2)=c(-1,-5,-8)^{\\mathrm T}$，即 $\\gamma=k(1,5,8)^{\\mathrm T}$。",
    "keyPoints": [
     "齐次线性方程组的基础解系",
     "两向量组生成子空间的交"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2023-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "等价无穷小与泰勒公式",
    "type": "blank",
    "question": "当 $x \\to 0$ 时，函数 $f(x) = ax + bx^2 + \\ln(1+x)$ 与 $g(x) = \\mathrm{e}^{x^2} - \\cos x$ 是等价无穷小，则 $ab =$______。",
    "correctAnswer": "$-2$",
    "explanation": "展开：$f=ax+bx^2+x-\\frac{x^2}2+o(x^2)=(a+1)x+\\left(b-\\frac12\\right)x^2+o(x^2)$；$g=\\left(1+x^2\\right)-\\left(1-\\frac{x^2}2\\right)+o(x^2)=\\frac32x^2+o(x^2)$。等价要求 $a+1=0$，$b-\\frac12=\\frac32$，得 $a=-1,\\ b=2$，$ab=-2$。",
    "keyPoints": [
     "泰勒展开",
     "等价无穷小的系数比较"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "弧长",
    "type": "blank",
    "question": "曲线 $y = \\int_{-\\sqrt{3}}^{x}\\sqrt{3-t^2}\\,\\mathrm{d}t$ 的弧长为______。",
    "correctAnswer": "$\\sqrt3+\\dfrac{4\\pi}{3}$",
    "explanation": "被积函数 $\\sqrt{3-t^2}$ 要求 $x\\in[-\\sqrt3,\\sqrt3]$。$y'=\\sqrt{3-x^2}$，弧长 $s=\\int_{-\\sqrt3}^{\\sqrt3}\\sqrt{4-x^2}\\,\\mathrm dx$，它是半径 2 的圆在 $|x|\\le\\sqrt3$ 内的上半部分面积：两个以原点为顶点、圆心角 $\\frac{2\\pi}{3}$ 合计的扇形面积 $\\frac{4\\pi}{3}$，加上两个直角三角形面积 $\\sqrt3$。",
    "keyPoints": [
     "弧长公式",
     "定积分的几何意义"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数的二阶偏导数",
    "type": "blank",
    "question": "设函数 $z = z(x,y)$ 由 $\\mathrm{e}^z + xz = 2x - y$ 确定，则 $\\left.\\dfrac{\\partial^2 z}{\\partial x^2}\\right|_{(1,1)} =$______。",
    "correctAnswer": "$-\\dfrac32$",
    "explanation": "$(1,1)$ 处 $\\mathrm e^z+z=1$，得 $z=0$。对 $x$ 求偏导：$\\mathrm e^zz_x+z+xz_x=2$，代入得 $z_x=1$。再对 $x$ 求偏导：$\\mathrm e^zz_x^2+\\mathrm e^zz_{xx}+2z_x+xz_{xx}=0$，代入得 $1+z_{xx}+2+z_{xx}=0$，$z_{xx}=-\\frac32$。",
    "keyPoints": [
     "隐函数求偏导"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数求导与法线",
    "type": "blank",
    "question": "曲线 $3x^3 = y^5 + 2y^3$ 在 $x = 1$ 对应点处的法线斜率为______。",
    "correctAnswer": "$-\\dfrac{11}{9}$",
    "explanation": "$x=1$ 时 $y^5+2y^3=3$，单调性给出唯一实根 $y=1$。两边对 $x$ 求导：$9x^2=(5y^4+6y^2)y'$，得 $y'(1)=\\frac9{11}$，法线斜率为 $-\\frac{11}9$。",
    "keyPoints": [
     "隐函数求导",
     "法线斜率"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的性质与换元",
    "type": "blank",
    "question": "设连续函数 $f(x)$ 满足：$f(x+2) - f(x) = x$，$\\int_{0}^{2}f(x)\\,\\mathrm{d}x = 0$，则 $\\int_{1}^{3}f(x)\\,\\mathrm{d}x =$______。",
    "correctAnswer": "$\\dfrac12$",
    "explanation": "把 $[1,3]$ 拆成 $[1,2]$ 与 $[2,3]$，后者令 $x=t+2$：$\\int_2^3f(x)\\mathrm dx=\\int_0^1f(t+2)\\mathrm dt=\\int_0^1[f(t)+t]\\mathrm dt$。于是 $\\int_1^3f=\\int_1^2f+\\int_0^1f+\\frac12=\\int_0^2f+\\frac12=\\frac12$。",
    "keyPoints": [
     "定积分换元",
     "区间可加性"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "线性方程组有解与行列式",
    "type": "blank",
    "question": "已知线性方程组 $\\begin{cases} ax_1 + x_3 = 1 \\\\ x_1 + ax_2 + x_3 = 0 \\\\ x_1 + 2x_2 + ax_3 = 0 \\\\ ax_1 + bx_2 = 2 \\end{cases}$ 有解，其中 $a, b$ 为常数。若 $\\begin{vmatrix} a & 0 & 1 \\\\ 1 & a & 1 \\\\ 1 & 2 & a \\end{vmatrix} = 4$，则 $\\begin{vmatrix} 1 & a & 1 \\\\ 1 & 2 & a \\\\ a & b & 0 \\end{vmatrix} =$______。",
    "correctAnswer": "$8$",
    "explanation": "4 个方程 3 个未知数且有解，则增广矩阵（4 阶）秩 $\\le3$，其行列式为 0。按最后一列展开：$\\begin{vmatrix}a&0&1&1\\\\1&a&1&0\\\\1&2&a&0\\\\a&b&0&2\\end{vmatrix}=-\\begin{vmatrix}1&a&1\\\\1&2&a\\\\a&b&0\\end{vmatrix}+2\\begin{vmatrix}a&0&1\\\\1&a&1\\\\1&2&a\\end{vmatrix}=0$。已知后者为 4，故所求行列式 $=8$。",
    "keyPoints": [
     "非齐次方程组有解的判定",
     "行列式按列展开"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2023-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性微分方程的几何应用与最值",
    "type": "analysis",
    "question": "设曲线 $L: y = y(x)\\ (x > \\mathrm{e})$ 经过点 $(\\mathrm{e}^2, 0)$，$L$ 上任一点 $P(x, y)$ 到 $y$ 轴的距离等于该点处的切线在 $y$ 轴上的截距。\n\n（1）求 $y(x)$；\n\n（2）在 $L$ 上求一点，使该点处的切线与两坐标轴所围三角形的面积最小，并求此最小面积。",
    "correctAnswer": "(1) $y=x(2-\\ln x)$；(2) 切点 $\\left(\\mathrm e^{3/2},\\tfrac12\\mathrm e^{3/2}\\right)$，最小面积 $\\mathrm e^3$",
    "explanation": "由“切线的 $y$ 截距等于横坐标”列出一阶线性方程；再写出切线两个截距，把三角形面积表示成 $x$ 的一元函数求最小值。",
    "steps": [
     "(1) 点 $(x,y)$ 处切线 $Y-y=y'(X-x)$，令 $X=0$ 得 $y$ 轴截距 $y-xy'$。点到 $y$ 轴距离为 $x$（$x>\\mathrm e>0$），故 $y-xy'=x$，即 $y'-\\frac yx=-1$。",
     "$\\left(\\frac yx\\right)'=\\frac{xy'-y}{x^2}=-\\frac1x$，积分得 $\\frac yx=C-\\ln x$。由 $y(\\mathrm e^2)=0$ 得 $C=2$，所以 $y=x(2-\\ln x)$。",
     "(2) $y'=1-\\ln x$。切线的 $y$ 截距为 $x$；令 $Y=0$，$x$ 截距 $X_0=x-\\frac{y}{y'}=x-\\frac{x(2-\\ln x)}{1-\\ln x}=\\frac{x}{\\ln x-1}>0$。",
     "面积 $S(x)=\\frac12\\cdot x\\cdot\\frac{x}{\\ln x-1}=\\frac{x^2}{2(\\ln x-1)}$，$x>\\mathrm e$。",
     "$S'(x)=\\frac{x(2\\ln x-3)}{2(\\ln x-1)^2}$，$x<\\mathrm e^{3/2}$ 时为负，$x>\\mathrm e^{3/2}$ 时为正，故 $x=\\mathrm e^{3/2}$ 为最小值点。",
     "此时 $y=\\mathrm e^{3/2}\\left(2-\\frac32\\right)=\\frac12\\mathrm e^{3/2}$，$S_{\\min}=\\frac{\\mathrm e^3}{2\\cdot\\frac12}=\\mathrm e^3$。"
    ],
    "keyPoints": [
     "切线截距",
     "一阶线性微分方程",
     "一元函数最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二元函数的极值",
    "type": "analysis",
    "question": "求函数 $f(x,y) = x\\mathrm{e}^{\\cos y} + \\dfrac{x^2}{2}$ 的极值。",
    "correctAnswer": "在点 $(-\\mathrm e,2k\\pi)$（$k\\in\\mathbb Z$）取极小值 $-\\dfrac{\\mathrm e^2}{2}$，无极大值",
    "explanation": "求驻点后用 $AC-B^2$ 判别。注意 $\\cos y$ 的周期性，驻点有无穷多个，需按 $y=2k\\pi$ 与 $y=(2k+1)\\pi$ 两类讨论。",
    "steps": [
     "$f_x=\\mathrm e^{\\cos y}+x$，$f_y=-x\\mathrm e^{\\cos y}\\sin y$。由 $f_x=0$ 得 $x=-\\mathrm e^{\\cos y}\\ne0$，于是 $f_y=0$ 推出 $\\sin y=0$，$y=k\\pi$。",
     "$k$ 为偶数时 $\\cos y=1$，驻点 $(-\\mathrm e,2m\\pi)$；$k$ 为奇数时 $\\cos y=-1$，驻点 $\\left(-\\mathrm e^{-1},(2m+1)\\pi\\right)$。",
     "二阶偏导：$A=f_{xx}=1$，$B=f_{xy}=-\\mathrm e^{\\cos y}\\sin y$，$C=f_{yy}=x\\mathrm e^{\\cos y}(\\sin^2y-\\cos y)$。驻点处 $B=0$。",
     "在 $(-\\mathrm e,2m\\pi)$：$C=-\\mathrm e\\cdot\\mathrm e\\cdot(-1)=\\mathrm e^2$，$AC-B^2=\\mathrm e^2>0$，$A>0$，为极小值点，$f=-\\mathrm e\\cdot\\mathrm e+\\frac{\\mathrm e^2}{2}=-\\frac{\\mathrm e^2}2$。",
     "在 $\\left(-\\mathrm e^{-1},(2m+1)\\pi\\right)$：$C=-\\mathrm e^{-1}\\cdot\\mathrm e^{-1}\\cdot1=-\\mathrm e^{-2}$，$AC-B^2<0$，不是极值点。",
     "结论：极小值 $-\\frac{\\mathrm e^2}{2}$，在 $(-\\mathrm e,2m\\pi)$ 处取得，无极大值。"
    ],
    "keyPoints": [
     "二元函数极值的必要条件",
     "二阶充分条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的几何应用（面积与旋转体体积）",
    "type": "analysis",
    "question": "已知平面区域 $D = \\left\\{(x,y) \\mid 0 \\leqslant y \\leqslant \\dfrac{1}{x\\sqrt{1+x^2}},\\, x \\geqslant 1\\right\\}$。\n\n（1）求 $D$ 的面积；\n\n（2）求 $D$ 绕 $x$ 轴旋转所成旋转体的体积。",
    "correctAnswer": "(1) $\\ln(1+\\sqrt2)$；(2) $\\pi-\\dfrac{\\pi^2}{4}$",
    "explanation": "面积用三角换元 $x=\\tan t$；体积用部分分式拆项，均为无穷区间上的反常积分。",
    "steps": [
     "(1) $S=\\int_1^{+\\infty}\\frac{\\mathrm dx}{x\\sqrt{1+x^2}}$，令 $x=\\tan t$，$\\mathrm dx=\\sec^2t\\,\\mathrm dt$，$\\sqrt{1+x^2}=\\sec t$：$S=\\int_{\\pi/4}^{\\pi/2}\\frac{\\sec t}{\\tan t}\\mathrm dt=\\int_{\\pi/4}^{\\pi/2}\\csc t\\,\\mathrm dt$。",
     "$\\int\\csc t\\,\\mathrm dt=\\ln|\\csc t-\\cot t|$，故 $S=\\ln1-\\ln(\\sqrt2-1)=\\ln(\\sqrt2+1)$。",
     "(2) $V=\\pi\\int_1^{+\\infty}\\frac{\\mathrm dx}{x^2(1+x^2)}=\\pi\\int_1^{+\\infty}\\left(\\frac1{x^2}-\\frac1{1+x^2}\\right)\\mathrm dx$。",
     "$=\\pi\\left[-\\frac1x-\\arctan x\\right]_1^{+\\infty}=\\pi\\left(-\\frac\\pi2+1+\\frac\\pi4\\right)=\\pi-\\frac{\\pi^2}4$。"
    ],
    "keyPoints": [
     "无穷区间反常积分",
     "旋转体体积 $V=\\pi\\int y^2\\mathrm dx$"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标）",
    "type": "analysis",
    "question": "设平面有界区域 $D$ 位于第一象限，由曲线 $x^2 + y^2 - xy = 1$，$x^2 + y^2 - xy = 2$ 与直线 $y = \\sqrt{3}x$，$y = 0$ 围成，计算 $\\iint_D \\frac{1}{3x^2 + y^2}\\,\\mathrm{d}x\\mathrm{d}y$",
    "correctAnswer": "$\\dfrac{\\sqrt3\\pi\\ln2}{24}$（即 $\\dfrac{\\pi\\ln2}{8\\sqrt3}$）",
    "explanation": "在极坐标下边界曲线化为 $r^2(1-\\sin\\theta\\cos\\theta)=1,2$，被积函数为 $\\frac{1}{r^2(3\\cos^2\\theta+\\sin^2\\theta)}$，对 $r$ 积分得到常数 $\\frac12\\ln2$，剩下对 $\\theta$ 的积分用 $\\tan\\theta$ 换元。",
    "steps": [
     "极坐标 $x=r\\cos\\theta,\\ y=r\\sin\\theta$。区域：$0\\le\\theta\\le\\frac\\pi3$，$\\frac{1}{\\sqrt{1-\\sin\\theta\\cos\\theta}}\\le r\\le\\frac{\\sqrt2}{\\sqrt{1-\\sin\\theta\\cos\\theta}}$。",
     "$I=\\int_0^{\\pi/3}\\frac{\\mathrm d\\theta}{3\\cos^2\\theta+\\sin^2\\theta}\\int_{r_1}^{r_2}\\frac{r\\,\\mathrm dr}{r^2}=\\int_0^{\\pi/3}\\frac{\\ln(r_2/r_1)}{3\\cos^2\\theta+\\sin^2\\theta}\\mathrm d\\theta$，而 $r_2/r_1=\\sqrt2$，$\\ln\\sqrt2=\\frac12\\ln2$。",
     "$\\int_0^{\\pi/3}\\frac{\\mathrm d\\theta}{3\\cos^2\\theta+\\sin^2\\theta}=\\int_0^{\\pi/3}\\frac{\\sec^2\\theta\\,\\mathrm d\\theta}{3+\\tan^2\\theta}=\\frac1{\\sqrt3}\\arctan\\frac{\\tan\\theta}{\\sqrt3}\\Big|_0^{\\pi/3}=\\frac1{\\sqrt3}\\cdot\\frac\\pi4$。",
     "$I=\\frac{\\ln2}{2}\\cdot\\frac{\\pi}{4\\sqrt3}=\\frac{\\pi\\ln2}{8\\sqrt3}=\\frac{\\sqrt3\\pi\\ln2}{24}$。"
    ],
    "keyPoints": [
     "极坐标下的二重积分",
     "三角有理式积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "泰勒公式与中值定理（证明）",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在 $[-a, a]$ 上具有 2 阶连续导数，证明：\n\n（1）若 $f(0) = 0$，则存在 $\\xi \\in (-a, a)$，使得 $f''(\\xi) = \\frac{1}{a^2}[f(a) + f(-a)]$\n\n（2）若 $f(x)$ 在 $(-a, a)$ 内取得极值，则存在 $\\eta \\in (-a, a)$，使得 $|f''(\\eta)| \\geqslant \\frac{1}{2a^2}|f(a) - f(-a)|$",
    "correctAnswer": "两问结论均成立，证明见步骤",
    "explanation": "(1) 在 0 点作二阶泰勒展开，两式相加消去一次项，再用 $f''$ 的介值性；(2) 在极值点 $x_0$（$f'(x_0)=0$）处展开到 $\\pm a$，相减后放缩。",
    "steps": [
     "(1) 由泰勒公式，存在 $\\xi_1\\in(0,a)$、$\\xi_2\\in(-a,0)$：$f(a)=f(0)+f'(0)a+\\frac{f''(\\xi_1)}2a^2$，$f(-a)=f(0)-f'(0)a+\\frac{f''(\\xi_2)}2a^2$。",
     "相加并用 $f(0)=0$：$f(a)+f(-a)=\\frac{a^2}2\\big[f''(\\xi_1)+f''(\\xi_2)\\big]$，即 $\\frac{f(a)+f(-a)}{a^2}=\\frac{f''(\\xi_1)+f''(\\xi_2)}{2}$。",
     "$f''$ 连续，$\\frac{f''(\\xi_1)+f''(\\xi_2)}2$ 介于 $f''(\\xi_1),f''(\\xi_2)$ 之间，由介值定理存在 $\\xi$（在 $\\xi_1,\\xi_2$ 之间，属于 $(-a,a)$）使 $f''(\\xi)=\\frac1{a^2}[f(a)+f(-a)]$。",
     "(2) 设 $f$ 在 $x_0\\in(-a,a)$ 取极值，由费马定理 $f'(x_0)=0$。在 $x_0$ 处展开：$f(a)=f(x_0)+\\frac{f''(\\eta_1)}2(a-x_0)^2$，$f(-a)=f(x_0)+\\frac{f''(\\eta_2)}2(a+x_0)^2$，$\\eta_1,\\eta_2\\in(-a,a)$。",
     "相减取绝对值，记 $|f''(\\eta)|=\\max\\{|f''(\\eta_1)|,|f''(\\eta_2)|\\}$（$\\eta$ 取 $\\eta_1,\\eta_2$ 中对应者）：$|f(a)-f(-a)|\\le\\frac{|f''(\\eta)|}{2}\\big[(a-x_0)^2+(a+x_0)^2\\big]$。",
     "而 $(a-x_0)^2+(a+x_0)^2=2a^2+2x_0^2<4a^2$，故 $|f(a)-f(-a)|\\le2a^2|f''(\\eta)|$，即 $|f''(\\eta)|\\ge\\frac1{2a^2}|f(a)-f(-a)|$。"
    ],
    "keyPoints": [
     "泰勒公式",
     "介值定理",
     "费马定理",
     "不等式放缩"
    ],
    "difficulty": "困难",
    "tags": [
     "2023真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2023-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的相似对角化",
    "type": "analysis",
    "question": "设矩阵 $\\boldsymbol{A}$ 满足：对任意 $x_1, x_2, x_3$ 均有 $\\boldsymbol{A}\\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix} = \\begin{pmatrix} x_1 + x_2 + x_3 \\\\ 2x_1 - x_2 + x_3 \\\\ x_2 - x_3 \\end{pmatrix}$。\n\n（1）求 $\\boldsymbol{A}$；\n\n（2）求可逆矩阵 $\\boldsymbol{P}$ 与对角矩阵 $\\boldsymbol{\\Lambda}$，使得 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P} = \\boldsymbol{\\Lambda}$。",
    "correctAnswer": "(1) $A=\\begin{pmatrix}1&1&1\\\\2&-1&1\\\\0&1&-1\\end{pmatrix}$；(2) $P=\\begin{pmatrix}4&-1&0\\\\3&0&-1\\\\1&2&1\\end{pmatrix}$，$\\Lambda=\\operatorname{diag}(2,-1,-2)$",
    "explanation": "(1) 由线性映射在标准基上的作用直接读出矩阵各行；(2) 求特征值（三个互异），再求各自的特征向量作为 $P$ 的列。",
    "steps": [
     "(1) 右端第 $i$ 个分量的系数就是 $A$ 的第 $i$ 行：$A=\\begin{pmatrix}1&1&1\\\\2&-1&1\\\\0&1&-1\\end{pmatrix}$。",
     "(2) $|\\lambda E-A|=(\\lambda-2)(\\lambda+1)(\\lambda+2)$，特征值 $2,-1,-2$ 互不相同，$A$ 可相似对角化。",
     "$\\lambda=2$：解 $(2E-A)x=0$ 得 $\\xi_1=(4,3,1)^{\\mathrm T}$；$\\lambda=-1$：得 $\\xi_2=(-1,0,2)^{\\mathrm T}$；$\\lambda=-2$：得 $\\xi_3=(0,-1,1)^{\\mathrm T}$。（可直接验证 $A\\xi_i=\\lambda_i\\xi_i$。）",
     "取 $P=(\\xi_1,\\xi_2,\\xi_3)=\\begin{pmatrix}4&-1&0\\\\3&0&-1\\\\1&2&1\\end{pmatrix}$，则 $P^{-1}AP=\\Lambda=\\operatorname{diag}(2,-1,-2)$。"
    ],
    "keyPoints": [
     "矩阵的表示",
     "特征值与特征向量",
     "相似对角化"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2022",
  "year": 2022,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2022 全国统考",
  "title": "2022 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2022 年数二全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2022年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2022年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/HEAD/数学二/历年真题/2022/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/HEAD/数学二/历年真题/2022/答案与解析.md"
  ],
  "questions": [
   {
    "id": "m2-2022-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较",
    "type": "choice",
    "question": "当 $x \\to 0$ 时，$\\alpha(x)$，$\\beta(x)$ 是非零无穷小量，给出以下四个命题：\n\n① 若 $\\alpha(x) \\sim \\beta(x)$，则 $\\alpha^2(x) \\sim \\beta^2(x)$；\n\n② 若 $\\alpha^2(x) \\sim \\beta^2(x)$，则 $\\alpha(x) \\sim \\beta(x)$；\n\n③ 若 $\\alpha(x) \\sim \\beta(x)$，则 $\\alpha(x) - \\beta(x) = o(\\alpha(x))$；\n\n④ 若 $\\alpha(x) - \\beta(x) = o(\\alpha(x))$，则 $\\alpha(x) \\sim \\beta(x)$。\n\n其中真命题的全部序号是（　　）",
    "options": [
     "A. ①②",
     "B. ①④",
     "C. ①③④",
     "D. ②③④"
    ],
    "correctAnswer": "C",
    "explanation": "逐条用定义判断：① 若 $\\alpha/\\beta\\to1$，平方后比值仍趋于 1，成立；② 平方会丢失符号，取 $\\beta=-\\alpha$ 即得反例，不成立；③ $\\dfrac{\\alpha-\\beta}{\\alpha}=1-\\dfrac{\\beta}{\\alpha}\\to0$，成立；④ 由 $\\dfrac{\\alpha-\\beta}{\\alpha}\\to0$ 得 $\\dfrac{\\beta}{\\alpha}\\to1$，成立。故真命题为①③④。",
    "keyPoints": [
     "等价无穷小定义",
     "高阶无穷小 $o(\\alpha)$"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（交换积分次序）",
    "type": "choice",
    "question": "$\\int_{0}^{2}\\mathrm{d}y\\int_{y}^{2}\\frac{y}{\\sqrt{1+x^3}}\\,\\mathrm{d}x =$（　　）",
    "options": [
     "A. $\\dfrac{\\sqrt{2}}{6}$",
     "B. $\\dfrac{1}{3}$",
     "C. $\\dfrac{\\sqrt{2}}{3}$",
     "D. $\\dfrac{2}{3}$"
    ],
    "correctAnswer": "D",
    "explanation": "内层对 $x$ 积 $\\dfrac{1}{\\sqrt{1+x^3}}$ 积不出来，应交换次序。区域为 $0\\le y\\le x\\le 2$，于是原式 $=\\int_0^2\\dfrac{1}{\\sqrt{1+x^3}}\\cdot\\dfrac{x^2}{2}\\,\\mathrm dx=\\dfrac13\\sqrt{1+x^3}\\Big|_0^2=\\dfrac23$。",
    "keyPoints": [
     "交换积分次序",
     "凑微分"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的应用（单调性与凹凸性）",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $x = x_0$ 处有 2 阶导数，则（　　）",
    "options": [
     "A. 当 $f(x)$ 在 $x_0$ 的某邻域内单调增加时，$f'(x_0) > 0$",
     "B. 当 $f'(x_0) > 0$ 时，$f(x)$ 在 $x_0$ 的某邻域内单调增加",
     "C. 当 $f(x)$ 在 $x_0$ 的某邻域内是凹函数时，$f''(x_0) > 0$",
     "D. 当 $f''(x_0) > 0$ 时，$f(x)$ 在 $x_0$ 的某邻域内是凹函数"
    ],
    "correctAnswer": "B",
    "explanation": "$f''(x_0)$ 存在说明 $f'$ 在 $x_0$ 处连续，于是 $f'(x_0)>0$ 时 $f'$ 在某邻域内保持为正，$f$ 在该邻域内单调增加，B 正确。A 的反例是 $(x-x_0)^3$（单增但导数为 0）；C 的反例是 $(x-x_0)^4$（凹但二阶导为 0）；D 不成立，因为 $f''$ 只在一点为正、不一定在邻域内连续，可构造 $x^2+3x^4\\sin\\frac1x$ 型函数使邻域内 $f''$ 变号。",
    "keyPoints": [
     "导数的局部保号性",
     "凹凸性与二阶导数",
     "反例构造"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数求偏导（变限积分）",
    "type": "choice",
    "question": "设函数 $f(t)$ 连续，令 $F(x,y) = \\int_{0}^{x-y}(x-y-t)f(t)\\,\\mathrm{d}t$，则（　　）",
    "options": [
     "A. $\\dfrac{\\partial F}{\\partial x} = \\dfrac{\\partial F}{\\partial y}$，$\\dfrac{\\partial^2 F}{\\partial x^2} = \\dfrac{\\partial^2 F}{\\partial y^2}$",
     "B. $\\dfrac{\\partial F}{\\partial x} = \\dfrac{\\partial F}{\\partial y}$，$\\dfrac{\\partial^2 F}{\\partial x^2} = -\\dfrac{\\partial^2 F}{\\partial y^2}$",
     "C. $\\dfrac{\\partial F}{\\partial x} = -\\dfrac{\\partial F}{\\partial y}$，$\\dfrac{\\partial^2 F}{\\partial x^2} = \\dfrac{\\partial^2 F}{\\partial y^2}$",
     "D. $\\dfrac{\\partial F}{\\partial x} = -\\dfrac{\\partial F}{\\partial y}$，$\\dfrac{\\partial^2 F}{\\partial x^2} = -\\dfrac{\\partial^2 F}{\\partial y^2}$"
    ],
    "correctAnswer": "C",
    "explanation": "令 $u=x-y$，$F=H(u)=u\\int_0^u f(t)\\,\\mathrm dt-\\int_0^u tf(t)\\,\\mathrm dt$，则 $H'(u)=\\int_0^u f(t)\\,\\mathrm dt$，$H''(u)=f(u)$。由链式法则 $F_x=H'(u)$、$F_y=-H'(u)$，故 $F_x=-F_y$；再求一次得 $F_{xx}=f(x-y)=F_{yy}$（两个负号相乘为正）。",
    "keyPoints": [
     "变上限积分求导",
     "链式法则"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的敛散性",
    "type": "choice",
    "question": "设 $p$ 为常数，若反常积分 $\\int_{0}^{1}\\frac{\\ln x}{x^p(1-x)^{1-p}}\\,\\mathrm{d}x$ 收敛，则 $p$ 的取值范围是（　　）",
    "options": [
     "A. $(-1, 1)$",
     "B. $(-1, 2)$",
     "C. $(-\\infty, 1)$",
     "D. $(-\\infty, 2)$"
    ],
    "correctAnswer": "A",
    "explanation": "两个瑕点分开讨论。$x\\to0^+$ 时被积函数 $\\sim\\dfrac{\\ln x}{x^p}$，它可积当且仅当 $p<1$；$x\\to1^-$ 时 $\\ln x\\sim x-1$，被积函数 $\\sim-(1-x)^{p}$，可积当且仅当 $p>-1$。两者同时成立得 $-1<p<1$。",
    "keyPoints": [
     "瑕积分比较判别法",
     "$\\int_0^1 x^{-p}\\ln x\\,\\mathrm dx$ 的敛散性"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "数列极限",
    "type": "choice",
    "question": "已知数列 $\\{x_n\\}$，其中 $-\\dfrac{\\pi}{2} \\leqslant x_n \\leqslant \\dfrac{\\pi}{2}$，则（　　）",
    "options": [
     "A. 当 $\\lim_{n\\to\\infty}\\cos(\\sin x_n)$ 存在时，$\\lim_{n\\to\\infty} x_n$ 存在",
     "B. 当 $\\lim_{n\\to\\infty}\\sin(\\cos x_n)$ 存在时，$\\lim_{n\\to\\infty} x_n$ 存在",
     "C. 当 $\\lim_{n\\to\\infty}\\cos(\\sin x_n)$ 存在时，$\\lim_{n\\to\\infty}\\sin x_n$ 存在，但 $\\lim_{n\\to\\infty} x_n$ 不一定存在",
     "D. 当 $\\lim_{n\\to\\infty}\\sin(\\cos x_n)$ 存在时，$\\lim_{n\\to\\infty}\\cos x_n$ 存在，但 $\\lim_{n\\to\\infty} x_n$ 不一定存在"
    ],
    "correctAnswer": "D",
    "explanation": "在 $[-\\frac\\pi2,\\frac\\pi2]$ 上 $\\cos x_n\\in[0,1]$，而 $\\sin$ 在 $[0,1]$ 上严格单调且有连续反函数，所以 $\\sin(\\cos x_n)$ 收敛可推出 $\\cos x_n$ 收敛；但 $\\cos$ 是偶函数，取 $x_n=(-1)^nc$（$c\\ne0$）时 $\\cos x_n$ 为常数而 $x_n$ 发散。同一反例下 $\\cos(\\sin x_n)$ 也是常数，但 $\\sin x_n$ 发散，所以 A、B、C 都错，选 D。",
    "keyPoints": [
     "复合函数与数列极限",
     "奇偶性反例"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的比较",
    "type": "choice",
    "question": "已知 $I_1 = \\int_{0}^{1}\\frac{x}{2(1+\\cos x)}\\,\\mathrm{d}x,\\quad I_2 = \\int_{0}^{1}\\frac{\\ln(1+x)}{1+\\cos x}\\,\\mathrm{d}x,\\quad I_3 = \\int_{0}^{1}\\frac{2x}{1+\\sin x}\\,\\mathrm{d}x$，则（　　）",
    "options": [
     "A. $I_1 < I_2 < I_3$",
     "B. $I_2 < I_1 < I_3$",
     "C. $I_1 < I_3 < I_2$",
     "D. $I_3 < I_2 < I_1$"
    ],
    "correctAnswer": "A",
    "explanation": "在 $(0,1]$ 上，令 $h(x)=\\ln(1+x)-\\frac x2$，$h(0)=0$，$h'(x)=\\frac1{1+x}-\\frac12>0$，故 $\\frac x2<\\ln(1+x)$，分母相同得 $I_1<I_2$。又 $\\ln(1+x)<x$，且在 $[0,1]$ 上 $\\sin x-2\\cos x\\le\\sin1-2\\cos1<0$，即 $\\dfrac1{1+\\cos x}<\\dfrac2{1+\\sin x}$，所以 $\\dfrac{\\ln(1+x)}{1+\\cos x}<\\dfrac{2x}{1+\\sin x}$，得 $I_2<I_3$。（数值约为 $0.143<0.219<0.634$。）",
    "keyPoints": [
     "积分保序性",
     "构造辅助函数比较大小"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似矩阵与相似对角化",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为 3 阶矩阵，$\\boldsymbol{\\Lambda} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$，则 $\\boldsymbol{A}$ 的特征值为 $1, -1, 0$ 的充分必要条件是（　　）",
    "options": [
     "A. 存在可逆矩阵 $\\boldsymbol{P}, \\boldsymbol{Q}$，使得 $\\boldsymbol{A} = \\boldsymbol{P}\\boldsymbol{\\Lambda}\\boldsymbol{Q}$",
     "B. 存在可逆矩阵 $\\boldsymbol{P}$，使得 $\\boldsymbol{A} = \\boldsymbol{P}\\boldsymbol{\\Lambda}\\boldsymbol{P}^{-1}$",
     "C. 存在正交矩阵 $\\boldsymbol{Q}$，使得 $\\boldsymbol{A} = \\boldsymbol{Q}\\boldsymbol{\\Lambda}\\boldsymbol{Q}^{-1}$",
     "D. 存在可逆矩阵 $\\boldsymbol{P}$，使得 $\\boldsymbol{A} = \\boldsymbol{P}\\boldsymbol{\\Lambda}\\boldsymbol{P}^{\\mathrm{T}}$"
    ],
    "correctAnswer": "B",
    "explanation": "若 $A$ 的特征值为 $1,-1,0$，三个特征值互不相同，$A$ 必可相似对角化为 $\\Lambda$，即存在可逆 $P$ 使 $A=P\\Lambda P^{-1}$；反之相似矩阵特征值相同。A 只说明等价（秩相同），C 要求 $A$ 实对称，过强；D 是合同关系，只保持惯性指数，不保持特征值。",
    "keyPoints": [
     "相似与特征值",
     "等价、相似、合同的区别"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2022-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "线性方程组解的判定",
    "type": "choice",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & a & a^2 \\\\ 1 & b & b^2 \\end{pmatrix}$，$\\boldsymbol{b} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 4 \\end{pmatrix}$，则线性方程组 $\\boldsymbol{A}\\boldsymbol{x} = \\boldsymbol{b}$ 解的情况为（　　）",
    "options": [
     "A. 无解",
     "B. 有解",
     "C. 有无穷多解或无解",
     "D. 有唯一解或无解"
    ],
    "correctAnswer": "D",
    "explanation": "系数矩阵是范德蒙德型，$|A|=(a-1)(b-1)(b-a)$。当 $1,a,b$ 互不相同时 $|A|\\ne0$，有唯一解。若 $a=1$（或 $b=1$），$A$ 的第 1、2（或 1、3）行相同而右端为 $1\\ne2$（或 $1\\ne4$），无解；若 $a=b\\ne1$，第 2、3 行相同而右端 $2\\ne4$，无解。因此只可能唯一解或无解。",
    "keyPoints": [
     "范德蒙德行列式",
     "方程组有解的判定 $r(A)=r(A\\,|\\,b)$"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2022-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的等价",
    "type": "choice",
    "question": "设 $\\boldsymbol{\\alpha}_1 = \\begin{pmatrix} \\lambda \\\\ 1 \\\\ 1 \\end{pmatrix}$，$\\boldsymbol{\\alpha}_2 = \\begin{pmatrix} 1 \\\\ \\lambda \\\\ 1 \\end{pmatrix}$，$\\boldsymbol{\\alpha}_3 = \\begin{pmatrix} 1 \\\\ 1 \\\\ \\lambda \\end{pmatrix}$，$\\boldsymbol{\\alpha}_4 = \\begin{pmatrix} 1 \\\\ \\lambda \\\\ \\lambda^2 \\end{pmatrix}$，若向量组 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 与 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_4$ 等价，则 $\\lambda$ 的取值范围是（　　）",
    "options": [
     "A. $\\{0, 1\\}$",
     "B. $\\{\\lambda \\mid \\lambda \\in \\boldsymbol{R}, \\lambda \\neq -2\\}$",
     "C. $\\{\\lambda \\mid \\lambda \\in \\boldsymbol{R}, \\lambda \\neq -1, \\lambda \\neq -2\\}$",
     "D. $\\{\\lambda \\mid \\lambda \\in \\boldsymbol{R}, \\lambda \\neq -1\\}$"
    ],
    "correctAnswer": "C",
    "explanation": "计算 $|\\alpha_1,\\alpha_2,\\alpha_3|=(\\lambda-1)^2(\\lambda+2)$，$|\\alpha_1,\\alpha_2,\\alpha_4|=(\\lambda-1)^2(\\lambda+1)^2$。当 $\\lambda\\ne1,-1,-2$ 时两组秩都为 3，彼此等价；$\\lambda=1$ 时所有向量都为 $(1,1,1)^{\\mathrm T}$，也等价；$\\lambda=-2$ 时第一组秩 2、第二组秩 3，$\\lambda=-1$ 时第一组秩 3、第二组秩 2，都不等价。故 $\\lambda\\ne-1$ 且 $\\lambda\\ne-2$。",
    "keyPoints": [
     "向量组等价的判定",
     "含参行列式"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2022-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（$1^\\infty$ 型）",
    "type": "blank",
    "question": "$\\lim_{x\\to 0}\\left(\\frac{1+\\mathrm{e}^x}{2}\\right)^{\\cot x} =$______。",
    "correctAnswer": "$\\sqrt{\\mathrm e}$",
    "explanation": "取对数：$\\cot x\\cdot\\ln\\dfrac{1+\\mathrm e^x}{2}=\\dfrac{\\ln\\left(1+\\frac{\\mathrm e^x-1}{2}\\right)}{\\tan x}\\sim\\dfrac{(\\mathrm e^x-1)/2}{x}\\to\\dfrac12$，所以极限为 $\\mathrm e^{1/2}$。",
    "keyPoints": [
     "$1^\\infty$ 型极限",
     "等价无穷小替换"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数求导",
    "type": "blank",
    "question": "已知函数 $y = y(x)$ 由方程 $x^2 + xy + y^3 = 3$ 确定，则 $y''(1) =$______。",
    "correctAnswer": "$-\\dfrac{31}{32}$",
    "explanation": "$x=1$ 时 $y^3+y-2=0$，得 $y(1)=1$。一次求导：$2x+y+xy'+3y^2y'=0$，代入得 $y'(1)=-\\frac34$。二次求导：$2+2y'+xy''+6y(y')^2+3y^2y''=0$，代入得 $4y''(1)=-\\frac12-\\frac{27}{8}=-\\frac{31}{8}$，即 $y''(1)=-\\frac{31}{32}$。",
    "keyPoints": [
     "隐函数的二阶导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "有理函数的定积分",
    "type": "blank",
    "question": "$\\int_{0}^{1}\\frac{2x+3}{x^2-x+1}\\,\\mathrm{d}x =$______。",
    "correctAnswer": "$\\dfrac{8\\sqrt3}{9}\\pi$",
    "explanation": "把分子拆成 $(2x-1)+4$：$\\int_0^1\\frac{2x-1}{x^2-x+1}\\mathrm dx=\\ln(x^2-x+1)\\big|_0^1=0$；$4\\int_0^1\\frac{\\mathrm dx}{(x-\\frac12)^2+\\frac34}=\\frac{8}{\\sqrt3}\\arctan\\frac{2x-1}{\\sqrt3}\\Big|_0^1=\\frac8{\\sqrt3}\\cdot\\frac\\pi3$。结果为 $\\frac{8\\pi}{3\\sqrt3}=\\frac{8\\sqrt3}{9}\\pi$。",
    "keyPoints": [
     "有理函数积分",
     "配方"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶常系数齐次线性微分方程",
    "type": "blank",
    "question": "微分方程 $y''' - 2y'' + 5y' = 0$ 的通解 $y(x) =$______。",
    "correctAnswer": "$y=C_1+\\mathrm e^{x}(C_2\\cos2x+C_3\\sin2x)$",
    "explanation": "特征方程 $r^3-2r^2+5r=r(r^2-2r+5)=0$，根为 $0$ 与 $1\\pm2\\mathrm i$。实根 0 对应常数项，共轭复根对应 $\\mathrm e^{x}(\\cos2x,\\sin2x)$，故通解为 $C_1+\\mathrm e^x(C_2\\cos2x+C_3\\sin2x)$（$C_i$ 为任意常数）。",
    "keyPoints": [
     "特征方程",
     "复根对应的解"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的几何应用（极坐标面积）",
    "type": "blank",
    "question": "已知曲线 $L$ 的极坐标方程为 $r = \\sin 3\\theta\\left(0 \\leqslant \\theta \\leqslant \\dfrac{\\pi}{3}\\right)$，则 $L$ 围成有界区域的面积为______。",
    "correctAnswer": "$\\dfrac{\\pi}{12}$",
    "explanation": "$\\theta\\in[0,\\frac\\pi3]$ 时 $r=\\sin3\\theta\\ge0$，曲线是三叶玫瑰线的一瓣。面积 $S=\\frac12\\int_0^{\\pi/3}\\sin^23\\theta\\,\\mathrm d\\theta=\\frac16\\int_0^{\\pi}\\sin^2t\\,\\mathrm dt=\\frac16\\cdot\\frac\\pi2=\\frac\\pi{12}$。",
    "keyPoints": [
     "极坐标下的面积公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "初等变换与初等矩阵、矩阵的迹",
    "type": "blank",
    "question": "设 $\\boldsymbol{A}$ 为 3 阶矩阵，交换 $\\boldsymbol{A}$ 的第 2 行和第 3 行，再将第 2 列的 $-1$ 倍加到第 1 列，得到矩阵 $\\begin{pmatrix} -2 & 1 & -1 \\\\ 1 & -1 & 0 \\\\ -1 & 0 & 0 \\end{pmatrix}$，则 $\\boldsymbol{A}^{-1}$ 的迹 $\\mathrm{tr}(\\boldsymbol{A}^{-1}) =$______。",
    "correctAnswer": "$-1$",
    "explanation": "记交换 2、3 行的初等矩阵为 $P_1$，把第 2 列的 $-1$ 倍加到第 1 列对应右乘 $P_2=\\begin{pmatrix}1&0&0\\\\-1&1&0\\\\0&0&1\\end{pmatrix}$，则 $P_1AP_2=B$，$A=P_1^{-1}BP_2^{-1}=\\begin{pmatrix}-1&1&-1\\\\-1&0&0\\\\0&-1&0\\end{pmatrix}$。其特征多项式为 $\\lambda^3+\\lambda^2+\\lambda+1=(\\lambda+1)(\\lambda^2+1)$，特征值 $-1,\\pm\\mathrm i$，$A^{-1}$ 的特征值为 $-1,\\mp\\mathrm i$，迹为 $-1$。",
    "keyPoints": [
     "初等矩阵",
     "迹等于特征值之和"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2022-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的定义与极限",
    "type": "analysis",
    "question": "已知函数 $f(x)$ 在 $x = 1$ 处可导且 $\\lim_{x\\to 0}\\frac{f(\\mathrm{e}^{x^2}) - 3f(1+\\sin^2 x)}{x^2} = 2$，求 $f'(1)$。",
    "correctAnswer": "$f'(1)=-1$",
    "explanation": "先由极限存在得到 $f(1)=0$，再利用 $x=1$ 处的一阶展开 $f(1+h)=f(1)+f'(1)h+o(h)$（只用到在 1 处可导），把分子化为 $f'(1)$ 的倍数。",
    "steps": [
     "$f$ 在 $x=1$ 处可导，从而连续。$x\\to0$ 时 $\\mathrm e^{x^2}\\to1$，$1+\\sin^2x\\to1$，分子趋于 $f(1)-3f(1)=-2f(1)$；分母趋于 0 而极限存在，故 $-2f(1)=0$，$f(1)=0$。",
     "记 $h_1=\\mathrm e^{x^2}-1\\sim x^2$，$h_2=\\sin^2x\\sim x^2$。由可导的定义，$f(1+h)=f'(1)h+o(h)$（$h\\to0$）。",
     "于是 $f(\\mathrm e^{x^2})=f'(1)h_1+o(x^2)=f'(1)x^2+o(x^2)$，$f(1+\\sin^2x)=f'(1)x^2+o(x^2)$。",
     "原极限 $=\\lim\\limits_{x\\to0}\\dfrac{f'(1)x^2-3f'(1)x^2+o(x^2)}{x^2}=-2f'(1)=2$，所以 $f'(1)=-1$。"
    ],
    "keyPoints": [
     "导数定义",
     "等价无穷小",
     "极限存在的必要条件"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性微分方程与弧长",
    "type": "analysis",
    "question": "设函数 $y(x)$ 是微分方程 $2xy' - 4y = 2\\ln x - 1$ 满足条件 $y(1) = \\dfrac{1}{4}$ 的解，求曲线 $y = y(x)\\ (1 \\leqslant x \\leqslant \\mathrm{e})$ 的弧长。",
    "correctAnswer": "$y=\\dfrac{x^2}{4}-\\dfrac12\\ln x$，弧长 $\\dfrac{\\mathrm e^2+1}{4}$",
    "explanation": "先把方程化为一阶线性方程求出 $y(x)$，再发现 $1+y'^2$ 恰好是完全平方，弧长积分直接算出。",
    "steps": [
     "方程化为 $y'-\\dfrac2xy=\\dfrac{2\\ln x-1}{2x}$（$x>0$）。乘积分因子 $x^{-2}$：$\\left(\\dfrac{y}{x^2}\\right)'=\\dfrac{2\\ln x-1}{2x^3}$。",
     "积分：$\\int\\dfrac{\\ln x}{x^3}\\mathrm dx=-\\dfrac{\\ln x}{2x^2}-\\dfrac1{4x^2}$，$\\int\\dfrac{-1}{2x^3}\\mathrm dx=\\dfrac1{4x^2}$，故 $\\dfrac{y}{x^2}=-\\dfrac{\\ln x}{2x^2}+C$，$y=Cx^2-\\dfrac12\\ln x$。",
     "由 $y(1)=C=\\dfrac14$ 得 $y=\\dfrac{x^2}4-\\dfrac12\\ln x$。",
     "$y'=\\dfrac x2-\\dfrac1{2x}$，$1+y'^2=\\left(\\dfrac x2+\\dfrac1{2x}\\right)^2$。",
     "弧长 $s=\\int_1^{\\mathrm e}\\left(\\dfrac x2+\\dfrac1{2x}\\right)\\mathrm dx=\\dfrac{\\mathrm e^2-1}{4}+\\dfrac12=\\dfrac{\\mathrm e^2+1}{4}$。"
    ],
    "keyPoints": [
     "一阶线性微分方程",
     "平面曲线弧长"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标）",
    "type": "analysis",
    "question": "已知平面区域 $D = \\{(x,y) \\mid y - 2 \\leqslant x \\leqslant \\sqrt{4-y^2},\\, 0 \\leqslant y \\leqslant 2\\}$，计算 $I = \\iint_D \\frac{(x-y)^2}{x^2+y^2}\\,\\mathrm{d}x\\mathrm{d}y$",
    "correctAnswer": "$I=2\\pi-2$",
    "explanation": "被积函数可写成 $1-\\dfrac{2xy}{x^2+y^2}$，在极坐标下只与 $\\theta$ 有关。把区域拆成第一象限的四分之一圆盘和第二象限的三角形，分别用极坐标计算。",
    "steps": [
     "区域：$0\\le y\\le2$，左边界为直线 $x=y-2$，右边界为圆 $x=\\sqrt{4-y^2}$。于是 $D=D_1\\cup D_2$，$D_1$ 是 $x\\ge0$ 的四分之一圆盘 $x^2+y^2\\le4$，$D_2$ 是顶点为 $(0,0),(-2,0),(0,2)$ 的三角形。",
     "被积函数 $\\dfrac{(x-y)^2}{x^2+y^2}=1-\\sin2\\theta$。",
     "$D_1$：$\\iint_{D_1}=\\int_0^{\\pi/2}(1-\\sin2\\theta)\\mathrm d\\theta\\int_0^2r\\,\\mathrm dr=2\\left(\\dfrac\\pi2-1\\right)=\\pi-2$。",
     "$D_2$：直线 $y=x+2$ 的极坐标方程为 $r=\\dfrac{2}{\\sin\\theta-\\cos\\theta}$，$\\theta\\in[\\frac\\pi2,\\pi]$。注意 $(\\sin\\theta-\\cos\\theta)^2=1-\\sin2\\theta$，故 $\\iint_{D_2}=\\int_{\\pi/2}^{\\pi}(1-\\sin2\\theta)\\cdot\\dfrac12\\cdot\\dfrac{4}{1-\\sin2\\theta}\\mathrm d\\theta=\\int_{\\pi/2}^{\\pi}2\\,\\mathrm d\\theta=\\pi$。",
     "$I=(\\pi-2)+\\pi=2\\pi-2$。"
    ],
    "keyPoints": [
     "二重积分的极坐标计算",
     "区域分割"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元函数微分与极值",
    "type": "analysis",
    "question": "已知可微函数 $f(u,v)$ 满足 $\\frac{\\partial f(u,v)}{\\partial u} - \\frac{\\partial f(u,v)}{\\partial v} = 2(u-v)\\mathrm{e}^{-(u+v)}$，且 $f(u,0) = u^2\\mathrm{e}^{-u}$。\n\n（Ⅰ）记 $g(x,y) = f(x, y-x)$，求 $\\dfrac{\\partial g(x,y)}{\\partial x}$；\n\n（Ⅱ）求 $f(u,v)$ 的表达式和极值。",
    "correctAnswer": "$g_x=2(2x-y)\\mathrm e^{-y}$；$f(u,v)=(u^2+v^2)\\mathrm e^{-(u+v)}$，极小值 $f(0,0)=0$，无极大值",
    "explanation": "(Ⅰ) 用链式法则把 $g_x$ 写成 $f_u-f_v$；(Ⅱ) 对 $x$ 积分还原 $g$，再用 $f(u,0)$ 定出任意函数，换回 $u,v$；最后用二阶充分条件判断驻点。",
    "steps": [
     "(Ⅰ) $g(x,y)=f(x,y-x)$，$g_x=f_u\\cdot1+f_v\\cdot(-1)=f_u-f_v$，在点 $(u,v)=(x,y-x)$ 取值：$g_x=2[x-(y-x)]\\mathrm e^{-(x+y-x)}=2(2x-y)\\mathrm e^{-y}$。",
     "(Ⅱ) 对 $x$ 积分：$g(x,y)=(2x^2-2xy)\\mathrm e^{-y}+\\varphi(y)$。令 $x=y$：$g(y,y)=f(y,0)=y^2\\mathrm e^{-y}$，而 $g(y,y)=\\varphi(y)$，故 $\\varphi(y)=y^2\\mathrm e^{-y}$，$g=(2x^2-2xy+y^2)\\mathrm e^{-y}$。",
     "令 $u=x,\\ v=y-x$，则 $y=u+v$，$2u^2-2u(u+v)+(u+v)^2=u^2+v^2$，所以 $f(u,v)=(u^2+v^2)\\mathrm e^{-(u+v)}$。",
     "$f_u=(2u-u^2-v^2)\\mathrm e^{-(u+v)}$，$f_v=(2v-u^2-v^2)\\mathrm e^{-(u+v)}$。令其为零，相减得 $u=v$，再得 $2u-2u^2=0$，驻点 $(0,0)$、$(1,1)$。",
     "在 $(0,0)$：$A=f_{uu}=2$，$B=0$，$C=2$，$AC-B^2=4>0$ 且 $A>0$，取极小值 $f(0,0)=0$。",
     "在 $(1,1)$：$A=0$，$B=-2\\mathrm e^{-2}$，$C=0$，$AC-B^2=-4\\mathrm e^{-4}<0$，不是极值点。故 $f$ 只有极小值 $0$，无极大值。"
    ],
    "keyPoints": [
     "多元复合函数求导",
     "由偏导数还原函数",
     "二元函数极值判别"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "泰勒公式与积分不等式（证明）",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在 $(-\\infty, +\\infty)$ 内具有 2 阶连续导数，证明：$f''(x) \\geqslant 0$ 的充分必要条件是：对不同的实数 $a, b$，$f\\left(\\frac{a+b}{2}\\right) \\leqslant \\frac{1}{b-a}\\int_{a}^{b} f(x)\\,\\mathrm{d}x$",
    "correctAnswer": "证明见步骤：$f''\\ge0$ 与“对任意 $a\\ne b$ 有 $f\\left(\\frac{a+b}2\\right)\\le\\frac1{b-a}\\int_a^bf(x)\\,\\mathrm dx$”等价",
    "explanation": "必要性：在中点处作带拉格朗日余项的一阶泰勒展开，余项非负，积分后一次项抵消。充分性：用反证法，若某点 $f''<0$，由连续性在一个对称小区间上 $f''<0$，同样展开积分得到严格相反的不等式。",
    "steps": [
     "说明：$\\frac1{b-a}\\int_a^bf$ 关于 $a,b$ 对称，不妨设 $a<b$，记 $x_0=\\frac{a+b}2$。",
     "必要性：设 $f''\\ge0$。对 $x\\in[a,b]$，$f(x)=f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(\\xi)}2(x-x_0)^2\\ge f(x_0)+f'(x_0)(x-x_0)$。",
     "在 $[a,b]$ 上积分，且 $\\int_a^b(x-x_0)\\mathrm dx=0$，得 $\\int_a^bf(x)\\mathrm dx\\ge(b-a)f(x_0)$，即所证不等式。",
     "充分性：设不等式对任意 $a\\ne b$ 成立，但存在 $x_0$ 使 $f''(x_0)<0$。由 $f''$ 连续，存在 $\\delta>0$，在 $(x_0-\\delta,x_0+\\delta)$ 内 $f''<0$。",
     "取 $a=x_0-h,\\ b=x_0+h$（$0<h<\\delta$），对 $x\\ne x_0$ 有 $f(x)=f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(\\xi)}2(x-x_0)^2<f(x_0)+f'(x_0)(x-x_0)$。",
     "积分（被积函数连续且除一点外严格小于）得 $\\int_a^bf(x)\\mathrm dx<2hf(x_0)$，即 $f(x_0)>\\frac1{b-a}\\int_a^bf$，与条件矛盾。故 $f''(x)\\ge0$ 处处成立。"
    ],
    "keyPoints": [
     "泰勒公式",
     "积分保序性",
     "反证法",
     "二阶导数连续的保号性"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2022-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型（正交变换化标准形与瑞利商）",
    "type": "analysis",
    "question": "已知二次型 $f(x_1, x_2, x_3) = 3x_1^2 + 4x_2^2 + 3x_3^2 + 2x_1x_3$。\n\n（Ⅰ）求正交变换 $\\boldsymbol{x} = \\boldsymbol{Q}\\boldsymbol{y}$ 将 $f(x_1, x_2, x_3)$ 化为标准形；\n\n（Ⅱ）证明 $\\min_{\\boldsymbol{x} \\neq \\boldsymbol{0}}\\frac{f(\\boldsymbol{x})}{\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{x}} = 2$",
    "correctAnswer": "标准形 $f=2y_1^2+4y_2^2+4y_3^2$；$\\min\\limits_{x\\ne0}\\dfrac{f(x)}{x^{\\mathrm T}x}=2$",
    "explanation": "写出二次型矩阵求特征值和正交特征向量即得正交变换；第二问利用正交变换保持长度，把比值写成以特征值为系数的加权平均。",
    "steps": [
     "二次型矩阵 $A=\\begin{pmatrix}3&0&1\\\\0&4&0\\\\1&0&3\\end{pmatrix}$，$|\\lambda E-A|=(\\lambda-4)\\big[(\\lambda-3)^2-1\\big]=(\\lambda-2)(\\lambda-4)^2$，特征值 $2,4,4$。",
     "$\\lambda=2$：$(1,0,-1)^{\\mathrm T}$；$\\lambda=4$：$(0,1,0)^{\\mathrm T}$、$(1,0,1)^{\\mathrm T}$，三者已两两正交。",
     "单位化得 $Q=\\begin{pmatrix}\\frac1{\\sqrt2}&0&\\frac1{\\sqrt2}\\\\0&1&0\\\\-\\frac1{\\sqrt2}&0&\\frac1{\\sqrt2}\\end{pmatrix}$，令 $x=Qy$，得 $f=2y_1^2+4y_2^2+4y_3^2$。",
     "(Ⅱ) $Q$ 正交，$x^{\\mathrm T}x=y^{\\mathrm T}y$，且 $x\\ne0\\Leftrightarrow y\\ne0$。于是 $\\dfrac{f(x)}{x^{\\mathrm T}x}=\\dfrac{2y_1^2+4y_2^2+4y_3^2}{y_1^2+y_2^2+y_3^2}\\ge2$。",
     "取 $y=(1,0,0)^{\\mathrm T}$，即 $x=\\frac1{\\sqrt2}(1,0,-1)^{\\mathrm T}$ 时等号成立，所以最小值为 $2$。"
    ],
    "keyPoints": [
     "实对称矩阵正交相似对角化",
     "正交变换保持长度",
     "瑞利商的最小值"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2021",
  "year": 2021,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2021 全国统考",
  "title": "2021 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2021 年数二全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2021年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2021年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2021/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2021/答案与解析.md",
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math2-Papers/main/papers/math2_2021.pdf"
  ],
  "questions": [
   {
    "id": "m2-2021-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较（变限积分）",
    "type": "choice",
    "question": "当 $x \\to 0$ 时，$\\displaystyle\\int_{0}^{x^2} (\\mathrm{e}^{t^3} - 1)\\,\\mathrm{d}t$ 是 $x^7$ 的（　　）．",
    "options": [
     "A. 低阶无穷小",
     "B. 等价无穷小",
     "C. 高阶无穷小",
     "D. 同阶但非等价无穷小"
    ],
    "correctAnswer": "C",
    "explanation": "$e^{t^3}-1\\sim t^3$，所以 $\\int_0^{x^2}(e^{t^3}-1)dt\\sim\\int_0^{x^2}t^3dt=\\frac{x^8}{4}$，是 8 阶无穷小，比 $x^7$ 高阶。",
    "keyPoints": [
     "变限积分的无穷小阶",
     "等价无穷小"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数定义",
    "type": "choice",
    "question": "函数 $f(x) = \\begin{cases} \\dfrac{\\mathrm{e}^x - 1}{x}, & x \\neq 0, \\\\ 1, & x = 0 \\end{cases}$ 在 $x = 0$ 处（　　）．",
    "options": [
     "A. 连续且取极大值",
     "B. 连续且取极小值",
     "C. 可导且导数等于零",
     "D. 可导且导数不为零"
    ],
    "correctAnswer": "D",
    "explanation": "$\\lim_{x\\to0}\\frac{e^x-1}{x}=1=f(0)$，连续。$f'(0)=\\lim\\frac{\\frac{e^x-1}{x}-1}{x}=\\lim\\frac{e^x-1-x}{x^2}=\\frac12\\ne0$。导数非零，$x=0$ 也不是极值点，选 D。",
    "keyPoints": [
     "分段函数在分段点的可导性",
     "泰勒展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ],
    "answerNote": "wangziyu 底本 A、B 作\"最大值/最小值\"，luxiaolu-30 与 TsekaLuk 仓库 PDF（数三同题）为\"极大值/极小值\"，已按后者修正；答案 D 无争议。"
   },
   {
    "id": "m2-2021-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "相关变化率",
    "type": "choice",
    "question": "有一圆柱体，底面半径与高随时间变化的速率分别为 $2\\ \\mathrm{cm/s}$，$-3\\ \\mathrm{cm/s}$，当底面半径为 $10\\ \\mathrm{cm}$，高为 $5\\ \\mathrm{cm}$ 时，圆柱体的体积与表面积随时间变化的速率分别为（　　）．",
    "options": [
     "A. $125\\pi\\ \\mathrm{cm^3/s}$，$40\\pi\\ \\mathrm{cm^2/s}$",
     "B. $125\\pi\\ \\mathrm{cm^3/s}$，$-40\\pi\\ \\mathrm{cm^2/s}$",
     "C. $-100\\pi\\ \\mathrm{cm^3/s}$，$40\\pi\\ \\mathrm{cm^2/s}$",
     "D. $-100\\pi\\ \\mathrm{cm^3/s}$，$-40\\pi\\ \\mathrm{cm^2/s}$"
    ],
    "correctAnswer": "C",
    "explanation": "$V=\\pi r^2h$，$S=2\\pi rh+2\\pi r^2$。$\\frac{dV}{dt}=2\\pi rh\\,r'+\\pi r^2h'=2\\pi\\cdot50\\cdot2-300\\pi=-100\\pi$；$\\frac{dS}{dt}=2\\pi(r'h+rh')+4\\pi rr'=2\\pi(10-30)+80\\pi=40\\pi$。",
    "keyPoints": [
     "相关变化率",
     "复合函数求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数零点个数",
    "type": "choice",
    "question": "设函数 $f(x) = ax - b\\ln x\\ (a > 0)$ 有两个零点，则 $\\dfrac{b}{a}$ 的取值范围是（　　）．",
    "options": [
     "A. $(\\mathrm{e}, +\\infty)$",
     "B. $(0, \\mathrm{e})$",
     "C. $\\left(0, \\dfrac{1}{\\mathrm{e}}\\right)$",
     "D. $\\left(\\dfrac{1}{\\mathrm{e}}, +\\infty\\right)$"
    ],
    "correctAnswer": "A",
    "explanation": "$f'(x)=a-\\frac bx$。若 $b\\le0$，$f$ 单调递增，至多一个零点，故 $b>0$。此时 $f$ 在 $x=\\frac ba$ 取最小值，且 $x\\to0^+$、$x\\to+\\infty$ 时 $f\\to+\\infty$。两个零点 $\\iff f(\\frac ba)=b-b\\ln\\frac ba<0\\iff\\frac ba>e$。",
    "keyPoints": [
     "单调性与最值",
     "零点定理"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "泰勒多项式",
    "type": "choice",
    "question": "设函数 $f(x) = \\sec x$ 在 $x = 0$ 处的 2 次泰勒多项式为 $1 + ax + bx^2$，则（　　）．",
    "options": [
     "A. $a = 1,\\, b = -\\dfrac{1}{2}$",
     "B. $a = 1,\\, b = \\dfrac{1}{2}$",
     "C. $a = 0,\\, b = -\\dfrac{1}{2}$",
     "D. $a = 0,\\, b = \\dfrac{1}{2}$"
    ],
    "correctAnswer": "D",
    "explanation": "$\\sec x$ 是偶函数，故 $a=0$。$\\sec x=\\frac1{\\cos x}=\\frac{1}{1-\\frac{x^2}2+o(x^2)}=1+\\frac{x^2}2+o(x^2)$，$b=\\frac12$。",
    "keyPoints": [
     "麦克劳林展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数的全微分",
    "type": "choice",
    "question": "设函数 $f(x,y)$ 可微，且 $f(x+1, \\mathrm{e}^x) = x(x+1)^2$，$f(x, x^2) = 2x^2\\ln x$，则 $\\mathrm{d}f(1,1) =$（　　）．",
    "options": [
     "A. $\\mathrm{d}x + \\mathrm{d}y$",
     "B. $\\mathrm{d}x - \\mathrm{d}y$",
     "C. $\\mathrm{d}y$",
     "D. $-\\mathrm{d}y$"
    ],
    "correctAnswer": "C",
    "explanation": "对 $f(x+1,e^x)=x(x+1)^2$ 求导：$f_1'+e^xf_2'=(x+1)^2+2x(x+1)$，令 $x=0$ 得 $f_1'(1,1)+f_2'(1,1)=1$。对 $f(x,x^2)=2x^2\\ln x$ 求导：$f_1'+2xf_2'=4x\\ln x+2x$，令 $x=1$ 得 $f_1'(1,1)+2f_2'(1,1)=2$。解得 $f_1'=0$，$f_2'=1$，$df(1,1)=dy$。",
    "keyPoints": [
     "链式法则",
     "全微分"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的定义（黎曼和）",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $[0,1]$ 上连续，则 $\\displaystyle\\int_{0}^{1} f(x)\\,\\mathrm{d}x =$（　　）．",
    "options": [
     "A. $\\displaystyle\\lim_{n\\to\\infty} \\sum_{k=1}^{n} f\\left(\\dfrac{2k-1}{2n}\\right) \\dfrac{1}{2n}$",
     "B. $\\displaystyle\\lim_{n\\to\\infty} \\sum_{k=1}^{n} f\\left(\\dfrac{2k-1}{2n}\\right) \\dfrac{1}{n}$",
     "C. $\\displaystyle\\lim_{n\\to\\infty} \\sum_{k=1}^{2n} f\\left(\\dfrac{k-1}{2n}\\right) \\dfrac{1}{n}$",
     "D. $\\displaystyle\\lim_{n\\to\\infty} \\sum_{k=1}^{2n} f\\left(\\dfrac{k}{2n}\\right) \\dfrac{2}{n}$"
    ],
    "correctAnswer": "B",
    "explanation": "把 $[0,1]$ 等分为 $n$ 份，每份长 $\\frac1n$，取每个小区间 $\\left[\\frac{k-1}n,\\frac kn\\right]$ 的中点 $\\frac{2k-1}{2n}$，得黎曼和 $\\sum_{k=1}^nf\\left(\\frac{2k-1}{2n}\\right)\\frac1n$，极限为 $\\int_0^1f(x)dx$。A 少乘 2 倍，C、D 的区间长与权重不匹配（极限分别为 $2\\int_0^1f$、$4\\int_0^1f$）。",
    "keyPoints": [
     "定积分定义"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的惯性指数",
    "type": "choice",
    "question": "设二次型 $f(x_1, x_2, x_3) = (x_1 + x_2)^2 + (x_2 + x_3)^2 - (x_3 - x_1)^2$ 的正惯性指数与负惯性指数依次为（　　）．",
    "options": [
     "A. 2, 0",
     "B. 1, 1",
     "C. 2, 1",
     "D. 1, 2"
    ],
    "correctAnswer": "B",
    "explanation": "展开得 $f=2x_2^2+2x_1x_2+2x_2x_3+2x_1x_3$，矩阵 $\\begin{pmatrix}0&1&1\\\\1&2&1\\\\1&1&0\\end{pmatrix}$，特征多项式 $\\lambda(\\lambda-3)(\\lambda+1)$，特征值 $3,-1,0$。正、负惯性指数均为 1。注意题中线性变换 $y_1=x_1+x_2$ 等不可逆，不能直接读出 2,1。",
    "keyPoints": [
     "惯性指数",
     "特征值法"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2021-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组线性表示与方程组的解",
    "type": "choice",
    "question": "设 3 阶矩阵 $\\boldsymbol{A} = (\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$，$\\boldsymbol{B} = (\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2, \\boldsymbol{\\beta}_3)$，若向量组 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 可以由向量组 $\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2, \\boldsymbol{\\beta}_3$ 线性表出，则（　　）．",
    "options": [
     "A. $\\boldsymbol{A}\\boldsymbol{X} = \\boldsymbol{0}$ 的解均为 $\\boldsymbol{B}\\boldsymbol{X} = \\boldsymbol{0}$ 的解",
     "B. $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{X} = \\boldsymbol{0}$ 的解均为 $\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{X} = \\boldsymbol{0}$ 的解",
     "C. $\\boldsymbol{B}\\boldsymbol{X} = \\boldsymbol{0}$ 的解均为 $\\boldsymbol{A}\\boldsymbol{X} = \\boldsymbol{0}$ 的解",
     "D. $\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{X} = \\boldsymbol{0}$ 的解均为 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{X} = \\boldsymbol{0}$ 的解"
    ],
    "correctAnswer": "D",
    "explanation": "$\\alpha$ 组可由 $\\beta$ 组线性表出，即存在矩阵 $C$ 使 $A=BC$，从而 $A^{\\mathrm T}=C^{\\mathrm T}B^{\\mathrm T}$。若 $B^{\\mathrm T}X=0$，则 $A^{\\mathrm T}X=C^{\\mathrm T}B^{\\mathrm T}X=0$，所以 $B^{\\mathrm T}X=0$ 的解都是 $A^{\\mathrm T}X=0$ 的解。",
    "keyPoints": [
     "线性表示的矩阵形式",
     "解集包含关系"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2021-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "初等变换",
    "type": "choice",
    "question": "已知矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 1 & 0 & -1 \\\\ 2 & -1 & 1 \\\\ -1 & 2 & -5 \\end{pmatrix}$，若存在下三角可逆矩阵 $\\boldsymbol{P}$ 和上三角可逆矩阵 $\\boldsymbol{Q}$，使得 $\\boldsymbol{PAQ}$ 为对角矩阵，则 $\\boldsymbol{P}, \\boldsymbol{Q}$ 分别可以取（　　）．",
    "options": [
     "A. $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$，$\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
     "B. $\\begin{pmatrix} 1 & 0 & 0 \\\\ 2 & -1 & 0 \\\\ -3 & 2 & 1 \\end{pmatrix}$，$\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
     "C. $\\begin{pmatrix} 1 & 0 & 0 \\\\ 2 & -1 & 0 \\\\ -3 & 2 & 1 \\end{pmatrix}$，$\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
     "D. $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 1 & 3 & 1 \\end{pmatrix}$，$\\begin{pmatrix} 1 & 2 & -3 \\\\ 0 & -1 & 2 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
    ],
    "correctAnswer": "C",
    "explanation": "对 $A$ 先做行变换消去主对角线下方元素（左乘下三角 $P$），再做列变换消去上方元素（右乘上三角 $Q$）。验证 C：$PA=\\begin{pmatrix}1&0&-1\\\\0&1&-3\\\\0&0&0\\end{pmatrix}$，再右乘 $Q$ 得 $\\mathrm{diag}(1,1,0)$。A、B 只做了一边，结果不是对角阵；D 的乘积也不是对角阵。",
    "keyPoints": [
     "初等矩阵",
     "等价标准形"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2021-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分",
    "type": "blank",
    "question": "$\\displaystyle\\int_{-\\infty}^{+\\infty} |x| \\cdot 3^{-x^2}\\,\\mathrm{d}x =$ ______．",
    "correctAnswer": "$\\dfrac{1}{\\ln3}$",
    "explanation": "被积函数为偶函数：原式 $=2\\int_0^{+\\infty}xe^{-x^2\\ln3}dx=2\\cdot\\frac{1}{2\\ln3}=\\frac1{\\ln3}$。",
    "keyPoints": [
     "对称性",
     "反常积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程二阶导数",
    "type": "blank",
    "question": "设函数 $y = y(x)$ 由参数方程 $\\begin{cases} x = 2\\mathrm{e}^t + t + 1, \\\\ y = 4(t-1)\\mathrm{e}^t + t^2 \\end{cases}$ 所确定，则 $\\left.\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{t=0} =$ ______．",
    "correctAnswer": "$\\dfrac23$",
    "explanation": "$\\frac{dx}{dt}=2e^t+1$，$\\frac{dy}{dt}=4te^t+2t=2t(2e^t+1)$，所以 $\\frac{dy}{dx}=2t$，$\\frac{d^2y}{dx^2}=\\frac{2}{2e^t+1}$，$t=0$ 时为 $\\frac23$。",
    "keyPoints": [
     "参数方程求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数偏导数",
    "type": "blank",
    "question": "设函数 $z = z(x,y)$ 由方程 $(x+1)z + y\\ln z - \\arctan 2xy = 1$ 确定，则 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(0,2)} =$ ______．",
    "correctAnswer": "$1$",
    "explanation": "$x=0,y=2$ 时方程为 $z+2\\ln z=1$，得 $z=1$。两边对 $x$ 求偏导：$z+(x+1)z_x+\\frac{y}{z}z_x-\\frac{2y}{1+4x^2y^2}=0$，代入得 $1+z_x+2z_x-4=0$，$z_x=1$。",
    "keyPoints": [
     "隐函数求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "交换积分次序与变限积分求导",
    "type": "blank",
    "question": "已知函数 $f(t) = \\displaystyle\\int_{1}^{t^2} \\mathrm{d}x \\int_{\\sqrt{x}}^{t} \\sin \\dfrac{x}{y}\\,\\mathrm{d}y$，则 $f'\\left(\\dfrac{\\pi}{2}\\right) =$ ______．",
    "correctAnswer": "$\\dfrac{\\pi}{2}\\cos\\dfrac{2}{\\pi}$",
    "explanation": "区域 $1\\le x\\le t^2,\\ \\sqrt x\\le y\\le t$ 改写为 $1\\le y\\le t,\\ 1\\le x\\le y^2$。内层 $\\int_1^{y^2}\\sin\\frac xy dx=y\\left(\\cos\\frac1y-\\cos y\\right)$，故 $f(t)=\\int_1^ty\\left(\\cos\\frac1y-\\cos y\\right)dy$，$f'(t)=t\\left(\\cos\\frac1t-\\cos t\\right)$，$f'(\\frac\\pi2)=\\frac\\pi2\\cos\\frac2\\pi$。",
    "keyPoints": [
     "交换积分次序",
     "变限积分求导"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶常系数线性齐次方程",
    "type": "blank",
    "question": "微分方程 $y''' - y = 0$ 的通解为 ______．",
    "correctAnswer": "$y=C_1\\mathrm e^{x}+\\mathrm e^{-\\frac x2}\\left(C_2\\cos\\dfrac{\\sqrt3}{2}x+C_3\\sin\\dfrac{\\sqrt3}{2}x\\right)$",
    "explanation": "特征方程 $r^3-1=(r-1)(r^2+r+1)=0$，根 $r=1$，$r=-\\frac12\\pm\\frac{\\sqrt3}2i$，据此写出通解。",
    "keyPoints": [
     "特征方程",
     "复根对应的解"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "行列式展开",
    "type": "blank",
    "question": "多项式 $f(x) = \\begin{vmatrix} x & x & 1 & 2x \\\\ 1 & x & 2 & -1 \\\\ 2 & 1 & x & 1 \\\\ 2 & -1 & 1 & x \\end{vmatrix}$ 中 $x^3$ 项的系数为 ______．",
    "correctAnswer": "$-5$",
    "explanation": "$x^3$ 项来自展开式中含三个 $x$ 因子的项。含 $x$ 的元素：$a_{11},a_{12},a_{14},a_{22},a_{33},a_{44}$。只有两类排列给出 $x^3$：$a_{12}a_{21}a_{33}a_{44}=x\\cdot1\\cdot x\\cdot x$，符号为负，贡献 $-x^3$；$a_{14}a_{22}a_{33}a_{41}=2x\\cdot x\\cdot x\\cdot2$ 是 $x^3$ 项乘 4，排列 $(4,2,3,1)$ 为奇排列，贡献 $-4x^3$。合计 $-5$（sympy 展开得 $x^4-5x^3-2x^2+13x+5$）。",
    "keyPoints": [
     "行列式定义",
     "排列的奇偶性"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2021-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（通分+泰勒）",
    "type": "analysis",
    "question": "求极限 $\\displaystyle\\lim_{x\\to 0} \\left(\\dfrac{1 + \\int_{0}^{x} \\mathrm{e}^{t^2}\\,\\mathrm{d}t}{\\mathrm{e}^x - 1} - \\dfrac{1}{\\sin x}\\right)$．",
    "correctAnswer": "$\\dfrac12$",
    "explanation": "通分后分母 $\\sim x^2$，分子用泰勒展开到 $x^2$ 项即可。",
    "steps": [
     "原式 $=\\lim\\limits_{x\\to0}\\dfrac{\\sin x\\left(1+\\int_0^xe^{t^2}dt\\right)-(e^x-1)}{(e^x-1)\\sin x}$，分母 $\\sim x^2$。",
     "$\\int_0^xe^{t^2}dt=x+\\frac{x^3}3+o(x^3)$，$\\sin x=x-\\frac{x^3}{6}+o(x^3)$，故 $\\sin x\\left(1+\\int_0^xe^{t^2}dt\\right)=x+x^2+o(x^2)$。",
     "$e^x-1=x+\\frac{x^2}2+o(x^2)$，分子 $=\\frac{x^2}{2}+o(x^2)$。",
     "极限为 $\\dfrac{x^2/2}{x^2}\\to\\dfrac12$。"
    ],
    "keyPoints": [
     "泰勒公式",
     "等价无穷小"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "凹凸性与渐近线",
    "type": "analysis",
    "question": "已知 $f(x) = \\dfrac{x|x|}{1+x}$，求 $f(x)$ 的凹凸区间及渐近线．",
    "correctAnswer": "凹区间 $(-\\infty,-1)$、$(0,+\\infty)$，凸区间 $(-1,0)$；铅直渐近线 $x=-1$，斜渐近线 $y=x-1$（$x\\to+\\infty$）与 $y=-x+1$（$x\\to-\\infty$）",
    "explanation": "去掉绝对值分段，用多项式除法写成\"直线+真分式\"，二阶导与渐近线都能直接读出。",
    "steps": [
     "$x\\ge0$：$f(x)=\\frac{x^2}{1+x}=x-1+\\frac1{1+x}$；$x<0$（$x\\ne-1$）：$f(x)=-\\frac{x^2}{1+x}=-x+1-\\frac1{1+x}$。",
     "$x>0$：$f''(x)=\\frac{2}{(1+x)^3}>0$；$x<0$：$f''(x)=-\\frac{2}{(1+x)^3}$，在 $(-\\infty,-1)$ 上 $>0$，在 $(-1,0)$ 上 $<0$。",
     "因此凹区间为 $(-\\infty,-1)$ 与 $(0,+\\infty)$，凸区间为 $(-1,0)$；$f$ 在 $x=0$ 连续且两侧凹凸性改变，$(0,0)$ 为拐点。",
     "$\\lim_{x\\to-1}f(x)=\\infty$，铅直渐近线 $x=-1$；$x\\to+\\infty$ 时 $f-(x-1)=\\frac1{1+x}\\to0$，斜渐近线 $y=x-1$；$x\\to-\\infty$ 时 $f-(-x+1)\\to0$，斜渐近线 $y=-x+1$；无水平渐近线。"
    ],
    "keyPoints": [
     "凹凸区间",
     "拐点",
     "渐近线"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "弧长与旋转曲面面积",
    "type": "analysis",
    "question": "设函数 $f(x)$ 满足 $\\displaystyle\\int \\dfrac{f(x)}{\\sqrt{x}}\\,\\mathrm{d}x = \\dfrac{1}{6}x^2 - x + C$，$L$ 为曲线 $y = f(x)\\ (4 \\leqslant x \\leqslant 9)$，$L$ 的弧长为 $s$，$L$ 绕 $x$ 轴旋转一周所形成的曲面面积为 $A$，求 $s$ 与 $A$．",
    "correctAnswer": "$s=\\dfrac{22}{3}$，$A=\\dfrac{425\\pi}{9}$",
    "explanation": "由不定积分求导得 $f$，$\\sqrt{1+f'^2}$ 恰为完全平方，弧长与侧面积都化为多项式积分。",
    "steps": [
     "$\\frac{f(x)}{\\sqrt x}=\\frac x3-1$，故 $f(x)=\\frac13x^{3/2}-x^{1/2}$，$f'(x)=\\frac{\\sqrt x}{2}-\\frac{1}{2\\sqrt x}=\\frac{x-1}{2\\sqrt x}$。",
     "$1+f'^2=\\frac{(x+1)^2}{4x}$，$\\sqrt{1+f'^2}=\\frac{x+1}{2\\sqrt x}$。",
     "$s=\\int_4^9\\frac{x+1}{2\\sqrt x}dx=\\left[\\frac{x^{3/2}}3+\\sqrt x\\right]_4^9=12-\\frac{14}3=\\frac{22}3$。",
     "$A=\\int_4^92\\pi f(x)\\sqrt{1+f'^2}dx=2\\pi\\int_4^9\\sqrt x\\left(\\frac x3-1\\right)\\frac{x+1}{2\\sqrt x}dx=\\pi\\int_4^9\\left(\\frac{x^2}3-\\frac{2x}3-1\\right)dx=\\pi\\left[\\frac{x^3}9-\\frac{x^2}3-x\\right]_4^9=\\frac{425\\pi}9$。"
    ],
    "keyPoints": [
     "弧长公式",
     "旋转曲面面积"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性方程与最值",
    "type": "analysis",
    "question": "设 $y = y(x)\\ (x > 0)$ 满足微分方程 $xy' - 6y = -6$，且满足 $y(\\sqrt{3}) = 10$，\n\n（Ⅰ）求 $y(x)$；\n\n（Ⅱ）设 $P$ 为曲线 $y = y(x)$ 上的一点，曲线 $y = y(x)$ 在点 $P$ 的法线在 $y$ 轴上的截距为 $I_P$，为使 $I_P$ 最小，求 $P$ 的坐标．",
    "correctAnswer": "$y=1+\\dfrac{x^6}{3}$；$P\\left(1,\\dfrac43\\right)$",
    "explanation": "一阶线性方程求出 $y$；写出法线方程求 $y$ 轴截距 $I_P(x)$，求导找最小值点。",
    "steps": [
     "（Ⅰ）方程化为 $y'-\\frac6xy=-\\frac6x$，通解 $y=1+Cx^6$。由 $y(\\sqrt3)=1+27C=10$ 得 $C=\\frac13$，$y=1+\\frac{x^6}3$。",
     "（Ⅱ）设 $P(x,y(x))$，$y'=2x^5$，法线 $Y-y=-\\frac{1}{2x^5}(X-x)$。令 $X=0$：$I_P=y+\\frac{x}{2x^5}=1+\\frac{x^6}3+\\frac{1}{2x^4}$（$x>0$）。",
     "$I_P'(x)=2x^5-\\frac{2}{x^5}=\\frac{2(x^{10}-1)}{x^5}$，$0<x<1$ 时 $<0$，$x>1$ 时 $>0$，$x=1$ 为最小值点。",
     "所求点 $P\\left(1,\\frac43\\right)$，此时 $I_P$ 最小值为 $\\frac{11}6$。"
    ],
    "keyPoints": [
     "一阶线性微分方程",
     "法线方程",
     "一元函数最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标，双纽线）",
    "type": "analysis",
    "question": "曲线 $(x^2 + y^2)^2 = x^2 - y^2\\ (x \\geqslant 0, y \\geqslant 0)$ 与 $x$ 轴围成的区域为 $D$，求 $\\displaystyle\\iint_D xy\\,\\mathrm{d}x\\mathrm{d}y$．",
    "correctAnswer": "$\\dfrac1{48}$",
    "explanation": "双纽线在极坐标下为 $r^2=\\cos2\\theta$，第一象限部分 $0\\le\\theta\\le\\frac\\pi4$。",
    "steps": [
     "$D:\\ 0\\le\\theta\\le\\frac\\pi4,\\ 0\\le r\\le\\sqrt{\\cos2\\theta}$。",
     "$\\iint_Dxy\\,dxdy=\\int_0^{\\pi/4}\\sin\\theta\\cos\\theta\\,d\\theta\\int_0^{\\sqrt{\\cos2\\theta}}r^3dr=\\int_0^{\\pi/4}\\frac{\\sin2\\theta}{2}\\cdot\\frac{\\cos^22\\theta}{4}d\\theta$。",
     "令 $u=\\cos2\\theta$，$du=-2\\sin2\\theta\\,d\\theta$：$=\\frac18\\cdot\\frac12\\int_0^1u^2du=\\frac1{48}$。"
    ],
    "keyPoints": [
     "极坐标下二重积分",
     "双纽线"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2021-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似对角化（含参数）",
    "type": "analysis",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 2 & 0 \\\\ 1 & a & b \\end{pmatrix}$ 仅有两个不同的特征值。若 $\\boldsymbol{A}$ 相似于对角矩阵，求常数 $a, b$ 的值，并求可逆矩阵 $\\boldsymbol{P}$，使得 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}$ 为对角矩阵．",
    "correctAnswer": "$a=1,b=1$ 时 $P=\\begin{pmatrix}-1&0&1\\\\1&0&1\\\\0&1&1\\end{pmatrix}$，$P^{-1}AP=\\mathrm{diag}(1,1,3)$；$a=-1,b=3$ 时 $P=\\begin{pmatrix}1&0&1\\\\1&0&-1\\\\0&1&-1\\end{pmatrix}$，$P^{-1}AP=\\mathrm{diag}(3,3,1)$（$P$ 不唯一）",
    "explanation": "特征多项式为 $(\\lambda-b)(\\lambda-1)(\\lambda-3)$，只有两个不同特征值要求 $b=1$ 或 $b=3$；可对角化要求二重特征值对应 $r(\\lambda E-A)=1$，由此定 $a$。",
    "steps": [
     "$|\\lambda E-A|=(\\lambda-b)[(\\lambda-2)^2-1]=(\\lambda-b)(\\lambda-1)(\\lambda-3)$。仅两个不同特征值，故 $b=1$ 或 $b=3$。",
     "$b=1$：$\\lambda=1$ 为二重根，$A-E=\\begin{pmatrix}1&1&0\\\\1&1&0\\\\1&a&0\\end{pmatrix}$，可对角化需秩为 1，得 $a=1$。属于 1 的特征向量 $(-1,1,0)^{\\mathrm T},(0,0,1)^{\\mathrm T}$；属于 3 的 $(1,1,1)^{\\mathrm T}$。取 $P=\\begin{pmatrix}-1&0&1\\\\1&0&1\\\\0&1&1\\end{pmatrix}$，$P^{-1}AP=\\mathrm{diag}(1,1,3)$。",
     "$b=3$：$\\lambda=3$ 为二重根，$A-3E=\\begin{pmatrix}-1&1&0\\\\1&-1&0\\\\1&a&0\\end{pmatrix}$，秩为 1 需 $a=-1$。属于 3 的特征向量 $(1,1,0)^{\\mathrm T},(0,0,1)^{\\mathrm T}$；属于 1 的 $(1,-1,-1)^{\\mathrm T}$。取 $P=\\begin{pmatrix}1&0&1\\\\1&0&-1\\\\0&1&-1\\end{pmatrix}$，$P^{-1}AP=\\mathrm{diag}(3,3,1)$。",
     "两种情形均经 sympy 验证 $P^{-1}AP$ 为对角阵。"
    ],
    "keyPoints": [
     "特征值",
     "可对角化的充要条件"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2020",
  "year": 2020,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2020 全国统考",
  "title": "2020 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2020 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2020年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2020年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2020/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2020/答案与解析.md",
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math2-Papers/main/papers/math2_2020.pdf"
  ],
  "questions": [
   {
    "id": "m2-2020-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较（变限积分）",
    "type": "choice",
    "question": "当 $x \\to 0^+$ 时，下列无穷小量中最高阶的是（　　）．",
    "options": [
     "A. $\\displaystyle\\int_{0}^{x} (\\mathrm{e}^{t^2} - 1)\\,\\mathrm{d}t$",
     "B. $\\displaystyle\\int_{0}^{x} \\ln(1 + \\sqrt{t^3})\\,\\mathrm{d}t$",
     "C. $\\displaystyle\\int_{0}^{\\sin x} \\sin t^2\\,\\mathrm{d}t$",
     "D. $\\displaystyle\\int_{0}^{1-\\cos x} \\sqrt{\\sin^3 t}\\,\\mathrm{d}t$"
    ],
    "correctAnswer": "D",
    "explanation": "变限积分 $\\int_0^{u(x)}g(t)dt$ 的阶可由\"被积函数阶+1，再乘上限的阶\"得到。A：$e^{t^2}-1\\sim t^2$，积分 $\\sim x^3/3$，3 阶；B：$\\ln(1+t^{3/2})\\sim t^{3/2}$，$\\frac52$ 阶；C：$\\sin t^2\\sim t^2$，上限 $\\sin x\\sim x$，3 阶；D：$\\sqrt{\\sin^3t}\\sim t^{3/2}$，积分 $\\sim\\frac25u^{5/2}$，而 $u=1-\\cos x\\sim\\frac{x^2}2$，故为 5 阶，最高。",
    "keyPoints": [
     "变限积分的无穷小阶",
     "等价无穷小"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "间断点的分类",
    "type": "choice",
    "question": "函数 $f(x) = \\dfrac{\\mathrm{e}^{\\frac{1}{x-1}}\\ln|1+x|}{(\\mathrm{e}^x - 1)(x-2)}$ 的第二类间断点的个数为（　　）．",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "可疑点为 $x=-1,0,1,2$。$x=-1$：$\\ln|1+x|\\to-\\infty$，其余因子有限非零，无穷间断；$x=0$：$\\frac{\\ln(1+x)}{e^x-1}\\to1$，极限为 $-\\frac{1}{2e}$，可去；$x=1$：$x\\to1^+$ 时 $e^{\\frac1{x-1}}\\to+\\infty$，第二类；$x=2$：分母趋于 0、分子非零，无穷间断。共 3 个第二类间断点。",
    "keyPoints": [
     "间断点分类",
     "单侧极限"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分换元",
    "type": "choice",
    "question": "$\\displaystyle\\int_{0}^{1} \\dfrac{\\arcsin\\sqrt{x}}{\\sqrt{x(1-x)}}\\,\\mathrm{d}x =$（　　）．",
    "options": [
     "A. $\\dfrac{\\pi^2}{4}$",
     "B. $\\dfrac{\\pi^2}{8}$",
     "C. $\\dfrac{\\pi}{4}$",
     "D. $\\dfrac{\\pi}{8}$"
    ],
    "correctAnswer": "A",
    "explanation": "令 $x=\\sin^2t$，$t\\in[0,\\frac\\pi2]$，则 $dx=2\\sin t\\cos t\\,dt$，$\\sqrt{x(1-x)}=\\sin t\\cos t$，$\\arcsin\\sqrt x=t$。原积分 $=\\int_0^{\\pi/2}2t\\,dt=\\frac{\\pi^2}{4}$。",
    "keyPoints": [
     "三角换元",
     "反常积分（瑕积分）计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶导数（泰勒展开法）",
    "type": "choice",
    "question": "设 $f(x) = x^2\\ln(1-x)$，当 $n \\geqslant 3$ 时，$f^{(n)}(0) =$（　　）．",
    "options": [
     "A. $-\\dfrac{n!}{n-2}$",
     "B. $\\dfrac{n!}{n-2}$",
     "C. $-\\dfrac{(n-2)!}{n}$",
     "D. $\\dfrac{(n-2)!}{n}$"
    ],
    "correctAnswer": "A",
    "explanation": "$\\ln(1-x)=-\\sum_{k\\ge1}\\frac{x^k}{k}$，所以 $x^2\\ln(1-x)=-\\sum_{k\\ge1}\\frac{x^{k+2}}{k}$。$x^n$ 的系数为 $-\\frac1{n-2}$（$n\\ge3$），而该系数等于 $\\frac{f^{(n)}(0)}{n!}$，故 $f^{(n)}(0)=-\\frac{n!}{n-2}$。",
    "keyPoints": [
     "麦克劳林展开",
     "高阶导数与展开式系数"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元函数的偏导数与极限",
    "type": "choice",
    "question": "关于函数 $f(x,y) = \\begin{cases} xy, & xy \\neq 0, \\\\ x, & y = 0, \\\\ y, & x = 0, \\end{cases}$ 给出如下结论：\n\n① $\\left.\\dfrac{\\partial f}{\\partial x}\\right|_{(0,0)} = 1$；\n\n② $\\left.\\dfrac{\\partial^2 f}{\\partial x \\partial y}\\right|_{(0,0)} = 1$；\n\n③ $\\lim_{(x,y)\\to(0,0)} f(x,y) = 0$；\n\n④ $\\lim_{y\\to 0}\\lim_{x\\to 0} f(x,y) = 0$．\n\n其中正确的个数是（　　）．",
    "options": [
     "A. 4",
     "B. 3",
     "C. 2",
     "D. 1"
    ],
    "correctAnswer": "B",
    "explanation": "① $f(x,0)=x$，故 $f_x(0,0)=1$，正确。② 当 $y\\ne0$ 时 $f(0,y)=y$，而 $x\\ne0$ 时 $f(x,y)=xy$，差商 $\\frac{xy-y}{x}$ 在 $x\\to0$ 时发散，$f_x(0,y)$ 不存在，从而混合偏导不存在，错误。③ $|f|\\le\\max(|xy|,|x|,|y|)\\to0$，正确。④ $y\\ne0$ 时 $\\lim_{x\\to0}f=\\lim xy=0$，再令 $y\\to0$ 得 0，正确。共 3 个。",
    "keyPoints": [
     "偏导数定义",
     "二重极限与累次极限"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "构造辅助函数判断不等式",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $[-2,2]$ 上可导，且 $f'(x) > f(x) > 0$，则（　　）．",
    "options": [
     "A. $\\dfrac{f(-2)}{f(-1)} > 1$",
     "B. $\\dfrac{f(0)}{f(-1)} > \\mathrm{e}$",
     "C. $\\dfrac{f(1)}{f(-1)} < \\mathrm{e}^2$",
     "D. $\\dfrac{f(2)}{f(-1)} < \\mathrm{e}^3$"
    ],
    "correctAnswer": "B",
    "explanation": "令 $F(x)=e^{-x}f(x)$，则 $F'(x)=e^{-x}(f'-f)>0$，$F$ 严格增。由 $F(0)>F(-1)$ 得 $f(0)>e\\,f(-1)$，即 B。另：$f'>0$ 使 $f$ 递增，A 错；$F(1)>F(-1)$、$F(2)>F(-1)$ 分别给出 $\\frac{f(1)}{f(-1)}>e^2$、$\\frac{f(2)}{f(-1)}>e^3$，C、D 都反了。",
    "keyPoints": [
     "构造函数 $e^{-x}f(x)$",
     "单调性"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "伴随矩阵与齐次方程组",
    "type": "choice",
    "question": "设 4 阶矩阵 $\\boldsymbol{A} = (a_{ij})_{4\\times 4}$ 不可逆，$a_{12}$ 的代数余子式 $A_{12} \\neq 0$，$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_4$ 为矩阵 $\\boldsymbol{A}$ 的列向量组，$\\boldsymbol{A}^*$ 为 $\\boldsymbol{A}$ 的伴随矩阵，则方程组 $\\boldsymbol{A}^*\\boldsymbol{X} = \\boldsymbol{0}$ 的通解为（　　）．",
    "options": [
     "A. $\\boldsymbol{X} = k_1\\boldsymbol{\\alpha}_1 + k_2\\boldsymbol{\\alpha}_2 + k_3\\boldsymbol{\\alpha}_3$，其中 $k_1, k_2, k_3$ 为任意常数",
     "B. $\\boldsymbol{X} = k_1\\boldsymbol{\\alpha}_1 + k_2\\boldsymbol{\\alpha}_2 + k_3\\boldsymbol{\\alpha}_4$，其中 $k_1, k_2, k_3$ 为任意常数",
     "C. $\\boldsymbol{X} = k_1\\boldsymbol{\\alpha}_1 + k_2\\boldsymbol{\\alpha}_3 + k_3\\boldsymbol{\\alpha}_4$，其中 $k_1, k_2, k_3$ 为任意常数",
     "D. $\\boldsymbol{X} = k_1\\boldsymbol{\\alpha}_2 + k_2\\boldsymbol{\\alpha}_3 + k_3\\boldsymbol{\\alpha}_4$，其中 $k_1, k_2, k_3$ 为任意常数"
    ],
    "correctAnswer": "C",
    "explanation": "$A$ 不可逆而 $A_{12}\\ne0$，说明 $r(A)=3$，从而 $r(A^*)=1$，$A^*X=0$ 的解空间是 3 维。又 $A^*A=|A|E=O$，$A$ 的各列都是解。$A_{12}\\ne0$ 意味着划去第 1 行第 2 列的 3 阶子式非零，于是 $\\alpha_1,\\alpha_3,\\alpha_4$ 线性无关，可作基础解系，选 C。",
    "keyPoints": [
     "$r(A^*)$ 与 $r(A)$",
     "$A^*A=|A|E$",
     "基础解系"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2020-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似对角化中的 $P$",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为 3 阶矩阵，$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2$ 为 $\\boldsymbol{A}$ 的属于特征值 1 的线性无关的特征向量，$\\boldsymbol{\\alpha}_3$ 为 $\\boldsymbol{A}$ 的属于特征值 $-1$ 的特征向量，则使得 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ 的可逆矩阵 $\\boldsymbol{P}$ 为（　　）．",
    "options": [
     "A. $(\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_2, -\\boldsymbol{\\alpha}_3)$",
     "B. $(\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_2, -\\boldsymbol{\\alpha}_3)$",
     "C. $(\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_3, -\\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_2)$",
     "D. $(\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_2, -\\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_2)$"
    ],
    "correctAnswer": "D",
    "explanation": "$P$ 的第 1、3 列须是属于 1 的特征向量，第 2 列须是属于 $-1$ 的特征向量，且三列线性无关。$\\alpha_1+\\alpha_2$、$\\alpha_2$ 属于 1，$-\\alpha_3$ 属于 $-1$，且无关，故 D 满足。$\\alpha_1+\\alpha_3$ 是不同特征值特征向量之和，不是特征向量，排除 A、C；B 的第 2 列是 $\\alpha_2$（属于 1），位置不对。",
    "keyPoints": [
     "特征向量的线性组合",
     "对角化矩阵的列顺序"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2020-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程二阶导数",
    "type": "blank",
    "question": "设 $\\begin{cases} x = \\sqrt{t^2+1}, \\\\ y = \\ln(t + \\sqrt{t^2+1}), \\end{cases}$ 则 $\\left.\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{t=1} =$ ______．",
    "correctAnswer": "$-\\sqrt2$",
    "explanation": "$\\frac{dy}{dt}=\\frac1{\\sqrt{t^2+1}}$，$\\frac{dx}{dt}=\\frac{t}{\\sqrt{t^2+1}}$，故 $\\frac{dy}{dx}=\\frac1t$。再对 $x$ 求导：$\\frac{d^2y}{dx^2}=\\frac{-1/t^2}{t/\\sqrt{t^2+1}}=-\\frac{\\sqrt{t^2+1}}{t^3}$，$t=1$ 时为 $-\\sqrt2$。",
    "keyPoints": [
     "参数方程求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "交换积分次序",
    "type": "blank",
    "question": "$\\displaystyle\\int_{0}^{1}\\mathrm{d}y\\int_{\\sqrt{y}}^{1} \\sqrt{x^3+1}\\,\\mathrm{d}x =$ ______．",
    "correctAnswer": "$\\dfrac29(2\\sqrt2-1)$",
    "explanation": "区域为 $0\\le y\\le x^2,\\ 0\\le x\\le1$。交换次序得 $\\int_0^1\\sqrt{x^3+1}\\,x^2dx=\\frac29(x^3+1)^{3/2}\\Big|_0^1=\\frac29(2\\sqrt2-1)$。",
    "keyPoints": [
     "交换积分次序"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "全微分",
    "type": "blank",
    "question": "设 $z = \\arctan[xy + \\sin(x+y)]$，则 $\\mathrm{d}z\\big|_{(0,\\pi)} =$ ______．",
    "correctAnswer": "$(\\pi-1)\\,\\mathrm dx-\\mathrm dy$",
    "explanation": "记 $u=xy+\\sin(x+y)$，在 $(0,\\pi)$ 处 $u=0$。$z_x=\\frac{y+\\cos(x+y)}{1+u^2}=\\pi-1$，$z_y=\\frac{x+\\cos(x+y)}{1+u^2}=-1$，所以 $dz=(\\pi-1)dx-dy$。",
    "keyPoints": [
     "复合函数偏导",
     "全微分"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的物理应用（水压力）",
    "type": "blank",
    "question": "斜边长为 $2a$ 的等腰直角三角形平板铅直地沉入水中，且斜边与水面相齐，记重力加速度为 $g$，水密度为 $\\rho$，则该平板一侧所受的水压力为 ______．",
    "correctAnswer": "$\\dfrac13\\rho g a^3$",
    "explanation": "斜边在水面，直角顶点在深 $a$ 处。深度 $h$ 处平板宽 $2(a-h)$，压强 $\\rho gh$。压力 $F=\\int_0^a\\rho gh\\cdot2(a-h)dh=2\\rho g\\left(\\frac{a^3}{2}-\\frac{a^3}{3}\\right)=\\frac13\\rho ga^3$。",
    "keyPoints": [
     "微元法",
     "静水压力"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二阶常系数齐次方程",
    "type": "blank",
    "question": "设 $y = y(x)$ 满足 $y'' + 2y' + y = 0$，且 $y(0) = 0$，$y'(0) = 1$，则 $\\displaystyle\\int_{0}^{+\\infty} y(x)\\,\\mathrm{d}x =$ ______．",
    "correctAnswer": "$1$",
    "explanation": "特征根 $-1$（二重），由初值得 $y=xe^{-x}$，$\\int_0^{+\\infty}xe^{-x}dx=1$。也可直接积分方程：$\\int_0^{\\infty}y\\,dx=-[y'+2y]_0^{\\infty}=y'(0)+2y(0)=1$。",
    "keyPoints": [
     "二阶线性方程",
     "反常积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "行列式计算",
    "type": "blank",
    "question": "行列式 $\\begin{vmatrix} a & 0 & -1 & 1 \\\\ 0 & a & 1 & -1 \\\\ -1 & 1 & a & 0 \\\\ 1 & -1 & 0 & a \\end{vmatrix} =$ ______．",
    "correctAnswer": "$a^2(a^2-4)$（即 $a^4-4a^2$）",
    "explanation": "第 1 行加到第 2 行，第 3 行加到第 4 行，得第 2 行 $(a,a,0,0)$、第 4 行 $(0,0,a,a)$；再第 1 列减第 2 列、第 3 列减第 4 列，第 2、4 行各只剩一个非零元 $a$。按这两行展开得 $D=a^2\\begin{vmatrix}a&-2\\\\-2&a\\end{vmatrix}=a^2(a^2-4)$（sympy 已核对）。",
    "keyPoints": [
     "行列式的初等变换"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2020-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "斜渐近线",
    "type": "analysis",
    "question": "求曲线 $y = \\dfrac{x^{1+x}}{(1+x)^x}\\ (x > 0)$ 的斜渐近线方程．",
    "correctAnswer": "$y=\\dfrac{x}{\\mathrm e}+\\dfrac1{2\\mathrm e}$",
    "explanation": "取对数展开：$\\ln\\frac yx=-x\\ln\\left(1+\\frac1x\\right)=-1+\\frac1{2x}+O\\left(\\frac1{x^2}\\right)$，于是 $y=\\frac xe\\left(1+\\frac1{2x}+O(\\frac1{x^2})\\right)$，得 $k=\\frac1e$，$b=\\frac1{2e}$。",
    "steps": [
     "$k=\\lim\\limits_{x\\to+\\infty}\\frac yx=\\lim\\left(\\frac{x}{1+x}\\right)^x=\\lim\\left(1+\\frac1x\\right)^{-x}=\\mathrm e^{-1}$。",
     "$\\frac yx=\\exp\\left[-x\\ln\\left(1+\\frac1x\\right)\\right]=\\exp\\left[-1+\\frac1{2x}+O\\left(\\frac1{x^2}\\right)\\right]=\\frac1e\\left(1+\\frac1{2x}+O\\left(\\frac1{x^2}\\right)\\right)$。",
     "$b=\\lim\\limits_{x\\to+\\infty}\\left(y-\\frac xe\\right)=\\lim\\frac{x}{e}\\left(\\frac1{2x}+O\\left(\\frac1{x^2}\\right)\\right)=\\frac1{2e}$。",
     "斜渐近线为 $y=\\dfrac1{\\mathrm e}x+\\dfrac1{2\\mathrm e}$。"
    ],
    "keyPoints": [
     "斜渐近线",
     "泰勒展开"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分求导与连续性",
    "type": "analysis",
    "question": "已知函数 $f(x)$ 连续且 $\\lim_{x\\to 0} \\dfrac{f(x)}{x} = 1$，$g(x) = \\displaystyle\\int_{0}^{1} f(xt)\\,\\mathrm{d}t$，求 $g'(x)$，并证明 $g'(x)$ 在 $x = 0$ 处连续．",
    "correctAnswer": "$g'(x)=\\begin{cases}\\dfrac{f(x)}{x}-\\dfrac{1}{x^2}\\displaystyle\\int_0^xf(u)\\,du,&x\\ne0\\\\ \\dfrac12,&x=0\\end{cases}$，且 $\\lim_{x\\to0}g'(x)=\\dfrac12=g'(0)$",
    "explanation": "先换元 $u=xt$ 把参数移到积分限上，分 $x\\ne0$ 与 $x=0$ 求导，$x=0$ 处用导数定义，再验证 $\\lim_{x\\to0}g'(x)=g'(0)$。",
    "steps": [
     "由 $\\lim_{x\\to0}\\frac{f(x)}x=1$ 及 $f$ 连续得 $f(0)=0$，故 $g(0)=\\int_0^1f(0)dt=0$。",
     "$x\\ne0$ 时令 $u=xt$：$g(x)=\\frac1x\\int_0^xf(u)du$，所以 $g'(x)=\\frac{f(x)}{x}-\\frac1{x^2}\\int_0^xf(u)du$。",
     "$x=0$ 处：$g'(0)=\\lim\\limits_{x\\to0}\\frac{g(x)-g(0)}{x}=\\lim\\frac{\\int_0^xf(u)du}{x^2}=\\lim\\frac{f(x)}{2x}=\\frac12$。",
     "$\\lim\\limits_{x\\to0}g'(x)=\\lim\\frac{f(x)}x-\\lim\\frac{\\int_0^xf(u)du}{x^2}=1-\\frac12=\\frac12=g'(0)$，故 $g'(x)$ 在 $x=0$ 处连续。"
    ],
    "keyPoints": [
     "变限积分换元",
     "导数定义",
     "洛必达法则"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二元函数极值",
    "type": "analysis",
    "question": "求函数 $f(x,y) = x^3 + 8y^3 - xy$ 的极值．",
    "correctAnswer": "极小值 $f\\left(\\dfrac16,\\dfrac1{12}\\right)=-\\dfrac1{216}$，无极大值",
    "explanation": "求驻点后用 $AC-B^2$ 判别：$(0,0)$ 不是极值点，$(\\frac16,\\frac1{12})$ 为极小值点。",
    "steps": [
     "$f_x=3x^2-y=0$，$f_y=24y^2-x=0$。由 $y=3x^2$ 代入得 $x(216x^3-1)=0$，驻点 $(0,0)$、$\\left(\\frac16,\\frac1{12}\\right)$。",
     "$A=f_{xx}=6x$，$B=f_{xy}=-1$，$C=f_{yy}=48y$。",
     "$(0,0)$：$AC-B^2=-1<0$，不是极值点。",
     "$\\left(\\frac16,\\frac1{12}\\right)$：$A=1>0$，$C=4$，$AC-B^2=3>0$，为极小值点，极小值 $f=\\frac1{216}+\\frac1{216}-\\frac1{72}=-\\frac1{216}$。"
    ],
    "keyPoints": [
     "驻点",
     "二元极值充分条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数方程与旋转体体积",
    "type": "analysis",
    "question": "设函数 $f(x)$ 的定义域为 $(0, +\\infty)$ 且满足 $2f(x) + x^2 f\\left(\\dfrac{1}{x}\\right) = \\dfrac{x^2 + 2x}{\\sqrt{1+x^2}}$，求 $f(x)$，并求曲线 $y = f(x)$，$y = \\dfrac{1}{2}$，$y = \\dfrac{\\sqrt{3}}{2}$ 及 $y$ 轴所围图形绕 $x$ 轴旋转所成旋转体的体积．",
    "correctAnswer": "$f(x)=\\dfrac{x}{\\sqrt{1+x^2}}$，$V=\\dfrac{\\pi^2}{6}$",
    "explanation": "以 $\\frac1x$ 代 $x$ 得到第二个方程，联立消去 $f(\\frac1x)$ 求出 $f$；体积用柱壳法对 $y$ 积分。",
    "steps": [
     "以 $\\frac1x$ 代入：$2f\\left(\\frac1x\\right)+\\frac1{x^2}f(x)=\\frac{1+2x}{x\\sqrt{1+x^2}}$（$x>0$）。",
     "由此 $f\\left(\\frac1x\\right)=\\frac12\\left[\\frac{1+2x}{x\\sqrt{1+x^2}}-\\frac{f(x)}{x^2}\\right]$，代回原式：$\\frac32f(x)=\\frac{x^2+2x}{\\sqrt{1+x^2}}-\\frac{x+2x^2}{2\\sqrt{1+x^2}}=\\frac{3x}{2\\sqrt{1+x^2}}$，得 $f(x)=\\frac{x}{\\sqrt{1+x^2}}$。",
     "反解 $x=\\frac{y}{\\sqrt{1-y^2}}$。图形为 $\\frac12\\le y\\le\\frac{\\sqrt3}2$、$0\\le x\\le\\frac{y}{\\sqrt{1-y^2}}$，绕 $x$ 轴旋转，柱壳法：$V=\\int_{1/2}^{\\sqrt3/2}2\\pi y\\cdot\\frac{y}{\\sqrt{1-y^2}}dy$。",
     "令 $y=\\sin t$：$V=2\\pi\\int_{\\pi/6}^{\\pi/3}\\sin^2t\\,dt=2\\pi\\left[\\frac t2-\\frac{\\sin2t}4\\right]_{\\pi/6}^{\\pi/3}=2\\pi\\cdot\\frac{\\pi}{12}=\\frac{\\pi^2}6$。"
    ],
    "keyPoints": [
     "函数方程",
     "旋转体体积（柱壳法）",
     "三角换元"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标）",
    "type": "analysis",
    "question": "平面区域 $D$ 由直线 $x = 1$，$x = 2$，$y = x$ 与 $x$ 轴围成，计算 $\\displaystyle\\iint_D \\dfrac{\\sqrt{x^2+y^2}}{x}\\,\\mathrm{d}x\\mathrm{d}y$．",
    "correctAnswer": "$\\dfrac34\\left[\\sqrt2+\\ln(1+\\sqrt2)\\right]$",
    "explanation": "区域在极坐标下为 $0\\le\\theta\\le\\frac\\pi4$，$\\frac1{\\cos\\theta}\\le r\\le\\frac2{\\cos\\theta}$，被积函数化为 $\\frac{1}{\\cos\\theta}$，最后归结为 $\\int\\sec^3\\theta\\,d\\theta$。",
    "steps": [
     "$D:\\ 0\\le\\theta\\le\\frac\\pi4,\\ \\sec\\theta\\le r\\le2\\sec\\theta$；$\\frac{\\sqrt{x^2+y^2}}{x}=\\frac{1}{\\cos\\theta}$。",
     "$I=\\int_0^{\\pi/4}\\frac{1}{\\cos\\theta}d\\theta\\int_{\\sec\\theta}^{2\\sec\\theta}r\\,dr=\\frac32\\int_0^{\\pi/4}\\sec^3\\theta\\,d\\theta$。",
     "分部积分得 $\\int\\sec^3\\theta\\,d\\theta=\\frac12\\left(\\sec\\theta\\tan\\theta+\\ln|\\sec\\theta+\\tan\\theta|\\right)+C$。",
     "$I=\\frac34\\left[\\sqrt2+\\ln(1+\\sqrt2)\\right]\\approx1.7217$。"
    ],
    "keyPoints": [
     "极坐标下二重积分",
     "$\\int\\sec^3\\theta\\,d\\theta$"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "中值定理证明",
    "type": "analysis",
    "question": "设 $f(x) = \\displaystyle\\int_{1}^{x} \\mathrm{e}^{t^2}\\,\\mathrm{d}t$．\n\n（Ⅰ）证明：存在 $\\xi \\in (1,2)$，使得 $f(\\xi) = (2-\\xi)\\mathrm{e}^{\\xi^2}$；\n\n（Ⅱ）证明：存在 $\\eta \\in (1,2)$，使得 $f(2) = \\ln 2 \\cdot \\eta\\mathrm{e}^{\\eta^2}$．",
    "correctAnswer": "证明见步骤",
    "explanation": "（Ⅰ）把结论改写为 $[(x-2)f(x)]'=0$，对 $(x-2)f(x)$ 在 $[1,2]$ 用罗尔定理；（Ⅱ）$f(2)=f(2)-f(1)$，与 $\\ln2=\\ln2-\\ln1$ 作比，用柯西中值定理。",
    "steps": [
     "（Ⅰ）令 $\\varphi(x)=(x-2)f(x)$，在 $[1,2]$ 上连续可导，$\\varphi(1)=-f(1)=0$，$\\varphi(2)=0$。",
     "由罗尔定理，存在 $\\xi\\in(1,2)$ 使 $\\varphi'(\\xi)=f(\\xi)+(\\xi-2)e^{\\xi^2}=0$，即 $f(\\xi)=(2-\\xi)e^{\\xi^2}$。",
     "（Ⅱ）令 $g(x)=\\ln x$，$g'(x)=\\frac1x\\ne0$。对 $f,g$ 在 $[1,2]$ 上用柯西中值定理，存在 $\\eta\\in(1,2)$：$\\frac{f(2)-f(1)}{\\ln2-\\ln1}=\\frac{f'(\\eta)}{g'(\\eta)}=\\eta e^{\\eta^2}$。",
     "因 $f(1)=0$，得 $f(2)=\\ln2\\cdot\\eta e^{\\eta^2}$。"
    ],
    "keyPoints": [
     "罗尔定理",
     "柯西中值定理",
     "构造辅助函数"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "微分方程的几何应用",
    "type": "analysis",
    "question": "设曲线 $y = f(x)$ 可导，且 $f'(x) > 0$，曲线 $y = f(x)\\ (x \\geqslant 0)$ 经过坐标原点 $O$，其上任意一点 $M$ 处的切线与 $x$ 轴交于 $T$，又 $MP$ 垂直 $x$ 轴于点 $P$，已知由曲线 $y = f(x)$，直线 $MP$ 以及 $x$ 轴所围图形的面积与 $\\triangle MTP$ 的面积之比恒为 $3:2$，求满足上述条件的曲线方程．",
    "correctAnswer": "$y=Cx^3$（$C>0$）",
    "explanation": "设 $M(x,y)$，切线截出的次切距 $TP=\\frac{y}{y'}$，三角形面积 $\\frac{y^2}{2y'}$。由面积比列出积分方程，求导化为可降阶的二阶方程 $2y'^2=3yy''$，结合过原点求解。",
    "steps": [
     "切线 $Y-y=y'(X-x)$ 与 $x$ 轴交于 $X=x-\\frac{y}{y'}$，故 $|TP|=\\frac{y}{y'}$，$S_{\\triangle MTP}=\\frac{y^2}{2y'}$（$x>0$ 时 $y>0$，$y'>0$）。",
     "条件：$\\int_0^xf(t)dt=\\frac32\\cdot\\frac{y^2}{2y'}=\\frac{3y^2}{4y'}$。两边对 $x$ 求导：$y=\\frac34\\cdot\\frac{2yy'^2-y^2y''}{y'^2}$，整理得 $2y'^2=3yy''$。",
     "令 $y'=p$，$y''=p\\frac{dp}{dy}$：$2p^2=3yp\\frac{dp}{dy}$，即 $\\frac{dp}{p}=\\frac23\\frac{dy}{y}$，得 $p=C_1y^{2/3}$。",
     "$y^{-2/3}dy=C_1dx$，$3y^{1/3}=C_1x+C_2$。曲线过原点，$C_2=0$，所以 $y=Cx^3$，由 $f'>0$ 知 $C>0$。验证：$\\int_0^xCt^3dt=\\frac{Cx^4}4$，$\\frac{y^2}{2y'}=\\frac{Cx^4}6$，比为 $3:2$。"
    ],
    "keyPoints": [
     "微分方程建模",
     "可降阶方程（不显含 $x$）"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2020-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的可逆线性变换",
    "type": "analysis",
    "question": "设二次型 $f(x_1, x_2, x_3) = x_1^2 + x_2^2 + x_3^2 + 2ax_1x_2 + 2ax_1x_3 + 2ax_2x_3$ 经可逆线性变换 $\\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix} = \\boldsymbol{P}\\begin{pmatrix} y_1 \\\\ y_2 \\\\ y_3 \\end{pmatrix}$ 化为二次型 $g(y_1, y_2, y_3) = y_1^2 + y_2^2 + 4y_3^2 + 2y_1y_2$．\n\n（Ⅰ）求 $a$ 的值；\n\n（Ⅱ）求可逆矩阵 $\\boldsymbol{P}$．",
    "correctAnswer": "$a=-\\dfrac12$；$\\boldsymbol P=\\begin{pmatrix}1&2&\\frac{2\\sqrt3}{3}\\\\0&1&\\frac{4\\sqrt3}{3}\\\\0&1&0\\end{pmatrix}$（不唯一）",
    "explanation": "可逆线性变换保持秩与惯性指数。$g$ 的秩为 2、正惯性指数 2，由 $|A|=0$ 定出 $a$；再把 $f$、$g$ 分别配方成同一标准形，复合两个变换得 $P$。",
    "steps": [
     "$g=(y_1+y_2)^2+4y_3^2$，秩 2、正惯性指数 2。$f$ 的矩阵 $A=\\begin{pmatrix}1&a&a\\\\a&1&a\\\\a&a&1\\end{pmatrix}$，$|A|=(1-a)^2(1+2a)=0$，$a=1$ 或 $-\\frac12$。",
     "$a=1$ 时 $f=(x_1+x_2+x_3)^2$ 秩为 1，舍去，故 $a=-\\frac12$。",
     "$a=-\\frac12$：配方 $f=\\left(x_1-\\frac{x_2}2-\\frac{x_3}2\\right)^2+\\frac34(x_2-x_3)^2$。",
     "令 $x_1-\\frac{x_2}2-\\frac{x_3}2=y_1+y_2$，$\\frac{\\sqrt3}{2}(x_2-x_3)=2y_3$，$x_3=y_2$，则 $f=g$。",
     "解出 $x_3=y_2$，$x_2=y_2+\\frac{4}{\\sqrt3}y_3$，$x_1=y_1+2y_2+\\frac{2}{\\sqrt3}y_3$，所以 $P=\\begin{pmatrix}1&2&\\frac{2\\sqrt3}{3}\\\\0&1&\\frac{4\\sqrt3}{3}\\\\0&1&0\\end{pmatrix}$，$|P|=-\\frac{4\\sqrt3}{3}\\ne0$；经 sympy 验证 $P^{\\mathrm T}AP=\\begin{pmatrix}1&1&0\\\\1&1&0\\\\0&0&4\\end{pmatrix}$。"
    ],
    "keyPoints": [
     "合同变换不变量",
     "配方法"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2020-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似对角化",
    "type": "analysis",
    "question": "设 $\\boldsymbol{A}$ 为 2 阶矩阵，$\\boldsymbol{P} = (\\boldsymbol{\\alpha}, \\boldsymbol{A}\\boldsymbol{\\alpha})$，其中 $\\boldsymbol{\\alpha}$ 是非零向量且不是 $\\boldsymbol{A}$ 的特征向量．\n\n（Ⅰ）证明：$\\boldsymbol{P}$ 为可逆矩阵；\n\n（Ⅱ）若 $\\boldsymbol{A}^2\\boldsymbol{\\alpha} + \\boldsymbol{A}\\boldsymbol{\\alpha} - 6\\boldsymbol{\\alpha} = \\boldsymbol{0}$，求 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}$，并判断 $\\boldsymbol{A}$ 是否相似于对角矩阵．",
    "correctAnswer": "$\\boldsymbol P^{-1}\\boldsymbol A\\boldsymbol P=\\begin{pmatrix}0&6\\\\1&-1\\end{pmatrix}$；$A$ 相似于对角矩阵",
    "explanation": "（Ⅰ）$\\alpha$ 不是特征向量 $\\Rightarrow$ $A\\alpha$ 不是 $\\alpha$ 的倍数 $\\Rightarrow$ 两列无关。（Ⅱ）用条件把 $A^2\\alpha$ 表示为 $6\\alpha-A\\alpha$，写出 $AP=PB$；$B$ 有两个不同特征值 2、$-3$，$A\\sim B$ 可对角化。",
    "steps": [
     "（Ⅰ）若 $\\alpha,A\\alpha$ 线性相关，因 $\\alpha\\ne0$，存在 $k$ 使 $A\\alpha=k\\alpha$，与 $\\alpha$ 不是特征向量矛盾。故二者无关，$P$ 可逆。",
     "（Ⅱ）$A^2\\alpha=6\\alpha-A\\alpha$，所以 $AP=(A\\alpha,A^2\\alpha)=(\\alpha,A\\alpha)\\begin{pmatrix}0&6\\\\1&-1\\end{pmatrix}$。",
     "因此 $P^{-1}AP=B=\\begin{pmatrix}0&6\\\\1&-1\\end{pmatrix}$。",
     "$|\\lambda E-B|=\\lambda^2+\\lambda-6=(\\lambda-2)(\\lambda+3)$，特征值 $2,-3$ 互异，$B$ 可对角化，而 $A\\sim B$，所以 $A$ 相似于对角矩阵 $\\mathrm{diag}(2,-3)$。"
    ],
    "keyPoints": [
     "线性无关的判定",
     "相似矩阵",
     "特征值互异则可对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2019",
  "year": 2019,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2019 全国统考",
  "title": "2019 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2019 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2019年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2019年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2019/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2019/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2019年考研数学二试题及答案解析.pdf",
   "https://zhaokaifeng.com/4411/",
   "https://mathtong.com/kaoyan/shu2/zhenti/2019/2"
  ],
  "questions": [
   {
    "id": "m2-2019-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较",
    "type": "choice",
    "question": "当 $x \\to 0$ 时，若 $x - \\tan x$ 与 $x^k$ 是同阶无穷小，则 $k =$（　　）",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "$\\tan x=x+\\frac{x^3}{3}+o(x^3)$，所以 $x-\\tan x\\sim-\\frac{x^3}{3}$，与 $x^3$ 同阶，$k=3$。",
    "keyPoints": [
     "泰勒展开",
     "同阶无穷小"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "拐点",
    "type": "choice",
    "question": "曲线 $y = x\\sin x + 2\\cos x \\left(-\\dfrac{\\pi}{2} < x < \\dfrac{3\\pi}{2}\\right)$ 的拐点坐标为（　　）",
    "options": [
     "A. $\\left(\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$",
     "B. $(0, 2)$",
     "C. $(\\pi, -2)$",
     "D. $\\left(\\dfrac{3\\pi}{2}, -\\dfrac{3\\pi}{2}\\right)$"
    ],
    "correctAnswer": "C",
    "explanation": "$y'=x\\cos x-\\sin x$，$y''=-x\\sin x$。候选点 $x=0,\\pi$：在 $x=0$ 两侧 $x\\sin x>0$，$y''<0$ 不变号，不是拐点；在 $x=\\pi$ 两侧 $\\sin x$ 变号，$y''$ 由负变正，是拐点，$y(\\pi)=-2$。拐点为 $(\\pi,-2)$。",
    "keyPoints": [
     "拐点的判定（二阶导变号）"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ],
    "answerNote": "流传版本有两种选项顺序：本文件按 luxiaolu-30、fjh1997 及多份原卷扫描版排列（C 为 $(\\pi,-2)$）；wangziyu1234 及部分网站把 $(\\pi,-2)$ 列为 B、区间写作 $-\\frac\\pi2<x<2\\pi$。拐点本身无争议。"
   },
   {
    "id": "m2-2019-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分敛散性",
    "type": "choice",
    "question": "下列反常积分发散的是（　　）",
    "options": [
     "A. $\\int_{0}^{+\\infty} x\\mathrm{e}^{-x}\\,\\mathrm{d}x$",
     "B. $\\int_{0}^{+\\infty} x\\mathrm{e}^{-x^2}\\,\\mathrm{d}x$",
     "C. $\\int_{0}^{+\\infty} \\dfrac{\\arctan x}{1+x^2}\\,\\mathrm{d}x$",
     "D. $\\int_{0}^{+\\infty} \\dfrac{x}{1+x^2}\\,\\mathrm{d}x$"
    ],
    "correctAnswer": "D",
    "explanation": "A、B 可直接求出（分别为 1 和 $\\frac12$）；C 的原函数 $\\frac12\\arctan^2x$ 有界，收敛于 $\\frac{\\pi^2}{8}$。D 的原函数 $\\frac12\\ln(1+x^2)\\to+\\infty$，发散。",
    "keyPoints": [
     "无穷限反常积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "线性微分方程解的结构",
    "type": "choice",
    "question": "已知微分方程 $y'' + ay' + by = c\\mathrm{e}^x$ 的通解为 $y = (C_1 + C_2 x)\\mathrm{e}^{-x} + \\mathrm{e}^x$，则 $a, b, c$ 依次为（　　）",
    "options": [
     "A. $1,\\, 0,\\, 1$",
     "B. $1,\\, 0,\\, 2$",
     "C. $2,\\, 1,\\, 3$",
     "D. $2,\\, 1,\\, 4$"
    ],
    "correctAnswer": "D",
    "explanation": "齐次通解 $(C_1+C_2x)\\mathrm e^{-x}$ 说明 $-1$ 是二重特征根，特征方程 $(r+1)^2=r^2+2r+1$，$a=2,b=1$。$\\mathrm e^x$ 是特解，代入得 $(1+2+1)\\mathrm e^x=c\\,\\mathrm e^x$，$c=4$。",
    "keyPoints": [
     "特征根与通解",
     "特解代入"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分的比较",
    "type": "choice",
    "question": "已知平面区域 $D = \\left\\{(x,y) \\mid |x| + |y| \\leqslant \\dfrac{\\pi}{2}\\right\\}$，$I_1 = \\iint_D \\sqrt{x^2+y^2}\\,\\mathrm{d}x\\mathrm{d}y$，$I_2 = \\iint_D \\sin\\sqrt{x^2+y^2}\\,\\mathrm{d}x\\mathrm{d}y$，$I_3 = \\iint_D (1-\\cos\\sqrt{x^2+y^2})\\,\\mathrm{d}x\\mathrm{d}y$，则（　　）",
    "options": [
     "A. $I_3 < I_2 < I_1$",
     "B. $I_2 < I_1 < I_3$",
     "C. $I_1 < I_2 < I_3$",
     "D. $I_2 < I_3 < I_1$"
    ],
    "correctAnswer": "A",
    "explanation": "在 $D$ 上 $\\rho=\\sqrt{x^2+y^2}\\le\\frac\\pi2$。对 $0<\\rho\\le\\frac\\pi2$：$\\sin\\rho<\\rho$；$1-\\cos\\rho=2\\sin^2\\frac\\rho2\\le2\\sin\\frac\\rho2\\cos\\frac\\rho2=\\sin\\rho$（因 $\\frac\\rho2\\le\\frac\\pi4$），且仅在 $\\rho=\\frac\\pi2$ 处取等。积分保序得 $I_3<I_2<I_1$。",
    "keyPoints": [
     "积分保序性",
     "三角不等式"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲率与切线",
    "type": "choice",
    "question": "已知 $f(x), g(x)$ 2 阶可导且 2 阶导函数在 $x = a$ 处连续，则 $\\lim_{x\\to a} \\dfrac{f(x) - g(x)}{(x-a)^2} = 0$ 是曲线 $y = f(x)$ 和 $y = g(x)$ 在 $x = a$ 对应的点处相切且曲率相等的（　　）",
    "options": [
     "A. 充分非必要条件",
     "B. 充分必要条件",
     "C. 必要非充分条件",
     "D. 既非充分又非必要条件"
    ],
    "correctAnswer": "A",
    "explanation": "极限为 0 配合洛必达（二阶导连续）可推出 $f(a)=g(a)$、$f'(a)=g'(a)$、$f''(a)=g''(a)$，于是相切且曲率相等，条件充分。反之，曲率相等只要求 $|f''(a)|=|g''(a)|$，如 $f=x^2$、$g=-x^2$ 在 $a=0$ 处相切且曲率都为 2，但极限不为 0，不必要。",
    "keyPoints": [
     "曲率公式",
     "泰勒展开"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "伴随矩阵的秩",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 是 4 阶矩阵，$\\boldsymbol{A}^*$ 是 $\\boldsymbol{A}$ 的伴随矩阵。若线性方程组 $\\boldsymbol{A}\\boldsymbol{x} = \\boldsymbol{0}$ 的基础解系中只有 2 个向量，则 $r(\\boldsymbol{A}^*) =$（　　）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "A",
    "explanation": "基础解系含 2 个向量，$r(A)=4-2=2<n-1=3$，所以 $A$ 的所有 3 阶子式全为 0，$A^*=O$，$r(A^*)=0$。",
    "keyPoints": [
     "$r(A^*)$ 与 $r(A)$ 的关系"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2019-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的规范形",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 是 3 阶实对称矩阵，$\\boldsymbol{E}$ 是 3 阶单位矩阵。若 $\\boldsymbol{A}^2 + \\boldsymbol{A} = 2\\boldsymbol{E}$，且 $|\\boldsymbol{A}| = 4$，则二次型 $\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}$ 的规范形为（　　）",
    "options": [
     "A. $y_1^2 + y_2^2 + y_3^2$",
     "B. $y_1^2 + y_2^2 - y_3^2$",
     "C. $y_1^2 - y_2^2 - y_3^2$",
     "D. $-y_1^2 - y_2^2 - y_3^2$"
    ],
    "correctAnswer": "C",
    "explanation": "特征值满足 $\\lambda^2+\\lambda-2=0$，只能是 $1$ 或 $-2$。三个特征值之积 $|A|=4>0$，只能是 $1,-2,-2$。正惯性指数 1、负惯性指数 2，规范形 $y_1^2-y_2^2-y_3^2$。",
    "keyPoints": [
     "矩阵多项式与特征值",
     "惯性指数"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2019-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（$1^\\infty$ 型）",
    "type": "blank",
    "question": "$\\lim_{x\\to 0} (x + 2^x)^{\\frac{2}{x}} =$ ______。",
    "correctAnswer": "$4\\mathrm e^2$",
    "explanation": "取对数：$\\frac2x\\ln(x+2^x)=\\frac2x\\ln\\big(1+(x+2^x-1)\\big)\\sim\\frac{2(x+2^x-1)}{x}\\to2(1+\\ln2)$。极限为 $\\mathrm e^{2+2\\ln2}=4\\mathrm e^2$。",
    "keyPoints": [
     "$1^\\infty$ 型",
     "$a^x-1\\sim x\\ln a$"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程的切线",
    "type": "blank",
    "question": "曲线 $\\begin{cases} x = t - \\sin t \\\\ y = 1 - \\cos t \\end{cases}$ 在 $t = \\dfrac{3\\pi}{2}$ 对应点处的切线在 $y$ 轴上的截距为 ______。",
    "correctAnswer": "$2+\\dfrac{3\\pi}{2}$",
    "explanation": "$t=\\frac{3\\pi}{2}$ 时点为 $(\\frac{3\\pi}{2}+1,1)$，斜率 $\\frac{dy}{dx}=\\frac{\\sin t}{1-\\cos t}=-1$。切线 $y-1=-(x-\\frac{3\\pi}2-1)$，令 $x=0$ 得截距 $2+\\frac{3\\pi}{2}$。",
    "keyPoints": [
     "参数方程求导",
     "切线方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数偏导数",
    "type": "blank",
    "question": "设函数 $f(u)$ 可导，$z = yf\\left(\\dfrac{y^2}{x}\\right)$，则 $2x\\dfrac{\\partial z}{\\partial x} + y\\dfrac{\\partial z}{\\partial y} =$ ______。",
    "correctAnswer": "$yf\\left(\\dfrac{y^2}{x}\\right)$（即 $z$）",
    "explanation": "记 $u=\\frac{y^2}{x}$。$z_x=-\\frac{y^3}{x^2}f'(u)$，$z_y=f(u)+\\frac{2y^2}{x}f'(u)$。于是 $2xz_x+yz_y=-\\frac{2y^3}{x}f'+yf+\\frac{2y^3}{x}f'=yf(u)=z$。",
    "keyPoints": [
     "链式法则"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "弧长",
    "type": "blank",
    "question": "曲线 $y = \\ln\\cos x \\left(0 \\leqslant x \\leqslant \\dfrac{\\pi}{6}\\right)$ 的弧长为 ______。",
    "correctAnswer": "$\\dfrac12\\ln3$",
    "explanation": "$y'=-\\tan x$，$\\sqrt{1+y'^2}=\\sec x$。弧长 $s=\\int_0^{\\pi/6}\\sec x\\,dx=\\ln(\\sec x+\\tan x)\\big|_0^{\\pi/6}=\\ln\\left(\\frac{2}{\\sqrt3}+\\frac1{\\sqrt3}\\right)=\\ln\\sqrt3$。",
    "keyPoints": [
     "弧长公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分与分部积分",
    "type": "blank",
    "question": "已知函数 $f(x) = x\\int_{1}^{x} \\dfrac{\\sin t^2}{t}\\,\\mathrm{d}t$，则 $\\int_{0}^{1} f(x)\\,\\mathrm{d}x =$ ______。",
    "correctAnswer": "$\\dfrac{\\cos1-1}{4}$",
    "explanation": "记 $F(x)=\\int_1^x\\frac{\\sin t^2}{t}dt$，$F(1)=0$。$\\int_0^1xF(x)dx=\\left[\\frac{x^2}{2}F(x)\\right]_0^1-\\int_0^1\\frac{x^2}{2}\\cdot\\frac{\\sin x^2}{x}dx=-\\frac12\\int_0^1x\\sin x^2dx=-\\frac14(1-\\cos1)$。",
    "keyPoints": [
     "分部积分",
     "变上限积分求导"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "代数余子式",
    "type": "blank",
    "question": "已知矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 1 & -1 & 0 & 0 \\\\ -2 & 1 & -1 & 1 \\\\ 3 & -2 & 2 & -1 \\\\ 0 & 0 & 3 & 4 \\end{pmatrix}$，$A_{ij}$ 表示 $|\\boldsymbol{A}|$ 中 $(i,j)$ 元的代数余子式，则 $A_{11} - A_{12} =$ ______。",
    "correctAnswer": "$-4$",
    "explanation": "$A_{11}-A_{12}=1\\cdot A_{11}+(-1)A_{12}+0\\cdot A_{13}+0\\cdot A_{14}$，恰是按第一行展开 $|A|$ 的式子（第一行正是 $1,-1,0,0$），所以等于 $|A|$。计算得 $|A|=-4$。",
    "keyPoints": [
     "行列式按行展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2019-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "分段函数求导与极值",
    "type": "analysis",
    "question": "已知函数 $f(x) = \\begin{cases} x^{2x}, & x > 0 \\\\ x\\mathrm{e}^x + 1, & x \\leqslant 0 \\end{cases}$，求 $f'(x)$，并求 $f(x)$ 的极值。",
    "correctAnswer": "$f'(x)=\\begin{cases}2x^{2x}(\\ln x+1),&x>0\\\\(x+1)\\mathrm e^x,&x<0\\end{cases}$，$f'(0)$ 不存在；极小值 $f(-1)=1-\\mathrm e^{-1}$、$f(\\mathrm e^{-1})=\\mathrm e^{-2/\\mathrm e}$，极大值 $f(0)=1$",
    "explanation": "分段求导，分界点 $x=0$ 用定义判断可导性；再根据 $f'$ 的符号变化找极值（不可导点也可能是极值点）。",
    "steps": [
     "$x>0$：$x^{2x}=\\mathrm e^{2x\\ln x}$，$f'(x)=x^{2x}(2\\ln x+2)$。$x<0$：$f'(x)=(x+1)\\mathrm e^x$。",
     "$x=0$：$f(0)=1$，$\\lim\\limits_{x\\to0^+}x^{2x}=1$，$f$ 连续；右导数 $\\lim\\limits_{x\\to0^+}\\dfrac{\\mathrm e^{2x\\ln x}-1}{x}=\\lim\\limits_{x\\to0^+}2\\ln x=-\\infty$，故 $f'(0)$ 不存在（左导数为 1）。",
     "符号：$x<-1$ 时 $f'<0$，$-1<x<0$ 时 $f'>0$；$0<x<\\mathrm e^{-1}$ 时 $f'<0$，$x>\\mathrm e^{-1}$ 时 $f'>0$。",
     "所以 $x=-1$ 处取极小值 $f(-1)=1-\\mathrm e^{-1}$；$x=0$ 处取极大值 $f(0)=1$；$x=\\mathrm e^{-1}$ 处取极小值 $f(\\mathrm e^{-1})=\\mathrm e^{-2/\\mathrm e}$。"
    ],
    "keyPoints": [
     "幂指函数求导",
     "分段点可导性",
     "极值的第一充分条件"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "有理函数的不定积分",
    "type": "analysis",
    "question": "求不定积分 $\\int \\dfrac{3x+6}{(x-1)^2(x^2+x+1)}\\,\\mathrm{d}x$",
    "correctAnswer": "$-2\\ln|x-1|-\\dfrac{3}{x-1}+\\ln(x^2+x+1)+C$",
    "explanation": "先部分分式分解，再逐项积分；$\\frac{2x+1}{x^2+x+1}$ 的分子恰好是分母的导数。",
    "steps": [
     "设 $\\dfrac{3x+6}{(x-1)^2(x^2+x+1)}=\\dfrac{A}{x-1}+\\dfrac{B}{(x-1)^2}+\\dfrac{Cx+D}{x^2+x+1}$。令 $x=1$ 得 $B=\\dfrac93=3$；比较系数得 $A=-2$，$C=2$，$D=1$。",
     "$\\int\\dfrac{-2}{x-1}dx=-2\\ln|x-1|$，$\\int\\dfrac{3}{(x-1)^2}dx=-\\dfrac3{x-1}$，$\\int\\dfrac{2x+1}{x^2+x+1}dx=\\ln(x^2+x+1)$。",
     "原式 $=-2\\ln|x-1|-\\dfrac3{x-1}+\\ln(x^2+x+1)+C$。"
    ],
    "keyPoints": [
     "部分分式分解"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性微分方程与旋转体体积",
    "type": "analysis",
    "question": "设函数 $y(x)$ 是微分方程 $y' - xy = \\dfrac{1}{2\\sqrt{x}}\\mathrm{e}^{\\frac{x^2}{2}}$ 满足条件 $y(1) = \\sqrt{\\mathrm{e}}$ 的特解。\n\n（Ⅰ）求 $y(x)$；\n\n（Ⅱ）设平面区域 $D = \\{(x,y) \\mid 1 \\leqslant x \\leqslant 2,\\, 0 \\leqslant y \\leqslant y(x)\\}$，求 $D$ 绕 $x$ 轴旋转所得旋转体的体积。",
    "correctAnswer": "$y=\\sqrt x\\,\\mathrm e^{x^2/2}$；$V=\\dfrac\\pi2(\\mathrm e^4-\\mathrm e)$",
    "explanation": "一阶线性方程用积分因子 $\\mathrm e^{-x^2/2}$；体积用 $V=\\pi\\int_1^2y^2dx$。",
    "steps": [
     "两边乘 $\\mathrm e^{-x^2/2}$：$\\left(y\\,\\mathrm e^{-x^2/2}\\right)'=\\dfrac{1}{2\\sqrt x}$，积分得 $y\\,\\mathrm e^{-x^2/2}=\\sqrt x+C$。",
     "由 $y(1)=\\sqrt{\\mathrm e}$ 得 $1=1+C$，$C=0$，$y=\\sqrt x\\,\\mathrm e^{x^2/2}$。",
     "$V=\\pi\\int_1^2x\\,\\mathrm e^{x^2}dx=\\dfrac\\pi2\\mathrm e^{x^2}\\Big|_1^2=\\dfrac\\pi2(\\mathrm e^4-\\mathrm e)$。"
    ],
    "keyPoints": [
     "一阶线性微分方程",
     "旋转体体积"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标、对称性）",
    "type": "analysis",
    "question": "已知平面区域 $D = \\{(x,y) \\mid |x| \\leqslant y,\\, (x^2+y^2)^3 \\leqslant y^4\\}$，计算二重积分 $\\iint_D \\dfrac{x+y}{\\sqrt{x^2+y^2}}\\,\\mathrm{d}x\\mathrm{d}y$",
    "correctAnswer": "$\\dfrac{43\\sqrt2}{120}$",
    "explanation": "区域关于 $y$ 轴对称，$\\frac{x}{\\sqrt{x^2+y^2}}$ 是 $x$ 的奇函数，积分为 0；剩余部分用极坐标。",
    "steps": [
     "$|x|\\le y$ 对应 $\\dfrac\\pi4\\le\\theta\\le\\dfrac{3\\pi}4$；$(x^2+y^2)^3\\le y^4$ 即 $r^6\\le r^4\\sin^4\\theta$，$0\\le r\\le\\sin^2\\theta$。",
     "由对称性原式 $=\\iint_D\\dfrac{y}{\\sqrt{x^2+y^2}}d\\sigma=\\int_{\\pi/4}^{3\\pi/4}\\sin\\theta\\,d\\theta\\int_0^{\\sin^2\\theta}r\\,dr=\\dfrac12\\int_{\\pi/4}^{3\\pi/4}\\sin^5\\theta\\,d\\theta$。",
     "令 $u=\\cos\\theta$：$\\int_{\\pi/4}^{3\\pi/4}\\sin^5\\theta\\,d\\theta=\\int_{-\\sqrt2/2}^{\\sqrt2/2}(1-u^2)^2du=2\\left[u-\\dfrac23u^3+\\dfrac15u^5\\right]_0^{\\sqrt2/2}=\\dfrac{43\\sqrt2}{60}$。",
     "原式 $=\\dfrac12\\cdot\\dfrac{43\\sqrt2}{60}=\\dfrac{43\\sqrt2}{120}$。"
    ],
    "keyPoints": [
     "极坐标",
     "奇偶对称性"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分求面积与数列极限",
    "type": "analysis",
    "question": "设 $n$ 为正整数，记 $S_n$ 为曲线 $y = \\mathrm{e}^{-x}\\sin x$（$0 \\leqslant x \\leqslant n\\pi$）与 $x$ 轴所围图形的面积，求 $S_n$，并求 $\\lim_{n\\to\\infty} S_n$。",
    "correctAnswer": "$S_n=\\dfrac{1+\\mathrm e^{-\\pi}}{2(1-\\mathrm e^{-\\pi})}\\left(1-\\mathrm e^{-n\\pi}\\right)$；$\\lim S_n=\\dfrac{\\mathrm e^\\pi+1}{2(\\mathrm e^\\pi-1)}$",
    "explanation": "在每个 $[k\\pi,(k+1)\\pi]$ 上 $\\sin x$ 不变号，分段去绝对值；各段面积成等比数列。",
    "steps": [
     "$S_n=\\sum_{k=0}^{n-1}\\int_{k\\pi}^{(k+1)\\pi}\\mathrm e^{-x}|\\sin x|dx$。令 $x=k\\pi+u$：每段 $=\\mathrm e^{-k\\pi}\\int_0^\\pi\\mathrm e^{-u}\\sin u\\,du$。",
     "$\\int_0^\\pi\\mathrm e^{-u}\\sin u\\,du=\\left[-\\dfrac{\\mathrm e^{-u}(\\sin u+\\cos u)}{2}\\right]_0^\\pi=\\dfrac{1+\\mathrm e^{-\\pi}}{2}$。",
     "$S_n=\\dfrac{1+\\mathrm e^{-\\pi}}{2}\\sum_{k=0}^{n-1}\\mathrm e^{-k\\pi}=\\dfrac{1+\\mathrm e^{-\\pi}}{2}\\cdot\\dfrac{1-\\mathrm e^{-n\\pi}}{1-\\mathrm e^{-\\pi}}$。",
     "$n\\to\\infty$：$\\lim S_n=\\dfrac{1+\\mathrm e^{-\\pi}}{2(1-\\mathrm e^{-\\pi})}=\\dfrac{\\mathrm e^\\pi+1}{2(\\mathrm e^\\pi-1)}$。"
    ],
    "keyPoints": [
     "分段积分去绝对值",
     "等比数列求和"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ],
    "answerNote": "luxiaolu-30 解析中公式指数误为 $(n-1)\\pi$；以 w 与 fjh1997 为准，已对 n=1,2 数值验证。"
   },
   {
    "id": "m2-2019-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "偏微分方程的变量代换",
    "type": "analysis",
    "question": "已知函数 $u(x,y)$ 满足 $2\\dfrac{\\partial^2 u}{\\partial x^2} - 2\\dfrac{\\partial^2 u}{\\partial y^2} + 3\\dfrac{\\partial u}{\\partial x} + 3\\dfrac{\\partial u}{\\partial y} = 0$，求 $a, b$ 的值，使得在变换 $u(x,y) = v(x,y)\\mathrm{e}^{ax+by}$ 下，上述等式可化为 $v(x,y)$ 不含一阶偏导数的等式。",
    "correctAnswer": "$a=-\\dfrac34$，$b=\\dfrac34$",
    "explanation": "把 $u=v\\mathrm e^{ax+by}$ 的各阶偏导代入，约去 $\\mathrm e^{ax+by}$，令 $v_x$、$v_y$ 的系数为 0。",
    "steps": [
     "$u_x=\\mathrm e^{ax+by}(v_x+av)$，$u_{xx}=\\mathrm e^{ax+by}(v_{xx}+2av_x+a^2v)$；同理 $u_y=\\mathrm e^{ax+by}(v_y+bv)$，$u_{yy}=\\mathrm e^{ax+by}(v_{yy}+2bv_y+b^2v)$。",
     "代入并约去指数因子：$2v_{xx}-2v_{yy}+(4a+3)v_x+(3-4b)v_y+(2a^2-2b^2+3a+3b)v=0$。",
     "令 $4a+3=0$，$3-4b=0$，得 $a=-\\dfrac34$，$b=\\dfrac34$（此时 $v$ 的系数也为 0，方程化为 $v_{xx}=v_{yy}$）。"
    ],
    "keyPoints": [
     "多元函数求偏导"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "中值定理证明",
    "type": "analysis",
    "question": "已知函数 $f(x)$ 在 $[0,1]$ 上具有 2 阶导数，且 $f(0) = 0$，$f(1) = 1$，$\\int_{0}^{1} f(x)\\,\\mathrm{d}x = 1$，证明：\n\n（Ⅰ）存在 $\\xi \\in (0,1)$，使得 $f'(\\xi) = 0$；\n\n（Ⅱ）存在 $\\eta \\in (0,1)$，使得 $f''(\\eta) < -2$。",
    "correctAnswer": "证明见步骤",
    "explanation": "（Ⅰ）先由积分条件找到 $c$ 使 $f(c)=1=f(1)$，再用罗尔；（Ⅱ）令 $g(x)=f(x)+x^2$，只需找 $g''(\\eta)<0$，在 $[0,c]$、$[c,1]$ 两次用拉格朗日，再对 $g'$ 用一次。",
    "steps": [
     "（Ⅰ）令 $F(x)=\\int_0^xf(t)dt$，由拉格朗日中值定理，存在 $c\\in(0,1)$ 使 $f(c)=F'(c)=F(1)-F(0)=1$。",
     "$f(c)=f(1)=1$，对 $f$ 在 $[c,1]$ 上用罗尔定理，存在 $\\xi\\in(c,1)\\subset(0,1)$ 使 $f'(\\xi)=0$。",
     "（Ⅱ）令 $g(x)=f(x)+x^2$，则 $g(0)=0$，$g(c)=1+c^2$，$g(1)=2$。",
     "拉格朗日：存在 $\\eta_1\\in(0,c)$，$g'(\\eta_1)=\\dfrac{1+c^2}{c}$；存在 $\\eta_2\\in(c,1)$，$g'(\\eta_2)=\\dfrac{2-1-c^2}{1-c}=1+c$。",
     "$g'(\\eta_2)-g'(\\eta_1)=1+c-\\dfrac{1+c^2}{c}=\\dfrac{c-1}{c}<0$。对 $g'$ 在 $[\\eta_1,\\eta_2]$ 上用拉格朗日，存在 $\\eta\\in(\\eta_1,\\eta_2)$ 使 $g''(\\eta)=\\dfrac{g'(\\eta_2)-g'(\\eta_1)}{\\eta_2-\\eta_1}<0$。",
     "即 $f''(\\eta)+2<0$，$f''(\\eta)<-2$。"
    ],
    "keyPoints": [
     "积分中值定理",
     "罗尔定理",
     "拉格朗日中值定理",
     "构造辅助函数"
    ],
    "difficulty": "困难",
    "tags": [
     "2019真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2019-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的等价",
    "type": "analysis",
    "question": "已知向量组 $\\mathrm{I}: \\boldsymbol{\\alpha}_1 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 4 \\end{pmatrix}$，$\\boldsymbol{\\alpha}_2 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 4 \\end{pmatrix}$，$\\boldsymbol{\\alpha}_3 = \\begin{pmatrix} 1 \\\\ 2 \\\\ a^2+3 \\end{pmatrix}$ 与 $\\mathrm{II}: \\boldsymbol{\\beta}_1 = \\begin{pmatrix} 1 \\\\ 1 \\\\ a+3 \\end{pmatrix}$，$\\boldsymbol{\\beta}_2 = \\begin{pmatrix} 0 \\\\ 2 \\\\ 1-a \\end{pmatrix}$，$\\boldsymbol{\\beta}_3 = \\begin{pmatrix} 1 \\\\ 3 \\\\ a^2+3 \\end{pmatrix}$。若向量组 $\\mathrm{I}$ 与 $\\mathrm{II}$ 等价，求 $a$ 的取值，并将 $\\boldsymbol{\\beta}_3$ 用 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 线性表示。",
    "correctAnswer": "$a\\ne-1$。$a\\ne\\pm1$ 时 $\\beta_3=\\alpha_1-\\alpha_2+\\alpha_3$；$a=1$ 时 $\\beta_3=(3-2k)\\alpha_1+(k-2)\\alpha_2+k\\alpha_3$（$k$ 任意）",
    "explanation": "两组等价 $\\iff r(\\mathrm I)=r(\\mathrm{II})=r(\\mathrm I,\\mathrm{II})$。先算两组的行列式，按 $a$ 的取值分类讨论。",
    "steps": [
     "$|\\alpha_1,\\alpha_2,\\alpha_3|=1-a^2$，$|\\beta_1,\\beta_2,\\beta_3|=2(a^2-1)$。",
     "$a\\ne\\pm1$：两组都是 $\\mathbb R^3$ 的基，秩均为 3，必等价。解 $(\\alpha_1,\\alpha_2,\\alpha_3)x=\\beta_3$ 得唯一解 $x=(1,-1,1)^{\\mathrm T}$，即 $\\beta_3=\\alpha_1-\\alpha_2+\\alpha_3$。",
     "$a=1$：$r(\\mathrm I)=r(\\mathrm{II})=r(\\mathrm I,\\mathrm{II})=2$，等价。解 $(\\alpha_1,\\alpha_2,\\alpha_3)x=\\beta_3=(1,3,4)^{\\mathrm T}$，通解 $x=(3,-2,0)^{\\mathrm T}+k(-2,1,1)^{\\mathrm T}$，即 $\\beta_3=(3-2k)\\alpha_1+(k-2)\\alpha_2+k\\alpha_3$。",
     "$a=-1$：$r(\\mathrm I)=2$，而 $r(\\mathrm I,\\mathrm{II})=3$，$\\beta$ 组不能由 $\\alpha$ 组表示，不等价。故所求为 $a\\ne-1$。"
    ],
    "keyPoints": [
     "向量组等价的判定",
     "线性表示"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2019-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似矩阵",
    "type": "analysis",
    "question": "已知矩阵 $\\boldsymbol{A} = \\begin{pmatrix} -2 & -2 & 1 \\\\ 2 & x & -2 \\\\ 0 & 0 & -2 \\end{pmatrix}$ 与 $\\boldsymbol{B} = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & y \\end{pmatrix}$ 相似。\n\n（Ⅰ）求 $x, y$；\n\n（Ⅱ）求可逆矩阵 $\\boldsymbol{P}$，使得 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P} = \\boldsymbol{B}$。",
    "correctAnswer": "$x=3,\\ y=-2$；$P=\\begin{pmatrix}-1&-1&1\\\\2&1&-2\\\\0&0&-4\\end{pmatrix}$（不唯一）",
    "explanation": "相似矩阵迹与行列式相等，求出 $x,y$；两者特征值都是 $2,-1,-2$ 且互异，都与 $\\Lambda=\\mathrm{diag}(2,-1,-2)$ 相似，分别求 $P_1^{-1}AP_1=\\Lambda=P_2^{-1}BP_2$，取 $P=P_1P_2^{-1}$。",
    "steps": [
     "$\\mathrm{tr}A=x-4$，$\\mathrm{tr}B=1+y$；$|A|=-2(-2x+4)=4x-8$，$|B|=-2y$。由 $x-4=1+y$、$4x-8=-2y$ 得 $x=3$，$y=-2$。",
     "$A$、$B$ 特征值均为 $2,-1,-2$。$A$ 的对应特征向量：$(-1,2,0)^{\\mathrm T}$、$(-2,1,0)^{\\mathrm T}$、$(1,-2,-4)^{\\mathrm T}$，组成 $P_1$；$B$ 的：$(1,0,0)^{\\mathrm T}$、$(-1,3,0)^{\\mathrm T}$、$(0,0,1)^{\\mathrm T}$，组成 $P_2$。",
     "$P_1^{-1}AP_1=P_2^{-1}BP_2=\\mathrm{diag}(2,-1,-2)$，故 $(P_1P_2^{-1})^{-1}A(P_1P_2^{-1})=B$。",
     "$P_2^{-1}=\\begin{pmatrix}1&\\frac13&0\\\\0&\\frac13&0\\\\0&0&1\\end{pmatrix}$，$P=P_1P_2^{-1}=\\begin{pmatrix}-1&-1&1\\\\2&1&-2\\\\0&0&-4\\end{pmatrix}$，可验证 $P^{-1}AP=B$。"
    ],
    "keyPoints": [
     "相似的必要条件（迹、行列式）",
     "相似对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2018",
  "year": 2018,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2018 全国统考",
  "title": "2018 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2018 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2018年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2018年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2018/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2018/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2018年考研数学二试题及答案解析.pdf"
  ],
  "questions": [
   {
    "id": "m2-2018-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（$1^\\infty$ 型）",
    "type": "choice",
    "question": "若 $\\lim_{x\\to 0}(\\mathrm{e}^x + ax^2 + bx)^{\\frac{1}{x^2}} = 1$，则（　　）",
    "options": [
     "A. $a = \\dfrac{1}{2},\\, b = -1$",
     "B. $a = -\\dfrac{1}{2},\\, b = -1$",
     "C. $a = \\dfrac{1}{2},\\, b = 1$",
     "D. $a = -\\dfrac{1}{2},\\, b = 1$"
    ],
    "correctAnswer": "B",
    "explanation": "$\\mathrm e^x+ax^2+bx=1+(1+b)x+(a+\\frac12)x^2+o(x^2)$。若 $1+b\\ne0$，$\\frac{1}{x^2}\\ln(\\cdots)\\sim\\frac{1+b}{x}\\to\\infty$，故 $b=-1$；此时指数部分趋于 $a+\\frac12$，要使极限为 $\\mathrm e^0=1$，须 $a=-\\frac12$。",
    "keyPoints": [
     "泰勒展开",
     "$1^\\infty$ 型极限"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的定义",
    "type": "choice",
    "question": "下列函数中，在 $x = 0$ 处不可导的是（　　）",
    "options": [
     "A. $f(x) = |x|\\sin|x|$",
     "B. $f(x) = |x|\\sin\\sqrt{|x|}$",
     "C. $f(x) = \\cos|x|$",
     "D. $f(x) = \\cos\\sqrt{|x|}$"
    ],
    "correctAnswer": "D",
    "explanation": "逐个用定义：A 中 $\\frac{|x|\\sin|x|}{x}\\to0$；B 中 $\\frac{|x|\\sin\\sqrt{|x|}}{x}\\to0$；C 中 $\\cos|x|=\\cos x$ 可导。D 中 $\\cos\\sqrt{|x|}-1\\sim-\\frac{|x|}{2}$，$\\frac{-|x|/2}{x}$ 左右极限为 $\\pm\\frac12$，不相等，不可导。",
    "keyPoints": [
     "导数定义",
     "左右导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "分段函数的连续性",
    "type": "choice",
    "question": "设函数 $f(x) = \\begin{cases} -1, & x < 0 \\\\ 1, & x \\geqslant 0 \\end{cases}$，$g(x) = \\begin{cases} 2 - ax, & x \\leqslant -1 \\\\ x, & -1 < x < 0 \\\\ x - b, & x \\geqslant 0 \\end{cases}$，若 $f(x) + g(x)$ 在 $\\mathbf{R}$ 上连续，则（　　）",
    "options": [
     "A. $a = 3,\\, b = 1$",
     "B. $a = 3,\\, b = 2$",
     "C. $a = -3,\\, b = 1$",
     "D. $a = -3,\\, b = 2$"
    ],
    "correctAnswer": "D",
    "explanation": "只需在分段点检查。$x=-1$：左侧 $f+g=-1+2+a=1+a$，右侧 $-1+(-1)=-2$，得 $a=-3$。$x=0$：左极限 $-1+0=-1$，右侧 $1-b$，得 $b=2$。",
    "keyPoints": [
     "分段点连续性"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "凹凸性与积分不等式",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $[0,1]$ 上二阶可导，且 $\\int_{0}^{1} f(x)\\,\\mathrm{d}x = 0$，则（　　）",
    "options": [
     "A. 当 $f'(x) < 0$ 时，$f\\left(\\dfrac{1}{2}\\right) < 0$",
     "B. 当 $f''(x) < 0$ 时，$f\\left(\\dfrac{1}{2}\\right) < 0$",
     "C. 当 $f'(x) > 0$ 时，$f\\left(\\dfrac{1}{2}\\right) < 0$",
     "D. 当 $f''(x) > 0$ 时，$f\\left(\\dfrac{1}{2}\\right) < 0$"
    ],
    "correctAnswer": "D",
    "explanation": "$f''>0$ 时 $f$ 凹，曲线在 $x=\\frac12$ 处切线上方：$f(x)>f(\\frac12)+f'(\\frac12)(x-\\frac12)$（$x\\ne\\frac12$）。两边在 $[0,1]$ 上积分，右端一次项积分为 0，得 $0>f(\\frac12)$。其余选项可举反例，如 $f=x-\\frac12$ 满足 $f'>0$ 但 $f(\\frac12)=0$。",
    "keyPoints": [
     "切线不等式",
     "积分保号性"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的比较",
    "type": "choice",
    "question": "设 $M = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\dfrac{(1+x)^2}{1+x^2}\\,\\mathrm{d}x$，$N = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\dfrac{1+x}{\\mathrm{e}^x}\\,\\mathrm{d}x$，$K = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} (1 + \\sqrt{\\cos x})\\,\\mathrm{d}x$，则（　　）",
    "options": [
     "A. $M > N > K$",
     "B. $M > K > N$",
     "C. $K > M > N$",
     "D. $K > N > M$"
    ],
    "correctAnswer": "C",
    "explanation": "$\\frac{(1+x)^2}{1+x^2}=1+\\frac{2x}{1+x^2}$，奇函数部分积分为 0，$M=\\pi$。$N$ 中被积函数 $(1+x)\\mathrm e^{-x}\\le1$（因 $\\mathrm e^x\\ge1+x$），且不恒等，故 $N<\\pi$；$K$ 中 $1+\\sqrt{\\cos x}\\ge1$ 且不恒为 1，故 $K>\\pi$。所以 $K>M>N$。",
    "keyPoints": [
     "对称区间奇偶性",
     "$\\mathrm e^x\\ge1+x$"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（对称性）",
    "type": "choice",
    "question": "$\\int_{-1}^{0}\\mathrm{d}x\\int_{-x}^{2-x^2}(1-xy)\\,\\mathrm{d}y + \\int_{0}^{1}\\mathrm{d}x\\int_{x}^{2-x^2}(1-xy)\\,\\mathrm{d}y =$（　　）",
    "options": [
     "A. $\\dfrac{5}{3}$",
     "B. $\\dfrac{5}{6}$",
     "C. $\\dfrac{7}{3}$",
     "D. $\\dfrac{7}{6}$"
    ],
    "correctAnswer": "C",
    "explanation": "两部分合成区域 $D:-1\\le x\\le1,\\ |x|\\le y\\le2-x^2$，关于 $y$ 轴对称，$xy$ 是关于 $x$ 的奇函数，积分为 0。剩下面积 $\\int_{-1}^1(2-x^2-|x|)dx=2\\left(2-\\frac13-\\frac12\\right)=\\frac73$。",
    "keyPoints": [
     "区域对称性",
     "累次积分合并"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵相似（若尔当形）",
    "type": "choice",
    "question": "下列矩阵中，与矩阵 $\\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$ 相似的为（　　）",
    "options": [
     "A. $\\begin{pmatrix} 1 & 1 & -1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
     "B. $\\begin{pmatrix} 1 & 0 & -1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
     "C. $\\begin{pmatrix} 1 & 1 & -1 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
     "D. $\\begin{pmatrix} 1 & 0 & -1 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
    ],
    "correctAnswer": "A",
    "explanation": "所给矩阵 $J$ 特征值全为 1，$r(J-E)=2$，$r\\big((J-E)^2\\big)=1$。相似矩阵的 $r(M-E)$ 与 $r((M-E)^2)$ 都相同。四个选项特征值均为 1，A 的 $r(M-E)=2$、$r((M-E)^2)=1$；B、C、D 的 $r(M-E)=1$，排除。",
    "keyPoints": [
     "相似不变量",
     "秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2018-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的秩",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}, \\boldsymbol{B}$ 为 $n$ 阶矩阵，记 $r(\\boldsymbol{X})$ 为矩阵 $\\boldsymbol{X}$ 的秩，$(\\boldsymbol{X}, \\boldsymbol{Y})$ 表示分块矩阵，则（　　）",
    "options": [
     "A. $r(\\boldsymbol{A}, \\boldsymbol{AB}) = r(\\boldsymbol{A})$",
     "B. $r(\\boldsymbol{A}, \\boldsymbol{BA}) = r(\\boldsymbol{A})$",
     "C. $r(\\boldsymbol{A}, \\boldsymbol{B}) = \\max\\{r(\\boldsymbol{A}), r(\\boldsymbol{B})\\}$",
     "D. $r(\\boldsymbol{A}, \\boldsymbol{B}) = r(\\boldsymbol{A}^{\\mathrm{T}}, \\boldsymbol{B}^{\\mathrm{T}})$"
    ],
    "correctAnswer": "A",
    "explanation": "$AB$ 的每一列都是 $A$ 的列向量的线性组合，所以 $(A,AB)$ 的列空间就是 $A$ 的列空间，秩相等。B 中 $BA$ 的列未必在 $A$ 的列空间里；C 应为 $\\ge\\max$；D 中 $(A^{\\mathrm T},B^{\\mathrm T})$ 的秩等于 $\\begin{pmatrix}A\\\\B\\end{pmatrix}$ 的秩，一般不等于 $r(A,B)$。",
    "keyPoints": [
     "列向量组的线性表示",
     "分块矩阵的秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2018-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（拉格朗日中值定理）",
    "type": "blank",
    "question": "$\\lim_{x\\to+\\infty} x^2\\left[\\arctan(x+1) - \\arctan x\\right] =$ ______。",
    "correctAnswer": "$1$",
    "explanation": "由中值定理 $\\arctan(x+1)-\\arctan x=\\frac{1}{1+\\xi^2}$，$\\xi\\in(x,x+1)$，所以 $x^2\\cdot\\frac1{1+\\xi^2}\\to1$。",
    "keyPoints": [
     "拉格朗日中值定理",
     "夹逼"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "拐点与切线",
    "type": "blank",
    "question": "曲线 $y = x^2 + 2\\ln x$ 在其拐点处的切线方程是 ______。",
    "correctAnswer": "$y=4x-3$",
    "explanation": "定义域 $x>0$，$y'=2x+\\frac2x$，$y''=2-\\frac2{x^2}$，在 $x=1$ 两侧变号，拐点为 $(1,1)$，切线斜率 $y'(1)=4$，切线 $y=4x-3$。",
    "keyPoints": [
     "拐点",
     "切线方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分",
    "type": "blank",
    "question": "$\\int_{5}^{+\\infty} \\dfrac{1}{x^2 - 4x + 3}\\,\\mathrm{d}x =$ ______。",
    "correctAnswer": "$\\dfrac12\\ln2$",
    "explanation": "$\\frac1{(x-1)(x-3)}=\\frac12\\left(\\frac1{x-3}-\\frac1{x-1}\\right)$，原式 $=\\frac12\\ln\\frac{x-3}{x-1}\\Big|_5^{+\\infty}=0-\\frac12\\ln\\frac12=\\frac12\\ln2$。",
    "keyPoints": [
     "部分分式",
     "无穷限反常积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲率",
    "type": "blank",
    "question": "曲线 $\\begin{cases} x = \\cos^3 t \\\\ y = \\sin^3 t \\end{cases}$ 在 $t = \\dfrac{\\pi}{4}$ 对应点处的曲率为 ______。",
    "correctAnswer": "$\\dfrac23$",
    "explanation": "$x'=-3\\cos^2t\\sin t$，$y'=3\\sin^2t\\cos t$，$\\frac{dy}{dx}=-\\tan t$，$\\frac{d^2y}{dx^2}=\\frac{-\\sec^2t}{x'}=\\frac{1}{3\\cos^4t\\sin t}$。$t=\\frac\\pi4$ 时 $y'=-1$，$y''=\\frac{4\\sqrt2}{3}$，$K=\\frac{|y''|}{(1+y'^2)^{3/2}}=\\frac{4\\sqrt2/3}{2\\sqrt2}=\\frac23$。",
    "keyPoints": [
     "参数方程曲率"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数偏导数",
    "type": "blank",
    "question": "设函数 $z = z(x,y)$ 由方程 $\\ln z + \\mathrm{e}^{z-1} = xy$ 确定，则 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{\\left(2, \\frac{1}{2}\\right)} =$ ______。",
    "correctAnswer": "$\\dfrac14$",
    "explanation": "$x=2,y=\\frac12$ 时 $\\ln z+\\mathrm e^{z-1}=1$，观察得 $z=1$（左边单调，唯一）。对 $x$ 求偏导：$\\left(\\frac1z+\\mathrm e^{z-1}\\right)z_x=y$，代入得 $2z_x=\\frac12$，$z_x=\\frac14$。",
    "keyPoints": [
     "隐函数求偏导"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "特征值（基下的矩阵）",
    "type": "blank",
    "question": "设 $\\boldsymbol{A}$ 为 3 阶矩阵，$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 为线性无关的向量组。若 $\\boldsymbol{A}\\boldsymbol{\\alpha}_1 = 2\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_2 + \\boldsymbol{\\alpha}_3$，$\\boldsymbol{A}\\boldsymbol{\\alpha}_2 = \\boldsymbol{\\alpha}_2 + 2\\boldsymbol{\\alpha}_3$，$\\boldsymbol{A}\\boldsymbol{\\alpha}_3 = -\\boldsymbol{\\alpha}_2 + \\boldsymbol{\\alpha}_3$，则 $\\boldsymbol{A}$ 的实特征值为 ______。",
    "correctAnswer": "$2$",
    "explanation": "令 $P=(\\alpha_1,\\alpha_2,\\alpha_3)$ 可逆，则 $AP=PB$，$B=\\begin{pmatrix}2&0&0\\\\1&1&-1\\\\1&2&1\\end{pmatrix}$，$A$ 与 $B$ 相似。$|\\lambda E-B|=(\\lambda-2)(\\lambda^2-2\\lambda+3)$，后一因子判别式 $<0$，所以实特征值只有 $2$。",
    "keyPoints": [
     "相似矩阵特征值相同",
     "$AP=PB$"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2018-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "不定积分（分部积分、换元）",
    "type": "analysis",
    "question": "求不定积分 $\\int \\mathrm{e}^{2x}\\arctan\\sqrt{\\mathrm{e}^x - 1}\\,\\mathrm{d}x$。",
    "correctAnswer": "$\\dfrac12\\mathrm e^{2x}\\arctan\\sqrt{\\mathrm e^x-1}-\\dfrac16(\\mathrm e^x+2)\\sqrt{\\mathrm e^x-1}+C$",
    "explanation": "先对 $\\mathrm e^{2x}$ 凑微分分部积分去掉反正切，剩下的积分用 $u=\\sqrt{\\mathrm e^x-1}$ 化为多项式积分。",
    "steps": [
     "$\\left(\\arctan\\sqrt{\\mathrm e^x-1}\\right)'=\\dfrac{1}{\\mathrm e^x}\\cdot\\dfrac{\\mathrm e^x}{2\\sqrt{\\mathrm e^x-1}}=\\dfrac{1}{2\\sqrt{\\mathrm e^x-1}}$。",
     "分部积分：原式 $=\\dfrac12\\mathrm e^{2x}\\arctan\\sqrt{\\mathrm e^x-1}-\\dfrac14\\int\\dfrac{\\mathrm e^{2x}}{\\sqrt{\\mathrm e^x-1}}dx$。",
     "令 $u=\\sqrt{\\mathrm e^x-1}$，$\\mathrm e^x=1+u^2$，$dx=\\dfrac{2u}{1+u^2}du$：$\\int\\dfrac{\\mathrm e^{2x}}{\\sqrt{\\mathrm e^x-1}}dx=\\int\\dfrac{(1+u^2)^2}{u}\\cdot\\dfrac{2u}{1+u^2}du=2u+\\dfrac23u^3+C_1$。",
     "故原式 $=\\dfrac12\\mathrm e^{2x}\\arctan\\sqrt{\\mathrm e^x-1}-\\dfrac u2-\\dfrac{u^3}{6}+C=\\dfrac12\\mathrm e^{2x}\\arctan\\sqrt{\\mathrm e^x-1}-\\dfrac16(\\mathrm e^x+2)\\sqrt{\\mathrm e^x-1}+C$。"
    ],
    "keyPoints": [
     "分部积分",
     "根式换元"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "积分方程与一阶线性微分方程",
    "type": "analysis",
    "question": "已知连续函数 $f(x)$ 满足 $\\int_{0}^{x} f(t)\\,\\mathrm{d}t + \\int_{0}^{x} tf(x-t)\\,\\mathrm{d}t = ax^2$。\n\n（Ⅰ）求 $f(x)$；\n\n（Ⅱ）若 $f(x)$ 在区间 $[0,1]$ 上的平均值为 1，求 $a$ 的值。",
    "correctAnswer": "$f(x)=2a(1-\\mathrm e^{-x})$；$a=\\dfrac{\\mathrm e}{2}$",
    "explanation": "把卷积型积分换元使 $x$ 移出被积函数，两次求导化为一阶线性方程，初值由原方程在 $x=0$ 处给出。",
    "steps": [
     "令 $u=x-t$：$\\int_0^xtf(x-t)dt=\\int_0^x(x-u)f(u)du=x\\int_0^xf(u)du-\\int_0^xuf(u)du$。",
     "原方程两边对 $x$ 求导：$f(x)+\\int_0^xf(u)du=2ax$。令 $x=0$ 得 $f(0)=0$。再求导：$f'(x)+f(x)=2a$。",
     "解得 $f(x)=2a+C\\mathrm e^{-x}$，由 $f(0)=0$ 得 $C=-2a$，即 $f(x)=2a(1-\\mathrm e^{-x})$。",
     "（Ⅱ）平均值 $\\int_0^1f(x)dx=2a\\left(1-(1-\\mathrm e^{-1})\\right)=\\dfrac{2a}{\\mathrm e}=1$，得 $a=\\dfrac{\\mathrm e}{2}$。"
    ],
    "keyPoints": [
     "积分换元",
     "变限积分求导",
     "一阶线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（摆线、对称性）",
    "type": "analysis",
    "question": "设平面区域 $D$ 由曲线 $\\begin{cases} x = t - \\sin t \\\\ y = 1 - \\cos t \\end{cases}$（$0 \\leqslant t \\leqslant 2\\pi$）与 $x$ 轴围成，计算二重积分 $\\iint_D (x + 2y)\\,\\mathrm{d}x\\mathrm{d}y$。",
    "correctAnswer": "$3\\pi^2+5\\pi$",
    "explanation": "区域是摆线一拱下方，关于 $x=\\pi$ 对称。$x$ 项用形心（对称性）处理，$2y$ 项先对 $y$ 积分再用参数方程。",
    "steps": [
     "面积 $S=\\int_0^{2\\pi}y\\,dx=\\int_0^{2\\pi}(1-\\cos t)^2dt=3\\pi$。",
     "区域关于直线 $x=\\pi$ 对称，$\\iint_D(x-\\pi)d\\sigma=0$，故 $\\iint_Dx\\,d\\sigma=\\pi S=3\\pi^2$。",
     "$\\iint_D2y\\,d\\sigma=\\int_0^{2\\pi}y^2(x)dx=\\int_0^{2\\pi}(1-\\cos t)^3dt=\\int_0^{2\\pi}(1-3\\cos t+3\\cos^2t-\\cos^3t)dt=2\\pi+3\\pi=5\\pi$。",
     "所以 $\\iint_D(x+2y)d\\sigma=3\\pi^2+5\\pi$。"
    ],
    "keyPoints": [
     "二重积分的对称性",
     "参数方程下的定积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "利用单调性证明不等式",
    "type": "analysis",
    "question": "已知常数 $k \\geqslant \\ln 2 - 1$。证明：$(x-1)(x - \\ln^2 x + 2k\\ln x - 1) \\geqslant 0$。",
    "correctAnswer": "证明见步骤",
    "explanation": "记 $g(x)=x-\\ln^2x+2k\\ln x-1$，$g(1)=0$。只要证 $g$ 在 $(0,+\\infty)$ 单调增加，则 $g$ 与 $x-1$ 同号。",
    "steps": [
     "$g'(x)=1-\\dfrac{2\\ln x}{x}+\\dfrac{2k}{x}=\\dfrac{x-2\\ln x+2k}{x}$，$x>0$。",
     "令 $h(x)=x-2\\ln x+2k$，$h'(x)=1-\\dfrac2x$，$h$ 在 $x=2$ 取最小值 $h(2)=2-2\\ln2+2k\\ge2-2\\ln2+2(\\ln2-1)=0$。",
     "于是 $g'(x)\\ge0$，且至多在 $x=2$ 一点为 0，$g$ 在 $(0,+\\infty)$ 上严格单调增加。",
     "$0<x<1$ 时 $g(x)<g(1)=0$，$x-1<0$；$x\\ge1$ 时 $g(x)\\ge0$，$x-1\\ge0$。总有 $(x-1)g(x)\\ge0$，得证。"
    ],
    "keyPoints": [
     "构造函数",
     "导数判断单调性",
     "最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "条件极值（拉格朗日乘数法）",
    "type": "analysis",
    "question": "将长为 2m 的铁丝分成三段，依次围成圆、正方形与正三角形。三个图形的面积之和是否存在最小值？若存在，求出最小值。",
    "correctAnswer": "存在，最小值为 $\\dfrac{1}{\\pi+4+3\\sqrt3}$（平方米）",
    "explanation": "设三段长分别为 $x,y,z$，写出面积和，在 $x+y+z=2$ 下用拉格朗日乘数法。面积和是正定二次型（凸函数），唯一驻点即最小值点。",
    "steps": [
     "圆周长 $x$：面积 $\\dfrac{x^2}{4\\pi}$；正方形周长 $y$：$\\dfrac{y^2}{16}$；正三角形周长 $z$：$\\dfrac{\\sqrt3}{36}z^2$。$S=\\dfrac{x^2}{4\\pi}+\\dfrac{y^2}{16}+\\dfrac{\\sqrt3z^2}{36}$，$x+y+z=2$。",
     "令 $L=S-\\lambda(x+y+z-2)$：$\\dfrac{x}{2\\pi}=\\dfrac y8=\\dfrac{\\sqrt3z}{18}=\\lambda$，即 $x=2\\pi\\lambda$，$y=8\\lambda$，$z=6\\sqrt3\\lambda$。",
     "代入约束：$\\lambda(2\\pi+8+6\\sqrt3)=2$，$\\lambda=\\dfrac1{\\pi+4+3\\sqrt3}$。",
     "$S$ 是二次齐次函数，$S=\\dfrac12(xS_x+yS_y+zS_z)=\\dfrac12\\lambda(x+y+z)=\\lambda$。",
     "$S$ 为严格凸函数，约束集是凸集，唯一驻点即最小值点，故面积和存在最小值 $\\dfrac1{\\pi+4+3\\sqrt3}$。"
    ],
    "keyPoints": [
     "拉格朗日乘数法",
     "齐次函数的欧拉公式"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分应用与相关变化率",
    "type": "analysis",
    "question": "已知曲线 $L: y = \\dfrac{4}{9}x^2$（$x \\geqslant 0$），点 $O(0,0)$，点 $A(0,1)$。设 $P$ 是 $L$ 上的动点，$S$ 是直线 $OA$ 与直线 $AP$ 及曲线 $L$ 所围图形的面积。若 $P$ 运动到点 $(3,4)$ 时沿 $x$ 轴正向的速度是 4，求此时 $S$ 关于时间 $t$ 的变化率。",
    "correctAnswer": "$10$",
    "explanation": "把面积 $S$ 写成 $P$ 的横坐标 $x$ 的函数，再用链式法则 $\\frac{dS}{dt}=\\frac{dS}{dx}\\cdot\\frac{dx}{dt}$。",
    "steps": [
     "设 $P\\left(x,\\dfrac49x^2\\right)$，所围图形为直角梯形 $O$–$A$–$P$–$(x,0)$ 去掉曲线 $L$ 下方部分：$S(x)=\\dfrac x2\\left(1+\\dfrac49x^2\\right)-\\int_0^x\\dfrac49u^2du=\\dfrac x2+\\dfrac{2}{27}x^3$。",
     "$\\dfrac{dS}{dx}=\\dfrac12+\\dfrac29x^2$，在 $x=3$ 处为 $\\dfrac52$。",
     "$\\dfrac{dS}{dt}=\\dfrac{dS}{dx}\\cdot\\dfrac{dx}{dt}=\\dfrac52\\times4=10$。"
    ],
    "keyPoints": [
     "定积分求面积",
     "相关变化率"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "数列极限（单调有界）",
    "type": "analysis",
    "question": "设数列 $\\{x_n\\}$ 满足：$x_1 > 0$，$x_n\\mathrm{e}^{x_{n+1}} = \\mathrm{e}^{x_n} - 1$（$n = 1, 2, \\cdots$）。证明 $\\{x_n\\}$ 收敛，并求 $\\lim_{n\\to\\infty} x_n$。",
    "correctAnswer": "$\\lim x_n=0$",
    "explanation": "把递推式写成 $\\mathrm e^{x_{n+1}}=\\frac{\\mathrm e^{x_n}-1}{x_n}$，用拉格朗日中值定理看出 $0<x_{n+1}<x_n$，单调有界，再解极限方程。",
    "steps": [
     "若 $x_n>0$，由中值定理 $\\dfrac{\\mathrm e^{x_n}-1}{x_n}=\\mathrm e^{\\xi}$，$0<\\xi<x_n$，于是 $\\mathrm e^{x_{n+1}}=\\mathrm e^{\\xi}$，$x_{n+1}=\\xi\\in(0,x_n)$。",
     "由 $x_1>0$ 及归纳法，$\\{x_n\\}$ 单调减少且有下界 0，故收敛，记极限为 $A\\ge0$。",
     "在 $x_n\\mathrm e^{x_{n+1}}=\\mathrm e^{x_n}-1$ 中令 $n\\to\\infty$：$A\\mathrm e^A=\\mathrm e^A-1$。",
     "设 $\\varphi(x)=x\\mathrm e^x-\\mathrm e^x+1$，$\\varphi(0)=0$，$\\varphi'(x)=x\\mathrm e^x>0$（$x>0$），故方程在 $[0,+\\infty)$ 上只有根 0，即 $\\lim x_n=0$。"
    ],
    "keyPoints": [
     "拉格朗日中值定理",
     "单调有界准则"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2018-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型（规范形）",
    "type": "analysis",
    "question": "设实二次型 $f(x_1, x_2, x_3) = (x_1 - x_2 + x_3)^2 + (x_2 + x_3)^2 + (x_1 + ax_3)^2$，其中 $a$ 是参数。\n\n（Ⅰ）求 $f(x_1, x_2, x_3) = 0$ 的解；\n\n（Ⅱ）求 $f(x_1, x_2, x_3)$ 的规范形。",
    "correctAnswer": "$a\\ne2$ 时只有零解 $x=0$，规范形 $y_1^2+y_2^2+y_3^2$；$a=2$ 时解为 $x=k(-2,-1,1)^{\\mathrm T}$，规范形 $y_1^2+y_2^2$",
    "explanation": "$f$ 是三个平方和，$f=0$ 等价于三个括号同时为 0，化为齐次线性方程组；规范形视该变换是否可逆而定。",
    "steps": [
     "$f=0\\iff x_1-x_2+x_3=0,\\ x_2+x_3=0,\\ x_1+ax_3=0$，系数行列式 $\\begin{vmatrix}1&-1&1\\\\0&1&1\\\\1&0&a\\end{vmatrix}=a-2$。",
     "$a\\ne2$：只有零解。$a=2$：基础解系为 $(-2,-1,1)^{\\mathrm T}$，解为 $x=k(-2,-1,1)^{\\mathrm T}$，$k$ 任意。",
     "（Ⅱ）$a\\ne2$ 时 $y_1=x_1-x_2+x_3$，$y_2=x_2+x_3$，$y_3=x_1+ax_3$ 是可逆线性变换，$f=y_1^2+y_2^2+y_3^2$，即规范形。",
     "$a=2$ 时 $f=2x_1^2+2x_2^2+6x_3^2-2x_1x_2+6x_1x_3$，矩阵 $\\begin{pmatrix}2&-1&3\\\\-1&2&0\\\\3&0&6\\end{pmatrix}$，特征值 $0,\\,5\\pm\\sqrt7$，两正一零，规范形为 $y_1^2+y_2^2$。"
    ],
    "keyPoints": [
     "平方和为零",
     "可逆线性变换",
     "惯性指数"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2018-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵方程与初等变换",
    "type": "analysis",
    "question": "已知 $a$ 是常数，且矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 1 & 2 & a \\\\ 1 & 3 & 0 \\\\ 2 & 7 & -a \\end{pmatrix}$ 可经初等列变换化为矩阵 $\\boldsymbol{B} = \\begin{pmatrix} 1 & a & 2 \\\\ 0 & 1 & 1 \\\\ -1 & 1 & 1 \\end{pmatrix}$。\n\n（Ⅰ）求 $a$；\n\n（Ⅱ）求满足 $\\boldsymbol{AP} = \\boldsymbol{B}$ 的可逆矩阵 $\\boldsymbol{P}$。",
    "correctAnswer": "$a=2$；$P=\\begin{pmatrix}3-6k_1&4-6k_2&4-6k_3\\\\-1+2k_1&-1+2k_2&-1+2k_3\\\\k_1&k_2&k_3\\end{pmatrix}$，$k_2\\ne k_3$（例如 $P=\\begin{pmatrix}3&4&-2\\\\-1&-1&1\\\\0&0&1\\end{pmatrix}$）",
    "explanation": "$A$ 经初等列变换化为 $B$，等价于存在可逆 $P$ 使 $AP=B$，从而 $r(A)=r(B)$，由此定 $a$；再解矩阵方程 $AX=B$ 并挑出可逆解。",
    "steps": [
     "$|A|=\\begin{vmatrix}1&2&a\\\\1&3&0\\\\2&7&-a\\end{vmatrix}=0$，而前两列无关，$r(A)=2$。需 $r(B)=2$，$|B|=2-a=0$，得 $a=2$。",
     "对 $(A\\mid B)$ 作初等行变换：$\\left(\\begin{smallmatrix}1&2&2&1&2&2\\\\1&3&0&0&1&1\\\\2&7&-2&-1&1&1\\end{smallmatrix}\\right)\\to\\left(\\begin{smallmatrix}1&0&6&3&4&4\\\\0&1&-2&-1&-1&-1\\\\0&0&0&0&0&0\\end{smallmatrix}\\right)$。",
     "$Ax=0$ 的基础解系为 $(-6,2,1)^{\\mathrm T}$；三列的特解分别为 $(3,-1,0)^{\\mathrm T}$、$(4,-1,0)^{\\mathrm T}$、$(4,-1,0)^{\\mathrm T}$。",
     "故 $P=\\begin{pmatrix}3-6k_1&4-6k_2&4-6k_3\\\\-1+2k_1&-1+2k_2&-1+2k_3\\\\k_1&k_2&k_3\\end{pmatrix}$，计算得 $|P|=k_3-k_2$，所以 $k_2\\ne k_3$ 时 $P$ 可逆。",
     "例如取 $k_1=k_2=0,k_3=1$：$P=\\begin{pmatrix}3&4&-2\\\\-1&-1&1\\\\0&0&1\\end{pmatrix}$，可验证 $AP=B$。"
    ],
    "keyPoints": [
     "列等价",
     "矩阵方程",
     "秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2017",
  "year": 2017,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2017 全国统考",
  "title": "2017 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2017 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2017年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2017年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2017/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2017/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2017年考研数学二试题及答案解析.pdf",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2017.6.png"
  ],
  "questions": [
   {
    "id": "m2-2017-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数的连续性",
    "type": "choice",
    "question": "若函数 $f(x) = \\begin{cases} \\dfrac{1 - \\cos\\sqrt{x}}{ax}, & x > 0 \\\\ b, & x \\leqslant 0 \\end{cases}$ 在 $x = 0$ 处连续，则（　　）",
    "options": [
     "A. $ab = \\dfrac{1}{2}$",
     "B. $ab = -\\dfrac{1}{2}$",
     "C. $ab = 0$",
     "D. $ab = 2$"
    ],
    "correctAnswer": "A",
    "explanation": "$x\\to0^+$ 时 $1-\\cos\\sqrt x\\sim\\frac{x}{2}$，故右极限为 $\\frac{1}{2a}$；连续要求它等于 $f(0)=b$，即 $ab=\\frac12$。",
    "keyPoints": [
     "分段函数连续",
     "等价无穷小"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数的凹凸性与定积分",
    "type": "choice",
    "question": "设二阶可导函数 $f(x)$ 满足 $f(1) = f(-1) = 1$，$f(0) = -1$ 且 $f''(x) > 0$，则（　　）",
    "options": [
     "A. $\\int_{-1}^{1} f(x)\\,\\mathrm{d}x > 0$",
     "B. $\\int_{-1}^{1} f(x)\\,\\mathrm{d}x < 0$",
     "C. $\\int_{-1}^{0} f(x)\\,\\mathrm{d}x > \\int_{0}^{1} f(x)\\,\\mathrm{d}x$",
     "D. $\\int_{-1}^{0} f(x)\\,\\mathrm{d}x < \\int_{0}^{1} f(x)\\,\\mathrm{d}x$"
    ],
    "correctAnswer": "B",
    "explanation": "$f''>0$ 说明 $f$ 是凹函数，在 $[-1,0]$ 上图像位于连接 $(-1,1)$、$(0,-1)$ 的弦下方，弦下积分为 $0$，故 $\\int_{-1}^0f\\,dx<0$；同理 $\\int_0^1f\\,dx<0$，相加得 B。C、D 无法确定（例如 $f=2x^2-1$ 时两半积分相等）。",
    "keyPoints": [
     "凹函数在弦下方",
     "积分保号性"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "数列极限",
    "type": "choice",
    "question": "设数列 $\\{x_n\\}$ 收敛，则（　　）",
    "options": [
     "A. 当 $\\lim_{n\\to\\infty} \\sin x_n = 0$ 时，$\\lim_{n\\to\\infty} x_n = 0$",
     "B. 当 $\\lim_{n\\to\\infty} \\left(x_n + \\sqrt{|x_n|}\\right) = 0$ 时，$\\lim_{n\\to\\infty} x_n = 0$",
     "C. 当 $\\lim_{n\\to\\infty} \\left(x_n + x_n^2\\right) = 0$ 时，$\\lim_{n\\to\\infty} x_n = 0$",
     "D. 当 $\\lim_{n\\to\\infty} \\left(x_n + \\sin x_n\\right) = 0$ 时，$\\lim_{n\\to\\infty} x_n = 0$"
    ],
    "correctAnswer": "D",
    "explanation": "设 $x_n\\to c$。A：$\\sin c=0$ 只能得 $c=k\\pi$；B、C：取 $x_n\\equiv-1$ 可使 $x_n+\\sqrt{|x_n|}=0$、$x_n+x_n^2=0$，均不能推出 $c=0$。D：$g(c)=c+\\sin c$ 满足 $g'(c)=1+\\cos c\\ge0$ 且只在孤立点为 0，严格单增，$g(c)=0$ 只有 $c=0$。",
    "keyPoints": [
     "收敛数列与连续函数",
     "反例"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二阶常系数非齐次线性微分方程",
    "type": "choice",
    "question": "微分方程 $y'' - 4y' + 8y = \\mathrm{e}^{2x}(1 + \\cos 2x)$ 的特解可设为 $y^* =$（　　）",
    "options": [
     "A. $A\\mathrm{e}^{2x} + \\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$",
     "B. $Ax\\mathrm{e}^{2x} + \\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$",
     "C. $A\\mathrm{e}^{2x} + x\\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$",
     "D. $Ax\\mathrm{e}^{2x} + x\\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$"
    ],
    "correctAnswer": "C",
    "explanation": "特征方程 $r^2-4r+8=0$，根为 $2\\pm2\\mathrm i$。自由项拆成 $\\mathrm e^{2x}$ 与 $\\mathrm e^{2x}\\cos2x$：$2$ 不是特征根，对应 $A\\mathrm e^{2x}$；$2+2\\mathrm i$ 是单特征根，对应 $x\\mathrm e^{2x}(B\\cos2x+C\\sin2x)$。叠加得 C。",
    "keyPoints": [
     "特解的待定形式",
     "叠加原理"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "偏导数与函数单调性",
    "type": "choice",
    "question": "设 $f(x,y)$ 具有一阶偏导数，且对任意的 $(x,y)$，都有 $\\dfrac{\\partial f(x,y)}{\\partial x} > 0$，$\\dfrac{\\partial f(x,y)}{\\partial y} < 0$，则（　　）",
    "options": [
     "A. $f(0,0) > f(1,1)$",
     "B. $f(0,0) < f(1,1)$",
     "C. $f(0,1) > f(1,0)$",
     "D. $f(0,1) < f(1,0)$"
    ],
    "correctAnswer": "D",
    "explanation": "$f_x>0$ 表示固定 $y$ 时 $f$ 关于 $x$ 递增，$f_y<0$ 表示固定 $x$ 时关于 $y$ 递减。于是 $f(0,1)<f(1,1)<f(1,0)$，D 必然成立；A、B 中两点同时增 $x$、增 $y$，大小不确定。",
    "keyPoints": [
     "偏导数符号与单调性"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的物理应用（追及问题）",
    "type": "choice",
    "question": "甲、乙两人赛跑，计时开始时，甲在乙前方 10（单位：m）处。图中，实线表示甲的速度曲线 $v = v_1(t)$（单位：m/s），虚线表示乙的速度曲线 $v = v_2(t)$，三块阴影部分面积的数值依次为 10，20，3，计时开始后乙追上甲的时刻记为 $t_0$（单位：s），则（　　）\n\n【图】$v$–$t$ 图（$t$ 轴标 0,5,10,…,30）：$0\\le t\\le10$ 内实线 $v_1$ 在虚线 $v_2$ 上方，两线间阴影面积为 10；$10\\le t\\le25$ 内虚线 $v_2$ 在实线上方，阴影面积为 20；$25\\le t\\le30$ 内实线又在虚线上方，阴影面积为 3；两曲线在 $t=10$、$t=25$ 处相交。",
    "options": [
     "A. $t_0 = 10$",
     "B. $15 < t_0 < 20$",
     "C. $t_0 = 25$",
     "D. $t_0 > 25$"
    ],
    "correctAnswer": "C",
    "explanation": "乙落后的距离为 $10-\\int_0^t(v_2-v_1)\\,dt$。$0\\sim10$ 秒甲快，差距增加 10 到 20 m；$10\\sim25$ 秒乙快，缩小 20，到 $t=25$ 时差距恰为 0；而 $t<25$ 时差距始终为正。所以 $t_0=25$。",
    "keyPoints": [
     "速度曲线与位移",
     "定积分的几何意义"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2017-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似对角化",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为 3 阶矩阵，$\\boldsymbol{P} = (\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$ 为可逆矩阵，使得 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P} = \\begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$，则 $\\boldsymbol{A}(\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_2 + \\boldsymbol{\\alpha}_3) =$（　　）",
    "options": [
     "A. $\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_2$",
     "B. $\\boldsymbol{\\alpha}_2 + 2\\boldsymbol{\\alpha}_3$",
     "C. $\\boldsymbol{\\alpha}_2 + \\boldsymbol{\\alpha}_3$",
     "D. $\\boldsymbol{\\alpha}_1 + 2\\boldsymbol{\\alpha}_2$"
    ],
    "correctAnswer": "B",
    "explanation": "由 $AP=P\\,\\mathrm{diag}(0,1,2)$ 知 $A\\alpha_1=0$，$A\\alpha_2=\\alpha_2$，$A\\alpha_3=2\\alpha_3$，故 $A(\\alpha_1+\\alpha_2+\\alpha_3)=\\alpha_2+2\\alpha_3$。",
    "keyPoints": [
     "特征向量的定义",
     "$P^{-1}AP=\\Lambda$ 的列含义"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2017-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵相似的判定",
    "type": "choice",
    "question": "已知矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$，$\\boldsymbol{B} = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$，$\\boldsymbol{C} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$，则（　　）",
    "options": [
     "A. $\\boldsymbol{A}$ 与 $\\boldsymbol{C}$ 相似，$\\boldsymbol{B}$ 与 $\\boldsymbol{C}$ 相似",
     "B. $\\boldsymbol{A}$ 与 $\\boldsymbol{C}$ 相似，$\\boldsymbol{B}$ 与 $\\boldsymbol{C}$ 不相似",
     "C. $\\boldsymbol{A}$ 与 $\\boldsymbol{C}$ 不相似，$\\boldsymbol{B}$ 与 $\\boldsymbol{C}$ 相似",
     "D. $\\boldsymbol{A}$ 与 $\\boldsymbol{C}$ 不相似，$\\boldsymbol{B}$ 与 $\\boldsymbol{C}$ 不相似"
    ],
    "correctAnswer": "B",
    "explanation": "三者特征值都是 $1,2,2$，$C$ 是对角阵，故只需看 $A$、$B$ 能否对角化。$r(2E-A)=1$，二重特征值 2 有 2 个线性无关特征向量，$A$ 可对角化，$A\\sim C$；$r(2E-B)=2$，只有 1 个，$B$ 不可对角化，$B\\not\\sim C$。",
    "keyPoints": [
     "可对角化的充要条件",
     "重特征值的几何重数"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2017-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "渐近线",
    "type": "blank",
    "question": "曲线 $y = x\\left(1 + \\arcsin\\dfrac{2}{x}\\right)$ 的斜渐近线方程为 ______。",
    "correctAnswer": "$y=x+2$",
    "explanation": "$k=\\lim\\frac yx=\\lim(1+\\arcsin\\frac2x)=1$；$b=\\lim(y-x)=\\lim x\\arcsin\\frac2x=2$（$\\arcsin u\\sim u$）。斜渐近线 $y=x+2$。",
    "keyPoints": [
     "斜渐近线公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程求导",
    "type": "blank",
    "question": "设函数 $y = y(x)$ 由参数方程 $\\begin{cases} x = t + \\mathrm{e}^t \\\\ y = \\sin t \\end{cases}$ 确定，则 $\\left.\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{t=0} =$ ______。",
    "correctAnswer": "$-\\dfrac18$",
    "explanation": "$\\frac{dy}{dx}=\\frac{\\cos t}{1+\\mathrm e^t}$，再对 $t$ 求导后除以 $x'(t)=1+\\mathrm e^t$：$\\frac{d^2y}{dx^2}=\\frac{-\\sin t(1+\\mathrm e^t)-\\cos t\\,\\mathrm e^t}{(1+\\mathrm e^t)^3}$。$t=0$ 时为 $\\frac{0-1}{8}=-\\frac18$。",
    "keyPoints": [
     "参数方程二阶导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分",
    "type": "blank",
    "question": "$\\int_{0}^{+\\infty} \\dfrac{\\ln(1+x)}{(1+x)^2}\\,\\mathrm{d}x =$ ______。",
    "correctAnswer": "$1$",
    "explanation": "分部积分：$\\int_0^{+\\infty}\\ln(1+x)\\,d\\left(-\\frac1{1+x}\\right)=\\left[-\\frac{\\ln(1+x)}{1+x}\\right]_0^{+\\infty}+\\int_0^{+\\infty}\\frac{dx}{(1+x)^2}=0+1=1$。",
    "keyPoints": [
     "反常积分的分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "全微分求原函数",
    "type": "blank",
    "question": "设函数 $f(x,y)$ 具有一阶连续偏导数，且 $\\mathrm{d}f(x,y) = y\\mathrm{e}^y\\,\\mathrm{d}x + x(1+y)\\mathrm{e}^y\\,\\mathrm{d}y$，$f(0,0) = 0$，则 $f(x,y) =$ ______。",
    "correctAnswer": "$xy\\mathrm e^y$",
    "explanation": "由 $f_x=y\\mathrm e^y$ 得 $f=xy\\mathrm e^y+\\varphi(y)$；再求 $f_y=x(1+y)\\mathrm e^y+\\varphi'(y)$，与已知比较得 $\\varphi'=0$，结合 $f(0,0)=0$ 得 $\\varphi=0$。",
    "keyPoints": [
     "全微分",
     "偏积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "交换积分次序",
    "type": "blank",
    "question": "$\\int_{0}^{1}\\mathrm{d}y\\int_{y}^{1} \\dfrac{\\tan x}{x}\\,\\mathrm{d}x =$ ______。",
    "correctAnswer": "$-\\ln\\cos1$",
    "explanation": "区域为 $0\\le y\\le x\\le1$，交换次序后内层对 $y$ 积分得 $x$，约去分母：原式 $=\\int_0^1\\tan x\\,dx=-\\ln\\cos x\\big|_0^1=-\\ln\\cos1$。",
    "keyPoints": [
     "交换积分次序"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "特征值与特征向量",
    "type": "blank",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 4 & 1 & -2 \\\\ 1 & 2 & a \\\\ 3 & 1 & -1 \\end{pmatrix}$ 的一个特征向量为 $\\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix}$，则 $a =$ ______。",
    "correctAnswer": "$-1$",
    "explanation": "设 $A\\xi=\\lambda\\xi$，$\\xi=(1,1,2)^{\\mathrm T}$。计算 $A\\xi=(1,\\,3+2a,\\,2)^{\\mathrm T}$，由第一、三分量得 $\\lambda=1$，再由第二分量 $3+2a=1$ 得 $a=-1$。",
    "keyPoints": [
     "特征向量定义"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2017-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分的极限",
    "type": "analysis",
    "question": "求 $\\lim_{x\\to 0^+} \\dfrac{\\int_{0}^{x} \\sqrt{x-t}\\,\\mathrm{e}^t\\,\\mathrm{d}t}{\\sqrt{x^3}}$",
    "correctAnswer": "$\\dfrac23$",
    "explanation": "被积函数含参数 $x$，先作代换 $u=x-t$ 把 $x$ 移出积分号，再用洛必达法则。",
    "steps": [
     "令 $u=x-t$，则 $\\int_0^x\\sqrt{x-t}\\,\\mathrm e^t\\,dt=\\int_0^x\\sqrt u\\,\\mathrm e^{x-u}\\,du=\\mathrm e^x\\int_0^x\\sqrt u\\,\\mathrm e^{-u}\\,du$。",
     "因 $\\mathrm e^x\\to1$，原极限 $=\\lim\\limits_{x\\to0^+}\\dfrac{\\int_0^x\\sqrt u\\,\\mathrm e^{-u}du}{x^{3/2}}$，为 $\\frac00$ 型。",
     "洛必达：$=\\lim\\limits_{x\\to0^+}\\dfrac{\\sqrt x\\,\\mathrm e^{-x}}{\\frac32\\sqrt x}=\\dfrac23$。"
    ],
    "keyPoints": [
     "积分换元",
     "洛必达法则",
     "变上限积分求导"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数求导",
    "type": "analysis",
    "question": "设函数 $f(u,v)$ 具有 2 阶连续偏导数，$y = f(\\mathrm{e}^x, \\cos x)$，求 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=0}$，$\\left.\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{x=0}$。",
    "correctAnswer": "$\\left.\\dfrac{dy}{dx}\\right|_{x=0}=f_1'(1,1)$，$\\left.\\dfrac{d^2y}{dx^2}\\right|_{x=0}=f_{11}''(1,1)+f_1'(1,1)-f_2'(1,1)$",
    "explanation": "记 $u=\\mathrm e^x$，$v=\\cos x$，按链式法则逐次求导，最后代入 $x=0$（此时 $u=v=1$，$\\sin0=0$）。",
    "steps": [
     "$\\dfrac{dy}{dx}=f_1'\\,\\mathrm e^x-f_2'\\sin x$，$x=0$ 时为 $f_1'(1,1)$。",
     "再求导：$\\dfrac{d^2y}{dx^2}=\\mathrm e^x\\left(f_{11}''\\mathrm e^x-f_{12}''\\sin x\\right)+f_1'\\mathrm e^x-\\sin x\\left(f_{21}''\\mathrm e^x-f_{22}''\\sin x\\right)-f_2'\\cos x$。",
     "代入 $x=0$：所有含 $\\sin x$ 的项为 0，得 $\\left.\\dfrac{d^2y}{dx^2}\\right|_{x=0}=f_{11}''(1,1)+f_1'(1,1)-f_2'(1,1)$。"
    ],
    "keyPoints": [
     "链式法则",
     "二阶混合偏导连续时相等"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的定义（和式极限）",
    "type": "analysis",
    "question": "求 $\\lim_{n\\to\\infty} \\sum_{k=1}^{n} \\dfrac{k}{n^2} \\ln\\left(1 + \\dfrac{k}{n}\\right)$",
    "correctAnswer": "$\\dfrac14$",
    "explanation": "把和式写成 $\\frac1n\\sum\\frac kn\\ln(1+\\frac kn)$，即 $x\\ln(1+x)$ 在 $[0,1]$ 上的右端点黎曼和。",
    "steps": [
     "$\\sum_{k=1}^n\\dfrac{k}{n^2}\\ln\\left(1+\\dfrac kn\\right)=\\dfrac1n\\sum_{k=1}^n\\dfrac kn\\ln\\left(1+\\dfrac kn\\right)\\to\\int_0^1x\\ln(1+x)\\,dx$。",
     "$\\int_0^1x\\ln(1+x)dx=\\left[\\dfrac{x^2}{2}\\ln(1+x)\\right]_0^1-\\dfrac12\\int_0^1\\dfrac{x^2}{1+x}dx=\\dfrac{\\ln2}{2}-\\dfrac12\\int_0^1\\left(x-1+\\dfrac1{1+x}\\right)dx$。",
     "$\\int_0^1\\left(x-1+\\dfrac1{1+x}\\right)dx=-\\dfrac12+\\ln2$，故结果 $=\\dfrac{\\ln2}{2}+\\dfrac14-\\dfrac{\\ln2}{2}=\\dfrac14$。"
    ],
    "keyPoints": [
     "定积分定义",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数的极值",
    "type": "analysis",
    "question": "已知函数 $y(x)$ 由方程 $x^3 + y^3 - 3x + 3y - 2 = 0$ 确定，求 $y(x)$ 的极值。",
    "correctAnswer": "极小值 $y(-1)=0$，极大值 $y(1)=1$",
    "explanation": "隐函数求一阶导找驻点，再求二阶导判定。注意 $y^2+1>0$，所以 $y'$ 处处有定义。",
    "steps": [
     "对方程求导：$3x^2+3y^2y'-3+3y'=0$，即 $y'=\\dfrac{1-x^2}{1+y^2}$。令 $y'=0$ 得 $x=\\pm1$。",
     "$x=1$ 代入原方程：$y^3+3y-4=0$，即 $(y-1)(y^2+y+4)=0$，$y=1$；$x=-1$：$y^3+3y=0$，$y=0$。",
     "由 $y'(1+y^2)=1-x^2$ 再求导：$y''(1+y^2)+2y(y')^2=-2x$；在驻点处 $y'=0$，故 $y''=\\dfrac{-2x}{1+y^2}$。",
     "$x=1$：$y''=-1<0$，极大值 $y(1)=1$；$x=-1$：$y''=2>0$，极小值 $y(-1)=0$。"
    ],
    "keyPoints": [
     "隐函数求导",
     "极值第二充分条件"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "零点定理与罗尔定理",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在区间 $[0,1]$ 上具有 2 阶导数，且 $f(1) > 0$，$\\lim_{x\\to 0^+} \\dfrac{f(x)}{x} < 0$。证明：\n\n（Ⅰ）方程 $f(x) = 0$ 在区间 $(0,1)$ 内至少存在一个实根；\n\n（Ⅱ）方程 $f(x)f''(x) + [f'(x)]^2 = 0$ 在区间 $(0,1)$ 内至少存在两个不同实根。",
    "correctAnswer": "证明见步骤",
    "explanation": "（Ⅰ）由极限条件得 $f(0)=0$ 且 $f$ 在 $0$ 右侧取负值，再用零点定理；（Ⅱ）构造 $F=ff'$，它的导数正是 $ff''+(f')^2$，找三个零点后两次用罗尔定理。",
    "steps": [
     "（Ⅰ）$\\lim\\limits_{x\\to0^+}\\dfrac{f(x)}{x}$ 存在且分母趋于 0，又 $f$ 连续，故 $f(0)=0$。由保号性，存在 $\\delta\\in(0,1)$ 使 $\\dfrac{f(\\delta)}{\\delta}<0$，即 $f(\\delta)<0$。",
     "又 $f(1)>0$，由零点定理，存在 $c\\in(\\delta,1)\\subset(0,1)$ 使 $f(c)=0$。",
     "（Ⅱ）$f(0)=f(c)=0$，对 $f$ 在 $[0,c]$ 用罗尔定理，存在 $\\xi\\in(0,c)$ 使 $f'(\\xi)=0$。",
     "令 $F(x)=f(x)f'(x)$，则 $F(0)=F(\\xi)=F(c)=0$，且 $F'(x)=f(x)f''(x)+[f'(x)]^2$。",
     "对 $F$ 分别在 $[0,\\xi]$、$[\\xi,c]$ 上用罗尔定理，得 $\\eta_1\\in(0,\\xi)$、$\\eta_2\\in(\\xi,c)$ 使 $F'(\\eta_1)=F'(\\eta_2)=0$，两根互异且都在 $(0,1)$ 内。"
    ],
    "keyPoints": [
     "极限的保号性",
     "零点定理",
     "罗尔定理",
     "构造辅助函数"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标、对称性）",
    "type": "analysis",
    "question": "已知平面区域 $D = \\{(x,y) \\mid x^2 + y^2 \\leqslant 2y\\}$，计算二重积分 $\\iint_D (x+1)^2\\,\\mathrm{d}x\\mathrm{d}y$。",
    "correctAnswer": "$\\dfrac{5\\pi}{4}$",
    "explanation": "展开 $(x+1)^2=x^2+2x+1$，$2x$ 项因区域关于 $y$ 轴对称积分为 0，常数项给出面积 $\\pi$，$x^2$ 项用极坐标。",
    "steps": [
     "$D$ 是圆 $x^2+(y-1)^2\\le1$，关于 $y$ 轴对称，面积为 $\\pi$，故 $\\iint_D2x\\,d\\sigma=0$，$\\iint_D1\\,d\\sigma=\\pi$。",
     "极坐标下 $D:0\\le\\theta\\le\\pi,\\ 0\\le r\\le2\\sin\\theta$。$\\iint_Dx^2d\\sigma=\\int_0^\\pi\\cos^2\\theta\\,d\\theta\\int_0^{2\\sin\\theta}r^3dr=4\\int_0^\\pi\\sin^4\\theta\\cos^2\\theta\\,d\\theta$。",
     "$\\int_0^\\pi\\sin^4\\theta\\cos^2\\theta\\,d\\theta=\\int_0^\\pi(\\sin^4\\theta-\\sin^6\\theta)d\\theta=\\dfrac{3\\pi}{8}-\\dfrac{5\\pi}{16}=\\dfrac{\\pi}{16}$，所以 $\\iint_Dx^2d\\sigma=\\dfrac\\pi4$。",
     "原积分 $=\\dfrac\\pi4+0+\\pi=\\dfrac{5\\pi}{4}$。"
    ],
    "keyPoints": [
     "奇偶对称性",
     "极坐标下二重积分",
     "华里士公式"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "微分方程的几何应用（齐次方程）",
    "type": "analysis",
    "question": "设 $y(x)$ 是区间 $\\left(0, \\dfrac{3}{2}\\right)$ 内的可导函数，且 $y(1) = 0$。点 $P$ 是曲线 $l: y = y(x)$ 上的任意一点，$l$ 在点 $P$ 处的切线与 $y$ 轴相交于点 $(0, Y_P)$，法线与 $x$ 轴相交于点 $(X_P, 0)$，若 $X_P = Y_P$，求 $l$ 上点的坐标 $(x,y)$ 满足的方程。",
    "correctAnswer": "$\\arctan\\dfrac yx+\\dfrac12\\ln(x^2+y^2)=0$",
    "explanation": "写出切线的 $y$ 截距与法线的 $x$ 截距，令其相等得到齐次方程，换元 $u=y/x$ 分离变量。",
    "steps": [
     "点 $P(x,y)$ 处切线 $Y-y=y'(X-x)$，令 $X=0$ 得 $Y_P=y-xy'$；法线 $Y-y=-\\dfrac1{y'}(X-x)$，令 $Y=0$ 得 $X_P=x+yy'$。",
     "由 $X_P=Y_P$：$x+yy'=y-xy'$，即 $y'=\\dfrac{y-x}{y+x}=\\dfrac{u-1}{u+1}$，其中 $u=\\dfrac yx$。",
     "$y=ux$，$y'=u+xu'$，得 $xu'=\\dfrac{u-1}{u+1}-u=-\\dfrac{1+u^2}{1+u}$，分离变量 $\\dfrac{1+u}{1+u^2}du=-\\dfrac{dx}{x}$。",
     "积分：$\\arctan u+\\dfrac12\\ln(1+u^2)=-\\ln x+C$（$x>0$），即 $\\arctan\\dfrac yx+\\dfrac12\\ln(x^2+y^2)=C$。",
     "由 $y(1)=0$ 得 $C=0$，所求方程为 $\\arctan\\dfrac yx+\\dfrac12\\ln(x^2+y^2)=0$。"
    ],
    "keyPoints": [
     "切线与法线方程",
     "齐次微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2017-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的秩与线性方程组",
    "type": "analysis",
    "question": "设 3 阶矩阵 $\\boldsymbol{A} = (\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$ 有 3 个不同的特征值，且 $\\boldsymbol{\\alpha}_3 = \\boldsymbol{\\alpha}_1 + 2\\boldsymbol{\\alpha}_2$。\n\n（Ⅰ）证明 $r(\\boldsymbol{A}) = 2$；\n\n（Ⅱ）若 $\\boldsymbol{\\beta} = \\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_2 + \\boldsymbol{\\alpha}_3$，求方程组 $\\boldsymbol{A}\\boldsymbol{x} = \\boldsymbol{\\beta}$ 的通解。",
    "correctAnswer": "$r(A)=2$；通解 $x=(1,1,1)^{\\mathrm T}+k(1,2,-1)^{\\mathrm T}$，$k$ 为任意常数",
    "explanation": "（Ⅰ）列向量线性相关给出 $r\\le2$，三个不同特征值至多一个为 0 给出 $r\\ge2$；（Ⅱ）由列关系直接读出齐次解与特解。",
    "steps": [
     "（Ⅰ）$\\alpha_1+2\\alpha_2-\\alpha_3=0$，列向量线性相关，$|A|=0$，$r(A)\\le2$，且 0 是 $A$ 的特征值。",
     "三个特征值互不相同，所以 0 只是单根，另两个特征值非零；$A$ 可对角化，$r(A)$ 等于非零特征值个数 2。故 $r(A)=2$。",
     "（Ⅱ）$r(A)=2$，$Ax=0$ 的基础解系含 1 个向量；由 $\\alpha_1+2\\alpha_2-\\alpha_3=0$ 知 $(1,2,-1)^{\\mathrm T}$ 是一个非零解。",
     "$\\beta=\\alpha_1+\\alpha_2+\\alpha_3=A(1,1,1)^{\\mathrm T}$，故 $(1,1,1)^{\\mathrm T}$ 是特解。",
     "通解为 $x=(1,1,1)^{\\mathrm T}+k(1,2,-1)^{\\mathrm T}$，$k\\in\\mathbb R$。"
    ],
    "keyPoints": [
     "秩与特征值",
     "线性方程组解的结构"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2017-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "正交变换化二次型为标准形",
    "type": "analysis",
    "question": "设二次型 $f(x_1, x_2, x_3) = 2x_1^2 - x_2^2 + ax_3^2 + 2x_1x_2 - 8x_1x_3 + 2x_2x_3$ 在正交变换 $\\boldsymbol{x} = \\boldsymbol{Q}\\boldsymbol{y}$ 下的标准形为 $\\lambda_1 y_1^2 + \\lambda_2 y_2^2$，求 $a$ 的值及一个正交矩阵 $\\boldsymbol{Q}$。",
    "correctAnswer": "$a=2$；$Q=\\begin{pmatrix}\\frac1{\\sqrt3}&-\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\\\-\\frac1{\\sqrt3}&0&\\frac2{\\sqrt6}\\\\\\frac1{\\sqrt3}&\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\end{pmatrix}$（标准形 $-3y_1^2+6y_2^2$）",
    "explanation": "标准形只有两项说明有一个特征值为 0，即 $|A|=0$，由此求 $a$；再求特征值和两两正交的单位特征向量。",
    "steps": [
     "二次型矩阵 $A=\\begin{pmatrix}2&1&-4\\\\1&-1&1\\\\-4&1&a\\end{pmatrix}$。标准形缺一项，0 为特征值，$|A|=6-3a=0$，得 $a=2$。",
     "$|\\lambda E-A|=\\lambda(\\lambda+3)(\\lambda-6)$，特征值 $-3,6,0$。",
     "解 $(A-\\lambda E)x=0$：$\\lambda=-3$ 得 $(1,-1,1)^{\\mathrm T}$；$\\lambda=6$ 得 $(-1,0,1)^{\\mathrm T}$；$\\lambda=0$ 得 $(1,2,1)^{\\mathrm T}$。三者两两正交（实对称矩阵不同特征值的特征向量正交）。",
     "单位化后按 $-3,6,0$ 排列：$Q=\\begin{pmatrix}\\frac1{\\sqrt3}&-\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\\\-\\frac1{\\sqrt3}&0&\\frac2{\\sqrt6}\\\\\\frac1{\\sqrt3}&\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\end{pmatrix}$，在 $x=Qy$ 下 $f=-3y_1^2+6y_2^2$。（$Q$ 不唯一。）"
    ],
    "keyPoints": [
     "二次型的矩阵",
     "正交相似对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2016",
  "year": 2016,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2016 全国统考",
  "title": "2016 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2016 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2016年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2016年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2016/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2016/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2016年考研数学二试题及答案解析.pdf",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2016.4.png"
  ],
  "questions": [
   {
    "id": "m2-2016-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的阶的比较",
    "type": "choice",
    "question": "设 $\\alpha_1 = x(\\cos\\sqrt{x} - 1)$，$\\alpha_2 = \\sqrt{x}\\ln(1 + \\sqrt[3]{x})$，$\\alpha_3 = \\sqrt[3]{x + 1} - 1$. 当 $x \\to 0^+$ 时，以上3个无穷小量按照从低阶到高阶的排序是（　）",
    "options": [
     "A. $\\alpha_1, \\alpha_2, \\alpha_3$",
     "B. $\\alpha_2, \\alpha_3, \\alpha_1$",
     "C. $\\alpha_2, \\alpha_1, \\alpha_3$",
     "D. $\\alpha_3, \\alpha_2, \\alpha_1$"
    ],
    "correctAnswer": "B",
    "explanation": "$\\alpha_1\\sim-\\frac12x^2$（2 阶），$\\alpha_2\\sim x^{1/2}\\cdot x^{1/3}=x^{5/6}$（$\\frac56$ 阶），$\\alpha_3\\sim\\frac x3$（1 阶）。阶数越小越“低阶”，从低到高为 $\\alpha_2,\\alpha_3,\\alpha_1$，选 B。",
    "keyPoints": [
     "等价无穷小",
     "无穷小的阶"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "分段函数的原函数",
    "type": "choice",
    "question": "已知函数 $f(x) = \\begin{cases} 2(x - 1), & x < 1, \\\\ \\ln x, & x \\geqslant 1, \\end{cases}$ 则 $f(x)$ 的一个原函数是（　）",
    "options": [
     "A. $F(x) = \\begin{cases} (x - 1)^2, & x < 1, \\\\ x(\\ln x - 1), & x \\geqslant 1. \\end{cases}$",
     "B. $F(x) = \\begin{cases} (x - 1)^2, & x < 1, \\\\ x(\\ln x + 1) - 1, & x \\geqslant 1. \\end{cases}$",
     "C. $F(x) = \\begin{cases} (x - 1)^2, & x < 1, \\\\ x(\\ln x + 1) + 1, & x \\geqslant 1. \\end{cases}$",
     "D. $F(x) = \\begin{cases} (x - 1)^2, & x < 1, \\\\ x(\\ln x - 1) + 1, & x \\geqslant 1. \\end{cases}$"
    ],
    "correctAnswer": "D",
    "explanation": "原函数必须连续。$x\\ge1$ 时 $\\int\\ln x\\,dx=x(\\ln x-1)+C$，要在 $x=1$ 处与 $(x-1)^2$ 的值 $0$ 衔接，需 $C=1$。B、C 的右段导数为 $\\ln x+2\\ne\\ln x$，A 在 $x=1$ 不连续，选 D（且 $F'(1)=0=f(1)$）。",
    "keyPoints": [
     "原函数必连续",
     "分段积分常数的衔接"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的敛散性",
    "type": "choice",
    "question": "反常积分 ① $\\int_{-\\infty}^0 \\frac{1}{x^2}e^{\\frac{1}{x}}\\,\\mathrm{d}x$，② $\\int_0^{+\\infty} \\frac{1}{x^2}e^{\\frac{1}{x}}\\,\\mathrm{d}x$ 的敛散性为（　）",
    "options": [
     "A. ①收敛，②收敛",
     "B. ①收敛，②发散",
     "C. ①发散，②收敛",
     "D. ①发散，②发散"
    ],
    "correctAnswer": "B",
    "explanation": "$\\int\\frac1{x^2}e^{1/x}dx=-e^{1/x}+C$。①：$x\\to0^-$ 时 $e^{1/x}\\to0$，$x\\to-\\infty$ 时 $\\to1$，积分 $=1$，收敛；②：$x\\to0^+$ 时 $e^{1/x}\\to+\\infty$，发散。选 B。",
    "keyPoints": [
     "凑微分",
     "瑕点处的极限"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "由导函数图形判断极值点与拐点",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $(-\\infty, +\\infty)$ 内连续，其导函数的图形如图所示，则（　）\n\n【图】导函数 $y=f'(x)$ 的图形：从左侧较高处单调下降，在 $y$ 轴上取正值，过 $y$ 轴后在某点 $x_1>0$ 处由正变负穿过 $x$ 轴并继续下降趋于 $-\\infty$；在点 $x_0$（$x_0>x_1$，图中竖直虚线）处 $f'(x)$ 不存在，其两侧 $f'(x)$ 都趋于 $-\\infty$；虚线右侧曲线从 $-\\infty$ 上升，在 $x_2$ 处由负变正穿过 $x$ 轴，在 $x_3$ 处达到一个正的峰值后下降，在 $x_4$ 处恰与 $x$ 轴相切（$f'(x_4)=0$，两侧为正），之后再上升。",
    "options": [
     "A. 函数 $f(x)$ 有2个极值点，曲线 $y = f(x)$ 有2个拐点",
     "B. 函数 $f(x)$ 有2个极值点，曲线 $y = f(x)$ 有3个拐点",
     "C. 函数 $f(x)$ 有3个极值点，曲线 $y = f(x)$ 有1个拐点",
     "D. 函数 $f(x)$ 有3个极值点，曲线 $y = f(x)$ 有2个拐点"
    ],
    "correctAnswer": "B",
    "explanation": "极值点看 $f'$ 是否变号：$x_1$（正变负，极大）、$x_2$（负变正，极小）是；$x_0$ 两侧 $f'$ 都为负、$x_4$ 两侧都为正，不是。共 2 个。拐点看 $f'$ 的增减是否改变：$x_0$ 左减右增、$x_3$ 先增后减、$x_4$ 先减后增，且 $f$ 连续，共 3 个。选 B。",
    "keyPoints": [
     "极值点：$f'$ 变号的点",
     "拐点：$f'$ 单调性改变的点（含 $f'$ 不存在的点）"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2016-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲率与函数的局部比较",
    "type": "choice",
    "question": "设函数 $f_i(x) \\ (i = 1, 2)$ 具有二阶连续导数，且 $f_i''(x_0) < 0 \\ (i = 1, 2)$. 若两条曲线 $y = f_i(x) \\ (i = 1, 2)$ 在点 $(x_0, y_0)$ 处具有公切线 $y = g(x)$，且在该点处曲线 $y = f_1(x)$ 的曲率大于曲线 $y = f_2(x)$ 的曲率，则在 $x_0$ 的某个邻域内，有（　）",
    "options": [
     "A. $f_1(x) \\leqslant f_2(x) \\leqslant g(x)$",
     "B. $f_2(x) \\leqslant f_1(x) \\leqslant g(x)$",
     "C. $f_1(x) \\leqslant g(x) \\leqslant f_2(x)$",
     "D. $f_2(x) \\leqslant g(x) \\leqslant f_1(x)$"
    ],
    "correctAnswer": "A",
    "explanation": "公切线意味着 $f_1,f_2,g$ 在 $x_0$ 处函数值、一阶导数都相同，曲率公式分母相同，故 $|f_1''(x_0)|>|f_2''(x_0)|$，结合均为负得 $f_1''(x_0)<f_2''(x_0)<0$。由泰勒展开 $f_i(x)=g(x)+\\frac12f_i''(\\xi)(x-x_0)^2$，在邻域内 $f_1\\le f_2\\le g$，选 A。",
    "keyPoints": [
     "曲率公式",
     "泰勒公式",
     "凹凸性"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "偏导数的计算",
    "type": "choice",
    "question": "已知函数 $f(x, y) = \\frac{e^x}{x - y}$，则（　）",
    "options": [
     "A. $f'_x - f'_y = 0$",
     "B. $f'_x + f'_y = 0$",
     "C. $f'_x - f'_y = f$",
     "D. $f'_x + f'_y = f$"
    ],
    "correctAnswer": "D",
    "explanation": "$f'_x=\\dfrac{e^x}{x-y}-\\dfrac{e^x}{(x-y)^2}$，$f'_y=\\dfrac{e^x}{(x-y)^2}$，相加得 $f'_x+f'_y=\\dfrac{e^x}{x-y}=f$，选 D。",
    "keyPoints": [
     "偏导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似矩阵的性质",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}, \\boldsymbol{B}$ 是可逆矩阵，且 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 相似，则下列结论错误的是（　）",
    "options": [
     "A. $\\boldsymbol{A}^{\\mathrm{T}}$ 与 $\\boldsymbol{B}^{\\mathrm{T}}$ 相似",
     "B. $\\boldsymbol{A}^{-1}$ 与 $\\boldsymbol{B}^{-1}$ 相似",
     "C. $\\boldsymbol{A} + \\boldsymbol{A}^{\\mathrm{T}}$ 与 $\\boldsymbol{B} + \\boldsymbol{B}^{\\mathrm{T}}$ 相似",
     "D. $\\boldsymbol{A} + \\boldsymbol{A}^{-1}$ 与 $\\boldsymbol{B} + \\boldsymbol{B}^{-1}$ 相似"
    ],
    "correctAnswer": "C",
    "explanation": "设 $P^{-1}AP=B$，则 $B^T=P^TA^T(P^T)^{-1}$，$B^{-1}=P^{-1}A^{-1}P$，$B+B^{-1}=P^{-1}(A+A^{-1})P$，A、B、D 都对。C 中转置所用的变换矩阵是 $(P^T)^{-1}$ 而非 $P$，不能相加；反例 $A=\\mathrm{diag}(1,2)$，$B=\\begin{pmatrix}1&-1\\\\0&2\\end{pmatrix}$，$|A+A^T|=8\\ne7=|B+B^T|$。选 C。",
    "keyPoints": [
     "相似的定义",
     "反例"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2016-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的惯性指数",
    "type": "choice",
    "question": "设二次型 $f(x_1, x_2, x_3) = a(x_1^2 + x_2^2 + x_3^2) + 2x_1x_2 + 2x_2x_3 + 2x_1x_3$ 的正、负惯性指数分别为1，2，则（　）",
    "options": [
     "A. $a > 1$",
     "B. $a < -2$",
     "C. $-2 < a < 1$",
     "D. $a = 1$ 或 $a = -2$"
    ],
    "correctAnswer": "C",
    "explanation": "二次型矩阵为 $(a-1)E+J$（$J$ 为全 1 矩阵，特征值 $3,0,0$），特征值为 $a+2,a-1,a-1$。正惯性指数 1、负惯性指数 2 要求 $a+2>0$ 且 $a-1<0$，即 $-2<a<1$，选 C。",
    "keyPoints": [
     "全 1 矩阵的特征值",
     "惯性指数与特征值符号"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2016-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲线的渐近线",
    "type": "blank",
    "question": "曲线 $y = \\frac{x^3}{1 + x^2} + \\arctan(1 + x^2)$ 的斜渐近线方程为 ______.",
    "correctAnswer": "$y=x+\\dfrac{\\pi}{2}$",
    "explanation": "$\\dfrac{x^3}{1+x^2}=x-\\dfrac{x}{1+x^2}$，所以 $\\lim\\limits_{x\\to\\pm\\infty}\\dfrac yx=1$，$\\lim\\limits_{x\\to\\pm\\infty}(y-x)=\\lim\\left[-\\dfrac{x}{1+x^2}+\\arctan(1+x^2)\\right]=\\dfrac\\pi2$。",
    "keyPoints": [
     "斜渐近线",
     "多项式除法"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的定义（和式极限）",
    "type": "blank",
    "question": "极限 $\\lim_{n \\to \\infty} \\frac{1}{n^2}\\left(\\sin\\frac{1}{n} + 2\\sin\\frac{2}{n} + \\cdots + n\\sin\\frac{n}{n}\\right) =$ ______.",
    "correctAnswer": "$\\sin1-\\cos1$",
    "explanation": "原式 $=\\lim\\limits_{n\\to\\infty}\\dfrac1n\\sum\\limits_{k=1}^n\\dfrac kn\\sin\\dfrac kn=\\int_0^1x\\sin x\\,dx=[-x\\cos x+\\sin x]_0^1=\\sin1-\\cos1$。",
    "keyPoints": [
     "黎曼和",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性微分方程解的结构",
    "type": "blank",
    "question": "以 $y = x^2 - e^x$ 和 $y = x^2$ 为特解的一阶非齐次线性微分方程为 ______.",
    "correctAnswer": "$y'-y=2x-x^2$",
    "explanation": "设方程为 $y'+p(x)y=q(x)$。两特解之差 $e^x$ 满足齐次方程：$e^x+pe^x=0$，$p=-1$。代入 $y=x^2$ 得 $q=2x-x^2$，方程为 $y'-y=2x-x^2$。",
    "keyPoints": [
     "非齐次方程两解之差是齐次方程的解"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ],
    "answerNote": "答案形式不唯一，与 $y'-y=2x-x^2$ 等价即可。"
   },
   {
    "id": "m2-2016-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "积分方程与高阶导数",
    "type": "blank",
    "question": "已知函数 $f(x)$ 在 $(-\\infty, +\\infty)$ 上连续，且 $f(x) = (x + 1)^2 + 2\\int_0^x f(t)\\,\\mathrm{d}t$，则当 $n \\geqslant 2$ 时，$f^{(n)}(0) =$ ______.",
    "correctAnswer": "$5\\cdot2^{n-1}$",
    "explanation": "$f(0)=1$。求导：$f'=2(x+1)+2f$，$f'(0)=4$；再求导：$f''=2+2f'$，$f''(0)=10$；此后 $f^{(n)}=2f^{(n-1)}$（$n\\ge3$），故 $f^{(n)}(0)=10\\cdot2^{n-2}=5\\cdot2^{n-1}$（$n\\ge2$）。",
    "keyPoints": [
     "变上限积分求导",
     "递推"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "相关变化率",
    "type": "blank",
    "question": "已知动点 $P$ 在曲线 $y = x^3$ 上运动，记坐标原点与点 $P$ 间的距离为 $l$. 若点 $P$ 的横坐标对时间的变化率为常数 $v_0$，则当点 $P$ 运动到点 $(1, 1)$ 时，$l$ 对时间的变化率是 ______.",
    "correctAnswer": "$2\\sqrt2\\,v_0$",
    "explanation": "$l=\\sqrt{x^2+x^6}$，$\\dfrac{dl}{dt}=\\dfrac{x+3x^5}{\\sqrt{x^2+x^6}}\\cdot\\dfrac{dx}{dt}$。在 $x=1$ 处为 $\\dfrac{4}{\\sqrt2}v_0=2\\sqrt2\\,v_0$。",
    "keyPoints": [
     "复合函数求导",
     "相关变化率"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的等价与秩",
    "type": "blank",
    "question": "设矩阵 $\\begin{pmatrix} a & -1 & -1 \\\\ -1 & a & -1 \\\\ -1 & -1 & a \\end{pmatrix}$ 与矩阵 $\\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & -1 & 1 \\\\ 1 & 0 & 1 \\end{pmatrix}$ 等价，则 $a =$ ______.",
    "correctAnswer": "$2$",
    "explanation": "右边矩阵行列式为 0 且有 2 阶非零子式，秩为 2。所以 $A$ 的秩也应为 2：$|A|=(a+1)^2(a-2)=0$；$a=-1$ 时 $A$ 各元素均为 $-1$，秩为 1，舍去；$a=2$ 时秩为 2。故 $a=2$。",
    "keyPoints": [
     "同型矩阵等价当且仅当秩相等"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2016-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "幂指函数的极限",
    "type": "analysis",
    "question": "求极限 $\\lim_{x \\to 0} (\\cos 2x + 2x\\sin x)^{\\frac{1}{x^4}}$.",
    "correctAnswer": "$e^{1/3}$",
    "explanation": "属于 $1^\\infty$ 型，化为 $\\exp\\lim\\dfrac{\\ln(\\cos2x+2x\\sin x)}{x^4}$，用泰勒公式展开到 $x^4$。",
    "steps": [
     "$\\cos2x=1-2x^2+\\dfrac23x^4+o(x^4)$，$2x\\sin x=2x^2-\\dfrac13x^4+o(x^4)$。",
     "所以 $\\cos2x+2x\\sin x=1+\\dfrac13x^4+o(x^4)$，$\\ln(\\cos2x+2x\\sin x)\\sim\\dfrac13x^4$。",
     "原式 $=\\exp\\left(\\lim\\limits_{x\\to0}\\dfrac{\\frac13x^4}{x^4}\\right)=e^{1/3}$。"
    ],
    "keyPoints": [
     "$1^\\infty$ 型极限",
     "泰勒公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "含绝对值的变限积分与最值",
    "type": "analysis",
    "question": "设函数 $f(x) = \\int_0^1 |t^2 - x^2|\\,\\mathrm{d}t \\ (x > 0)$，求 $f'(x)$，并求 $f(x)$ 的最小值.",
    "correctAnswer": "$f'(x)=\\begin{cases}4x^2-2x,&0<x<1\\\\2x,&x\\ge1\\end{cases}$，最小值 $f\\left(\\frac12\\right)=\\dfrac14$",
    "explanation": "按 $x$ 与 1 的大小去掉绝对值，得到 $f(x)$ 的分段表达式，再求导找驻点并比较。",
    "steps": [
     "$0<x<1$ 时：$f(x)=\\int_0^x(x^2-t^2)dt+\\int_x^1(t^2-x^2)dt=\\dfrac23x^3+\\dfrac13-\\dfrac{x^3}{3}-x^2+x^3=\\dfrac43x^3-x^2+\\dfrac13$。",
     "$x\\ge1$ 时：$f(x)=\\int_0^1(x^2-t^2)dt=x^2-\\dfrac13$。",
     "$0<x<1$ 时 $f'(x)=4x^2-2x$；$x>1$ 时 $f'(x)=2x$；在 $x=1$ 处左右导数都等于 2，故 $f'(1)=2$。",
     "$0<x<\\frac12$ 时 $f'<0$，$x>\\frac12$ 时 $f'>0$，$f$ 在 $x=\\frac12$ 取最小值 $f\\left(\\frac12\\right)=\\dfrac16-\\dfrac14+\\dfrac13=\\dfrac14$。"
    ],
    "keyPoints": [
     "去绝对值分段积分",
     "分段函数求导",
     "最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数的极值",
    "type": "analysis",
    "question": "已知函数 $z = z(x, y)$ 由方程 $(x^2 + y^2)z + \\ln z + 2(x + y + 1) = 0$ 确定，求 $z = z(x, y)$ 的极值.",
    "correctAnswer": "在点 $(-1,-1)$ 处取极大值 $z=1$，无极小值",
    "explanation": "对方程两边分别关于 $x,y$ 求偏导，令 $z_x=z_y=0$ 求驻点，再求二阶偏导判别。",
    "steps": [
     "对 $x$ 求偏导：$2xz+\\left(x^2+y^2+\\dfrac1z\\right)z_x+2=0$；对 $y$：$2yz+\\left(x^2+y^2+\\dfrac1z\\right)z_y+2=0$。",
     "令 $z_x=z_y=0$ 得 $xz=-1$，$yz=-1$，即 $x=y=-\\dfrac1z$。代回原方程：$\\dfrac2z+\\ln z-\\dfrac4z+2=0$，即 $\\ln z+2-\\dfrac2z=0$。左边关于 $z$ 严格增，唯一根 $z=1$，驻点为 $(-1,-1)$，$z=1$。",
     "再对第一式关于 $x$ 求偏导：$2z+2xz_x+\\left(2x-\\dfrac{z_x}{z^2}\\right)z_x+\\left(x^2+y^2+\\dfrac1z\\right)z_{xx}=0$，在该点（$z_x=0$）得 $2+3z_{xx}=0$，$A=z_{xx}=-\\dfrac23$。",
     "同理 $B=z_{xy}=0$，$C=z_{yy}=-\\dfrac23$。",
     "$AC-B^2=\\dfrac49>0$，$A<0$，故 $z$ 在 $(-1,-1)$ 取极大值 $1$；驻点唯一，无极小值。"
    ],
    "keyPoints": [
     "隐函数求偏导",
     "驻点",
     "$AC-B^2$ 判别"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（对称性与极坐标）",
    "type": "analysis",
    "question": "设 $D$ 是由直线 $y = 1$，$y = x$，$y = -x$ 围成的有界区域，计算二重积分 $\\iint_D \\frac{x^2 - xy - y^2}{x^2 + y^2}\\,\\mathrm{d}x\\mathrm{d}y$.",
    "correctAnswer": "$1-\\dfrac{\\pi}{2}$",
    "explanation": "$D$ 关于 $y$ 轴对称，$\\dfrac{xy}{x^2+y^2}$ 关于 $x$ 为奇函数，积分为 0；剩余部分写成 $1-\\dfrac{2y^2}{x^2+y^2}$ 后用极坐标。",
    "steps": [
     "$D$ 为以 $(0,0),(1,1),(-1,1)$ 为顶点的三角形，面积为 1。由对称性 $\\iint_D\\dfrac{xy}{x^2+y^2}dxdy=0$。",
     "原式 $=\\iint_D\\dfrac{x^2-y^2}{x^2+y^2}dxdy=\\iint_D1\\,dxdy-2\\iint_D\\dfrac{y^2}{x^2+y^2}dxdy$。",
     "极坐标下 $D:\\dfrac\\pi4\\le\\theta\\le\\dfrac{3\\pi}4$，$0\\le r\\le\\dfrac1{\\sin\\theta}$：$\\iint_D\\dfrac{y^2}{x^2+y^2}dxdy=\\int_{\\pi/4}^{3\\pi/4}\\sin^2\\theta\\cdot\\dfrac{1}{2\\sin^2\\theta}d\\theta=\\dfrac\\pi4$。",
     "原式 $=1-2\\cdot\\dfrac\\pi4=1-\\dfrac\\pi2$。"
    ],
    "keyPoints": [
     "奇偶对称性",
     "极坐标"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二阶变系数线性微分方程（降阶法）",
    "type": "analysis",
    "question": "已知 $y_1(x) = e^x$，$y_2(x) = u(x)e^x$ 是二阶微分方程 $(2x - 1)y'' - (2x + 1)y' + 2y = 0$ 的两个解. 若 $u(-1) = e$，$u(0) = -1$，求 $u(x)$，并写出该微分方程的通解.",
    "correctAnswer": "$u(x)=-(2x+1)e^{-x}$；通解 $y=C_1e^x+C_2(2x+1)$",
    "explanation": "把 $y_2=ue^x$ 代入方程得到关于 $u'$ 的一阶方程，积分两次并用条件定常数。",
    "steps": [
     "$y_2'=(u'+u)e^x$，$y_2''=(u''+2u'+u)e^x$，代入并约去 $e^x$：$(2x-1)u''+(2x-3)u'=0$。",
     "$\\dfrac{u''}{u'}=-1+\\dfrac{2}{2x-1}$，积分得 $u'=C(2x-1)e^{-x}$。",
     "$u=C\\int(2x-1)e^{-x}dx=-C(2x+1)e^{-x}+D$。",
     "由 $u(0)=-C+D=-1$，$u(-1)=Ce+D=e$ 得 $C=1,D=0$，$u(x)=-(2x+1)e^{-x}$。",
     "$y_2=-(2x+1)$ 与 $y_1=e^x$ 线性无关，通解为 $y=C_1e^x+C_2(2x+1)$（$C_1,C_2$ 为任意常数）。"
    ],
    "keyPoints": [
     "常数变易/降阶",
     "可降阶方程",
     "线性方程通解结构"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "旋转体的体积与侧面积",
    "type": "analysis",
    "question": "设 $D$ 是由曲线 $y = \\sqrt{1 - x^2} \\ (0 \\leqslant x \\leqslant 1)$ 与 $\\begin{cases} x = \\cos^3 t, \\\\ y = \\sin^3 t, \\end{cases} \\ \\left(0 \\leqslant t \\leqslant \\frac{\\pi}{2}\\right)$ 围成的平面区域，求 $D$ 绕 $x$ 轴旋转一周所得旋转体的体积和表面积.",
    "correctAnswer": "体积 $V=\\dfrac{18\\pi}{35}$，表面积 $S=\\dfrac{16\\pi}{5}$",
    "explanation": "$D$ 夹在单位圆弧（外）与星形线（内）之间。体积为两者绕 $x$ 轴体积之差；表面积为两段曲线各自旋转所得曲面面积之和。",
    "steps": [
     "圆弧部分：$V_1=\\pi\\int_0^1(1-x^2)dx=\\dfrac{2\\pi}3$。",
     "星形线部分（$t$ 从 $\\frac\\pi2$ 到 $0$ 对应 $x$ 从 0 到 1）：$V_2=\\pi\\int_0^{\\pi/2}\\sin^6t\\cdot3\\cos^2t\\sin t\\,dt=\\dfrac{16\\pi}{105}$。",
     "$V=V_1-V_2=\\dfrac{70\\pi-16\\pi}{105}=\\dfrac{18\\pi}{35}$。",
     "圆弧旋转得半球面：$S_1=2\\pi\\int_0^1\\sqrt{1-x^2}\\cdot\\dfrac{1}{\\sqrt{1-x^2}}dx=2\\pi$。",
     "星形线：$ds=\\sqrt{(3\\cos^2t\\sin t)^2+(3\\sin^2t\\cos t)^2}dt=3\\sin t\\cos t\\,dt$，$S_2=2\\pi\\int_0^{\\pi/2}\\sin^3t\\cdot3\\sin t\\cos t\\,dt=\\dfrac{6\\pi}{5}$。",
     "$S=S_1+S_2=\\dfrac{16\\pi}{5}$。"
    ],
    "keyPoints": [
     "旋转体体积",
     "旋转曲面面积",
     "参数方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "积分平均值与零点唯一性",
    "type": "analysis",
    "question": "已知函数 $f(x)$ 在区间 $\\left[0, \\frac{3\\pi}{2}\\right]$ 上连续，在 $\\left(0, \\frac{3\\pi}{2}\\right)$ 内是函数 $\\frac{\\cos x}{2x - 3\\pi}$ 的一个原函数，且 $f(0) = 0$.\n\n（Ⅰ）求 $f(x)$ 在区间 $\\left[0, \\frac{3\\pi}{2}\\right]$ 上的平均值；\n\n（Ⅱ）证明 $f(x)$ 在区间 $\\left(0, \\frac{3\\pi}{2}\\right)$ 内存在唯一零点.",
    "correctAnswer": "（Ⅰ）平均值为 $\\dfrac{1}{3\\pi}$；（Ⅱ）证明题：$f$ 在 $\\left(0,\\frac\\pi2\\right]$ 上为负，在 $\\left[\\frac\\pi2,\\frac{3\\pi}2\\right]$ 上严格增且 $f\\left(\\frac{3\\pi}2\\right)>0$，故零点唯一",
    "explanation": "$f(x)=\\int_0^x\\dfrac{\\cos t}{2t-3\\pi}dt$。平均值用交换积分次序计算；零点由 $f'$ 的符号分析与平均值为正推出。",
    "steps": [
     "（Ⅰ）$f(x)=\\int_0^x\\dfrac{\\cos t}{2t-3\\pi}dt$，平均值 $=\\dfrac{2}{3\\pi}\\int_0^{3\\pi/2}f(x)dx=\\dfrac{2}{3\\pi}\\int_0^{3\\pi/2}\\dfrac{\\cos t}{2t-3\\pi}\\left(\\dfrac{3\\pi}2-t\\right)dt$（交换积分次序）。",
     "$\\dfrac{3\\pi/2-t}{2t-3\\pi}=-\\dfrac12$，所以平均值 $=\\dfrac{2}{3\\pi}\\cdot\\left(-\\dfrac12\\right)\\int_0^{3\\pi/2}\\cos t\\,dt=\\dfrac{2}{3\\pi}\\cdot\\left(-\\dfrac12\\right)\\cdot(-1)=\\dfrac1{3\\pi}$。",
     "（Ⅱ）$f'(x)=\\dfrac{\\cos x}{2x-3\\pi}$，分母在 $\\left(0,\\frac{3\\pi}2\\right)$ 内为负。$0<x<\\frac\\pi2$ 时 $f'<0$，$f$ 严格减，$f(x)<f(0)=0$，该段无零点，且 $f\\left(\\frac\\pi2\\right)<0$。",
     "$\\frac\\pi2<x<\\frac{3\\pi}2$ 时 $\\cos x<0$，$f'>0$，$f$ 严格增。若 $f\\left(\\frac{3\\pi}2\\right)\\le0$，则 $f$ 在整个区间上 $\\le0$ 且不恒为零，平均值将小于 0，与（Ⅰ）矛盾，故 $f\\left(\\frac{3\\pi}2\\right)>0$。",
     "由零点定理及严格单调性，$f$ 在 $\\left(\\frac\\pi2,\\frac{3\\pi}2\\right)$ 内恰有一个零点。综上 $f$ 在 $\\left(0,\\frac{3\\pi}2\\right)$ 内存在唯一零点。"
    ],
    "keyPoints": [
     "交换积分次序",
     "积分中值/平均值",
     "单调性与零点定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2016-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "线性方程组（无解判定与法方程）",
    "type": "analysis",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 1 & 1 & 1-a \\\\ 1 & 0 & a \\\\ a+1 & 1 & a+1 \\end{pmatrix}$，$\\boldsymbol{\\beta} = \\begin{pmatrix} 0 \\\\ 1 \\\\ 2a-2 \\end{pmatrix}$，且方程组 $\\boldsymbol{Ax} = \\boldsymbol{\\beta}$ 无解.\n\n（Ⅰ）求 $a$ 的值；\n\n（Ⅱ）求方程组 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{Ax} = \\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{\\beta}$ 的通解.",
    "correctAnswer": "（Ⅰ）$a=0$；（Ⅱ）通解 $x=k(0,-1,1)^T+(1,-2,0)^T$，$k$ 为任意常数",
    "explanation": "无解要求 $|A|=0$ 且增广矩阵秩更大，由此确定 $a$；再直接对 $A^TA$ 与 $A^T\\beta$ 作初等行变换求通解。",
    "steps": [
     "（Ⅰ）按行列式展开得 $|A|=a^2-2a=a(a-2)$。无解必须 $|A|=0$，$a=0$ 或 $a=2$。",
     "$a=2$ 时，$r(A)=r(A|\\beta)=2$，方程组有解，舍去；$a=0$ 时，$r(A)=2$，$r(A|\\beta)=3$，无解。故 $a=0$。",
     "（Ⅱ）$a=0$ 时 $A^TA=\\begin{pmatrix}3&2&2\\\\2&2&2\\\\2&2&2\\end{pmatrix}$，$A^T\\beta=\\begin{pmatrix}-1\\\\-2\\\\-2\\end{pmatrix}$。",
     "增广矩阵行变换为 $\\begin{pmatrix}1&0&0&1\\\\0&1&1&-2\\\\0&0&0&0\\end{pmatrix}$，$r=2$。",
     "通解 $x=k\\begin{pmatrix}0\\\\-1\\\\1\\end{pmatrix}+\\begin{pmatrix}1\\\\-2\\\\0\\end{pmatrix}$，$k$ 为任意常数。"
    ],
    "keyPoints": [
     "$r(A)<r(A|\\beta)$ 无解",
     "$A^TAx=A^T\\beta$ 必有解"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2016-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的幂与相似对角化",
    "type": "analysis",
    "question": "已知矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 0 & -1 & 1 \\\\ 2 & -3 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$.\n\n（Ⅰ）求 $\\boldsymbol{A}^{99}$；\n\n（Ⅱ）设3阶矩阵 $\\boldsymbol{B} = (\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$ 满足 $\\boldsymbol{B}^2 = \\boldsymbol{BA}$. 记 $\\boldsymbol{B}^{100} = (\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2, \\boldsymbol{\\beta}_3)$，将 $\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2, \\boldsymbol{\\beta}_3$ 分别表示为 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 的线性组合.",
    "correctAnswer": "（Ⅰ）$A^{99}=\\begin{pmatrix}2^{99}-2&1-2^{99}&2-2^{98}\\\\2^{100}-2&1-2^{100}&2-2^{99}\\\\0&0&0\\end{pmatrix}$；（Ⅱ）$\\beta_1=(2^{99}-2)\\alpha_1+(2^{100}-2)\\alpha_2$，$\\beta_2=(1-2^{99})\\alpha_1+(1-2^{100})\\alpha_2$，$\\beta_3=(2-2^{98})\\alpha_1+(2-2^{99})\\alpha_2$",
    "explanation": "（Ⅰ）$A$ 有三个不同特征值，可对角化，$A^{99}=P\\Lambda^{99}P^{-1}$。（Ⅱ）由 $B^2=BA$ 归纳得 $B^{100}=BA^{99}$，按列读出系数。",
    "steps": [
     "$|\\lambda E-A|=\\lambda(\\lambda+1)(\\lambda+2)$，特征值 $0,-1,-2$。对应特征向量 $(3,2,2)^T,(1,1,0)^T,(1,2,0)^T$。",
     "取 $P=\\begin{pmatrix}3&1&1\\\\2&1&2\\\\2&0&0\\end{pmatrix}$，$P^{-1}AP=\\mathrm{diag}(0,-1,-2)$，$A^{99}=P\\,\\mathrm{diag}(0,-1,-2^{99})P^{-1}$。",
     "计算得 $A^{99}=\\begin{pmatrix}2^{99}-2&1-2^{99}&2-2^{98}\\\\2^{100}-2&1-2^{100}&2-2^{99}\\\\0&0&0\\end{pmatrix}$。",
     "（Ⅱ）$B^3=B\\cdot B^2=B\\cdot BA=B^2A=BA^2$，归纳得 $B^{100}=BA^{99}$。",
     "$(\\beta_1,\\beta_2,\\beta_3)=(\\alpha_1,\\alpha_2,\\alpha_3)A^{99}$，第 $j$ 列系数取 $A^{99}$ 的第 $j$ 列：$\\beta_1=(2^{99}-2)\\alpha_1+(2^{100}-2)\\alpha_2$，$\\beta_2=(1-2^{99})\\alpha_1+(1-2^{100})\\alpha_2$，$\\beta_3=(2-2^{98})\\alpha_1+(2-2^{99})\\alpha_2$。"
    ],
    "keyPoints": [
     "相似对角化求矩阵幂",
     "$B^n=BA^{n-1}$",
     "矩阵右乘与列的线性组合"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2015",
  "year": 2015,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2015 全国统考",
  "title": "2015 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2015 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2015年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2015年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2015/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2015/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2015年考研数学二试题及答案解析.pdf",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2015.4.png"
  ],
  "questions": [
   {
    "id": "m2-2015-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的敛散性",
    "type": "choice",
    "question": "下列反常积分中收敛的是（　）",
    "options": [
     "A. $\\int_2^{+\\infty} \\frac{1}{\\sqrt{x}}\\,\\mathrm{d}x$",
     "B. $\\int_2^{+\\infty} \\frac{\\ln x}{x}\\,\\mathrm{d}x$",
     "C. $\\int_2^{+\\infty} \\frac{1}{x\\ln x}\\,\\mathrm{d}x$",
     "D. $\\int_2^{+\\infty} \\frac{x}{e^x}\\,\\mathrm{d}x$"
    ],
    "correctAnswer": "D",
    "explanation": "A 是 $p=\\frac12$ 的 $p$ 积分，发散；B 原函数 $\\frac12\\ln^2x\\to\\infty$，发散；C 原函数 $\\ln\\ln x\\to\\infty$，发散；D：$\\int_2^{+\\infty}xe^{-x}dx=[-(x+1)e^{-x}]_2^{+\\infty}=3e^{-2}$，收敛。选 D。",
    "keyPoints": [
     "p 积分",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数的间断点",
    "type": "choice",
    "question": "函数 $f(x) = \\lim_{t \\to 0} \\left(1 + \\frac{\\sin t}{x}\\right)^{\\frac{x^2}{t}}$ 在 $(-\\infty, +\\infty)$ 内（　）",
    "options": [
     "A. 连续",
     "B. 有可去间断点",
     "C. 有跳跃间断点",
     "D. 有无穷间断点"
    ],
    "correctAnswer": "B",
    "explanation": "$x\\ne0$ 时 $f(x)=\\exp\\lim\\limits_{t\\to0}\\dfrac{x^2}{t}\\cdot\\dfrac{\\sin t}{x}=e^x$；$x=0$ 时表达式无意义，$f$ 无定义。而 $\\lim\\limits_{x\\to0}f(x)=1$ 存在，$x=0$ 是可去间断点，选 B。",
    "keyPoints": [
     "$1^\\infty$ 型极限",
     "间断点分类"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的定义与导函数的连续性",
    "type": "choice",
    "question": "设函数 $f(x) = \\begin{cases} x^{\\alpha}\\cos\\frac{1}{x^{\\beta}}, & x > 0, \\\\ 0, & x \\leqslant 0, \\end{cases} \\ (\\alpha > 0, \\beta > 0)$. 若 $f'(x)$ 在 $x = 0$ 处连续，则（　）",
    "options": [
     "A. $\\alpha - \\beta > 1$",
     "B. $0 < \\alpha - \\beta \\leqslant 1$",
     "C. $\\alpha - \\beta > 2$",
     "D. $0 < \\alpha - \\beta \\leqslant 2$"
    ],
    "correctAnswer": "A",
    "explanation": "$f'(0)=\\lim\\limits_{x\\to0^+}x^{\\alpha-1}\\cos x^{-\\beta}$ 存在且为 0（左导数为 0）要求 $\\alpha>1$。$x>0$ 时 $f'(x)=\\alpha x^{\\alpha-1}\\cos x^{-\\beta}+\\beta x^{\\alpha-\\beta-1}\\sin x^{-\\beta}$，要 $f'(x)\\to0$，第二项需 $\\alpha-\\beta-1>0$。$\\alpha-\\beta>1$ 已蕴含 $\\alpha>1$，选 A。",
    "keyPoints": [
     "分段函数在分段点的导数",
     "有界量乘无穷小"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲线的拐点",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $(-\\infty, +\\infty)$ 内连续，其2阶导函数 $f''(x)$ 的图形如右图所示，则曲线 $y = f(x)$ 的拐点个数为（　）\n\n【图】$f''(x)$ 的图形：在 $x<0$ 部分是一段开口向上、与 $x$ 轴相切于某点 $x_1<0$ 的抛物线状曲线（除切点外 $f''(x)>0$，且向 $y$ 轴方向逐渐升高）；在 $x=0$ 处 $f''(x)$ 无定义；在 $x>0$ 部分曲线从 $y$ 轴右侧附近的负无穷处向上单调上升，在某点 $x_2>0$ 处穿过 $x$ 轴后取正值。",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "C",
    "explanation": "拐点是 $f''$ 变号的点（$f$ 连续）。$x_1<0$ 处 $f''$ 只与 $x$ 轴相切、两侧都为正，不是拐点；$x=0$ 处 $f''$ 左正右负，变号，且 $f$ 连续，是拐点；$x_2>0$ 处 $f''$ 由负变正，是拐点。共 2 个，选 C。",
    "keyPoints": [
     "拐点的判定：二阶导数变号",
     "二阶导数不存在的点也可能是拐点"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2015-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元函数的偏导数（变量代换）",
    "type": "choice",
    "question": "设函数 $f(u, v)$ 满足 $f\\left(x + y, \\frac{y}{x}\\right) = x^2 - y^2$，则 $\\left.\\frac{\\partial f}{\\partial u}\\right|_{\\begin{smallmatrix} u = 1 \\\\ v = 1 \\end{smallmatrix}}, \\left.\\frac{\\partial f}{\\partial v}\\right|_{\\begin{smallmatrix} u = 1 \\\\ v = 1 \\end{smallmatrix}}$ 依次是（　）",
    "options": [
     "A. $\\frac{1}{2}, 0$",
     "B. $0, \\frac{1}{2}$",
     "C. $-\\frac{1}{2}, 0$",
     "D. $0, -\\frac{1}{2}$"
    ],
    "correctAnswer": "D",
    "explanation": "令 $u=x+y,v=\\frac yx$，则 $x=\\dfrac{u}{1+v}$，$y=\\dfrac{uv}{1+v}$，$f(u,v)=x^2-y^2=\\dfrac{u^2(1-v)}{1+v}$。$f_u=\\dfrac{2u(1-v)}{1+v}$，在 $(1,1)$ 为 0；$f_v=-\\dfrac{2u^2}{(1+v)^2}$，在 $(1,1)$ 为 $-\\frac12$。选 D。",
    "keyPoints": [
     "求函数表达式",
     "偏导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分化为极坐标累次积分",
    "type": "choice",
    "question": "设 $D$ 是第一象限中由曲线 $2xy = 1$，$4xy = 1$ 与直线 $y = x$，$y = \\sqrt{3}x$ 围成的平面区域，函数 $f(x, y)$ 在 $D$ 上连续，则 $\\iint_D f(x, y)\\,\\mathrm{d}x\\mathrm{d}y =$（　）",
    "options": [
     "A. $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}}\\mathrm{d}\\theta \\int_{\\frac{1}{2\\sin 2\\theta}}^{\\frac{1}{\\sin 2\\theta}} f(r\\cos\\theta, r\\sin\\theta)\\,r\\,\\mathrm{d}r$",
     "B. $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}}\\mathrm{d}\\theta \\int_{\\frac{1}{\\sqrt{2\\sin 2\\theta}}}^{\\frac{1}{\\sqrt{\\sin 2\\theta}}} f(r\\cos\\theta, r\\sin\\theta)\\,r\\,\\mathrm{d}r$",
     "C. $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}}\\mathrm{d}\\theta \\int_{\\frac{1}{2\\sin 2\\theta}}^{\\frac{1}{\\sin 2\\theta}} f(r\\cos\\theta, r\\sin\\theta)\\,\\mathrm{d}r$",
     "D. $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}}\\mathrm{d}\\theta \\int_{\\frac{1}{\\sqrt{2\\sin 2\\theta}}}^{\\frac{1}{\\sqrt{\\sin 2\\theta}}} f(r\\cos\\theta, r\\sin\\theta)\\,\\mathrm{d}r$"
    ],
    "correctAnswer": "B",
    "explanation": "$y=x$、$y=\\sqrt3x$ 对应 $\\theta=\\frac\\pi4,\\frac\\pi3$。$2xy=1$ 即 $r^2\\sin2\\theta=1$，$r=\\dfrac{1}{\\sqrt{\\sin2\\theta}}$；$4xy=1$ 即 $r=\\dfrac{1}{\\sqrt{2\\sin2\\theta}}$（较小者为内边界）。面积元为 $r\\,dr\\,d\\theta$，选 B。",
    "keyPoints": [
     "极坐标变换",
     "面积元 $r\\,dr\\,d\\theta$"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "线性方程组解的判定",
    "type": "choice",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & a \\\\ 1 & 4 & a^2 \\end{pmatrix}$，$\\boldsymbol{b} = \\begin{pmatrix} 1 \\\\ d \\\\ d^2 \\end{pmatrix}$. 若集合 $\\Omega = \\{1, 2\\}$，则线性方程组 $\\boldsymbol{Ax} = \\boldsymbol{b}$ 有无穷多解的充分必要条件为（　）",
    "options": [
     "A. $a \\notin \\Omega, d \\notin \\Omega$",
     "B. $a \\notin \\Omega, d \\in \\Omega$",
     "C. $a \\in \\Omega, d \\notin \\Omega$",
     "D. $a \\in \\Omega, d \\in \\Omega$"
    ],
    "correctAnswer": "D",
    "explanation": "$|A|=(2-1)(a-1)(a-2)$。无穷多解要求 $|A|=0$，即 $a\\in\\Omega$；此时 $r(A)=2$。增广矩阵中 $(1,1,1),(1,2,d),(1,4,d^2)$ 也是范德蒙德型，要 $r(A|b)=2$ 需 $(d-1)(d-2)=0$，即 $d\\in\\Omega$。选 D。",
    "keyPoints": [
     "范德蒙德行列式",
     "$r(A)=r(A|b)<n$"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2015-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "正交变换与二次型标准形",
    "type": "choice",
    "question": "设二次型 $f(x_1, x_2, x_3)$ 在正交变换 $\\boldsymbol{x} = \\boldsymbol{Py}$ 下的标准形为 $2y_1^2 + y_2^2 - y_3^2$，其中 $\\boldsymbol{P} = (\\boldsymbol{e}_1, \\boldsymbol{e}_2, \\boldsymbol{e}_3)$. 若 $\\boldsymbol{Q} = (\\boldsymbol{e}_1, -\\boldsymbol{e}_3, \\boldsymbol{e}_2)$，则 $f(x_1, x_2, x_3)$ 在正交变换 $\\boldsymbol{x} = \\boldsymbol{Qy}$ 下的标准形为（　）",
    "options": [
     "A. $2y_1^2 - y_2^2 + y_3^2$",
     "B. $2y_1^2 + y_2^2 - y_3^2$",
     "C. $2y_1^2 - y_2^2 - y_3^2$",
     "D. $2y_1^2 + y_2^2 + y_3^2$"
    ],
    "correctAnswer": "A",
    "explanation": "$e_1,e_2,e_3$ 分别是 $f$ 的矩阵属于 $2,1,-1$ 的单位特征向量。$Q=(e_1,-e_3,e_2)$ 的三列依次属于特征值 $2,-1,1$，且 $Q$ 仍是正交矩阵，标准形为 $2y_1^2-y_2^2+y_3^2$，选 A。",
    "keyPoints": [
     "正交矩阵的列对应特征向量",
     "特征向量的符号不影响特征值"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2015-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程的二阶导数",
    "type": "blank",
    "question": "设 $\\begin{cases} x = \\arctan t, \\\\ y = 3t + t^3, \\end{cases}$ 则 $\\left.\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{t = 1} =$ ______.",
    "correctAnswer": "$48$",
    "explanation": "$\\dfrac{dy}{dx}=\\dfrac{3+3t^2}{1/(1+t^2)}=3(1+t^2)^2$，$\\dfrac{d^2y}{dx^2}=\\dfrac{12t(1+t^2)}{1/(1+t^2)}=12t(1+t^2)^2$，$t=1$ 时为 $48$。",
    "keyPoints": [
     "参数方程二阶导"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶导数",
    "type": "blank",
    "question": "函数 $f(x) = x^2 2^x$ 在 $x = 0$ 处的 $n$ 阶导数 $f^{(n)}(0) =$ ______.",
    "correctAnswer": "$n(n-1)(\\ln2)^{n-2}$",
    "explanation": "$2^x=\\sum\\limits_{k\\ge0}\\dfrac{(\\ln2)^k}{k!}x^k$，$x^22^x$ 中 $x^n$ 的系数为 $\\dfrac{(\\ln2)^{n-2}}{(n-2)!}$，故 $f^{(n)}(0)=n!\\cdot\\dfrac{(\\ln2)^{n-2}}{(n-2)!}=n(n-1)(\\ln2)^{n-2}$（$n\\ge2$；$n=1$ 时为 0，公式同样给出 0）。",
    "keyPoints": [
     "莱布尼茨公式",
     "泰勒系数"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分求导",
    "type": "blank",
    "question": "设函数 $f(x)$ 连续，$\\varphi(x) = \\int_0^{x^2} xf(t)\\,\\mathrm{d}t$. 若 $\\varphi(1) = 1$，$\\varphi'(1) = 5$，则 $f(1) =$ ______.",
    "correctAnswer": "$2$",
    "explanation": "$\\varphi(x)=x\\int_0^{x^2}f(t)dt$，$\\varphi(1)=\\int_0^1f(t)dt=1$。$\\varphi'(x)=\\int_0^{x^2}f(t)dt+2x^2f(x^2)$，$\\varphi'(1)=1+2f(1)=5$，$f(1)=2$。",
    "keyPoints": [
     "变上限积分求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二阶常系数齐次线性微分方程",
    "type": "blank",
    "question": "设函数 $y = y(x)$ 是微分方程 $y'' + y' - 2y = 0$ 的解，且在 $x = 0$ 处 $y(x)$ 取得极值3，则 $y(x) =$ ______.",
    "correctAnswer": "$2e^x+e^{-2x}$",
    "explanation": "特征根 $1,-2$，$y=C_1e^x+C_2e^{-2x}$。极值条件 $y(0)=3$，$y'(0)=0$：$C_1+C_2=3$，$C_1-2C_2=0$，得 $C_1=2,C_2=1$。",
    "keyPoints": [
     "特征方程",
     "极值点导数为零"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数的全微分",
    "type": "blank",
    "question": "若函数 $z = z(x, y)$ 由方程 $e^{x + 2y + 3z} + xyz = 1$ 确定，则 $\\mathrm{d}z|_{(0, 0)} =$ ______.",
    "correctAnswer": "$-\\dfrac13\\mathrm{d}x-\\dfrac23\\mathrm{d}y$",
    "explanation": "$x=y=0$ 时 $e^{3z}=1$，$z=0$。全微分：$e^{x+2y+3z}(dx+2dy+3dz)+yz\\,dx+xz\\,dy+xy\\,dz=0$，在 $(0,0,0)$ 处为 $dx+2dy+3dz=0$，$dz=-\\frac13dx-\\frac23dy$。",
    "keyPoints": [
     "隐函数求偏导"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵多项式的特征值与行列式",
    "type": "blank",
    "question": "设3阶矩阵 $\\boldsymbol{A}$ 的特征值为 $2, -2, 1$，$\\boldsymbol{B} = \\boldsymbol{A}^2 - \\boldsymbol{A} + \\boldsymbol{E}$，其中 $\\boldsymbol{E}$ 为3阶单位矩阵，则行列式 $|\\boldsymbol{B}| =$ ______.",
    "correctAnswer": "$21$",
    "explanation": "$B$ 的特征值为 $\\lambda^2-\\lambda+1$：$\\lambda=2\\to3$，$\\lambda=-2\\to7$，$\\lambda=1\\to1$。$|B|=3\\cdot7\\cdot1=21$。",
    "keyPoints": [
     "$g(A)$ 的特征值为 $g(\\lambda)$",
     "行列式等于特征值之积"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2015-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "等价无穷小与泰勒公式",
    "type": "analysis",
    "question": "设函数 $f(x) = x + a\\ln(1 + x) + bx\\sin x$，$g(x) = kx^3$. 若 $f(x)$ 与 $g(x)$ 在 $x \\to 0$ 时是等价无穷小，求 $a$，$b$，$k$ 的值.",
    "correctAnswer": "$a=-1,\\ b=-\\dfrac12,\\ k=-\\dfrac13$",
    "explanation": "把 $f(x)$ 展开到 $x^3$，要求 $x$、$x^2$ 项系数为 0、$x^3$ 项系数为 $k\\ne0$。",
    "steps": [
     "$\\ln(1+x)=x-\\dfrac{x^2}{2}+\\dfrac{x^3}{3}+o(x^3)$，$x\\sin x=x^2+o(x^3)$。",
     "$f(x)=(1+a)x+\\left(b-\\dfrac a2\\right)x^2+\\dfrac a3x^3+o(x^3)$。",
     "$f\\sim kx^3$ 要求 $1+a=0$，$b-\\dfrac a2=0$，$\\dfrac a3=k$。",
     "解得 $a=-1$，$b=-\\dfrac12$，$k=-\\dfrac13$。"
    ],
    "keyPoints": [
     "泰勒展开",
     "比较系数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "旋转体体积",
    "type": "analysis",
    "question": "设 $A > 0$，$D$ 是由曲线段 $y = A\\sin x \\left(0 \\leqslant x \\leqslant \\frac{\\pi}{2}\\right)$ 及直线 $y = 0$，$x = \\frac{\\pi}{2}$ 所围成的平面区域，$V_1$，$V_2$ 分别表示 $D$ 绕 $x$ 轴与绕 $y$ 轴旋转所成旋转体的体积. 若 $V_1 = V_2$，求 $A$ 的值.",
    "correctAnswer": "$A=\\dfrac{8}{\\pi}$",
    "explanation": "绕 $x$ 轴用圆盘法，绕 $y$ 轴用柱壳法，令两者相等。",
    "steps": [
     "$V_1=\\pi\\int_0^{\\pi/2}A^2\\sin^2x\\,dx=\\pi A^2\\cdot\\dfrac\\pi4=\\dfrac{\\pi^2A^2}{4}$。",
     "$V_2=2\\pi\\int_0^{\\pi/2}x\\cdot A\\sin x\\,dx=2\\pi A\\left[-x\\cos x+\\sin x\\right]_0^{\\pi/2}=2\\pi A$。",
     "由 $\\dfrac{\\pi^2A^2}{4}=2\\pi A$ 且 $A>0$ 得 $A=\\dfrac8\\pi$。"
    ],
    "keyPoints": [
     "圆盘法",
     "柱壳法",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-17",
    "paperQuestionNumber": 17,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "由偏导数还原函数与二元函数极值",
    "type": "analysis",
    "question": "已知函数 $f(x, y)$ 满足 $f''_{xy}(x, y) = 2(y + 1)e^x$，$f'_x(x, 0) = (x + 1)e^x$，$f(0, y) = y^2 + 2y$，求 $f(x, y)$ 的极值.",
    "correctAnswer": "$f(x,y)=e^x(x+y^2+2y)$，在 $(0,-1)$ 取极小值 $-1$，无极大值",
    "explanation": "依次对 $y$、$x$ 积分并用两个已知条件确定积分“常数”（函数），再按二元函数极值的标准步骤求解。",
    "steps": [
     "由 $f''_{xy}=2(y+1)e^x$ 对 $y$ 积分：$f'_x=(y+1)^2e^x+\\varphi(x)$。由 $f'_x(x,0)=e^x+\\varphi(x)=(x+1)e^x$ 得 $\\varphi(x)=xe^x$。",
     "对 $x$ 积分：$f=(y+1)^2e^x+(x-1)e^x+\\psi(y)$。由 $f(0,y)=(y+1)^2-1+\\psi(y)=y^2+2y$ 得 $\\psi(y)=0$。",
     "所以 $f(x,y)=e^x(x+y^2+2y)$。$f_x=e^x(x+1+y^2+2y)$，$f_y=e^x(2y+2)$，驻点 $(0,-1)$。",
     "$A=f_{xx}=e^x(x+2+y^2+2y)\\big|_{(0,-1)}=1$，$B=f_{xy}=e^x(2y+2)\\big|=0$，$C=f_{yy}=2e^x\\big|=2$。",
     "$AC-B^2=2>0$，$A>0$，取极小值 $f(0,-1)=-1$；唯一驻点，无极大值。"
    ],
    "keyPoints": [
     "偏积分",
     "驻点与 $AC-B^2$ 判别"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（对称性）",
    "type": "analysis",
    "question": "计算二重积分 $\\iint_D x(x + y)\\,\\mathrm{d}x\\mathrm{d}y$，其中 $D = \\{(x, y) \\mid x^2 + y^2 \\leqslant 2, y \\geqslant x^2\\}$.",
    "correctAnswer": "$\\dfrac{\\pi}{4}-\\dfrac{2}{5}$",
    "explanation": "区域关于 $y$ 轴对称，$xy$ 关于 $x$ 为奇函数，积分为 0，只需算 $\\iint_Dx^2dxdy=2\\iint_{D,x\\ge0}x^2$。",
    "steps": [
     "圆 $x^2+y^2=2$ 与抛物线 $y=x^2$ 交于 $x=\\pm1$。$D:-1\\le x\\le1,\\ x^2\\le y\\le\\sqrt{2-x^2}$。",
     "$\\iint_Dxy\\,dxdy=0$，所以原式 $=\\iint_Dx^2dxdy=2\\int_0^1x^2\\left(\\sqrt{2-x^2}-x^2\\right)dx$。",
     "$\\int_0^1x^4dx=\\dfrac15$；令 $x=\\sqrt2\\sin t$：$\\int_0^1x^2\\sqrt{2-x^2}dx=4\\int_0^{\\pi/4}\\sin^2t\\cos^2t\\,dt=\\int_0^{\\pi/4}\\sin^22t\\,dt=\\dfrac\\pi8$。",
     "原式 $=2\\left(\\dfrac\\pi8-\\dfrac15\\right)=\\dfrac\\pi4-\\dfrac25$。"
    ],
    "keyPoints": [
     "奇偶对称性",
     "区域分块计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-19",
    "paperQuestionNumber": 19,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数零点个数",
    "type": "analysis",
    "question": "已知函数 $f(x) = \\int_x^1 \\sqrt{1 + t^2}\\,\\mathrm{d}t + \\int_1^{x^2} \\sqrt{1 + t}\\,\\mathrm{d}t$，求 $f(x)$ 零点的个数.",
    "correctAnswer": "$2$ 个零点（$x=1$ 及 $(-1,0)$ 内一个）",
    "explanation": "求导得 $f'(x)=(2x-1)\\sqrt{1+x^2}$，$f$ 在 $x=\\frac12$ 左侧减、右侧增；结合 $f(1)=0$ 与两端趋向判断零点。",
    "steps": [
     "$f'(x)=-\\sqrt{1+x^2}+2x\\sqrt{1+x^2}=(2x-1)\\sqrt{1+x^2}$，$x<\\frac12$ 时 $f'<0$，$x>\\frac12$ 时 $f'>0$。",
     "$f(1)=0$，且 $1$ 在增区间 $\\left(\\frac12,+\\infty\\right)$ 内，所以 $f\\left(\\frac12\\right)<f(1)=0$，增区间上只有 $x=1$ 一个零点。",
     "$x\\to-\\infty$ 时，$\\int_x^1\\sqrt{1+t^2}dt\\to+\\infty$，$\\int_1^{x^2}\\sqrt{1+t}\\,dt\\to+\\infty$，$f(x)\\to+\\infty$。也可取 $f(-1)=\\int_{-1}^1\\sqrt{1+t^2}dt>0$。",
     "在减区间 $\\left(-\\infty,\\frac12\\right)$ 上 $f$ 从正值严格减到 $f\\left(\\frac12\\right)<0$，恰有一个零点（实际在 $(-1,0)$ 内，因 $f(0)=\\int_0^1\\sqrt{1+t^2}dt-\\int_0^1\\sqrt{1+t}\\,dt<0$）。",
     "共 2 个零点。"
    ],
    "keyPoints": [
     "变限积分求导",
     "单调性",
     "零点定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-20",
    "paperQuestionNumber": 20,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "微分方程的应用（牛顿冷却定律）",
    "type": "analysis",
    "question": "已知高温物体置于低温介质中，任一时刻该物体温度对时间的变化率与该时刻物体和介质的温差成正比. 现将一初始温度为 $120^\\circ\\mathrm{C}$ 的物体在 $20^\\circ\\mathrm{C}$ 的恒温介质中冷却，$30\\mathrm{min}$ 后该物体温度降至 $30^\\circ\\mathrm{C}$，若要将该物体的温度继续降至 $21^\\circ\\mathrm{C}$，还需冷却多长时间？",
    "correctAnswer": "还需冷却 $30\\,\\mathrm{min}$",
    "explanation": "设 $t$ 时刻温度为 $T(t)$，按题意 $\\dfrac{dT}{dt}=-k(T-20)$（$k>0$），解出后用两个已知温度定常数。",
    "steps": [
     "分离变量得 $T-20=Ce^{-kt}$。由 $T(0)=120$ 得 $C=100$。",
     "$T(30)=30$：$100e^{-30k}=10$，$k=\\dfrac{\\ln10}{30}$。",
     "令 $T=21$：$100e^{-kt}=1$，$t=\\dfrac{\\ln100}{k}=\\dfrac{2\\ln10}{\\ln10/30}=60$（min）。",
     "已冷却 30 min，还需冷却 $60-30=30$ min。"
    ],
    "keyPoints": [
     "建立微分方程",
     "可分离变量方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-21",
    "paperQuestionNumber": 21,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "切线与中值定理",
    "type": "analysis",
    "question": "已知函数 $f(x)$ 在区间 $[a, +\\infty)$ 上具有2阶导数，$f(a) = 0$，$f'(x) > 0$，$f''(x) > 0$. 设 $b > a$，曲线 $y = f(x)$ 在点 $(b, f(b))$ 处的切线与 $x$ 轴的交点是 $(x_0, 0)$，证明 $a < x_0 < b$.",
    "correctAnswer": "证明题：$x_0=b-\\dfrac{f(b)}{f'(b)}<b$；再由拉格朗日中值定理与 $f'$ 递增得 $x_0>a$",
    "explanation": "写出切线与 $x$ 轴交点的表达式，右侧不等式由符号直接得到，左侧不等式借助中值定理把 $f(b)$ 写成 $f'(\\xi)(b-a)$ 再比较。",
    "steps": [
     "切线 $y=f(b)+f'(b)(x-b)$，令 $y=0$ 得 $x_0=b-\\dfrac{f(b)}{f'(b)}$。",
     "$f'>0$，$f$ 严格单增，$f(b)>f(a)=0$，故 $\\dfrac{f(b)}{f'(b)}>0$，$x_0<b$。",
     "由拉格朗日中值定理，$f(b)=f(b)-f(a)=f'(\\xi)(b-a)$，$\\xi\\in(a,b)$。",
     "$f''>0$，$f'$ 严格单增，$f'(\\xi)<f'(b)$，所以 $\\dfrac{f(b)}{f'(b)}=\\dfrac{f'(\\xi)}{f'(b)}(b-a)<b-a$。",
     "故 $x_0=b-\\dfrac{f(b)}{f'(b)}>b-(b-a)=a$。综上 $a<x_0<b$。"
    ],
    "keyPoints": [
     "切线方程",
     "拉格朗日中值定理",
     "导数单调性"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2015-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵方程与逆矩阵",
    "type": "analysis",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} a & 1 & 0 \\\\ 1 & a & -1 \\\\ 0 & 1 & a \\end{pmatrix}$，且 $\\boldsymbol{A}^3 = \\boldsymbol{O}$.\n\n（Ⅰ）求 $a$ 的值；\n\n（Ⅱ）若矩阵 $\\boldsymbol{X}$ 满足 $\\boldsymbol{X} - \\boldsymbol{XA}^2 - \\boldsymbol{AX} + \\boldsymbol{AXA}^2 = \\boldsymbol{E}$，其中 $\\boldsymbol{E}$ 为3阶单位矩阵，求 $\\boldsymbol{X}$.",
    "correctAnswer": "（Ⅰ）$a=0$；（Ⅱ）$X=\\begin{pmatrix}3&1&-2\\\\1&1&-1\\\\2&1&-1\\end{pmatrix}$",
    "explanation": "由 $|A|^3=0$ 得 $|A|=0$ 求出 $a$；把方程左边分解为 $(E-A)X(E-A^2)=E$，于是 $X=(E-A)^{-1}(E-A^2)^{-1}$。",
    "steps": [
     "（Ⅰ）$A^3=O\\Rightarrow|A|^3=0\\Rightarrow|A|=0$。$|A|=a^3$，所以 $a=0$（验证：$a=0$ 时确有 $A^3=O$）。",
     "（Ⅱ）$X-XA^2-AX+AXA^2=X(E-A^2)-AX(E-A^2)=(E-A)X(E-A^2)=E$。",
     "$E-A$ 与 $E-A^2$ 可逆，$X=(E-A)^{-1}(E-A^2)^{-1}=\\left[(E-A^2)(E-A)\\right]^{-1}$。",
     "$a=0$ 时 $A^2=\\begin{pmatrix}1&0&-1\\\\0&0&0\\\\1&0&-1\\end{pmatrix}$，$(E-A^2)(E-A)=E-A-A^2+A^3=E-A-A^2=\\begin{pmatrix}0&-1&1\\\\-1&1&1\\\\-1&-1&2\\end{pmatrix}$。",
     "求逆得 $X=\\begin{pmatrix}3&1&-2\\\\1&1&-1\\\\2&1&-1\\end{pmatrix}$（可验证乘积为 $E$）。"
    ],
    "keyPoints": [
     "$A^3=O\\Rightarrow|A|=0$",
     "因式分解矩阵方程",
     "求逆矩阵"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2015-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似矩阵与相似对角化",
    "type": "analysis",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 0 & 2 & -3 \\\\ -1 & 3 & -3 \\\\ 1 & -2 & a \\end{pmatrix}$ 相似于矩阵 $\\boldsymbol{B} = \\begin{pmatrix} 1 & -2 & 0 \\\\ 0 & b & 0 \\\\ 0 & 3 & 1 \\end{pmatrix}$.\n\n（Ⅰ）求 $a$，$b$ 的值；\n\n（Ⅱ）求可逆矩阵 $\\boldsymbol{P}$，使 $\\boldsymbol{P}^{-1}\\boldsymbol{AP}$ 为对角矩阵.",
    "correctAnswer": "（Ⅰ）$a=4,\\ b=5$；（Ⅱ）$P=\\begin{pmatrix}2&-3&-1\\\\1&0&-1\\\\0&1&1\\end{pmatrix}$，$P^{-1}AP=\\mathrm{diag}(1,1,5)$",
    "explanation": "相似矩阵迹与行列式相等，列方程求 $a,b$；再求 $A$ 的特征值与线性无关特征向量组成 $P$。",
    "steps": [
     "$\\mathrm{tr}A=3+a$，$\\mathrm{tr}B=2+b$；$|A|=2a-3$，$|B|=b$。由 $3+a=2+b$，$2a-3=b$ 得 $a=4,b=5$。",
     "$B$ 的特征值为 $1,1,5$（按第 2 列展开即得），故 $A$ 的特征值也是 $1,1,5$。",
     "$\\lambda=1$：$E-A=\\begin{pmatrix}1&-2&3\\\\1&-2&3\\\\-1&2&-3\\end{pmatrix}$，秩 1，特征向量 $\\xi_1=(2,1,0)^T$，$\\xi_2=(-3,0,1)^T$。",
     "$\\lambda=5$：解 $(5E-A)x=0$ 得 $\\xi_3=(-1,-1,1)^T$。",
     "取 $P=(\\xi_1,\\xi_2,\\xi_3)=\\begin{pmatrix}2&-3&-1\\\\1&0&-1\\\\0&1&1\\end{pmatrix}$，则 $P^{-1}AP=\\mathrm{diag}(1,1,5)$。"
    ],
    "keyPoints": [
     "相似矩阵迹与行列式相同",
     "特征向量",
     "二重特征值的几何重数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2014",
  "year": 2014,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2014 全国统考",
  "title": "2014 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2014 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2014年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2014年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2014/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2014/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2014年考研数学二试题及答案解析.pdf"
  ],
  "questions": [
   {
    "id": "m2-2014-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较",
    "type": "choice",
    "question": "当 $x \\to 0^+$ 时，若 $\\ln^{\\alpha}(1 + 2x)$，$(1 - \\cos x)^{\\frac{1}{\\alpha}}$ 均是比 $x$ 高阶的无穷小量，则 $\\alpha$ 的取值范围是（　）",
    "options": [
     "A. $(2, +\\infty)$",
     "B. $(1, 2)$",
     "C. $\\left(\\frac{1}{2}, 1\\right)$",
     "D. $\\left(0, \\frac{1}{2}\\right)$"
    ],
    "correctAnswer": "B",
    "explanation": "$\\ln^\\alpha(1+2x)\\sim(2x)^\\alpha$，高于 $x$ 需 $\\alpha>1$；$(1-\\cos x)^{1/\\alpha}\\sim\\left(\\frac{x^2}{2}\\right)^{1/\\alpha}$，阶数为 $\\frac2\\alpha$，高于 $x$ 需 $\\frac2\\alpha>1$ 即 $\\alpha<2$（$\\alpha>0$）。故 $1<\\alpha<2$，选 B。",
    "keyPoints": [
     "等价无穷小",
     "阶的比较"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲线的渐近线",
    "type": "choice",
    "question": "下列曲线中有渐近线的是（　）",
    "options": [
     "A. $y = x + \\sin x$",
     "B. $y = x^2 + \\sin x$",
     "C. $y = x + \\sin \\frac{1}{x}$",
     "D. $y = x^2 + \\sin \\frac{1}{x}$"
    ],
    "correctAnswer": "C",
    "explanation": "对 C：$\\lim\\limits_{x\\to\\infty}\\frac yx=1$，$\\lim\\limits_{x\\to\\infty}(y-x)=\\lim\\sin\\frac1x=0$，有斜渐近线 $y=x$。A 中 $y-x=\\sin x$ 无极限；B、D 中 $\\frac yx\\to\\infty$；且四条曲线都无铅直、水平渐近线（D 在 $x\\to0$ 时 $y$ 有界）。选 C。",
    "keyPoints": [
     "斜渐近线的求法"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数的凹凸性",
    "type": "choice",
    "question": "设函数 $f(x)$ 具有2阶导数，$g(x) = f(0)(1 - x) + f(1)x$，则在区间 $[0, 1]$ 上，（　）",
    "options": [
     "A. 当 $f'(x) \\geqslant 0$ 时，$f(x) \\geqslant g(x)$",
     "B. 当 $f'(x) \\geqslant 0$ 时，$f(x) \\leqslant g(x)$",
     "C. 当 $f''(x) \\geqslant 0$ 时，$f(x) \\geqslant g(x)$",
     "D. 当 $f''(x) \\geqslant 0$ 时，$f(x) \\leqslant g(x)$"
    ],
    "correctAnswer": "D",
    "explanation": "$g(x)$ 是连接 $(0,f(0))$ 与 $(1,f(1))$ 的直线（弦）。令 $F=f-g$，$F(0)=F(1)=0$，$F''=f''\\ge0$，$F$ 为凹函数，在区间上不超过端点值的线性插值，即 $F\\le0$，$f(x)\\le g(x)$，选 D。",
    "keyPoints": [
     "凹函数图形在弦下方",
     "构造辅助函数"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲率与曲率半径",
    "type": "choice",
    "question": "曲线 $\\begin{cases} x = t^2 + 7, \\\\ y = t^2 + 4t + 1 \\end{cases}$ 上对应于 $t = 1$ 的点处的曲率半径是（　）",
    "options": [
     "A. $\\frac{\\sqrt{10}}{50}$",
     "B. $\\frac{\\sqrt{10}}{100}$",
     "C. $10\\sqrt{10}$",
     "D. $5\\sqrt{10}$"
    ],
    "correctAnswer": "C",
    "explanation": "$x'=2t,\\ x''=2,\\ y'=2t+4,\\ y''=2$。$t=1$ 时 $x'=2,y'=6$，$K=\\dfrac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}=\\dfrac{|4-12|}{40^{3/2}}=\\dfrac{1}{10\\sqrt{10}}$，曲率半径 $R=10\\sqrt{10}$，选 C。",
    "keyPoints": [
     "参数方程曲率公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "拉格朗日中值定理与泰勒展开",
    "type": "choice",
    "question": "设函数 $f(x) = \\arctan x$. 若 $f(x) = xf'(\\xi)$，则 $\\lim_{x \\to 0} \\frac{\\xi^2}{x^2} =$（　）",
    "options": [
     "A. 1",
     "B. $\\frac{2}{3}$",
     "C. $\\frac{1}{2}$",
     "D. $\\frac{1}{3}$"
    ],
    "correctAnswer": "D",
    "explanation": "由 $\\arctan x=\\dfrac{x}{1+\\xi^2}$ 得 $\\xi^2=\\dfrac{x-\\arctan x}{\\arctan x}$。$x-\\arctan x\\sim\\dfrac{x^3}{3}$，$\\arctan x\\sim x$，所以 $\\dfrac{\\xi^2}{x^2}\\to\\dfrac13$，选 D。",
    "keyPoints": [
     "中值点的渐近性",
     "泰勒展开"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元函数的最值",
    "type": "choice",
    "question": "设函数 $u(x, y)$ 在有界闭区域 $D$ 上连续，在 $D$ 的内部具有2阶连续偏导数，且满足 $\\frac{\\partial^2 u}{\\partial x \\partial y} \\neq 0$ 及 $\\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} = 0$，则（　）",
    "options": [
     "A. $u(x, y)$ 的最大值和最小值都在 $D$ 的边界上取得",
     "B. $u(x, y)$ 的最大值和最小值都在 $D$ 的内部取得",
     "C. $u(x, y)$ 的最大值在 $D$ 的内部取得，最小值在 $D$ 的边界上取得",
     "D. $u(x, y)$ 的最小值在 $D$ 的内部取得，最大值在 $D$ 的边界上取得"
    ],
    "correctAnswer": "A",
    "explanation": "若内部某点取得最值，它必是驻点且是极值点。但在内部 $AC-B^2=u_{xx}u_{yy}-u_{xy}^2=-u_{xx}^2-u_{xy}^2<0$（因 $u_{yy}=-u_{xx}$，$u_{xy}\\ne0$），驻点都不是极值点。连续函数在有界闭区域上必有最值，只能在边界取得，选 A。",
    "keyPoints": [
     "极值的充分条件",
     "有界闭区域上的最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "行列式的计算",
    "type": "choice",
    "question": "行列式 $\\begin{vmatrix} 0 & a & b & 0 \\\\ a & 0 & 0 & b \\\\ 0 & c & d & 0 \\\\ c & 0 & 0 & d \\end{vmatrix} =$（　）",
    "options": [
     "A. $(ad - bc)^2$",
     "B. $-(ad - bc)^2$",
     "C. $a^2d^2 - b^2c^2$",
     "D. $b^2c^2 - a^2d^2$"
    ],
    "correctAnswer": "B",
    "explanation": "按第 1 行展开：$D=-a\\begin{vmatrix}a&0&b\\\\0&d&0\\\\c&0&d\\end{vmatrix}+b\\begin{vmatrix}a&0&b\\\\0&c&0\\\\c&0&d\\end{vmatrix}$。两个三阶行列式分别按第 2 行展开得 $d(ad-bc)$ 与 $c(ad-bc)$，于是 $D=-ad(ad-bc)+bc(ad-bc)=-(ad-bc)^2$，选 B。",
    "keyPoints": [
     "按行展开",
     "三阶行列式"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2014-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的线性相关性",
    "type": "choice",
    "question": "设 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 均为3维向量，则对任意常数 $k, l$，向量组 $\\boldsymbol{\\alpha}_1 + k\\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_2 + l\\boldsymbol{\\alpha}_3$ 线性无关是向量组 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 线性无关的（　）",
    "options": [
     "A. 必要非充分条件",
     "B. 充分非必要条件",
     "C. 充分必要条件",
     "D. 既非充分也非必要条件"
    ],
    "correctAnswer": "A",
    "explanation": "若 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关，则 $(\\alpha_1+k\\alpha_3,\\alpha_2+l\\alpha_3)=(\\alpha_1,\\alpha_2,\\alpha_3)\\begin{pmatrix}1&0\\\\0&1\\\\k&l\\end{pmatrix}$，系数矩阵秩为 2，两向量线性无关，必要性成立。反之取 $\\alpha_3=0$、$\\alpha_1,\\alpha_2$ 无关，则前者无关而后者相关，充分性不成立。选 A。",
    "keyPoints": [
     "线性表示与秩",
     "举反例"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2014-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷限反常积分",
    "type": "blank",
    "question": "$\\int_{-\\infty}^{1} \\frac{1}{x^2 + 2x + 5}\\,\\mathrm{d}x =$ ______.",
    "correctAnswer": "$\\dfrac{3\\pi}{8}$",
    "explanation": "$\\int_{-\\infty}^1\\dfrac{dx}{(x+1)^2+4}=\\dfrac12\\arctan\\dfrac{x+1}{2}\\Big|_{-\\infty}^1=\\dfrac12\\left(\\dfrac\\pi4+\\dfrac\\pi2\\right)=\\dfrac{3\\pi}{8}$。",
    "keyPoints": [
     "配方",
     "arctan 积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数的周期性与奇偶性",
    "type": "blank",
    "question": "设 $f(x)$ 是周期为4的可导奇函数，且 $f'(x) = 2(x - 1), x \\in [0, 2]$，则 $f(7) =$ ______.",
    "correctAnswer": "$1$",
    "explanation": "在 $[0,2]$ 上 $f(x)=x^2-2x+C$，奇函数 $f(0)=0$ 得 $C=0$。$f(7)=f(7-8)=f(-1)=-f(1)=-(1-2)=1$。",
    "keyPoints": [
     "奇函数 $f(0)=0$",
     "周期性"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数的全微分",
    "type": "blank",
    "question": "设 $z = z(x, y)$ 是由方程 $e^{2yz} + x + y^2 + z = \\frac{7}{4}$ 确定的函数，则 $\\left.\\mathrm{d}z\\right|_{\\left(\\frac{1}{2}, \\frac{1}{2}\\right)} =$ ______.",
    "correctAnswer": "$-\\dfrac12(\\mathrm{d}x+\\mathrm{d}y)$",
    "explanation": "代入 $x=y=\\frac12$：$e^{z}+\\frac12+\\frac14+z=\\frac74$，即 $e^z+z=1$，$z=0$。对方程求全微分：$e^{2yz}(2z\\,dy+2y\\,dz)+dx+2y\\,dy+dz=0$，代入得 $dz+dx+dy+dz=0$，$dz=-\\frac12(dx+dy)$。",
    "keyPoints": [
     "隐函数求偏导",
     "全微分"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "极坐标曲线的切线",
    "type": "blank",
    "question": "曲线 $L$ 的极坐标方程是 $r = \\theta$，则 $L$ 在点 $(r, \\theta) = \\left(\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ 处的切线的直角坐标方程是 ______.",
    "correctAnswer": "$y=-\\dfrac{2}{\\pi}x+\\dfrac{\\pi}{2}$",
    "explanation": "$x=\\theta\\cos\\theta$，$y=\\theta\\sin\\theta$。$\\theta=\\frac\\pi2$ 时点为 $\\left(0,\\frac\\pi2\\right)$；$\\dfrac{dy}{dx}=\\dfrac{\\sin\\theta+\\theta\\cos\\theta}{\\cos\\theta-\\theta\\sin\\theta}=\\dfrac{1}{-\\pi/2}=-\\dfrac2\\pi$。切线 $y=-\\dfrac2\\pi x+\\dfrac\\pi2$。",
    "keyPoints": [
     "极坐标化参数方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的物理应用（质心）",
    "type": "blank",
    "question": "一根长度为1的细棒位于 $x$ 轴的区间 $[0, 1]$ 上，若其线密度 $\\rho(x) = -x^2 + 2x + 1$，则该细棒的质心坐标 $\\bar{x} =$ ______.",
    "correctAnswer": "$\\dfrac{11}{20}$",
    "explanation": "$\\int_0^1\\rho\\,dx=-\\frac13+1+1=\\frac53$，$\\int_0^1x\\rho\\,dx=-\\frac14+\\frac23+\\frac12=\\frac{11}{12}$，$\\bar x=\\dfrac{11/12}{5/3}=\\dfrac{11}{20}$。",
    "keyPoints": [
     "质心公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的惯性指数",
    "type": "blank",
    "question": "设二次型 $f(x_1, x_2, x_3) = x_1^2 - x_2^2 + 2ax_1x_3 + 4x_2x_3$ 的负惯性指数为1，则 $a$ 的取值范围是 ______.",
    "correctAnswer": "$[-2,2]$",
    "explanation": "配方：$f=(x_1+ax_3)^2-(x_2-2x_3)^2+(4-a^2)x_3^2$。已有一个负平方项，负惯性指数为 1 当且仅当 $4-a^2\\ge0$，即 $-2\\le a\\le2$。",
    "keyPoints": [
     "配方法",
     "惯性定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2014-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分的极限（洛必达法则）",
    "type": "analysis",
    "question": "求极限 $\\lim_{x \\to +\\infty} \\frac{\\int_1^x \\left[t^2\\left(e^{\\frac{1}{t}} - 1\\right) - t\\right]\\mathrm{d}t}{x^2\\ln\\left(1 + \\frac{1}{x}\\right)}$.",
    "correctAnswer": "$\\dfrac12$",
    "explanation": "分母 $x^2\\ln\\left(1+\\frac1x\\right)\\sim x$，先替换，再用洛必达法则，最后令 $u=\\frac1x$ 用泰勒展开。",
    "steps": [
     "$x\\to+\\infty$ 时 $\\ln\\left(1+\\frac1x\\right)\\sim\\frac1x$，分母等价于 $x$。",
     "原式 $=\\lim\\limits_{x\\to+\\infty}\\dfrac{\\int_1^x\\left[t^2(e^{1/t}-1)-t\\right]dt}{x}=\\lim\\limits_{x\\to+\\infty}\\left[x^2(e^{1/x}-1)-x\\right]$（洛必达）。",
     "令 $u=\\frac1x\\to0^+$：$=\\lim\\limits_{u\\to0^+}\\dfrac{e^u-1-u}{u^2}=\\dfrac12$。（被积函数 $\\to\\frac12$，分子确实 $\\to+\\infty$，洛必达适用。）"
    ],
    "keyPoints": [
     "等价无穷小替换",
     "洛必达法则",
     "泰勒展开"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "可分离变量微分方程与极值",
    "type": "analysis",
    "question": "已知函数 $y = y(x)$ 满足微分方程 $x^2 + y^2y' = 1 - y'$，且 $y(2) = 0$，求 $y(x)$ 的极大值与极小值.",
    "correctAnswer": "极大值 $y(1)=1$，极小值 $y(-1)=0$",
    "explanation": "方程整理为 $(1+y^2)y'=1-x^2$，分离变量求出隐式解；由 $y'=0$ 得驻点，再看 $y'$ 的符号变化。",
    "steps": [
     "$(1+y^2)y'=1-x^2$，积分得 $y+\\dfrac{y^3}{3}=x-\\dfrac{x^3}{3}+C$。由 $y(2)=0$：$0=2-\\dfrac83+C$，$C=\\dfrac23$。",
     "$y'=\\dfrac{1-x^2}{1+y^2}$，驻点 $x=\\pm1$；$|x|<1$ 时 $y'>0$，$|x|>1$ 时 $y'<0$。",
     "所以 $x=-1$ 为极小值点，$x=1$ 为极大值点。",
     "$x=1$：$y+\\dfrac{y^3}{3}=\\dfrac23+\\dfrac23=\\dfrac43$，由 $y+\\frac{y^3}3$ 严格单增得 $y=1$；$x=-1$：$y+\\dfrac{y^3}{3}=-\\dfrac23+\\dfrac23=0$，$y=0$。",
     "极大值 $y(1)=1$，极小值 $y(-1)=0$。"
    ],
    "keyPoints": [
     "可分离变量方程",
     "隐函数的极值"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（轮换对称性与极坐标）",
    "type": "analysis",
    "question": "设平面区域 $D = \\{(x, y) \\mid 1 \\leqslant x^2 + y^2 \\leqslant 4, x \\geqslant 0, y \\geqslant 0\\}$. 计算 $\\iint_D \\frac{x\\sin\\left(\\pi\\sqrt{x^2 + y^2}\\right)}{x + y}\\,\\mathrm{d}x\\mathrm{d}y$.",
    "correctAnswer": "$-\\dfrac34$",
    "explanation": "区域关于 $y=x$ 对称，把 $x$ 与 $y$ 互换后积分不变，两式相加使分式消失，再用极坐标。",
    "steps": [
     "记 $I=\\iint_D\\dfrac{x\\sin(\\pi\\sqrt{x^2+y^2})}{x+y}dxdy$。由轮换对称性，$I=\\iint_D\\dfrac{y\\sin(\\pi\\sqrt{x^2+y^2})}{x+y}dxdy$。",
     "相加：$2I=\\iint_D\\sin(\\pi\\sqrt{x^2+y^2})dxdy=\\int_0^{\\pi/2}d\\theta\\int_1^2r\\sin(\\pi r)dr=\\dfrac\\pi2\\int_1^2r\\sin\\pi r\\,dr$。",
     "$\\int_1^2r\\sin\\pi r\\,dr=\\left[-\\dfrac{r\\cos\\pi r}{\\pi}\\right]_1^2+\\dfrac1\\pi\\int_1^2\\cos\\pi r\\,dr=-\\dfrac{2}{\\pi}-\\dfrac1\\pi+0=-\\dfrac3\\pi$。",
     "$2I=\\dfrac\\pi2\\cdot\\left(-\\dfrac3\\pi\\right)=-\\dfrac32$，$I=-\\dfrac34$。"
    ],
    "keyPoints": [
     "轮换对称性",
     "极坐标",
     "分部积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数与二阶常系数微分方程",
    "type": "analysis",
    "question": "设函数 $f(u)$ 具有2阶连续导数，$z = f(e^x \\cos y)$ 满足\n\n$$\\frac{\\partial^2 z}{\\partial x^2} + \\frac{\\partial^2 z}{\\partial y^2} = \\left(4z + e^x \\cos y\\right)e^{2x}.$$\n\n若 $f(0) = 0$，$f'(0) = 0$，求 $f(u)$ 的表达式.",
    "correctAnswer": "$f(u)=\\dfrac{1}{16}\\left(e^{2u}-e^{-2u}\\right)-\\dfrac u4$",
    "explanation": "令 $u=e^x\\cos y$，计算两个二阶偏导并相加，得到关于 $f(u)$ 的常微分方程。",
    "steps": [
     "$z_x=f'(u)e^x\\cos y$，$z_{xx}=f''(u)e^{2x}\\cos^2y+f'(u)e^x\\cos y$；$z_y=-f'(u)e^x\\sin y$，$z_{yy}=f''(u)e^{2x}\\sin^2y-f'(u)e^x\\cos y$。",
     "相加：$z_{xx}+z_{yy}=f''(u)e^{2x}$。与右端 $(4f(u)+u)e^{2x}$ 比较得 $f''(u)-4f(u)=u$。",
     "齐次通解 $C_1e^{2u}+C_2e^{-2u}$，特解 $-\\dfrac u4$，$f(u)=C_1e^{2u}+C_2e^{-2u}-\\dfrac u4$。",
     "$f(0)=C_1+C_2=0$，$f'(0)=2C_1-2C_2-\\dfrac14=0$，得 $C_1=\\dfrac1{16}$，$C_2=-\\dfrac1{16}$。",
     "$f(u)=\\dfrac1{16}e^{2u}-\\dfrac1{16}e^{-2u}-\\dfrac u4$。"
    ],
    "keyPoints": [
     "复合函数二阶偏导",
     "二阶常系数非齐次方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "积分不等式的证明",
    "type": "analysis",
    "question": "设函数 $f(x)$，$g(x)$ 在区间 $[a, b]$ 上连续，且 $f(x)$ 单调增加，$0 \\leqslant g(x) \\leqslant 1$. 证明：\n\n（Ⅰ）$0 \\leqslant \\int_a^x g(t)\\,\\mathrm{d}t \\leqslant x - a$，$x \\in [a, b]$；\n\n（Ⅱ）$\\int_a^{a + \\int_a^b g(t)\\,\\mathrm{d}t} f(x)\\,\\mathrm{d}x \\leqslant \\int_a^b f(x)g(x)\\,\\mathrm{d}x$.",
    "correctAnswer": "证明题：（Ⅰ）由积分保号性；（Ⅱ）构造变上限函数 $F(u)$，证其单调不减且 $F(a)=0$",
    "explanation": "第二问把上限 $b$ 换成变量 $u$，构造 $F(u)=\\int_a^uf(x)g(x)dx-\\int_a^{a+\\int_a^ug(t)dt}f(x)dx$，求导利用 $f$ 单调增加及（Ⅰ）的结论判断符号。",
    "steps": [
     "（Ⅰ）由 $0\\le g(t)\\le1$，对 $x\\in[a,b]$ 积分：$0\\le\\int_a^xg(t)dt\\le\\int_a^x1\\,dt=x-a$。",
     "（Ⅱ）令 $F(u)=\\int_a^uf(x)g(x)dx-\\int_a^{a+\\int_a^ug(t)dt}f(x)dx$，$u\\in[a,b]$，$F(a)=0$。",
     "$F'(u)=f(u)g(u)-f\\left(a+\\int_a^ug(t)dt\\right)g(u)=g(u)\\left[f(u)-f\\left(a+\\int_a^ug(t)dt\\right)\\right]$。",
     "由（Ⅰ）$a+\\int_a^ug(t)dt\\le a+(u-a)=u$，$f$ 单调增加，故方括号 $\\ge0$；又 $g(u)\\ge0$，所以 $F'(u)\\ge0$。",
     "$F$ 在 $[a,b]$ 上单调不减，$F(b)\\ge F(a)=0$，即所证不等式成立。"
    ],
    "keyPoints": [
     "积分保号性",
     "变上限积分求导",
     "单调性证明不等式"
    ],
    "difficulty": "困难",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数迭代、定积分与数列极限",
    "type": "analysis",
    "question": "设函数 $f(x) = \\frac{x}{1 + x}$，$x \\in [0, 1]$. 定义函数列：\n\n$$f_1(x) = f(x), \\quad f_2(x) = f(f_1(x)), \\quad \\cdots, \\quad f_n(x) = f(f_{n-1}(x)), \\quad \\cdots$$\n\n记 $S_n$ 是由曲线 $y = f_n(x)$，直线 $x = 1$ 及 $x$ 轴所围平面图形的面积. 求极限 $\\lim_{n \\to \\infty} nS_n$.",
    "correctAnswer": "$1$",
    "explanation": "先用归纳法求出 $f_n(x)=\\dfrac{x}{1+nx}$，再计算面积 $S_n$ 并求 $nS_n$ 的极限。",
    "steps": [
     "归纳：$f_1=\\dfrac x{1+x}$；若 $f_{n-1}=\\dfrac{x}{1+(n-1)x}$，则 $f_n=\\dfrac{f_{n-1}}{1+f_{n-1}}=\\dfrac{x}{1+nx}$。",
     "$S_n=\\int_0^1\\dfrac{x}{1+nx}dx=\\dfrac1n\\int_0^1\\left(1-\\dfrac{1}{1+nx}\\right)dx=\\dfrac1n-\\dfrac{\\ln(1+n)}{n^2}$。",
     "$nS_n=1-\\dfrac{\\ln(1+n)}{n}\\to1$。"
    ],
    "keyPoints": [
     "数学归纳法",
     "定积分计算",
     "数列极限"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "偏积分求函数与旋转体体积",
    "type": "analysis",
    "question": "已知函数 $f(x, y)$ 满足 $\\frac{\\partial f}{\\partial y} = 2(y + 1)$，且 $f(y, y) = (y + 1)^2 - (2 - y)\\ln y$，求曲线 $f(x, y) = 0$ 所围图形绕直线 $y = -1$ 旋转所成旋转体的体积.",
    "correctAnswer": "$V=\\left(2\\ln2-\\dfrac54\\right)\\pi$",
    "explanation": "对 $y$ 积分得 $f=(y+1)^2+\\varphi(x)$，利用 $f(y,y)$ 定出 $\\varphi$；曲线为 $(y+1)^2=(2-x)\\ln x$，绕 $y=-1$ 旋转时截面圆半径平方就是 $(2-x)\\ln x$。",
    "steps": [
     "由 $f_y=2(y+1)$ 得 $f(x,y)=(y+1)^2+\\varphi(x)$。代入 $f(y,y)=(y+1)^2+\\varphi(y)=(y+1)^2-(2-y)\\ln y$，$\\varphi(x)=-(2-x)\\ln x$。",
     "曲线 $f=0$：$(y+1)^2=(2-x)\\ln x$，需 $(2-x)\\ln x\\ge0$，即 $1\\le x\\le2$；曲线关于 $y=-1$ 对称。",
     "绕 $y=-1$ 旋转，截面半径平方为 $(2-x)\\ln x$：$V=\\pi\\int_1^2(2-x)\\ln x\\,dx$。",
     "$\\int_1^2(2-x)\\ln x\\,dx=\\left[\\left(2x-\\dfrac{x^2}2\\right)\\ln x\\right]_1^2-\\int_1^2\\left(2-\\dfrac x2\\right)dx=2\\ln2-\\left(2-\\dfrac34\\right)=2\\ln2-\\dfrac54$。",
     "$V=\\left(2\\ln2-\\dfrac54\\right)\\pi$。"
    ],
    "keyPoints": [
     "由偏导数还原函数",
     "旋转体体积（圆盘法）",
     "分部积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2014-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "齐次方程组与矩阵方程",
    "type": "analysis",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 1 & -2 & 3 & -4 \\\\ 0 & 1 & -1 & 1 \\\\ 1 & 2 & 0 & -3 \\end{pmatrix}$，$\\boldsymbol{E}$ 为3阶单位矩阵.\n\n（Ⅰ）求方程组 $\\boldsymbol{Ax} = \\boldsymbol{0}$ 的一个基础解系；\n\n（Ⅱ）求满足 $\\boldsymbol{AB} = \\boldsymbol{E}$ 的所有矩阵 $\\boldsymbol{B}$.",
    "correctAnswer": "（Ⅰ）$\\xi=(-1,2,3,1)^T$；（Ⅱ）$B=\\begin{pmatrix}2-k_1&6-k_2&-1-k_3\\\\-1+2k_1&-3+2k_2&1+2k_3\\\\-1+3k_1&-4+3k_2&1+3k_3\\\\k_1&k_2&k_3\\end{pmatrix}$（$k_1,k_2,k_3$ 为任意常数）",
    "explanation": "$AB=E$ 按列拆成三个方程组 $Ax=e_i$，它们的系数矩阵相同，可一起对 $(A\\mid E)$ 做行变换。",
    "steps": [
     "对 $(A\\mid E)$ 行变换得 $\\left(\\begin{array}{cccc|ccc}1&0&0&1&2&6&-1\\\\0&1&0&-2&-1&-3&1\\\\0&0&1&-3&-1&-4&1\\end{array}\\right)$。",
     "（Ⅰ）$Ax=0$ 等价于 $x_1=-x_4,\\ x_2=2x_4,\\ x_3=3x_4$，基础解系 $\\xi=(-1,2,3,1)^T$。",
     "（Ⅱ）三个方程组的特解分别为 $(2,-1,-1,0)^T$、$(6,-3,-4,0)^T$、$(-1,1,1,0)^T$。",
     "所以 $B$ 的第 $i$ 列为对应特解加 $k_i\\xi$，即 $B=\\begin{pmatrix}2-k_1&6-k_2&-1-k_3\\\\-1+2k_1&-3+2k_2&1+2k_3\\\\-1+3k_1&-4+3k_2&1+3k_3\\\\k_1&k_2&k_3\\end{pmatrix}$。"
    ],
    "keyPoints": [
     "基础解系",
     "矩阵方程按列求解"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2014-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的相似对角化",
    "type": "analysis",
    "question": "证明 $n$ 阶矩阵 $\\begin{pmatrix} 1 & 1 & \\cdots & 1 \\\\ 1 & 1 & \\cdots & 1 \\\\ \\vdots & \\vdots & & \\vdots \\\\ 1 & 1 & \\cdots & 1 \\end{pmatrix}$ 与 $\\begin{pmatrix} 0 & \\cdots & 0 & 1 \\\\ 0 & \\cdots & 0 & 2 \\\\ \\vdots & & \\vdots & \\vdots \\\\ 0 & \\cdots & 0 & n \\end{pmatrix}$ 相似.",
    "correctAnswer": "证明题：两矩阵都相似于 $\\mathrm{diag}(n,0,\\dots,0)$",
    "explanation": "两个矩阵的特征值都是 $n$（单重）和 $0$（$n-1$ 重），且都可对角化，于是都相似于同一个对角矩阵。",
    "steps": [
     "记全 1 矩阵为 $A$，另一矩阵为 $B$。$A$ 实对称，$r(A)=1$，$\\mathrm{tr}A=n$，特征值为 $n,0,\\dots,0$，$A$ 相似于 $\\Lambda=\\mathrm{diag}(n,0,\\dots,0)$。",
     "$|\\lambda E-B|$ 按第一列逐次展开，得 $\\lambda^{n-1}(\\lambda-n)$，$B$ 的特征值也为 $n,0,\\dots,0$。",
     "$r(B)=1$，所以 $Bx=0$ 的解空间维数 $n-1$，特征值 0 有 $n-1$ 个线性无关特征向量；单特征值 $n$ 有 1 个，$B$ 可对角化，$B$ 也相似于 $\\Lambda$。",
     "由相似的对称性与传递性，$A$ 与 $B$ 相似。"
    ],
    "keyPoints": [
     "秩一矩阵的特征值",
     "可对角化的判定",
     "相似的传递性"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2013",
  "year": 2013,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2013 全国统考",
  "title": "2013 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2013 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2013年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2013年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2013/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2013/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2013年考研数学二试题及答案解析.pdf"
  ],
  "questions": [
   {
    "id": "m2-2013-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较",
    "type": "choice",
    "question": "设 $\\cos x - 1 = x\\sin\\alpha(x)$，其中 $|\\alpha(x)| < \\frac{\\pi}{2}$，则当 $x \\to 0$ 时，$\\alpha(x)$ 是（　）",
    "options": [
     "A. 比 $x$ 高阶的无穷小量",
     "B. 比 $x$ 低阶的无穷小量",
     "C. 与 $x$ 同阶但不等价的无穷小量",
     "D. 与 $x$ 等价的无穷小量"
    ],
    "correctAnswer": "C",
    "explanation": "$\\sin\\alpha(x)=\\dfrac{\\cos x-1}{x}\\sim-\\dfrac x2\\to0$，又 $|\\alpha|<\\frac\\pi2$，故 $\\alpha(x)\\to0$ 且 $\\alpha(x)\\sim\\sin\\alpha(x)\\sim-\\dfrac x2$。所以 $\\alpha$ 与 $x$ 同阶但不等价，选 C。",
    "keyPoints": [
     "等价无穷小",
     "反三角函数的等价替换"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数求导与导数定义",
    "type": "choice",
    "question": "设函数 $y = f(x)$ 由方程 $\\cos(xy) + \\ln y - x = 1$ 确定，则 $\\lim_{n \\to \\infty}n\\left[f\\left(\\frac{2}{n}\\right) - 1\\right] =$（　）",
    "options": [
     "A. 2",
     "B. 1",
     "C. $-1$",
     "D. $-2$"
    ],
    "correctAnswer": "A",
    "explanation": "$x=0$ 时 $1+\\ln y=1$，$f(0)=1$。对方程求导：$-\\sin(xy)(y+xy')+\\frac{y'}{y}-1=0$，代入 $x=0,y=1$ 得 $f'(0)=1$。于是 $n\\left[f\\left(\\frac2n\\right)-1\\right]=2\\cdot\\dfrac{f(2/n)-f(0)}{2/n}\\to2f'(0)=2$，选 A。",
    "keyPoints": [
     "导数定义",
     "隐函数求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变上限积分函数的连续性与可导性",
    "type": "choice",
    "question": "设函数 $f(x) = \\begin{cases} \\sin x, & 0 \\le x < \\pi, \\\\ 2, & \\pi \\le x \\le 2\\pi, \\end{cases}$ $F(x) = \\int_0^x f(t)dt$，则（　）",
    "options": [
     "A. $x = \\pi$ 是函数 $F(x)$ 的跳跃间断点",
     "B. $x = \\pi$ 是函数 $F(x)$ 的可去间断点",
     "C. $F(x)$ 在 $x = \\pi$ 处连续但不可导",
     "D. $F(x)$ 在 $x = \\pi$ 处可导"
    ],
    "correctAnswer": "C",
    "explanation": "$f$ 有界可积，$F$ 处处连续。在 $x=\\pi$ 处，左导数 $F'_-(\\pi)=\\lim\\limits_{x\\to\\pi^-}\\sin x=0$，右导数 $F'_+(\\pi)=2$（$f$ 在 $[\\pi,2\\pi]$ 上恒为 2），两者不等，故连续但不可导，选 C。",
    "keyPoints": [
     "变上限积分的连续性",
     "单侧导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的敛散性",
    "type": "choice",
    "question": "设函数 $f(x) = \\begin{cases} \\frac{1}{(x-1)^{\\alpha-1}}, & 1 < x < e, \\\\ \\frac{1}{x\\ln^{\\alpha+1}x}, & x \\ge e, \\end{cases}$ 若反常积分 $\\int_1^{+\\infty}f(x)dx$ 收敛，则（　）",
    "options": [
     "A. $\\alpha < -2$",
     "B. $\\alpha > 2$",
     "C. $-2 < \\alpha < 0$",
     "D. $0 < \\alpha < 2$"
    ],
    "correctAnswer": "D",
    "explanation": "在 $(1,e)$ 上 $\\int_1^e\\dfrac{dx}{(x-1)^{\\alpha-1}}$ 收敛当且仅当 $\\alpha-1<1$，即 $\\alpha<2$；在 $[e,+\\infty)$ 上令 $u=\\ln x$，$\\int_e^{+\\infty}\\dfrac{dx}{x\\ln^{\\alpha+1}x}=\\int_1^{+\\infty}\\dfrac{du}{u^{\\alpha+1}}$ 收敛当且仅当 $\\alpha+1>1$，即 $\\alpha>0$。故 $0<\\alpha<2$，选 D。",
    "keyPoints": [
     "瑕积分 $\\int_1 (x-1)^{-p}dx$",
     "$\\int^{+\\infty}\\frac{dx}{x\\ln^px}$"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数求偏导",
    "type": "choice",
    "question": "设 $z = \\frac{y}{x}f(xy)$，其中函数 $f$ 可微，则 $\\frac{x}{y}\\frac{\\partial z}{\\partial x} + \\frac{\\partial z}{\\partial y} =$（　）",
    "options": [
     "A. $2yf'(xy)$",
     "B. $-2yf'(xy)$",
     "C. $\\frac{2}{x}f(xy)$",
     "D. $-\\frac{2}{x}f(xy)$"
    ],
    "correctAnswer": "A",
    "explanation": "$z_x=-\\dfrac{y}{x^2}f+\\dfrac{y^2}{x}f'$，$z_y=\\dfrac1xf+yf'$。于是 $\\dfrac xyz_x+z_y=-\\dfrac1xf+yf'+\\dfrac1xf+yf'=2yf'(xy)$，选 A。",
    "keyPoints": [
     "链式法则"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分的对称性与符号",
    "type": "choice",
    "question": "设 $D_k$ 是圆域 $D = \\{(x, y) \\mid x^2 + y^2 \\le 1\\}$ 在第 $k$ 象限的部分，记 $I_k = \\iint_{D_k}(y - x)dxdy$（$k = 1, 2, 3, 4$），则（　）",
    "options": [
     "A. $I_1 > 0$",
     "B. $I_2 > 0$",
     "C. $I_3 > 0$",
     "D. $I_4 > 0$"
    ],
    "correctAnswer": "B",
    "explanation": "第一、三象限的区域关于 $y=x$ 对称，$y-x$ 关于此轮换变号，$I_1=I_3=0$。第二象限 $y>0>x$，$y-x>0$，$I_2>0$；第四象限 $y-x<0$，$I_4<0$。选 B。",
    "keyPoints": [
     "轮换对称性",
     "被积函数符号"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的等价",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}, \\boldsymbol{B}, \\boldsymbol{C}$ 均为 $n$ 阶矩阵。若 $\\boldsymbol{AB} = \\boldsymbol{C}$，且 $\\boldsymbol{B}$ 可逆，则（　）",
    "options": [
     "A. 矩阵 $\\boldsymbol{C}$ 的行向量组与矩阵 $\\boldsymbol{A}$ 的行向量组等价",
     "B. 矩阵 $\\boldsymbol{C}$ 的列向量组与矩阵 $\\boldsymbol{A}$ 的列向量组等价",
     "C. 矩阵 $\\boldsymbol{C}$ 的行向量组与矩阵 $\\boldsymbol{B}$ 的行向量组等价",
     "D. 矩阵 $\\boldsymbol{C}$ 的列向量组与矩阵 $\\boldsymbol{B}$ 的列向量组等价"
    ],
    "correctAnswer": "B",
    "explanation": "$C=AB$ 说明 $C$ 的列向量都是 $A$ 的列向量的线性组合；$B$ 可逆，$A=CB^{-1}$，$A$ 的列也可由 $C$ 的列线性表示。两组列向量互相表示，因而等价，选 B。",
    "keyPoints": [
     "右乘矩阵是列的线性组合",
     "可逆矩阵"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2013-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似矩阵的判定",
    "type": "choice",
    "question": "矩阵 $\\begin{pmatrix} 1 & a & 1 \\\\ a & b & a \\\\ 1 & a & 1 \\end{pmatrix}$ 与 $\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & b & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ 相似的充分必要条件为（　）",
    "options": [
     "A. $a = 0, b = 2$",
     "B. $a = 0, b$ 为任意常数",
     "C. $a = 2, b = 0$",
     "D. $a = 2, b$ 为任意常数"
    ],
    "correctAnswer": "B",
    "explanation": "左边是实对称矩阵，必可对角化，所以它与 $\\mathrm{diag}(2,b,0)$ 相似当且仅当特征值为 $2,b,0$。其特征多项式为 $\\lambda[\\lambda^2-(b+2)\\lambda+2b-2a^2]$，要与 $\\lambda(\\lambda-2)(\\lambda-b)=\\lambda[\\lambda^2-(b+2)\\lambda+2b]$ 相同，需 $a=0$，$b$ 任意。选 B。",
    "keyPoints": [
     "实对称矩阵相似于对角阵",
     "相似则特征值相同"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2013-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "$1^\\infty$ 型极限",
    "type": "blank",
    "question": "$\\lim_{x \\to 0}\\left[2 - \\frac{\\ln(1 + x)}{x}\\right]^{\\frac{1}{x}} =$ ______.",
    "correctAnswer": "$\\sqrt{e}$",
    "explanation": "$2-\\dfrac{\\ln(1+x)}{x}=1+\\dfrac{x-\\ln(1+x)}{x}$，而 $\\dfrac{x-\\ln(1+x)}{x}\\cdot\\dfrac1x\\to\\dfrac12$（$x-\\ln(1+x)\\sim\\frac{x^2}{2}$），所以极限为 $e^{1/2}$。",
    "keyPoints": [
     "$1^\\infty$ 型",
     "泰勒展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反函数的导数",
    "type": "blank",
    "question": "设函数 $f(x) = \\int_{-1}^x \\sqrt{1 - e^t}dt$，则 $y = f(x)$ 的反函数 $x = f^{-1}(y)$ 在 $y = 0$ 处的导数 $\\left.\\frac{dx}{dy}\\right|_{y = 0} =$ ______.",
    "correctAnswer": "$\\dfrac{1}{\\sqrt{1-e^{-1}}}$（即 $\\sqrt{\\dfrac{e}{e-1}}$）",
    "explanation": "$y=0$ 对应 $x=-1$（积分上下限相同）。$f'(x)=\\sqrt{1-e^x}$，$f'(-1)=\\sqrt{1-e^{-1}}$，所以 $\\left.\\dfrac{dx}{dy}\\right|_{y=0}=\\dfrac1{f'(-1)}=\\dfrac1{\\sqrt{1-e^{-1}}}$。",
    "keyPoints": [
     "反函数求导",
     "变上限积分求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "极坐标下的面积",
    "type": "blank",
    "question": "设封闭曲线 $L$ 的极坐标方程为 $r = \\cos 3\\theta$（$-\\frac{\\pi}{6} \\le \\theta \\le \\frac{\\pi}{6}$），则 $L$ 所围平面图形的面积是 ______.",
    "correctAnswer": "$\\dfrac{\\pi}{12}$",
    "explanation": "$S=\\dfrac12\\int_{-\\pi/6}^{\\pi/6}\\cos^23\\theta\\,d\\theta=\\int_0^{\\pi/6}\\cos^23\\theta\\,d\\theta=\\dfrac13\\int_0^{\\pi/2}\\cos^2u\\,du=\\dfrac13\\cdot\\dfrac\\pi4=\\dfrac\\pi{12}$。",
    "keyPoints": [
     "极坐标面积公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程的切线与法线",
    "type": "blank",
    "question": "曲线 $\\begin{cases} x = \\arctan t, \\\\ y = \\ln\\sqrt{1 + t^2}, \\end{cases}$ 上对应于 $t = 1$ 的点处的法线方程为 ______.",
    "correctAnswer": "$x+y-\\dfrac{\\pi}{4}-\\dfrac12\\ln2=0$",
    "explanation": "$\\dfrac{dy}{dx}=\\dfrac{t/(1+t^2)}{1/(1+t^2)}=t$，$t=1$ 时切线斜率 1，法线斜率 $-1$；点为 $\\left(\\frac\\pi4,\\frac12\\ln2\\right)$。法线 $y-\\frac12\\ln2=-\\left(x-\\frac\\pi4\\right)$，即 $x+y=\\frac\\pi4+\\frac12\\ln2$。",
    "keyPoints": [
     "参数方程求导",
     "法线斜率"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "线性微分方程解的结构",
    "type": "blank",
    "question": "已知 $y_1 = e^{3x} - xe^{2x}, y_2 = e^x - xe^{2x}, y_3 = -xe^{2x}$ 是某二阶常系数非齐次线性微分方程的3个解，则该方程满足条件 $y|_{x = 0} = 0, y'|_{x = 0} = 1$ 的解为 $y =$ ______.",
    "correctAnswer": "$e^{3x}-e^x-xe^{2x}$",
    "explanation": "$y_1-y_3=e^{3x}$，$y_2-y_3=e^x$ 是对应齐次方程的两个线性无关解，$y_3=-xe^{2x}$ 是特解，通解 $y=C_1e^{3x}+C_2e^x-xe^{2x}$。由 $y(0)=C_1+C_2=0$，$y'(0)=3C_1+C_2-1=1$ 得 $C_1=1,C_2=-1$。",
    "keyPoints": [
     "非齐次方程两解之差为齐次解",
     "通解结构"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "伴随矩阵与行列式",
    "type": "blank",
    "question": "设 $\\boldsymbol{A} = (a_{ij})$ 是3阶非零矩阵，$|\\boldsymbol{A}|$ 为 $\\boldsymbol{A}$ 的行列式，$A_{ij}$ 为 $a_{ij}$ 的代数余子式。若 $a_{ij} + A_{ij} = 0$（$i, j = 1, 2, 3$），则 $|\\boldsymbol{A}| =$ ______.",
    "correctAnswer": "$-1$",
    "explanation": "由 $A_{ij}=-a_{ij}$ 得 $A^*=-A^T$，于是 $AA^*=-AA^T=|A|E$。两边取行列式：$-|A|^2=|A|^3$，$|A|=0$ 或 $-1$。若 $|A|=0$，则 $AA^T=O$，比较对角元得 $A=O$，与非零矩阵矛盾。故 $|A|=-1$。",
    "keyPoints": [
     "$A^*=(A_{ji})$",
     "$AA^*=|A|E$"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2013-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "等价无穷小",
    "type": "analysis",
    "question": "当 $x \\to 0$ 时，$1 - \\cos x \\cdot \\cos 2x \\cdot \\cos 3x$ 与 $ax^n$ 为等价无穷小量，求 $n$ 与 $a$ 的值.",
    "correctAnswer": "$n=2,\\ a=7$",
    "explanation": "用 $\\cos kx=1-\\frac{k^2x^2}{2}+o(x^2)$ 展开乘积即可得到主部；也可用对数或洛必达法则。",
    "steps": [
     "$\\cos x\\cos2x\\cos3x=\\left(1-\\frac{x^2}{2}\\right)\\left(1-2x^2\\right)\\left(1-\\frac{9x^2}{2}\\right)+o(x^2)=1-\\left(\\frac12+2+\\frac92\\right)x^2+o(x^2)=1-7x^2+o(x^2)$。",
     "所以 $1-\\cos x\\cos2x\\cos3x=7x^2+o(x^2)\\sim7x^2$。",
     "与 $ax^n$ 等价，得 $n=2$，$a=7$。"
    ],
    "keyPoints": [
     "泰勒展开",
     "乘积的展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "旋转体体积",
    "type": "analysis",
    "question": "设 $D$ 是由曲线 $y = x^{\\frac{1}{3}}$，直线 $x = a$（$a > 0$）及 $x$ 轴所围成的平面图形，$V_x, V_y$ 分别是 $D$ 绕 $x$ 轴、$y$ 轴旋转一周所得旋转体的体积。若 $V_y = 10V_x$，求 $a$ 的值.",
    "correctAnswer": "$a=7\\sqrt7$",
    "explanation": "分别用圆盘法和柱壳法写出 $V_x$、$V_y$，代入 $V_y=10V_x$ 解出 $a$。",
    "steps": [
     "$V_x=\\pi\\int_0^a\\left(x^{1/3}\\right)^2dx=\\dfrac{3\\pi}{5}a^{5/3}$。",
     "$V_y=2\\pi\\int_0^ax\\cdot x^{1/3}dx=\\dfrac{6\\pi}{7}a^{7/3}$。",
     "由 $\\dfrac{6\\pi}{7}a^{7/3}=10\\cdot\\dfrac{3\\pi}{5}a^{5/3}=6\\pi a^{5/3}$ 得 $a^{2/3}=7$，$a=7^{3/2}=7\\sqrt7$。"
    ],
    "keyPoints": [
     "绕 x 轴：圆盘法",
     "绕 y 轴：柱壳法"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（直角坐标）",
    "type": "analysis",
    "question": "设平面区域 $D$ 由直线 $x = 3y, y = 3x$ 及 $x + y = 8$ 围成，计算 $\\iint_D x^2 dxdy$.",
    "correctAnswer": "$\\dfrac{416}{3}$",
    "explanation": "三条直线两两交点为 $(0,0)$、$(2,6)$、$(6,2)$。以 $x=2$ 为界把区域分成两块，各自先对 $y$ 积分。",
    "steps": [
     "$0\\le x\\le2$：$\\dfrac x3\\le y\\le3x$；$2\\le x\\le6$：$\\dfrac x3\\le y\\le8-x$。",
     "$\\int_0^2x^2\\left(3x-\\dfrac x3\\right)dx=\\dfrac83\\int_0^2x^3dx=\\dfrac{32}{3}$。",
     "$\\int_2^6x^2\\left(8-\\dfrac{4x}{3}\\right)dx=\\left[\\dfrac{8x^3}{3}-\\dfrac{x^4}{3}\\right]_2^6=\\left(576-432\\right)-\\left(\\dfrac{64}{3}-\\dfrac{16}{3}\\right)=144-16=128$。",
     "合计 $\\dfrac{32}{3}+128=\\dfrac{416}{3}$。"
    ],
    "keyPoints": [
     "区域分割",
     "累次积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "微分中值定理",
    "type": "analysis",
    "question": "设奇函数 $f(x)$ 在 $[-1, 1]$ 上具有2阶导数，且 $f(1) = 1$. 证明：\n\n（Ⅰ）存在 $\\xi \\in (0, 1)$，使得 $f'(\\xi) = 1$；\n\n（Ⅱ）存在 $\\eta \\in (-1, 1)$，使得 $f''(\\eta) + f'(\\eta) = 1$.",
    "correctAnswer": "证明题：（Ⅰ）对 $f$ 在 $[0,1]$ 用拉格朗日中值定理；（Ⅱ）对 $F(x)=e^x[f'(x)-1]$ 用罗尔定理",
    "explanation": "奇函数有 $f(0)=0$，且导数是偶函数；第二问把 $f''+f'-1=0$ 看成 $\\left(e^x(f'-1)\\right)'=0$ 的形式构造辅助函数。",
    "steps": [
     "（Ⅰ）$f$ 为奇函数，$f(0)=0$。在 $[0,1]$ 上用拉格朗日中值定理：存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)=\\dfrac{f(1)-f(0)}{1-0}=1$。",
     "（Ⅱ）$f$ 为奇函数，则 $f'$ 为偶函数，$f'(-\\xi)=f'(\\xi)=1$。",
     "令 $F(x)=e^x[f'(x)-1]$，则 $F(-\\xi)=F(\\xi)=0$，$F$ 在 $[-\\xi,\\xi]$ 上可导。",
     "由罗尔定理，存在 $\\eta\\in(-\\xi,\\xi)\\subset(-1,1)$，使 $F'(\\eta)=e^\\eta[f''(\\eta)+f'(\\eta)-1]=0$，即 $f''(\\eta)+f'(\\eta)=1$。"
    ],
    "keyPoints": [
     "奇函数性质",
     "拉格朗日中值定理",
     "构造辅助函数+罗尔定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "条件极值（拉格朗日乘数法）",
    "type": "analysis",
    "question": "求曲线 $x^3 - xy + y^3 = 1$（$x \\ge 0, y \\ge 0$）上的点到坐标原点的最长距离和最短距离.",
    "correctAnswer": "最长距离 $\\sqrt2$，最短距离 $1$",
    "explanation": "目标取距离平方 $x^2+y^2$，在约束 $x^3-xy+y^3=1$ 下求驻点，再与曲线端点（坐标轴上的点）比较。",
    "steps": [
     "令 $L=x^2+y^2+\\lambda(x^3-xy+y^3-1)$：$2x+\\lambda(3x^2-y)=0$，$2y+\\lambda(3y^2-x)=0$。",
     "两式分别乘 $y$、$x$ 相减：$\\lambda[3xy(x-y)+(x^2-y^2)]=0$，即 $\\lambda(x-y)(3xy+x+y)=0$。在 $x,y\\ge0$ 且在曲线上时 $3xy+x+y>0$，$\\lambda\\ne0$（否则 $x=y=0$ 不在曲线上），故 $x=y$。",
     "代入约束：$2x^3-x^2-1=(x-1)(2x^2+x+1)=0$，$x=y=1$，距离 $\\sqrt2$。",
     "曲线在第一象限的端点为 $(1,0)$ 与 $(0,1)$，距离都为 1。",
     "比较得最长距离 $\\sqrt2$（在 $(1,1)$），最短距离 1（在 $(1,0),(0,1)$）。"
    ],
    "keyPoints": [
     "拉格朗日乘数法",
     "比较驻点与端点"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数最值与数列极限",
    "type": "analysis",
    "question": "设函数 $f(x) = \\ln x + \\frac{1}{x}$，\n\n（Ⅰ）求 $f(x)$ 的最小值；\n\n（Ⅱ）设数列 $\\{x_n\\}$ 满足 $\\ln x_n + \\frac{1}{x_{n+1}} < 1$，证明 $\\lim_{n \\to \\infty}x_n$ 存在，并求此极限.",
    "correctAnswer": "（Ⅰ）最小值 $f(1)=1$；（Ⅱ）$\\lim\\limits_{n\\to\\infty}x_n=1$",
    "explanation": "第一问求导即可；第二问把已知不等式与 $\\ln x_n+\\frac1{x_n}\\ge1$ 比较，得到数列单调递增，再找上界。",
    "steps": [
     "（Ⅰ）$f'(x)=\\dfrac1x-\\dfrac1{x^2}=\\dfrac{x-1}{x^2}$，$x<1$ 时减、$x>1$ 时增，最小值 $f(1)=1$。",
     "（Ⅱ）题设含 $\\ln x_n$，故 $x_n>0$。由（Ⅰ）$\\ln x_n+\\dfrac1{x_n}\\ge1>\\ln x_n+\\dfrac1{x_{n+1}}$，得 $\\dfrac1{x_{n+1}}<\\dfrac1{x_n}$，即 $x_{n+1}>x_n$，数列单调递增。",
     "又 $\\ln x_n<1-\\dfrac1{x_{n+1}}<1$，$x_n<e$，数列有上界，极限存在，记为 $a$，且 $a\\ge x_1>0$。",
     "对 $\\ln x_n+\\dfrac1{x_{n+1}}<1$ 取极限得 $\\ln a+\\dfrac1a\\le1$；又由（Ⅰ）$\\ln a+\\dfrac1a\\ge1$，故 $\\ln a+\\dfrac1a=1$，最小值点唯一，$a=1$。"
    ],
    "keyPoints": [
     "求最值",
     "单调有界准则",
     "利用不等式比较相邻项"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "弧长与形心",
    "type": "analysis",
    "question": "设曲线 $L$ 的方程为 $y = \\frac{1}{4}x^2 - \\frac{1}{2}\\ln x$（$1 \\le x \\le e$），\n\n（Ⅰ）求 $L$ 的弧长；\n\n（Ⅱ）设 $D$ 是由曲线 $L$，直线 $x = 1, x = e$ 及 $x$ 轴所围平面图形，求 $D$ 的形心的横坐标.",
    "correctAnswer": "（Ⅰ）$\\dfrac{e^2+1}{4}$；（Ⅱ）$\\bar x=\\dfrac{3(e^4-2e^2-3)}{4(e^3-7)}$",
    "explanation": "$1+y'^2$ 恰为完全平方，弧长直接积分；形心横坐标 $\\bar x=\\dfrac{\\int_1^exy\\,dx}{\\int_1^ey\\,dx}$（在 $[1,e]$ 上 $y\\ge0$）。",
    "steps": [
     "（Ⅰ）$y'=\\dfrac x2-\\dfrac1{2x}$，$1+y'^2=\\left(\\dfrac x2+\\dfrac1{2x}\\right)^2$，$s=\\int_1^e\\left(\\dfrac x2+\\dfrac1{2x}\\right)dx=\\dfrac{e^2-1}{4}+\\dfrac12=\\dfrac{e^2+1}{4}$。",
     "（Ⅱ）在 $[1,e]$ 上 $y$ 递增且 $y(1)=\\frac14>0$，区域在 $x$ 轴上方。面积 $A=\\int_1^e\\left(\\dfrac{x^2}{4}-\\dfrac12\\ln x\\right)dx=\\dfrac{e^3-1}{12}-\\dfrac12\\cdot1=\\dfrac{e^3-7}{12}$（$\\int_1^e\\ln x\\,dx=1$）。",
     "$\\int_1^exy\\,dx=\\int_1^e\\dfrac{x^3}{4}dx-\\dfrac12\\int_1^ex\\ln x\\,dx=\\dfrac{e^4-1}{16}-\\dfrac12\\cdot\\dfrac{e^2+1}{4}=\\dfrac{e^4-2e^2-3}{16}$。",
     "$\\bar x=\\dfrac{(e^4-2e^2-3)/16}{(e^3-7)/12}=\\dfrac{3(e^4-2e^2-3)}{4(e^3-7)}$。"
    ],
    "keyPoints": [
     "弧长公式",
     "形心公式",
     "分部积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2013-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵方程与线性方程组",
    "type": "analysis",
    "question": "设 $\\boldsymbol{A} = \\begin{pmatrix} 1 & a \\\\ 1 & 0 \\end{pmatrix}, \\boldsymbol{B} = \\begin{pmatrix} 0 & 1 \\\\ 1 & b \\end{pmatrix}$。当 $a, b$ 为何值时，存在矩阵 $\\boldsymbol{C}$ 使得 $\\boldsymbol{AC} - \\boldsymbol{CA} = \\boldsymbol{B}$，并求所有矩阵 $\\boldsymbol{C}$.",
    "correctAnswer": "$a=-1,\\ b=0$；$C=\\begin{pmatrix}1+k_1+k_2&-k_1\\\\k_1&k_2\\end{pmatrix}$（$k_1,k_2$ 为任意常数）",
    "explanation": "设 $C=\\begin{pmatrix}x_1&x_2\\\\x_3&x_4\\end{pmatrix}$，把 $AC-CA=B$ 展开为关于 $x_i$ 的线性方程组，由有解条件定出 $a,b$，再写通解。",
    "steps": [
     "$AC-CA=\\begin{pmatrix}ax_3-x_2&ax_4-ax_1-x_2\\\\x_1-x_3-x_4&x_2-ax_3\\end{pmatrix}=\\begin{pmatrix}0&1\\\\1&b\\end{pmatrix}$。",
     "得方程组：$-x_2+ax_3=0$，$-ax_1-x_2+ax_4=1$，$x_1-x_3-x_4=1$，$x_2-ax_3=b$。",
     "第一、四式相加得 $b=0$。增广矩阵行变换化为 $\\left(\\begin{array}{cccc|c}1&0&-1&-1&1\\\\0&1&-a&0&0\\\\0&0&0&0&1+a\\\\0&0&0&0&b\\end{array}\\right)$，有解当且仅当 $a=-1,b=0$。",
     "此时 $x_1=1+x_3+x_4$，$x_2=-x_3$，令 $x_3=k_1,x_4=k_2$，$C=\\begin{pmatrix}1+k_1+k_2&-k_1\\\\k_1&k_2\\end{pmatrix}$。"
    ],
    "keyPoints": [
     "矩阵方程化为线性方程组",
     "有解判定"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2013-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的矩阵与标准形",
    "type": "analysis",
    "question": "设二次型 $f(x_1, x_2, x_3) = 2(a_1x_1 + a_2x_2 + a_3x_3)^2 + (b_1x_1 + b_2x_2 + b_3x_3)^2$，记 $\\boldsymbol{\\alpha} = \\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix}, \\boldsymbol{\\beta} = \\begin{pmatrix} b_1 \\\\ b_2 \\\\ b_3 \\end{pmatrix}$.\n\n（Ⅰ）证明二次型 $f$ 对应的矩阵为 $2\\boldsymbol{\\alpha}\\boldsymbol{\\alpha}^T + \\boldsymbol{\\beta}\\boldsymbol{\\beta}^T$；\n\n（Ⅱ）若 $\\boldsymbol{\\alpha}, \\boldsymbol{\\beta}$ 正交且均为单位向量，证明 $f$ 在正交变换下的标准形为 $2y_1^2 + y_2^2$.",
    "correctAnswer": "证明题：（Ⅰ）$f=x^T(2\\alpha\\alpha^T+\\beta\\beta^T)x$ 且该矩阵对称；（Ⅱ）$A$ 的特征值为 $2,1,0$，标准形 $2y_1^2+y_2^2$",
    "explanation": "注意 $a_1x_1+a_2x_2+a_3x_3=\\alpha^Tx=x^T\\alpha$；第二问直接验证 $\\alpha,\\beta$ 是特征向量，再由秩确定第三个特征值为 0。",
    "steps": [
     "（Ⅰ）$f=2(x^T\\alpha)(\\alpha^Tx)+(x^T\\beta)(\\beta^Tx)=x^T(2\\alpha\\alpha^T+\\beta\\beta^T)x$。记 $A=2\\alpha\\alpha^T+\\beta\\beta^T$，$A^T=A$，所以 $A$ 就是 $f$ 的矩阵。",
     "（Ⅱ）$\\alpha^T\\alpha=\\beta^T\\beta=1$，$\\alpha^T\\beta=0$。则 $A\\alpha=2\\alpha(\\alpha^T\\alpha)+\\beta(\\beta^T\\alpha)=2\\alpha$，$A\\beta=2\\alpha(\\alpha^T\\beta)+\\beta(\\beta^T\\beta)=\\beta$，故 2、1 是 $A$ 的特征值。",
     "$r(A)\\le r(\\alpha\\alpha^T)+r(\\beta\\beta^T)\\le2<3$，所以 0 也是特征值。三个特征值为 $2,1,0$。",
     "$A$ 实对称，存在正交变换 $x=Qy$ 使 $f=2y_1^2+y_2^2$。"
    ],
    "keyPoints": [
     "二次型的矩阵表示",
     "秩一矩阵",
     "由特征向量确定特征值"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2012",
  "year": 2012,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2012 全国统考",
  "title": "2012 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2012 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2012年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2012年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2012/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2012/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2012年考研数学二试题及答案解析.pdf"
  ],
  "questions": [
   {
    "id": "m2-2012-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲线的渐近线",
    "type": "choice",
    "question": "曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 的渐近线的条数为（　）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "C",
    "explanation": "在定义域内 $y=\\dfrac{x(x+1)}{(x-1)(x+1)}=\\dfrac{x}{x-1}$。$x\\to1$ 时 $y\\to\\infty$，有铅直渐近线 $x=1$；$x\\to-1$ 时 $y\\to\\frac12$，只是可去间断点；$x\\to\\infty$ 时 $y\\to1$，有水平渐近线 $y=1$，因此不再有斜渐近线。共 2 条，选 C。",
    "keyPoints": [
     "水平渐近线",
     "铅直渐近线",
     "可去间断点不产生渐近线"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的计算（乘积求导）",
    "type": "choice",
    "question": "设函数 $f(x) = (e^x - 1)(e^{2x} - 2)\\cdots(e^{nx} - n)$，其中 $n$ 为正整数，则 $f'(0) =$（　）",
    "options": [
     "A. $(-1)^{n-1}(n-1)!$",
     "B. $(-1)^n(n-1)!$",
     "C. $(-1)^{n-1}n!$",
     "D. $(-1)^nn!$"
    ],
    "correctAnswer": "A",
    "explanation": "把 $f(x)$ 看成 $(e^x-1)\\cdot g(x)$，$g(x)=(e^{2x}-2)\\cdots(e^{nx}-n)$。由于 $e^0-1=0$，$f'(0)=e^0\\cdot g(0)=(1-2)(1-3)\\cdots(1-n)=(-1)^{n-1}(n-1)!$，选 A。",
    "keyPoints": [
     "乘积求导",
     "因子在 0 处为零"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ],
    "answerNote": "fjh1997 PDF 标答案为 C，与 wangziyu、luxiaolu（均为 A）及本解析的验算（n=2..5 用 sympy 逐一核对）不符，采用 A。"
   },
   {
    "id": "m2-2012-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "数列极限与级数收敛的关系",
    "type": "choice",
    "question": "设 $a_n > 0$（$n = 1, 2, \\cdots$），$S_n = a_1 + a_2 + \\cdots + a_n$，则数列 $\\{S_n\\}$ 有界是数列 $\\{a_n\\}$ 收敛的（　）",
    "options": [
     "A. 充分必要条件",
     "B. 充分非必要条件",
     "C. 必要非充分条件",
     "D. 既非充分也非必要条件"
    ],
    "correctAnswer": "B",
    "explanation": "$a_n>0$ 时 $S_n$ 单调增加，$S_n$ 有界等价于 $\\sum a_n$ 收敛，从而 $a_n\\to0$，$\\{a_n\\}$ 收敛，充分性成立。反之取 $a_n\\equiv1$，$\\{a_n\\}$ 收敛但 $S_n=n$ 无界，必要性不成立。选 B。",
    "keyPoints": [
     "正项级数部分和有界即收敛",
     "级数收敛则通项趋于零"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的比较",
    "type": "choice",
    "question": "设 $I_k = \\int_0^{k\\pi} e^{x^2}\\sin x dx$（$k = 1, 2, 3$），则有（　）",
    "options": [
     "A. $I_1 < I_2 < I_3$",
     "B. $I_3 < I_2 < I_1$",
     "C. $I_2 < I_3 < I_1$",
     "D. $I_2 < I_1 < I_3$"
    ],
    "correctAnswer": "D",
    "explanation": "$I_2-I_1=\\int_\\pi^{2\\pi}e^{x^2}\\sin x\\,dx<0$（该区间 $\\sin x<0$），故 $I_2<I_1$。$I_3-I_1=\\int_\\pi^{3\\pi}e^{x^2}\\sin x\\,dx$，令 $x=t+\\pi$ 把 $[2\\pi,3\\pi]$ 上的正部分平移到 $[\\pi,2\\pi]$，得 $I_3-I_1=\\int_\\pi^{2\\pi}\\left[e^{(t+\\pi)^2}-e^{t^2}\\right]|\\sin t|\\,dt>0$，故 $I_1<I_3$。所以 $I_2<I_1<I_3$，选 D。",
    "keyPoints": [
     "积分区间可加性",
     "换元比较"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "偏导数与函数单调性",
    "type": "choice",
    "question": "设函数 $f(x, y)$ 可微，且对任意的 $x, y$ 都有 $\\frac{\\partial f(x, y)}{\\partial x} > 0, \\frac{\\partial f(x, y)}{\\partial y} < 0$，则使不等式 $f(x_1, y_1) < f(x_2, y_2)$ 成立的一个充分条件是（　）",
    "options": [
     "A. $x_1 > x_2, y_1 < y_2$",
     "B. $x_1 > x_2, y_1 > y_2$",
     "C. $x_1 < x_2, y_1 < y_2$",
     "D. $x_1 < x_2, y_1 > y_2$"
    ],
    "correctAnswer": "D",
    "explanation": "$f_x>0$ 表示固定 $y$ 时 $f$ 随 $x$ 增大而增大；$f_y<0$ 表示固定 $x$ 时 $f$ 随 $y$ 增大而减小。若 $x_1<x_2$、$y_1>y_2$，则 $f(x_1,y_1)<f(x_2,y_1)<f(x_2,y_2)$，选 D。",
    "keyPoints": [
     "偏导数符号与单调性"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分的对称性",
    "type": "choice",
    "question": "设区域 $D$ 由曲线 $y = \\sin x, x = \\pm\\frac{\\pi}{2}, y = 1$ 围成，则 $\\iint_D (x^5y - 1)dxdy =$（　）",
    "options": [
     "A. $\\pi$",
     "B. 2",
     "C. $-2$",
     "D. $-\\pi$"
    ],
    "correctAnswer": "D",
    "explanation": "区域关于 $y$ 轴对称，$x^5y$ 关于 $x$ 为奇函数，积分为 0。剩下 $-\\iint_D dxdy=-\\int_{-\\pi/2}^{\\pi/2}(1-\\sin x)dx=-\\pi$，选 D。",
    "keyPoints": [
     "奇函数在对称区域上积分为零",
     "面积计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的线性相关性",
    "type": "choice",
    "question": "设 $\\boldsymbol{\\alpha}_1 = \\begin{pmatrix} 0 \\\\ 0 \\\\ c_1 \\end{pmatrix}, \\boldsymbol{\\alpha}_2 = \\begin{pmatrix} 0 \\\\ 1 \\\\ c_2 \\end{pmatrix}, \\boldsymbol{\\alpha}_3 = \\begin{pmatrix} 1 \\\\ -1 \\\\ c_3 \\end{pmatrix}, \\boldsymbol{\\alpha}_4 = \\begin{pmatrix} -1 \\\\ 1 \\\\ c_4 \\end{pmatrix}$，其中 $c_1, c_2, c_3, c_4$ 为任意常数，则下列向量组线性相关的为（　）",
    "options": [
     "A. $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$",
     "B. $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_4$",
     "C. $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_4$",
     "D. $\\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_4$"
    ],
    "correctAnswer": "C",
    "explanation": "$|\\alpha_1,\\alpha_3,\\alpha_4|=\\begin{vmatrix}0&1&-1\\\\0&-1&1\\\\c_1&c_3&c_4\\end{vmatrix}=c_1\\begin{vmatrix}1&-1\\\\-1&1\\end{vmatrix}=0$，对任意常数恒成立，故 $\\alpha_1,\\alpha_3,\\alpha_4$ 线性相关。其余三组的行列式分别为 $c_1$、$-c_1$、$c_3+c_4$，不恒为零。选 C。",
    "keyPoints": [
     "三阶行列式判定线性相关"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2012-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似对角化",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为3阶矩阵，$\\boldsymbol{P}$ 为3阶可逆矩阵，且 $\\boldsymbol{P}^{-1}\\boldsymbol{AP} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$。若 $\\boldsymbol{P} = (\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$，$\\boldsymbol{Q} = (\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$，则 $\\boldsymbol{Q}^{-1}\\boldsymbol{AQ} =$（　）",
    "options": [
     "A. $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
     "B. $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$",
     "C. $\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$",
     "D. $\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
    ],
    "correctAnswer": "B",
    "explanation": "$\\alpha_1,\\alpha_2$ 都是属于特征值 1 的特征向量，$\\alpha_1+\\alpha_2$ 仍属于特征值 1 且与 $\\alpha_2,\\alpha_3$ 线性无关，所以 $Q$ 的列仍依次是属于 $1,1,2$ 的特征向量，$Q^{-1}AQ=\\mathrm{diag}(1,1,2)$。也可写 $Q=P\\begin{pmatrix}1&0&0\\\\1&1&0\\\\0&0&1\\end{pmatrix}$ 直接计算。选 B。",
    "keyPoints": [
     "同一特征值的特征向量的线性组合仍为特征向量"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2012-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数求导",
    "type": "blank",
    "question": "设 $y = y(x)$ 是由方程 $x^2 - y + 1 = e^y$ 所确定的隐函数，则 $\\left.\\frac{d^2y}{dx^2}\\right|_{x = 0} =$ ______.",
    "correctAnswer": "$1$",
    "explanation": "$x=0$ 时 $1-y=e^y$，得 $y=0$。求导：$2x-y'=e^yy'$，$y'(0)=0$。再求导：$2-y''=e^y(y')^2+e^yy''$，代入 $y=0,y'=0$ 得 $2-y''=y''$，$y''(0)=1$。",
    "keyPoints": [
     "隐函数二阶导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分定义求数列极限",
    "type": "blank",
    "question": "$\\lim_{n \\to \\infty}n\\left(\\frac{1}{1 + n^2} + \\frac{1}{2^2 + n^2} + \\cdots + \\frac{1}{n^2 + n^2}\\right) =$ ______.",
    "correctAnswer": "$\\dfrac{\\pi}{4}$",
    "explanation": "$n\\sum_{i=1}^n\\dfrac1{i^2+n^2}=\\dfrac1n\\sum_{i=1}^n\\dfrac{1}{1+(i/n)^2}\\to\\int_0^1\\dfrac{dx}{1+x^2}=\\dfrac\\pi4$。",
    "keyPoints": [
     "定积分的定义（黎曼和）"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数求偏导",
    "type": "blank",
    "question": "设 $z = f\\left(\\ln x + \\frac{1}{y}\\right)$，其中函数 $f(u)$ 可微，则 $x\\frac{\\partial z}{\\partial x} + y^2\\frac{\\partial z}{\\partial y} =$ ______.",
    "correctAnswer": "$0$",
    "explanation": "记 $u=\\ln x+\\frac1y$，$z_x=\\frac1xf'(u)$，$z_y=-\\frac1{y^2}f'(u)$，于是 $xz_x+y^2z_y=f'(u)-f'(u)=0$。",
    "keyPoints": [
     "链式法则"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性微分方程（以 x 为未知函数）",
    "type": "blank",
    "question": "微分方程 $y dx + (x - 3y^2)dy = 0$ 满足条件 $y|_{x = 1} = 1$ 的解为 $y =$ ______.",
    "correctAnswer": "$\\sqrt{x}$（即 $x=y^2$）",
    "explanation": "改写为 $\\dfrac{dx}{dy}+\\dfrac{x}{y}=3y$，即 $(xy)'_y=3y^2$，积分得 $xy=y^3+C$。由 $x=1,y=1$ 得 $C=0$，$x=y^2$；因 $y(1)=1>0$，取 $y=\\sqrt x$。",
    "keyPoints": [
     "把 x 看作 y 的函数",
     "积分因子"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲率",
    "type": "blank",
    "question": "曲线 $y = x^2 + x$（$x < 0$）上曲率为 $\\frac{\\sqrt{2}}{2}$ 的点的坐标是 ______.",
    "correctAnswer": "$(-1,0)$",
    "explanation": "$y'=2x+1$，$y''=2$，$K=\\dfrac{2}{[1+(2x+1)^2]^{3/2}}=\\dfrac{\\sqrt2}{2}$，得 $1+(2x+1)^2=2$，$x=0$ 或 $x=-1$。由 $x<0$ 取 $x=-1$，$y=0$，点为 $(-1,0)$。",
    "keyPoints": [
     "曲率公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "伴随矩阵与行列式",
    "type": "blank",
    "question": "设 $\\boldsymbol{A}$ 为3阶矩阵，$|\\boldsymbol{A}| = 3$，$\\boldsymbol{A}^*$ 为 $\\boldsymbol{A}$ 的伴随矩阵，若交换 $\\boldsymbol{A}$ 的第1行与第2行得矩阵 $\\boldsymbol{B}$，则 $|\\boldsymbol{BA}^*| =$ ______.",
    "correctAnswer": "$-27$",
    "explanation": "$B=E_{12}A$，于是 $BA^*=E_{12}AA^*=|A|E_{12}=3E_{12}$，$|BA^*|=3^3\\cdot|E_{12}|=27\\cdot(-1)=-27$。",
    "keyPoints": [
     "$AA^*=|A|E$",
     "初等矩阵的行列式"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2012-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限与无穷小的阶",
    "type": "analysis",
    "question": "已知函数 $f(x) = \\frac{1 + x}{\\sin x} - \\frac{1}{x}$，记 $a = \\lim_{x \\to 0}f(x)$.\n\n（Ⅰ）求 $a$ 的值；\n\n（Ⅱ）若当 $x \\to 0$ 时，$f(x) - a$ 与 $x^k$ 是同阶无穷小量，求常数 $k$ 的值.",
    "correctAnswer": "（Ⅰ）$a=1$；（Ⅱ）$k=1$",
    "explanation": "把 $f(x)$ 拆成 $\\left(\\frac1{\\sin x}-\\frac1x\\right)+\\frac{x}{\\sin x}$，分别求极限，再用泰勒展开找出 $f(x)-1$ 的主部。",
    "steps": [
     "（Ⅰ）$f(x)=\\dfrac{x-\\sin x}{x\\sin x}+\\dfrac{x}{\\sin x}$。由 $x-\\sin x\\sim\\dfrac{x^3}{6}$，第一项 $\\sim\\dfrac{x}{6}\\to0$，第二项 $\\to1$，故 $a=1$。",
     "（Ⅱ）$f(x)-1=\\dfrac{x-\\sin x}{x\\sin x}+\\dfrac{x-\\sin x}{\\sin x}$。",
     "第一项 $\\sim\\dfrac{x^3/6}{x^2}=\\dfrac x6$，第二项 $\\sim\\dfrac{x^3/6}{x}=\\dfrac{x^2}{6}$，是更高阶的无穷小。",
     "所以 $f(x)-1\\sim\\dfrac x6$，与 $x$ 同阶，$k=1$。"
    ],
    "keyPoints": [
     "泰勒展开",
     "同阶无穷小"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二元函数的极值",
    "type": "analysis",
    "question": "求函数 $f(x, y) = xe^{-\\frac{x^2 + y^2}{2}}$ 的极值.",
    "correctAnswer": "极大值 $f(1,0)=e^{-\\frac12}$，极小值 $f(-1,0)=-e^{-\\frac12}$",
    "explanation": "求驻点后用二阶偏导数构成的判别式 $AC-B^2$ 判断。",
    "steps": [
     "$f_x=(1-x^2)e^{-\\frac{x^2+y^2}{2}}$，$f_y=-xye^{-\\frac{x^2+y^2}{2}}$。由 $f_x=0$ 得 $x=\\pm1$，再由 $f_y=0$ 得 $y=0$，驻点 $(1,0)$、$(-1,0)$。",
     "$f_{xx}=(x^3-3x)e^{-\\frac{x^2+y^2}{2}}$，$f_{xy}=-y(1-x^2)e^{-\\frac{x^2+y^2}{2}}$，$f_{yy}=x(y^2-1)e^{-\\frac{x^2+y^2}{2}}$。",
     "在 $(1,0)$：$A=-2e^{-1/2}$，$B=0$，$C=-e^{-1/2}$，$AC-B^2>0$ 且 $A<0$，取极大值 $f(1,0)=e^{-1/2}$。",
     "在 $(-1,0)$：$A=2e^{-1/2}$，$B=0$，$C=e^{-1/2}$，$AC-B^2>0$ 且 $A>0$，取极小值 $f(-1,0)=-e^{-1/2}$。"
    ],
    "keyPoints": [
     "驻点",
     "$AC-B^2$ 判别法"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-17",
    "paperQuestionNumber": 17,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的几何应用（面积与旋转体体积）",
    "type": "analysis",
    "question": "过点 $(0, 1)$ 作曲线 $L: y = \\ln x$ 的切线，切点为 $A$，又 $L$ 与 $x$ 轴交于 $B$ 点，区域 $D$ 由 $L$ 与直线 $AB$ 围成。求区域 $D$ 的面积及 $D$ 绕 $x$ 轴旋转一周所得旋转体的体积。",
    "correctAnswer": "面积 $S=2$，体积 $V=\\dfrac{2\\pi}{3}(e^2-1)$",
    "explanation": "先由切线过 $(0,1)$ 求出切点 $A$，$B$ 是 $y=\\ln x$ 与 $x$ 轴的交点 $(1,0)$。$\\ln x$ 是凸（上凸）函数，曲线在弦 $AB$ 上方，面积与体积都用“曲线部分减去弦对应的三角形/圆锥”。",
    "steps": [
     "设切点 $(x_0,\\ln x_0)$，切线 $y=\\ln x_0+\\dfrac{1}{x_0}(x-x_0)$。过 $(0,1)$：$1=\\ln x_0-1$，$x_0=e^2$，所以 $A(e^2,2)$；又 $B(1,0)$。",
     "面积：$S=\\int_1^{e^2}\\ln x\\,dx-\\dfrac12\\cdot2\\cdot(e^2-1)$。$\\int_1^{e^2}\\ln x\\,dx=[x\\ln x-x]_1^{e^2}=e^2+1$，故 $S=(e^2+1)-(e^2-1)=2$。",
     "体积：$\\pi\\int_1^{e^2}\\ln^2x\\,dx$ 减去线段 $AB$ 绕 $x$ 轴生成的圆锥（底半径 2、高 $e^2-1$）体积 $\\dfrac13\\pi\\cdot4(e^2-1)$。",
     "$\\int\\ln^2x\\,dx=x\\ln^2x-2x\\ln x+2x$，所以 $\\int_1^{e^2}\\ln^2x\\,dx=(4e^2-4e^2+2e^2)-2=2e^2-2$。",
     "$V=2\\pi(e^2-1)-\\dfrac43\\pi(e^2-1)=\\dfrac{2\\pi}{3}(e^2-1)$。"
    ],
    "keyPoints": [
     "切线方程",
     "曲线与弦围成的面积",
     "圆盘法与圆锥体积"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ],
    "answerNote": "题面流传两个版本：wangziyu、zhaokaifeng.com、mathtong.com 等为“区域 D 由 L 与直线 AB 围成”（B 为 L 与 x 轴交点 (1,0)），答案 S=2，V=2π(e²−1)/3；fjh1997 PDF、luxiaolu、中国考研网早期解析为“由 L 与直线 AB 及 x 轴围成”，并把 B 当作切线与 x 轴交点 (−e²,0)，得 S=e²−1，V=2π(e²+3)/3。本文件采用前一版本（与题干“L 与 x 轴交于 B 点”自洽），两种结果均已用 sympy 验算。",
    "confidence": "medium"
   },
   {
    "id": "m2-2012-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标）",
    "type": "analysis",
    "question": "计算二重积分 $\\iint_D xy d\\sigma$，其中区域 $D$ 由曲线 $r = 1 + \\cos\\theta$（$0 \\le \\theta \\le \\pi$）与极轴围成。",
    "correctAnswer": "$\\dfrac{16}{15}$",
    "explanation": "在极坐标下 $D:0\\le\\theta\\le\\pi,\\ 0\\le r\\le1+\\cos\\theta$，化为累次积分后令 $t=\\cos\\theta$。",
    "steps": [
     "$\\iint_Dxy\\,d\\sigma=\\int_0^\\pi\\sin\\theta\\cos\\theta\\,d\\theta\\int_0^{1+\\cos\\theta}r^3dr=\\dfrac14\\int_0^\\pi\\sin\\theta\\cos\\theta(1+\\cos\\theta)^4d\\theta$。",
     "令 $t=\\cos\\theta$：$=\\dfrac14\\int_{-1}^1t(1+t)^4dt$。",
     "再令 $u=1+t$：$=\\dfrac14\\int_0^2(u-1)u^4du=\\dfrac14\\left(\\dfrac{2^6}{6}-\\dfrac{2^5}{5}\\right)=\\dfrac14\\cdot\\dfrac{64}{15}=\\dfrac{16}{15}$。"
    ],
    "keyPoints": [
     "极坐标下二重积分",
     "换元"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "常系数线性微分方程与拐点",
    "type": "analysis",
    "question": "已知函数 $f(x)$ 满足方程 $f''(x) + f'(x) - 2f(x) = 0$ 及 $f'(x) + f(x) = 2e^x$.\n\n（Ⅰ）求 $f(x)$ 的表达式；\n\n（Ⅱ）求曲线 $y = f(x^2)\\int_0^x f(-t^2)dt$ 的拐点。",
    "correctAnswer": "（Ⅰ）$f(x)=e^x$；（Ⅱ）拐点 $(0,0)$",
    "explanation": "先解齐次方程得通解，再代入一阶方程定常数；第二问对 $y=e^{x^2}\\int_0^xe^{-t^2}dt$ 求二阶导，分析符号。",
    "steps": [
     "（Ⅰ）特征方程 $r^2+r-2=0$，$r=1,-2$，$f(x)=C_1e^x+C_2e^{-2x}$。",
     "代入 $f'+f=2e^x$：$2C_1e^x-C_2e^{-2x}=2e^x$，得 $C_1=1,C_2=0$，$f(x)=e^x$。",
     "（Ⅱ）$y=e^{x^2}\\int_0^xe^{-t^2}dt$，$y'=2xe^{x^2}\\int_0^xe^{-t^2}dt+1$。",
     "$y''=(2+4x^2)e^{x^2}\\int_0^xe^{-t^2}dt+2x$。",
     "$\\int_0^xe^{-t^2}dt$ 与 $x$ 同号，故 $x>0$ 时 $y''>0$，$x<0$ 时 $y''<0$，$y''(0)=0$；而 $y(0)=0$，所以唯一拐点为 $(0,0)$。"
    ],
    "keyPoints": [
     "二阶常系数齐次方程",
     "变限积分求导",
     "拐点判定"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-20",
    "paperQuestionNumber": 20,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "利用单调性证明不等式",
    "type": "analysis",
    "question": "证明：$x\\ln\\frac{1 + x}{1 - x} + \\cos x \\ge 1 + \\frac{x^2}{2}$（$-1 < x < 1$）.",
    "correctAnswer": "证明题：令 $\\varphi(x)=x\\ln\\frac{1+x}{1-x}+\\cos x-1-\\frac{x^2}{2}$，它是偶函数，在 $[0,1)$ 上单调不减且 $\\varphi(0)=0$",
    "explanation": "作差构造辅助函数，利用奇偶性只需讨论 $0\\le x<1$，再证其导数非负。",
    "steps": [
     "令 $\\varphi(x)=x\\ln\\dfrac{1+x}{1-x}+\\cos x-1-\\dfrac{x^2}{2}$，$-1<x<1$。$x\\ln\\dfrac{1+x}{1-x}$ 与其余各项都是偶函数，故 $\\varphi$ 为偶函数，只需证 $0\\le x<1$ 时 $\\varphi(x)\\ge0$。",
     "$\\varphi'(x)=\\ln\\dfrac{1+x}{1-x}+\\dfrac{2x}{1-x^2}-\\sin x-x$。",
     "当 $0<x<1$ 时：$\\ln\\dfrac{1+x}{1-x}>0$；$\\dfrac{2x}{1-x^2}>2x\\ge x+\\sin x$（因 $\\sin x<x$）。所以 $\\varphi'(x)>0$。",
     "$\\varphi$ 在 $[0,1)$ 上单调增加，$\\varphi(x)\\ge\\varphi(0)=0$；由偶性对 $-1<x<0$ 同样成立，不等式得证（仅 $x=0$ 时取等号）。"
    ],
    "keyPoints": [
     "构造辅助函数",
     "偶函数化简",
     "导数判断单调性"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-21",
    "paperQuestionNumber": 21,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "零点定理与单调有界准则",
    "type": "analysis",
    "question": "（Ⅰ）证明方程 $x^n + x^{n-1} + \\cdots + x = 1$（$n$ 为大于1的整数）在区间 $\\left(\\frac{1}{2}, 1\\right)$ 内有且仅有一个实根；\n\n（Ⅱ）记（Ⅰ）中的实根为 $x_n$，证明 $\\lim_{n \\to \\infty}x_n$ 存在，并求此极限.",
    "correctAnswer": "（Ⅰ）证明题；（Ⅱ）$\\lim\\limits_{n\\to\\infty}x_n=\\dfrac12$",
    "explanation": "第一问用零点定理加单调性；第二问比较 $x_n$ 与 $x_{n+1}$ 所满足的方程得单调性，再对等比数列求和公式取极限。",
    "steps": [
     "（Ⅰ）令 $f_n(x)=x^n+\\cdots+x-1$。$f_n(1)=n-1>0$，$f_n\\left(\\frac12\\right)=\\dfrac{\\frac12(1-2^{-n})}{1-\\frac12}-1=-2^{-n}<0$，由零点定理在 $\\left(\\frac12,1\\right)$ 内有根。",
     "又 $x>0$ 时 $f_n'(x)=nx^{n-1}+\\cdots+1>0$，$f_n$ 严格单增，根唯一，记为 $x_n$。",
     "（Ⅱ）$f_{n+1}(x_n)=x_n^{n+1}+f_n(x_n)=x_n^{n+1}>0=f_{n+1}(x_{n+1})$，而 $f_{n+1}$ 严格单增，故 $x_{n+1}<x_n$。数列单调递减且有下界 $\\frac12$，极限存在，记为 $a$，$\\frac12\\le a<x_2<1$。",
     "由 $f_n(x_n)=0$：$\\dfrac{x_n(1-x_n^n)}{1-x_n}=1$。因 $0<x_n\\le x_2<1$，$0<x_n^n\\le x_2^n\\to0$。",
     "取极限得 $\\dfrac{a}{1-a}=1$，$a=\\dfrac12$。"
    ],
    "keyPoints": [
     "零点定理",
     "单调性判断唯一性",
     "单调有界准则"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2012-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "含参线性方程组",
    "type": "analysis",
    "question": "设 $\\boldsymbol{A} = \\begin{pmatrix} 1 & a & 0 & 0 \\\\ 0 & 1 & a & 0 \\\\ 0 & 0 & 1 & a \\\\ a & 0 & 0 & 1 \\end{pmatrix}, \\boldsymbol{\\beta} = \\begin{pmatrix} 1 \\\\ -1 \\\\ 0 \\\\ 0 \\end{pmatrix}$.\n\n（Ⅰ）计算行列式 $|\\boldsymbol{A}|$；\n\n（Ⅱ）当实数 $a$ 为何值时，方程组 $\\boldsymbol{Ax} = \\boldsymbol{\\beta}$ 有无穷多解，并求其通解.",
    "correctAnswer": "（Ⅰ）$|A|=1-a^4$；（Ⅱ）$a=-1$，通解 $x=(0,-1,0,0)^T+k(1,1,1,1)^T$（$k$ 为任意常数）",
    "explanation": "按第 1 列展开求行列式；无穷多解要求 $|A|=0$ 且系数矩阵与增广矩阵秩相等，逐个检验 $a=\\pm1$。",
    "steps": [
     "（Ⅰ）按第 1 列展开：$|A|=1\\cdot\\begin{vmatrix}1&a&0\\\\0&1&a\\\\0&0&1\\end{vmatrix}+a\\cdot(-1)^{4+1}\\begin{vmatrix}a&0&0\\\\1&a&0\\\\0&1&a\\end{vmatrix}=1-a^4$。",
     "（Ⅱ）无穷多解需 $|A|=0$，实数 $a=\\pm1$。",
     "$a=1$：把增广矩阵前三行依次消元，第 4 行化为 $(0,0,0,0\\mid -2)$，$r(A)=3\\ne r(A\\mid\\beta)=4$，无解。",
     "$a=-1$：$(A\\mid\\beta)\\to\\left(\\begin{array}{cccc|c}1&0&0&-1&0\\\\0&1&0&-1&-1\\\\0&0&1&-1&0\\\\0&0&0&0&0\\end{array}\\right)$，$r(A)=r(A\\mid\\beta)=3<4$，有无穷多解。",
     "齐次方程基础解系 $(1,1,1,1)^T$，特解 $(0,-1,0,0)^T$，通解 $x=(0,-1,0,0)^T+k(1,1,1,1)^T$。"
    ],
    "keyPoints": [
     "行列式展开",
     "有解判定 $r(A)=r(A\\mid\\beta)$",
     "通解结构"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数二",
     "线性代数"
    ],
    "answerNote": "luxiaolu 认为 a=1 时也有无穷多解，与 wangziyu、fjh1997 PDF 不同；经 sympy 验算 a=1 时 r(A)=3、r(A|β)=4，方程组无解，故只取 a=-1。"
   },
   {
    "id": "m2-2012-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的秩与正交变换化标准形",
    "type": "analysis",
    "question": "已知 $\\boldsymbol{A} = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ -1 & 0 & a \\\\ 0 & a & -1 \\end{pmatrix}$，二次型 $f(x_1, x_2, x_3) = \\boldsymbol{x}^T(\\boldsymbol{A}^T\\boldsymbol{A})\\boldsymbol{x}$ 的秩为2.\n\n（Ⅰ）求实数 $a$ 的值；\n\n（Ⅱ）求正交变换 $\\boldsymbol{x} = \\boldsymbol{Qy}$ 将 $f$ 化为标准形.",
    "correctAnswer": "（Ⅰ）$a=-1$；（Ⅱ）$f=2y_2^2+6y_3^2$（$Q$ 的列依次为 $\\frac1{\\sqrt3}(-1,-1,1)^T,\\ \\frac1{\\sqrt2}(-1,1,0)^T,\\ \\frac1{\\sqrt6}(1,1,2)^T$）",
    "explanation": "二次型矩阵 $B=A^TA$，秩为 2 推出 $|B|=0$ 求 $a$；再求 $B$ 的特征值与正交单位特征向量。",
    "steps": [
     "$B=A^TA=\\begin{pmatrix}2&0&1-a\\\\0&1+a^2&1-a\\\\1-a&1-a&3+a^2\\end{pmatrix}$，$|B|=(a+1)^2(a^2+3)$。",
     "$r(B)=2<3$，$|B|=0$，实数 $a=-1$。（也可由 $r(A)=r(A^TA)=2$ 直接得到。）",
     "$a=-1$ 时 $B=\\begin{pmatrix}2&0&2\\\\0&2&2\\\\2&2&4\\end{pmatrix}$，$|\\lambda E-B|=\\lambda(\\lambda-2)(\\lambda-6)$，特征值 $0,2,6$。",
     "对应特征向量：$\\lambda=0$：$(-1,-1,1)^T$；$\\lambda=2$：$(-1,1,0)^T$；$\\lambda=6$：$(1,1,2)^T$，两两正交，单位化后作为 $Q$ 的列。",
     "正交变换 $x=Qy$ 下 $f=0\\cdot y_1^2+2y_2^2+6y_3^2=2y_2^2+6y_3^2$。"
    ],
    "keyPoints": [
     "$r(A^TA)=r(A)$",
     "实对称矩阵正交相似对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2011",
  "year": 2011,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2011 全国统考",
  "title": "2011 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2011 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2011年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2011年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2011/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2011/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2011年考研数学二试题及答案解析.pdf",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2011.20.png"
  ],
  "questions": [
   {
    "id": "m2-2011-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较",
    "type": "choice",
    "question": "已知当 $x \\to 0$ 时，函数 $f(x) = 3\\sin x - \\sin 3x$ 与 $cx^k$ 是等价无穷小，则（　）",
    "options": [
     "A. $k = 1, c = 4$",
     "B. $k = 1, c = -4$",
     "C. $k = 3, c = 4$",
     "D. $k = 3, c = -4$"
    ],
    "correctAnswer": "C",
    "explanation": "$3\\sin x-\\sin3x=3\\left(x-\\frac{x^3}{6}\\right)-\\left(3x-\\frac{27x^3}{6}\\right)+o(x^3)=4x^3+o(x^3)$，故 $k=3,c=4$，选 C。",
    "keyPoints": [
     "泰勒展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的定义",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $x = 0$ 处可导，且 $f(0) = 0$，则 $\\lim_{x \\to 0}\\frac{x^2 f(x) - 2f(x^3)}{x^3} =$（　）",
    "options": [
     "A. $-2f'(0)$",
     "B. $-f'(0)$",
     "C. $f'(0)$",
     "D. $0$"
    ],
    "correctAnswer": "B",
    "explanation": "原式 $=\\lim\\frac{f(x)}{x}-2\\lim\\frac{f(x^3)}{x^3}=f'(0)-2f'(0)=-f'(0)$（两项都用 $f(0)=0$ 及导数定义），选 B。",
    "keyPoints": [
     "导数定义",
     "拆分极限"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数的驻点",
    "type": "choice",
    "question": "函数 $f(x) = \\ln|(x-1)(x-2)(x-3)|$ 的驻点个数为（　）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "C",
    "explanation": "$f'(x)=\\frac1{x-1}+\\frac1{x-2}+\\frac1{x-3}=\\frac{3x^2-12x+11}{(x-1)(x-2)(x-3)}$。分子判别式 $144-132=12>0$，有两个实根 $2\\pm\\frac{\\sqrt3}{3}$，都不是 $1,2,3$，故驻点 2 个，选 C。",
    "keyPoints": [
     "对数求导",
     "二次方程根的判别"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二阶常系数非齐次线性方程特解形式",
    "type": "choice",
    "question": "微分方程 $y'' - \\lambda^2 y = e^{\\lambda x} + e^{-\\lambda x}$（$\\lambda > 0$）的特解形式为（　）",
    "options": [
     "A. $a(e^{\\lambda x} + e^{-\\lambda x})$",
     "B. $ax(e^{\\lambda x} + e^{-\\lambda x})$",
     "C. $x(ae^{\\lambda x} + be^{-\\lambda x})$",
     "D. $x^2(ae^{\\lambda x} + be^{-\\lambda x})$"
    ],
    "correctAnswer": "C",
    "explanation": "特征根为 $\\pm\\lambda$，各为单根。对 $e^{\\lambda x}$ 特解形如 $axe^{\\lambda x}$，对 $e^{-\\lambda x}$ 特解形如 $bxe^{-\\lambda x}$，两者系数一般不同，叠加得 $x(ae^{\\lambda x}+be^{-\\lambda x})$，选 C。",
    "keyPoints": [
     "叠加原理",
     "特征根重数决定乘 x 的次数"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二元函数极值的充分条件",
    "type": "choice",
    "question": "设函数 $f(x), g(x)$ 均有二阶连续导数，满足 $f(0) > 0, g(0) < 0$，且 $f'(0) = g'(0) = 0$，则函数 $z = f(x)g(y)$ 在点 $(0, 0)$ 处取得极小值的一个充分条件是（　）",
    "options": [
     "A. $f''(0) < 0, g''(0) > 0$",
     "B. $f''(0) < 0, g''(0) < 0$",
     "C. $f''(0) > 0, g''(0) > 0$",
     "D. $f''(0) > 0, g''(0) < 0$"
    ],
    "correctAnswer": "A",
    "explanation": "$z_x=f'(x)g(y)$，$z_y=f(x)g'(y)$，$(0,0)$ 为驻点。$A=z_{xx}=f''(0)g(0)$，$B=z_{xy}=f'(0)g'(0)=0$，$C=z_{yy}=f(0)g''(0)$。极小值要求 $A>0$、$AC-B^2>0$ 即 $C>0$。由 $g(0)<0$ 得 $f''(0)<0$，由 $f(0)>0$ 得 $g''(0)>0$，选 A。",
    "keyPoints": [
     "AC-B^2>0 且 A>0 为极小值"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的比较",
    "type": "choice",
    "question": "设 $I = \\int_0^{\\frac{\\pi}{4}}\\ln(\\sin x)dx, J = \\int_0^{\\frac{\\pi}{4}}\\ln(\\cot x)dx, K = \\int_0^{\\frac{\\pi}{4}}\\ln(\\cos x)dx$，则 $I, J, K$ 的大小关系为（　）",
    "options": [
     "A. $I < J < K$",
     "B. $I < K < J$",
     "C. $J < I < K$",
     "D. $K < J < I$"
    ],
    "correctAnswer": "B",
    "explanation": "在 $\\left(0,\\frac\\pi4\\right)$ 内 $0<\\sin x<\\cos x<1<\\cot x$，所以 $\\ln\\sin x<\\ln\\cos x<0<\\ln\\cot x$，积分保持大小关系：$I<K<J$，选 B。",
    "keyPoints": [
     "积分区间上被积函数大小比较"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "初等变换与初等矩阵",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为3阶矩阵，将 $\\boldsymbol{A}$ 的第2列加到第1列得矩阵 $\\boldsymbol{B}$，再交换 $\\boldsymbol{B}$ 的第2行与第3行得单位矩阵。记 $\\boldsymbol{P}_1 = \\begin{pmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}, \\boldsymbol{P}_2 = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 1 & 0 \\end{pmatrix}$，则 $\\boldsymbol{A} =$（　）",
    "options": [
     "A. $\\boldsymbol{P}_1\\boldsymbol{P}_2$",
     "B. $\\boldsymbol{P}_1^{-1}\\boldsymbol{P}_2$",
     "C. $\\boldsymbol{P}_2\\boldsymbol{P}_1$",
     "D. $\\boldsymbol{P}_2\\boldsymbol{P}_1^{-1}$"
    ],
    "correctAnswer": "D",
    "explanation": "把第 2 列加到第 1 列即右乘 $P_1$：$B=AP_1$；交换第 2、3 行即左乘 $P_2$：$P_2B=E$。于是 $P_2AP_1=E$，$A=P_2^{-1}P_1^{-1}=P_2P_1^{-1}$（$P_2^{-1}=P_2$），选 D。",
    "keyPoints": [
     "列变换右乘、行变换左乘",
     "初等矩阵的逆"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2011-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "伴随矩阵与齐次方程组基础解系",
    "type": "choice",
    "question": "设 $\\boldsymbol{A} = (\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_4)$ 是4阶矩阵，$\\boldsymbol{A}^*$ 为 $\\boldsymbol{A}$ 的伴随矩阵。若 $(1, 0, 1, 0)^T$ 是方程组 $\\boldsymbol{Ax} = \\boldsymbol{0}$ 的一个基础解系，则 $\\boldsymbol{A}^*\\boldsymbol{x} = \\boldsymbol{0}$ 的基础解系可为（　）",
    "options": [
     "A. $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_3$",
     "B. $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2$",
     "C. $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$",
     "D. $\\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_4$"
    ],
    "correctAnswer": "D",
    "explanation": "$Ax=0$ 的基础解系只有一个向量，$r(A)=3$，故 $|A|=0$，$r(A^*)=1$，$A^*x=0$ 的基础解系含 3 个向量。又 $A^*A=|A|E=O$，$A$ 的各列都是 $A^*x=0$ 的解。由 $A(1,0,1,0)^T=0$ 得 $\\alpha_1+\\alpha_3=0$；而 $r(A)=3$，所以 $\\alpha_2,\\alpha_3,\\alpha_4$ 线性无关，可作基础解系，选 D。",
    "keyPoints": [
     "r(A)=n-1 时 r(A^*)=1",
     "A^*A=|A|E=O",
     "由解向量得列向量关系"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2011-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "1^∞ 型极限",
    "type": "blank",
    "question": "$\\lim_{x \\to 0}\\left(\\frac{1 + 2^x}{2}\\right)^{\\frac{1}{x}} =$ ______.",
    "correctAnswer": "$\\sqrt2$",
    "explanation": "原式 $=\\exp\\lim\\frac{1}{x}\\cdot\\frac{2^x-1}{2}=\\exp\\frac{\\ln2}{2}=\\sqrt2$（利用 $\\ln(1+u)\\sim u$ 与 $2^x-1\\sim x\\ln2$）。",
    "keyPoints": [
     "重要极限",
     "1^∞ 型"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性微分方程",
    "type": "blank",
    "question": "微分方程 $y' + y = e^{-x}\\cos x$ 满足条件 $y(0) = 0$ 的解为 $y =$ ______.",
    "correctAnswer": "$y=e^{-x}\\sin x$",
    "explanation": "乘积分因子 $e^x$：$(e^xy)'=\\cos x$，积分得 $e^xy=\\sin x+C$，由 $y(0)=0$ 得 $C=0$，故 $y=e^{-x}\\sin x$。",
    "keyPoints": [
     "积分因子"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "平面曲线的弧长",
    "type": "blank",
    "question": "曲线 $y = \\int_0^x \\tan t dt$（$0 \\le x \\le \\frac{\\pi}{4}$）的弧长 $s =$ ______.",
    "correctAnswer": "$\\ln(1+\\sqrt2)$",
    "explanation": "$y'=\\tan x$，$s=\\int_0^{\\pi/4}\\sqrt{1+\\tan^2x}\\,dx=\\int_0^{\\pi/4}\\sec x\\,dx=\\left[\\ln|\\sec x+\\tan x|\\right]_0^{\\pi/4}=\\ln(1+\\sqrt2)$。",
    "keyPoints": [
     "弧长公式",
     "sec x 的积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分",
    "type": "blank",
    "question": "设函数 $f(x) = \\begin{cases} \\lambda e^{-\\lambda x}, & x > 0, \\\\ 0, & x \\le 0, \\end{cases} \\lambda > 0$，则 $\\int_{-\\infty}^{+\\infty} x f(x)dx =$ ______.",
    "correctAnswer": "$\\dfrac1\\lambda$",
    "explanation": "$\\int_{-\\infty}^{+\\infty}xf(x)dx=\\int_0^{+\\infty}\\lambda xe^{-\\lambda x}dx=\\left[-xe^{-\\lambda x}\\right]_0^{+\\infty}+\\int_0^{+\\infty}e^{-\\lambda x}dx=\\frac1\\lambda$。",
    "keyPoints": [
     "分部积分",
     "无穷限反常积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标）",
    "type": "blank",
    "question": "设平面区域 $D$ 由直线 $y = x$，圆 $x^2 + y^2 = 2y$ 及 $y$ 轴所围成，则二重积分 $\\iint_D xy d\\sigma =$ ______.",
    "correctAnswer": "$\\dfrac{7}{12}$",
    "explanation": "区域在 $y=x$ 与 $y$ 轴之间、圆 $r=2\\sin\\theta$ 内，即 $\\frac\\pi4\\le\\theta\\le\\frac\\pi2$，$0\\le r\\le2\\sin\\theta$。$\\iint xy\\,d\\sigma=\\int_{\\pi/4}^{\\pi/2}\\sin\\theta\\cos\\theta\\int_0^{2\\sin\\theta}r^3dr\\,d\\theta=4\\int_{\\pi/4}^{\\pi/2}\\sin^5\\theta\\cos\\theta\\,d\\theta=\\frac23\\left[\\sin^6\\theta\\right]_{\\pi/4}^{\\pi/2}=\\frac23\\left(1-\\frac18\\right)=\\frac7{12}$。",
    "keyPoints": [
     "极坐标",
     "圆 x^2+y^2=2y 的极坐标方程 r=2sinθ"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的正惯性指数",
    "type": "blank",
    "question": "二次型 $f(x_1, x_2, x_3) = x_1^2 + 3x_2^2 + x_3^2 + 2x_1x_2 + 2x_1x_3 + 2x_2x_3$，则 $f$ 的正惯性指数为 ______.",
    "correctAnswer": "$2$",
    "explanation": "配方：$f=(x_1+x_2+x_3)^2+2x_2^2$，于是正惯性指数为 2（负惯性指数 0）。也可求得矩阵特征值 $0,1,4$。",
    "keyPoints": [
     "配方法",
     "特征值符号"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2011-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "含参变量的极限（洛必达法则）",
    "type": "analysis",
    "question": "已知函数 $F(x) = \\frac{\\int_0^x \\ln(1 + t^2)dt}{x^\\alpha}$。设 $\\lim_{x \\to +\\infty}F(x) = \\lim_{x \\to 0^+}F(x) = 0$，试求 $\\alpha$ 的取值范围。",
    "correctAnswer": "$1<\\alpha<3$",
    "explanation": "分别讨论 $x\\to+\\infty$ 和 $x\\to0^+$ 时分子的阶，确定 $\\alpha$ 需满足的条件，再取交集。",
    "steps": [
     "$x\\to0^+$：$\\ln(1+t^2)\\sim t^2$，分子 $\\int_0^x\\ln(1+t^2)dt\\sim\\dfrac{x^3}{3}$，故 $F(x)\\sim\\dfrac{x^{3-\\alpha}}{3}\\to0$ 当且仅当 $\\alpha<3$。",
     "$x\\to+\\infty$：分子 $\\to+\\infty$。若 $\\alpha\\le0$，$F\\to+\\infty$ 不满足；若 $\\alpha>0$，由洛必达法则 $\\lim F=\\lim\\dfrac{\\ln(1+x^2)}{\\alpha x^{\\alpha-1}}$。",
     "当 $\\alpha>1$ 时，$\\dfrac{\\ln(1+x^2)}{x^{\\alpha-1}}\\to0$；当 $0<\\alpha\\le1$ 时该比值 $\\to+\\infty$。故需 $\\alpha>1$。",
     "综上 $1<\\alpha<3$。"
    ],
    "keyPoints": [
     "洛必达法则",
     "无穷小/无穷大的阶"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-16",
    "paperQuestionNumber": 16,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程确定函数的极值与凹凸性",
    "type": "analysis",
    "question": "设函数 $y = y(x)$ 由参数方程 $\\begin{cases} x = \\frac{1}{3}t^3 + t + \\frac{1}{3}, \\\\ y = \\frac{1}{3}t^3 - t + \\frac{1}{3} \\end{cases}$ 确定，求 $y = y(x)$ 的极值和曲线 $y = y(x)$ 的凹凸区间及拐点。",
    "correctAnswer": "极大值 $y(-1)=1$，极小值 $y\\left(\\frac53\\right)=-\\frac13$；凸区间 $\\left(-\\infty,\\frac13\\right)$，凹区间 $\\left(\\frac13,+\\infty\\right)$，拐点 $\\left(\\frac13,\\frac13\\right)$",
    "explanation": "由参数方程求 $\\frac{dy}{dx}$ 与 $\\frac{d^2y}{dx^2}$，用 $t$ 判断符号；$x(t)$ 严格单调增加，所以 $t$ 的区间与 $x$ 的区间一一对应。",
    "steps": [
     "$\\dfrac{dx}{dt}=t^2+1>0$，$\\dfrac{dy}{dt}=t^2-1$，$\\dfrac{dy}{dx}=\\dfrac{t^2-1}{t^2+1}$，驻点 $t=\\pm1$。",
     "$\\dfrac{d^2y}{dx^2}=\\dfrac{\\frac{d}{dt}\\left(\\frac{t^2-1}{t^2+1}\\right)}{t^2+1}=\\dfrac{4t}{(t^2+1)^3}$。",
     "$t=1$：$x=\\frac53$，$y=-\\frac13$，$y''>0$，为极小值 $-\\frac13$；$t=-1$：$x=-1$，$y=1$，$y''<0$，为极大值 $1$。",
     "$t<0$ 时 $y''<0$，$t>0$ 时 $y''>0$；$t=0$ 对应 $x=\\frac13,y=\\frac13$。由于 $x(t)$ 单调增，曲线在 $\\left(-\\infty,\\frac13\\right)$ 上凸（$y''<0$），在 $\\left(\\frac13,+\\infty\\right)$ 上凹（$y''>0$），拐点 $\\left(\\frac13,\\frac13\\right)$。"
    ],
    "keyPoints": [
     "参数方程一阶二阶导数",
     "极值判定",
     "凹凸与拐点"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-17",
    "paperQuestionNumber": 17,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数的二阶偏导数",
    "type": "analysis",
    "question": "设函数 $z = f(xy, yg(x))$，其中函数 $f$ 具有二阶连续偏导数，函数 $g(x)$ 可导且在 $x = 1$ 处取得极值 $g(1) = 1$，求 $\\left.\\frac{\\partial^2 z}{\\partial x \\partial y}\\right|_{\\substack{x = 1 \\\\ y = 1}}$.",
    "correctAnswer": "$\\left.\\dfrac{\\partial^2z}{\\partial x\\partial y}\\right|_{(1,1)}=f'_1(1,1)+f''_{11}(1,1)+f''_{12}(1,1)$",
    "explanation": "先求 $z_x$，再对 $y$ 求导，最后代入 $x=y=1$，利用 $g(1)=1$、$g'(1)=0$（可导函数的极值点）化简。",
    "steps": [
     "$z_x=yf'_1+yg'(x)f'_2$，其中 $f'_i$ 在点 $(xy,\\,yg(x))$ 处取值。",
     "$z_{xy}=f'_1+y\\left[xf''_{11}+g(x)f''_{12}\\right]+g'(x)f'_2+yg'(x)\\left[xf''_{21}+g(x)f''_{22}\\right]$。",
     "$g$ 在 $x=1$ 处可导且取极值，故 $g'(1)=0$；又 $g(1)=1$，当 $x=y=1$ 时中间变量为 $(1,1)$。",
     "代入得 $\\left.z_{xy}\\right|_{(1,1)}=f'_1(1,1)+f''_{11}(1,1)+f''_{12}(1,1)$。"
    ],
    "keyPoints": [
     "链式法则",
     "极值点处导数为零"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "可降阶微分方程（几何应用）",
    "type": "analysis",
    "question": "设函数 $y(x)$ 具有二阶导数，且曲线 $l: y = y(x)$ 与直线 $y = x$ 相切于原点。记 $\\alpha$ 为曲线 $l$ 在点 $(x, y)$ 处切线的倾角，若 $\\frac{d\\alpha}{dx} = \\frac{dy}{dx}$，求 $y(x)$ 的表达式。",
    "correctAnswer": "$y(x)=\\arcsin\\dfrac{e^x}{\\sqrt2}-\\dfrac\\pi4$（$x<\\frac12\\ln2$）",
    "explanation": "由 $\\tan\\alpha=y'$ 得 $\\frac{d\\alpha}{dx}=\\frac{y''}{1+y'^2}$，条件化为 $y''=y'(1+y'^2)$；令 $p=y'$，结合 $y(0)=0,y'(0)=1$ 求解。",
    "steps": [
     "$\\alpha=\\arctan y'$，$\\dfrac{d\\alpha}{dx}=\\dfrac{y''}{1+y'^2}$。由条件 $\\dfrac{y''}{1+y'^2}=y'$，且曲线与 $y=x$ 相切于原点：$y(0)=0$，$y'(0)=1$。",
     "令 $p=y'$：$\\dfrac{dp}{p(1+p^2)}=dx$。$\\dfrac{1}{p(1+p^2)}=\\dfrac1p-\\dfrac{p}{1+p^2}$，积分得 $\\ln|p|-\\dfrac12\\ln(1+p^2)=x+C$。",
     "由 $p(0)=1$ 得 $C=-\\dfrac12\\ln2$，于是 $\\dfrac{p^2}{1+p^2}=\\dfrac{e^{2x}}{2}$，$p^2=\\dfrac{e^{2x}}{2-e^{2x}}$；取 $p>0$（与 $p(0)=1$ 一致）：$y'=\\dfrac{e^x}{\\sqrt{2-e^{2x}}}$。",
     "积分：$y=\\arcsin\\dfrac{e^x}{\\sqrt2}+C_1$，由 $y(0)=0$ 得 $C_1=-\\dfrac\\pi4$。故 $y=\\arcsin\\dfrac{e^x}{\\sqrt2}-\\dfrac\\pi4$，定义域 $x<\\dfrac12\\ln2$。"
    ],
    "keyPoints": [
     "切线倾角 α=arctan y'",
     "令 p=y' 降阶",
     "可分离变量方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "数列极限（单调有界准则）与不等式证明",
    "type": "analysis",
    "question": "（Ⅰ）证明：对任意的正整数 $n$，都有 $\\frac{1}{n+1} < \\ln\\left(1 + \\frac{1}{n}\\right) < \\frac{1}{n}$ 成立；\n\n（Ⅱ）设 $a_n = 1 + \\frac{1}{2} + \\cdots + \\frac{1}{n} - \\ln n$（$n = 1, 2, \\cdots$），证明数列 $\\{a_n\\}$ 收敛。",
    "correctAnswer": "证明题：（Ⅰ）对 $\\ln x$ 在 $[n,n+1]$ 上用拉格朗日中值定理；（Ⅱ）$\\{a_n\\}$ 单调递减且有下界 0，故收敛",
    "explanation": "（Ⅰ）$\\ln(1+\\frac1n)=\\ln(n+1)-\\ln n=\\frac1\\xi$，$\\xi\\in(n,n+1)$。（Ⅱ）用（Ⅰ）右半证 $a_n$ 有下界，左半证 $a_n$ 递减。",
    "steps": [
     "（Ⅰ）$\\ln\\left(1+\\frac1n\\right)=\\ln(n+1)-\\ln n=\\dfrac1\\xi$，$\\xi\\in(n,n+1)$，故 $\\dfrac1{n+1}<\\ln\\left(1+\\frac1n\\right)<\\dfrac1n$。",
     "（Ⅱ）单调性：$a_{n+1}-a_n=\\dfrac1{n+1}-\\ln(n+1)+\\ln n=\\dfrac1{n+1}-\\ln\\left(1+\\frac1n\\right)<0$，$\\{a_n\\}$ 单调递减。",
     "有下界：由（Ⅰ）$\\dfrac1k>\\ln\\left(1+\\frac1k\\right)=\\ln(k+1)-\\ln k$，对 $k=1,\\dots,n$ 求和得 $1+\\frac12+\\cdots+\\frac1n>\\ln(n+1)$，所以 $a_n>\\ln(n+1)-\\ln n>0$。",
     "由单调有界准则，$\\{a_n\\}$ 收敛。"
    ],
    "keyPoints": [
     "拉格朗日中值定理证明不等式",
     "单调有界准则"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的物理应用（体积与做功）",
    "type": "analysis",
    "question": "一容器的内侧是由图中曲线绕 $y$ 轴旋转一周而成的曲面，该曲线由 $x^2 + y^2 = 2y$（$y \\ge \\frac{1}{2}$）与 $x^2 + y^2 = 1$（$y \\le \\frac{1}{2}$）连接而成。\n\n【图】$xOy$ 平面内两个圆：$x^2+y^2=1$（圆心原点、半径 1）与 $x^2+y^2=2y$（圆心 $(0,1)$、半径 1），两圆交于直线 $y=\\frac12$ 上的点 $\\left(\\pm\\frac{\\sqrt3}{2},\\frac12\\right)$。容器内壁曲线是：$y\\le\\frac12$ 部分取下方圆 $x^2+y^2=1$ 的弧（底部在 $(0,-1)$），$y\\ge\\frac12$ 部分取上方圆 $x^2+y^2=2y$ 的弧（顶部在 $(0,2)$）；两圆的另一部分用虚线画出。\n\n（Ⅰ）求容器的容积；\n\n（Ⅱ）若将容器内盛满的水从容器顶部全部抽出，至少需要做多少功？\n\n（长度单位：m，重力加速度为 $g \\text{ m/s}^2$，水的密度为 $10^3 \\text{ kg/m}^3$）",
    "correctAnswer": "（Ⅰ）容积 $V=\\dfrac{9\\pi}{4}\\ \\text{m}^3$；（Ⅱ）最少做功 $W=3375\\pi g$ J",
    "explanation": "按 $y$ 方向切片，截面为圆盘，半径平方在 $y\\le\\frac12$ 时为 $1-y^2$，在 $y\\ge\\frac12$ 时为 $2y-y^2$。抽水时高度为 $y$ 的薄层需提升到顶部 $y=2$，提升距离 $2-y$。",
    "steps": [
     "（Ⅰ）$V=\\pi\\int_{-1}^{1/2}(1-y^2)dy+\\pi\\int_{1/2}^{2}(2y-y^2)dy$。",
     "$\\int_{-1}^{1/2}(1-y^2)dy=\\dfrac32-\\dfrac{1}{3}\\left(\\dfrac18+1\\right)=\\dfrac98$；$\\int_{1/2}^2(2y-y^2)dy=\\left[y^2-\\dfrac{y^3}{3}\\right]_{1/2}^2=\\dfrac43-\\dfrac{5}{24}=\\dfrac98$。故 $V=\\dfrac{9\\pi}{4}$。",
     "（Ⅱ）高度 $y$ 处厚 $dy$ 的水层重 $10^3g\\pi x^2(y)dy$，提升到顶部需功 $dW=10^3g\\pi x^2(y)(2-y)dy$。",
     "$W=10^3g\\pi\\left[\\int_{-1}^{1/2}(1-y^2)(2-y)dy+\\int_{1/2}^{2}(2y-y^2)(2-y)dy\\right]$，逐项计算：第一项 $=\\dfrac{153}{64}$，第二项 $=\\dfrac{63}{64}$，和为 $\\dfrac{216}{64}=\\dfrac{27}{8}$。",
     "所以 $W=10^3\\cdot\\dfrac{27}{8}\\pi g=3375\\pi g$（J）。"
    ],
    "keyPoints": [
     "旋转体体积（切片法）",
     "抽水做功的微元法"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2011-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（分部积分）",
    "type": "analysis",
    "question": "已知函数 $f(x, y)$ 具有二阶连续偏导数，且 $f(1, y) = f(x, 1) = 0$，$\\iint_D f(x, y)dxdy = a$，其中 $D = \\{(x, y) \\mid 0 \\le x \\le 1, 0 \\le y \\le 1\\}$，计算二重积分 $I = \\iint_D xy f''_{xy}(x, y)dxdy$.",
    "correctAnswer": "$I=a$",
    "explanation": "化为累次积分，先对 $y$ 分部积分去掉 $y$ 和一次求导，再对 $x$ 分部积分，利用边界条件消去边界项。",
    "steps": [
     "$I=\\int_0^1x\\,dx\\int_0^1yf''_{xy}(x,y)dy$。对 $y$ 分部积分：$\\int_0^1yf''_{xy}dy=\\left[yf'_x(x,y)\\right]_{y=0}^{1}-\\int_0^1f'_x(x,y)dy=f'_x(x,1)-\\int_0^1f'_x(x,y)dy$。",
     "由 $f(x,1)\\equiv0$ 得 $f'_x(x,1)=0$，所以 $I=-\\int_0^1dy\\int_0^1xf'_x(x,y)dx$（交换积分次序）。",
     "对 $x$ 分部积分：$\\int_0^1xf'_x(x,y)dx=\\left[xf(x,y)\\right]_{x=0}^1-\\int_0^1f(x,y)dx=f(1,y)-\\int_0^1f(x,y)dx=-\\int_0^1f(x,y)dx$。",
     "于是 $I=\\int_0^1dy\\int_0^1f(x,y)dx=\\iint_Df(x,y)dxdy=a$。"
    ],
    "keyPoints": [
     "累次积分中的分部积分",
     "边界条件 f(1,y)=f(x,1)=0"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2011-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的线性表示",
    "type": "analysis",
    "question": "设向量组 $\\boldsymbol{\\alpha}_1 = (1, 0, 1)^T, \\boldsymbol{\\alpha}_2 = (0, 1, 1)^T, \\boldsymbol{\\alpha}_3 = (1, 3, 5)^T$ 不能由向量组 $\\boldsymbol{\\beta}_1 = (1, 1, 1)^T, \\boldsymbol{\\beta}_2 = (1, 2, 3)^T, \\boldsymbol{\\beta}_3 = (3, 4, a)^T$ 线性表示。\n\n（Ⅰ）求 $a$ 的值；\n\n（Ⅱ）将 $\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2, \\boldsymbol{\\beta}_3$ 用 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 线性表示。",
    "correctAnswer": "（Ⅰ）$a=5$；（Ⅱ）$\\beta_1=2\\alpha_1+4\\alpha_2-\\alpha_3$，$\\beta_2=\\alpha_1+2\\alpha_2$，$\\beta_3=5\\alpha_1+10\\alpha_2-2\\alpha_3$",
    "explanation": "$\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关（$|\\alpha_1,\\alpha_2,\\alpha_3|=1$）。若 $\\beta_1,\\beta_2,\\beta_3$ 线性无关，则它们可表示任何 3 维向量，与题设矛盾，故 $|\\beta_1,\\beta_2,\\beta_3|=0$ 求出 $a$；再对 $(\\alpha_1,\\alpha_2,\\alpha_3\\mid\\beta_1,\\beta_2,\\beta_3)$ 行变换求表示系数。",
    "steps": [
     "$|\\alpha_1,\\alpha_2,\\alpha_3|=\\begin{vmatrix}1&0&1\\\\0&1&3\\\\1&1&5\\end{vmatrix}=1\\ne0$，$\\alpha$ 组线性无关。",
     "若 $\\beta$ 组线性无关，则 $\\alpha_i$ 都能由 $\\beta$ 组表示，矛盾。故 $|\\beta_1,\\beta_2,\\beta_3|=\\begin{vmatrix}1&1&3\\\\1&2&4\\\\1&3&a\\end{vmatrix}=a-5=0$，$a=5$。（此时 $r(\\beta)=2$，而 $r(\\beta_1,\\beta_2,\\beta_3,\\alpha_1)=3$，确实不能表示。）",
     "（Ⅱ）对 $(\\alpha_1,\\alpha_2,\\alpha_3\\mid\\beta_1,\\beta_2,\\beta_3)=\\left(\\begin{array}{ccc|ccc}1&0&1&1&1&3\\\\0&1&3&1&2&4\\\\1&1&5&1&3&5\\end{array}\\right)$ 行变换化为 $\\left(\\begin{array}{ccc|ccc}1&0&0&2&1&5\\\\0&1&0&4&2&10\\\\0&0&1&-1&0&-2\\end{array}\\right)$。",
     "所以 $\\beta_1=2\\alpha_1+4\\alpha_2-\\alpha_3$，$\\beta_2=\\alpha_1+2\\alpha_2$，$\\beta_3=5\\alpha_1+10\\alpha_2-2\\alpha_3$。"
    ],
    "keyPoints": [
     "线性表示与秩",
     "3 个 3 维向量线性无关则可表示任意向量",
     "增广矩阵行变换"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2011-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "实对称矩阵的特征值、特征向量与反求矩阵",
    "type": "analysis",
    "question": "设 $\\boldsymbol{A}$ 为3阶实对称矩阵，$\\boldsymbol{A}$ 的秩为2，且\n\n$$\n\\boldsymbol{A}\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} -1 & 1 \\\\ 0 & 0 \\\\ 1 & 1 \\end{pmatrix}.\n$$\n\n（Ⅰ）求 $\\boldsymbol{A}$ 的所有特征值与特征向量；\n\n（Ⅱ）求矩阵 $\\boldsymbol{A}$。",
    "correctAnswer": "（Ⅰ）特征值 $-1,1,0$；对应特征向量分别为 $k_1(1,0,-1)^T$、$k_2(1,0,1)^T$、$k_3(0,1,0)^T$（$k_i\\ne0$）；（Ⅱ）$A=\\begin{pmatrix}0&0&1\\\\0&0&0\\\\1&0&0\\end{pmatrix}$",
    "explanation": "由已知等式按列读出 $A(1,0,-1)^T=-(1,0,-1)^T$，$A(1,0,1)^T=(1,0,1)^T$；秩为 2 说明还有特征值 0，其特征向量与前两个正交。",
    "steps": [
     "按列读等式：$A(1,0,-1)^T=(-1,0,1)^T=-(1,0,-1)^T$，$A(1,0,1)^T=(1,0,1)^T$，故 $-1,1$ 是特征值，对应特征向量 $\\alpha_1=(1,0,-1)^T$，$\\alpha_2=(1,0,1)^T$。",
     "$r(A)=2<3$，所以 $|A|=0$，0 是特征值，第三个特征值为 0。",
     "实对称矩阵属于不同特征值的特征向量正交：设 $\\alpha_3=(x_1,x_2,x_3)^T$，$x_1-x_3=0$，$x_1+x_3=0$，得 $\\alpha_3=(0,1,0)^T$。",
     "特征向量：$k_1\\alpha_1$、$k_2\\alpha_2$、$k_3\\alpha_3$（$k_i\\ne0$）。",
     "（Ⅱ）令 $P=(\\alpha_1,\\alpha_2,\\alpha_3)$，$A=P\\,\\mathrm{diag}(-1,1,0)\\,P^{-1}=\\begin{pmatrix}0&0&1\\\\0&0&0\\\\1&0&0\\end{pmatrix}$（可验证 $A\\alpha_1=-\\alpha_1$，$A\\alpha_2=\\alpha_2$，$A\\alpha_3=0$）。"
    ],
    "keyPoints": [
     "由矩阵等式读出特征值与特征向量",
     "秩与零特征值",
     "实对称矩阵特征向量正交"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2010",
  "year": 2010,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2010 全国统考",
  "title": "2010 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2010 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2010年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2010年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2010/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2010/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2010年考研数学二试题及答案解析.pdf",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2010.18.png"
  ],
  "questions": [
   {
    "id": "m2-2010-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "间断点的分类",
    "type": "choice",
    "question": "函数 $f(x) = \\dfrac{x^2 - x}{x^2 - 1}\\sqrt{1 + \\dfrac{1}{x^2}}$ 的无穷间断点的个数为（　）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "B",
    "explanation": "间断点为 $x=0,\\pm1$。$f(x)=\\frac{x(x-1)}{(x-1)(x+1)}\\cdot\\frac{\\sqrt{x^2+1}}{|x|}$。$x\\to0$ 时 $\\frac{x}{|x|}\\to\\pm1$，$f\\to\\pm1$，跳跃间断；$x\\to1$ 时 $f\\to\\frac12\\sqrt2$，可去间断；$x\\to-1$ 时分母 $x+1\\to0$，$f\\to\\infty$，无穷间断。只有 1 个，选 B。",
    "keyPoints": [
     "无穷间断点",
     "|x| 引起的单侧极限"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性微分方程解的结构",
    "type": "choice",
    "question": "设 $y_1, y_2$ 是一阶线性非齐次微分方程 $y' + p(x)y = q(x)$ 的两个特解，若常数 $\\lambda, \\mu$ 使 $\\lambda y_1 + \\mu y_2$ 是该方程的解，$\\lambda y_1 - \\mu y_2$ 是该方程对应的齐次方程的解，则（　）",
    "options": [
     "A. $\\lambda = \\dfrac{1}{2}, \\; \\mu = \\dfrac{1}{2}$",
     "B. $\\lambda = -\\dfrac{1}{2}, \\; \\mu = -\\dfrac{1}{2}$",
     "C. $\\lambda = \\dfrac{2}{3}, \\; \\mu = \\dfrac{1}{3}$",
     "D. $\\lambda = \\dfrac{2}{3}, \\; \\mu = \\dfrac{2}{3}$"
    ],
    "correctAnswer": "A",
    "explanation": "把 $\\lambda y_1+\\mu y_2$ 代入方程，左边为 $(\\lambda+\\mu)q$，要求 $\\lambda+\\mu=1$；把 $\\lambda y_1-\\mu y_2$ 代入，左边为 $(\\lambda-\\mu)q$，要求为 0，得 $\\lambda=\\mu$。故 $\\lambda=\\mu=\\frac12$，选 A。",
    "keyPoints": [
     "线性方程解的叠加"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的几何意义（曲线相切）",
    "type": "choice",
    "question": "曲线 $y = x^2$ 与曲线 $y = a \\ln x$（$a \\neq 0$）相切，则 $a =$（　）",
    "options": [
     "A. $4e$",
     "B. $3e$",
     "C. $2e$",
     "D. $e$"
    ],
    "correctAnswer": "C",
    "explanation": "设切点横坐标 $x_0>0$，则 $x_0^2=a\\ln x_0$，$2x_0=\\frac{a}{x_0}$。由后式 $a=2x_0^2$，代入前式得 $\\ln x_0=\\frac12$，$x_0^2=e$，$a=2e$，选 C。",
    "keyPoints": [
     "相切：函数值与导数都相等"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分的敛散性",
    "type": "choice",
    "question": "设 $m, n$ 均是正整数，则反常积分 $\\int_0^1 \\dfrac{\\sqrt[m]{\\ln^2(1-x)}}{\\sqrt[n]{x}} \\,\\mathrm{d}x$ 的收敛性（　）",
    "options": [
     "A. 仅与 $m$ 的取值有关",
     "B. 仅与 $n$ 的取值有关",
     "C. 与 $m, n$ 的取值都有关",
     "D. 与 $m, n$ 的取值都无关"
    ],
    "correctAnswer": "D",
    "explanation": "瑕点为 $x=0$ 与 $x=1$。$x\\to0^+$ 时 $\\ln^2(1-x)\\sim x^2$，被积函数 $\\sim x^{\\frac2m-\\frac1n}$，指数 $>-1$，收敛。$x\\to1^-$ 时，对任意 $\\delta>0$，$|\\ln(1-x)|^{2/m}=o\\left((1-x)^{-\\delta}\\right)$，取 $\\delta<1$ 即收敛。所以对任何正整数 $m,n$ 都收敛，与取值无关，选 D。",
    "keyPoints": [
     "瑕积分比较判别法",
     "两个瑕点分开讨论"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数偏导数",
    "type": "choice",
    "question": "设函数 $z = z(x, y)$ 由方程 $F\\left(\\dfrac{y}{x}, \\dfrac{z}{x}\\right) = 0$ 确定，其中 $F$ 为可微函数，且 $F'_2 \\neq 0$，则 $x\\dfrac{\\partial z}{\\partial x} + y\\dfrac{\\partial z}{\\partial y} =$（　）",
    "options": [
     "A. $x$",
     "B. $z$",
     "C. $-x$",
     "D. $-z$"
    ],
    "correctAnswer": "B",
    "explanation": "记 $u=\\frac yx,v=\\frac zx$。$z_x=-\\frac{F_x}{F_z}=-\\frac{F'_1(-\\frac y{x^2})+F'_2(-\\frac z{x^2})}{F'_2\\cdot\\frac1x}=\\frac{yF'_1+zF'_2}{xF'_2}$，$z_y=-\\frac{F'_1\\cdot\\frac1x}{F'_2\\cdot\\frac1x}=-\\frac{F'_1}{F'_2}$。于是 $xz_x+yz_y=\\frac{yF'_1+zF'_2}{F'_2}-\\frac{yF'_1}{F'_2}=z$，选 B。",
    "keyPoints": [
     "隐函数求偏导公式",
     "齐次结构"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分的定义（和式极限）",
    "type": "choice",
    "question": "$\\lim_{n \\to \\infty} \\sum_{i=1}^n \\sum_{j=1}^n \\dfrac{n}{(n+i)(n^2 + j^2)} =$（　）",
    "options": [
     "A. $\\int_0^1 \\mathrm{d}x \\int_0^x \\dfrac{1}{(1+x)(1+y^2)} \\,\\mathrm{d}y$",
     "B. $\\int_0^1 \\mathrm{d}x \\int_0^x \\dfrac{1}{(1+x)(1+y)} \\,\\mathrm{d}y$",
     "C. $\\int_0^1 \\mathrm{d}x \\int_0^1 \\dfrac{1}{(1+x)(1+y)} \\,\\mathrm{d}y$",
     "D. $\\int_0^1 \\mathrm{d}x \\int_0^1 \\dfrac{1}{(1+x)(1+y^2)} \\,\\mathrm{d}y$"
    ],
    "correctAnswer": "D",
    "explanation": "原和式可分离：$\\sum_i\\frac{1}{n}\\cdot\\frac{1}{1+\\frac in}\\cdot\\sum_j\\frac1n\\cdot\\frac{1}{1+(\\frac jn)^2}$。两个因子分别趋于 $\\int_0^1\\frac{dx}{1+x}$ 与 $\\int_0^1\\frac{dy}{1+y^2}$，乘积即正方形 $[0,1]^2$ 上 $\\frac1{(1+x)(1+y^2)}$ 的二重积分，选 D。",
    "keyPoints": [
     "定积分定义",
     "二重和式化为二重积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的线性表示与秩",
    "type": "choice",
    "question": "设向量组 $\\text{I}: \\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\cdots, \\boldsymbol{\\alpha}_r$ 可由向量组 $\\text{II}: \\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2, \\cdots, \\boldsymbol{\\beta}_s$ 线性表示。下列命题正确的是（　）",
    "options": [
     "A. 若向量组 $\\text{I}$ 线性无关，则 $r \\leqslant s$",
     "B. 若向量组 $\\text{I}$ 线性相关，则 $r > s$",
     "C. 若向量组 $\\text{II}$ 线性无关，则 $r \\leqslant s$",
     "D. 若向量组 $\\text{II}$ 线性相关，则 $r > s$"
    ],
    "correctAnswer": "A",
    "explanation": "I 可由 II 线性表示，故 $r(\\text{I})\\le r(\\text{II})\\le s$。若 I 线性无关，$r(\\text{I})=r$，所以 $r\\le s$，A 正确。B、C、D 都可举反例（例如 I 只含一个零向量）。",
    "keyPoints": [
     "被表示组的秩不超过表示组的秩"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2010-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "实对称矩阵的相似对角化",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为4阶实对称矩阵，且 $\\boldsymbol{A}^2 + \\boldsymbol{A} = \\boldsymbol{O}$。若 $\\boldsymbol{A}$ 的秩为3，则 $\\boldsymbol{A}$ 相似于（　）",
    "options": [
     "A. $\\begin{pmatrix} 1 & & & \\\\ & 1 & & \\\\ & & 1 & \\\\ & & & 0 \\end{pmatrix}$",
     "B. $\\begin{pmatrix} 1 & & & \\\\ & 1 & & \\\\ & & -1 & \\\\ & & & 0 \\end{pmatrix}$",
     "C. $\\begin{pmatrix} 1 & & & \\\\ & -1 & & \\\\ & & -1 & \\\\ & & & 0 \\end{pmatrix}$",
     "D. $\\begin{pmatrix} -1 & & & \\\\ & -1 & & \\\\ & & -1 & \\\\ & & & 0 \\end{pmatrix}$"
    ],
    "correctAnswer": "D",
    "explanation": "若 $A\\alpha=\\lambda\\alpha$，则 $(\\lambda^2+\\lambda)\\alpha=0$，$\\lambda\\in\\{0,-1\\}$。实对称矩阵可相似对角化，秩 3 说明非零特征值 $-1$ 有 3 个，故 $A\\sim\\mathrm{diag}(-1,-1,-1,0)$，选 D。",
    "keyPoints": [
     "由矩阵方程确定特征值",
     "实对称矩阵可对角化，秩等于非零特征值个数"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2010-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶常系数线性齐次微分方程",
    "type": "blank",
    "question": "3阶常系数线性齐次微分方程 $y''' - 2y'' + y' - 2y = 0$ 的通解为 $y =$ ________.",
    "correctAnswer": "$y=C_1e^{2x}+C_2\\cos x+C_3\\sin x$",
    "explanation": "特征方程 $r^3-2r^2+r-2=(r-2)(r^2+1)=0$，根 $2,\\pm i$，故通解 $C_1e^{2x}+C_2\\cos x+C_3\\sin x$。",
    "keyPoints": [
     "特征方程因式分解"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲线的渐近线",
    "type": "blank",
    "question": "曲线 $y = \\dfrac{2x^3}{x^2 + 1}$ 的渐近线方程为 ________.",
    "correctAnswer": "$y=2x$",
    "explanation": "$\\frac{2x^3}{x^2+1}=2x-\\frac{2x}{x^2+1}$，$x\\to\\pm\\infty$ 时余项 $\\to0$，斜渐近线 $y=2x$；分母无零点，无铅直渐近线，也无水平渐近线。",
    "keyPoints": [
     "斜渐近线"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶导数",
    "type": "blank",
    "question": "函数 $y = \\ln(1 - 2x)$ 在 $x = 0$ 处的 $n$ 阶导数 $y^{(n)}(0) =$ ________.",
    "correctAnswer": "$-2^n(n-1)!$",
    "explanation": "$y'=\\frac{-2}{1-2x}$，$y^{(n)}=-2\\cdot(n-1)!\\,2^{n-1}(1-2x)^{-n}=-2^n(n-1)!(1-2x)^{-n}$，代入 $x=0$ 得 $-2^n(n-1)!$（$n=1$ 时为 $-2$，$n=2$ 时为 $-4$）。",
    "keyPoints": [
     "ln(1+u) 的 n 阶导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "极坐标曲线的弧长",
    "type": "blank",
    "question": "当 $0 \\leqslant \\theta \\leqslant \\pi$ 时，对数螺线 $r = e^{\\theta}$ 的弧长为 ________.",
    "correctAnswer": "$\\sqrt2(e^\\pi-1)$",
    "explanation": "$s=\\int_0^\\pi\\sqrt{r^2+r'^2}\\,d\\theta=\\int_0^\\pi\\sqrt2e^\\theta d\\theta=\\sqrt2(e^\\pi-1)$。",
    "keyPoints": [
     "极坐标弧长公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "相关变化率",
    "type": "blank",
    "question": "已知一个长方形的长 $l$ 以 $2\\,\\text{cm/s}$ 的速率增加，宽 $w$ 以 $3\\,\\text{cm/s}$ 的速率增加，则当 $l = 12\\,\\text{cm}, \\; w = 5\\,\\text{cm}$ 时，它的对角线增加的速率为 ________.",
    "correctAnswer": "$3\\ \\text{cm/s}$",
    "explanation": "对角线 $s=\\sqrt{l^2+w^2}$，$\\frac{ds}{dt}=\\frac{l\\,l'+w\\,w'}{\\sqrt{l^2+w^2}}$。代入 $l=12,w=5,l'=2,w'=3$：$\\frac{24+15}{13}=3$ cm/s。",
    "keyPoints": [
     "复合函数求导",
     "相关变化率"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "行列式与逆矩阵",
    "type": "blank",
    "question": "设 $\\boldsymbol{A}, \\boldsymbol{B}$ 为3阶矩阵，且 $|\\boldsymbol{A}| = 3, \\; |\\boldsymbol{B}| = 2, \\; |\\boldsymbol{A}^{-1} + \\boldsymbol{B}| = 2$，则 $|\\boldsymbol{A} + \\boldsymbol{B}^{-1}| =$ ________.",
    "correctAnswer": "$3$",
    "explanation": "$A(A^{-1}+B)B^{-1}=(E+AB)B^{-1}=B^{-1}+A$。取行列式：$|A+B^{-1}|=|A|\\cdot|A^{-1}+B|\\cdot|B|^{-1}=3\\cdot2\\cdot\\frac12=3$。",
    "keyPoints": [
     "矩阵恒等变形",
     "行列式乘法公式"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "线性代数"
    ],
    "answerNote": "luxiaolu-30 答案速查给出 2，wangziyu1234 解析与 fjh1997 PDF 均为 3；本人推导为 3（luxiaolu-30 该处应为笔误）。"
   },
   {
    "id": "m2-2010-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分函数的单调性与极值",
    "type": "analysis",
    "question": "求函数 $f(x) = \\int_1^{x^2} (x^2 - t) e^{-t^2} \\,\\mathrm{d}t$ 的单调区间与极值。",
    "correctAnswer": "单调减区间 $(-\\infty,-1)$、$(0,1)$，单调增区间 $(-1,0)$、$(1,+\\infty)$；极小值 $f(\\pm1)=0$，极大值 $f(0)=\\dfrac12(1-e^{-1})$",
    "explanation": "先把 $x^2$ 提到积分号外再求导，得到 $f'(x)=2x\\int_1^{x^2}e^{-t^2}dt$，由符号判断单调性与极值。",
    "steps": [
     "$f(x)=x^2\\int_1^{x^2}e^{-t^2}dt-\\int_1^{x^2}te^{-t^2}dt$。",
     "$f'(x)=2x\\int_1^{x^2}e^{-t^2}dt+x^2\\cdot e^{-x^4}\\cdot2x-x^2e^{-x^4}\\cdot2x=2x\\int_1^{x^2}e^{-t^2}dt$。",
     "驻点 $x=0,\\pm1$。当 $|x|>1$ 时积分为正，$|x|<1$ 时积分为负。故 $x<-1$ 时 $f'<0$；$-1<x<0$ 时 $f'>0$；$0<x<1$ 时 $f'<0$；$x>1$ 时 $f'>0$。",
     "单调减区间 $(-\\infty,-1)$、$(0,1)$；单调增区间 $(-1,0)$、$(1,+\\infty)$。",
     "极小值 $f(\\pm1)=\\int_1^1(\\cdots)dt=0$；极大值 $f(0)=\\int_1^0(-t)e^{-t^2}dt=\\int_0^1te^{-t^2}dt=\\dfrac12(1-e^{-1})$。"
    ],
    "keyPoints": [
     "被积函数含参变量时先拆开",
     "变限积分求导",
     "极值"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的比较与数列极限",
    "type": "analysis",
    "question": "（Ⅰ）比较 $\\int_0^1 |\\ln t|\\,[\\ln(1+t)]^n \\,\\mathrm{d}t$ 与 $\\int_0^1 t^n |\\ln t| \\,\\mathrm{d}t$（$n = 1, 2, \\cdots$）的大小，说明理由；\n\n（Ⅱ）记 $u_n = \\int_0^1 |\\ln t|\\,[\\ln(1+t)]^n \\,\\mathrm{d}t$（$n = 1, 2, \\cdots$），求极限 $\\lim_{n \\to \\infty} u_n$.",
    "correctAnswer": "（Ⅰ）$\\int_0^1|\\ln t|[\\ln(1+t)]^ndt\\le\\int_0^1t^n|\\ln t|dt$；（Ⅱ）$\\lim\\limits_{n\\to\\infty}u_n=0$",
    "explanation": "利用 $0\\le\\ln(1+t)\\le t$ 比较被积函数；再算出 $\\int_0^1t^n|\\ln t|dt=\\frac1{(n+1)^2}$，用夹逼准则。",
    "steps": [
     "（Ⅰ）当 $0\\le t\\le1$ 时 $0\\le\\ln(1+t)\\le t$，故 $|\\ln t|[\\ln(1+t)]^n\\le|\\ln t|\\,t^n$，由积分保号性，前一个积分不大于后一个（实际上严格小于，因为在 $(0,1)$ 内不等式严格成立且函数连续）。",
     "（Ⅱ）$\\int_0^1t^n|\\ln t|dt=-\\int_0^1t^n\\ln t\\,dt=-\\left[\\dfrac{t^{n+1}}{n+1}\\ln t\\right]_0^1+\\int_0^1\\dfrac{t^n}{n+1}dt=\\dfrac{1}{(n+1)^2}$。",
     "于是 $0\\le u_n\\le\\dfrac{1}{(n+1)^2}\\to0$，由夹逼准则 $\\lim\\limits_{n\\to\\infty}u_n=0$。"
    ],
    "keyPoints": [
     "不等式 ln(1+t)≤t",
     "定积分的保号性",
     "夹逼准则"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-17",
    "paperQuestionNumber": 17,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程二阶导数与可降阶微分方程",
    "type": "analysis",
    "question": "设函数 $y = f(x)$ 由参数方程 $\\begin{cases} x = 2t + t^2, \\\\ y = \\psi(t) \\end{cases}$（$t > -1$）所确定，其中 $\\psi(t)$ 具有2阶导数，且 $\\psi(1) = \\dfrac{5}{2}, \\; \\psi'(1) = 6$，已知 $\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = \\dfrac{3}{4(1+t)}$，求函数 $\\psi(t)$.",
    "correctAnswer": "$\\psi(t)=t^3+\\dfrac32t^2$（$t>-1$）",
    "explanation": "用参数方程二阶导数公式把条件化为关于 $\\psi$ 的二阶方程，令 $p=\\psi'$ 降阶后解出，再用初值定常数。",
    "steps": [
     "$\\dfrac{dx}{dt}=2(1+t)$，$\\dfrac{dy}{dx}=\\dfrac{\\psi'(t)}{2(1+t)}$。",
     "$\\dfrac{d^2y}{dx^2}=\\dfrac{1}{2(1+t)}\\cdot\\dfrac{\\psi''(t)(1+t)-\\psi'(t)}{2(1+t)^2}=\\dfrac{(1+t)\\psi''-\\psi'}{4(1+t)^3}$。",
     "由 $\\dfrac{(1+t)\\psi''-\\psi'}{4(1+t)^3}=\\dfrac{3}{4(1+t)}$ 得 $(1+t)\\psi''-\\psi'=3(1+t)^2$，即 $\\left(\\dfrac{\\psi'}{1+t}\\right)'=3$。",
     "积分：$\\dfrac{\\psi'}{1+t}=3t+C_1$；由 $\\psi'(1)=6$ 得 $3+C_1=3$，$C_1=0$，$\\psi'(t)=3t(1+t)=3t+3t^2$。",
     "$\\psi(t)=\\dfrac32t^2+t^3+C_2$，由 $\\psi(1)=\\dfrac52$ 得 $C_2=0$，故 $\\psi(t)=t^3+\\dfrac32t^2$。"
    ],
    "keyPoints": [
     "参数方程二阶导数公式",
     "一阶线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的应用（平面图形面积）",
    "type": "analysis",
    "question": "一个高为 $l$ 的柱体形贮油罐，底面是长轴为 $2a$、短轴为 $2b$ 的椭圆。现将贮油罐平放，当油罐中油面高度为 $\\dfrac{3}{2}b$ 时（如图），计算油的质量。（长度单位为 $\\text{m}$，质量单位为 $\\text{kg}$，油的密度为常量 $\\rho$，单位为 $\\text{kg/m}^3$。）\n\n【图】油罐横截面为长轴 $2a$（水平）、短轴 $2b$（竖直）的椭圆，阴影部分为油：油面是一条水平弦，油面到椭圆最低点的距离为 $\\frac32b$，到最高点的距离为 $\\frac b2$。",
    "correctAnswer": "油的质量 $m=\\rho\\,abl\\left(\\dfrac{2\\pi}{3}+\\dfrac{\\sqrt3}{4}\\right)$ kg",
    "explanation": "油的体积等于横截面中油所占面积乘以罐长 $l$。以椭圆中心为原点，油面为 $y=\\frac b2$，求椭圆在 $y\\le\\frac b2$ 部分的面积。",
    "steps": [
     "取椭圆 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$，油面为 $y=\\dfrac b2$，油所占截面 $S=\\int_{-b}^{b/2}\\dfrac{2a}{b}\\sqrt{b^2-y^2}\\,dy$。",
     "令 $y=b\\sin\\theta$：$S=2ab\\int_{-\\pi/2}^{\\pi/6}\\cos^2\\theta\\,d\\theta=ab\\left[\\theta+\\dfrac{\\sin2\\theta}{2}\\right]_{-\\pi/2}^{\\pi/6}=ab\\left(\\dfrac{2\\pi}{3}+\\dfrac{\\sqrt3}{4}\\right)$。",
     "（或：整个椭圆面积 $\\pi ab$ 减去上方弓形面积 $ab\\left(\\frac\\pi3-\\frac{\\sqrt3}{4}\\right)$。）",
     "油的体积 $V=Sl$，质量 $m=\\rho V=\\rho\\,abl\\left(\\dfrac{2\\pi}{3}+\\dfrac{\\sqrt3}{4}\\right)$。"
    ],
    "keyPoints": [
     "椭圆弓形面积",
     "三角换元"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2010-19",
    "paperQuestionNumber": 19,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数的变量代换",
    "type": "analysis",
    "question": "设函数 $u = f(x, y)$ 具有二阶连续偏导数，且满足等式 $4\\dfrac{\\partial^2 u}{\\partial x^2} + 12\\dfrac{\\partial^2 u}{\\partial x \\partial y} + 5\\dfrac{\\partial^2 u}{\\partial y^2} = 0$。确定 $a, b$ 的值，使等式在变换 $\\xi = x + ay, \\; \\eta = x + by$ 下化简为 $\\dfrac{\\partial^2 u}{\\partial \\xi \\partial \\eta} = 0$。",
    "correctAnswer": "$a=-2,\\ b=-\\dfrac25$（或 $a=-\\dfrac25,\\ b=-2$）",
    "explanation": "用链式法则把 $u_{xx},u_{xy},u_{yy}$ 用 $u_{\\xi\\xi},u_{\\xi\\eta},u_{\\eta\\eta}$ 表示，代入后令 $u_{\\xi\\xi},u_{\\eta\\eta}$ 的系数为 0、$u_{\\xi\\eta}$ 的系数非 0。",
    "steps": [
     "$u_x=u_\\xi+u_\\eta$，$u_y=au_\\xi+bu_\\eta$；$u_{xx}=u_{\\xi\\xi}+2u_{\\xi\\eta}+u_{\\eta\\eta}$，$u_{xy}=au_{\\xi\\xi}+(a+b)u_{\\xi\\eta}+bu_{\\eta\\eta}$，$u_{yy}=a^2u_{\\xi\\xi}+2abu_{\\xi\\eta}+b^2u_{\\eta\\eta}$。",
     "代入得 $(5a^2+12a+4)u_{\\xi\\xi}+[10ab+12(a+b)+8]u_{\\xi\\eta}+(5b^2+12b+4)u_{\\eta\\eta}=0$。",
     "要化为 $u_{\\xi\\eta}=0$，需 $5a^2+12a+4=0$，$5b^2+12b+4=0$，且 $10ab+12(a+b)+8\\ne0$。方程 $5t^2+12t+4=0$ 的根为 $t=-2,-\\frac25$。",
     "若 $a=b$，则 $u_{\\xi\\eta}$ 的系数为 $10a^2+24a+8=2(5a^2+12a+4)=0$，不符合；故 $a\\ne b$。取 $a=-2,b=-\\frac25$：系数 $10\\cdot\\frac45+12\\cdot(-\\frac{12}{5})+8=-\\frac{64}{5}\\ne0$，符合。",
     "所以 $a=-2,b=-\\frac25$，或 $a=-\\frac25,b=-2$。"
    ],
    "keyPoints": [
     "链式法则求二阶偏导",
     "变量代换化简偏微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-20",
    "paperQuestionNumber": 20,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标化直角坐标）",
    "type": "analysis",
    "question": "计算二重积分 $I = \\iint_D r^2 \\sin \\theta \\sqrt{1 - r^2 \\cos 2\\theta} \\,\\mathrm{d}r\\,\\mathrm{d}\\theta$，其中 $D = \\left\\{(r, \\theta) \\mid 0 \\leqslant r \\leqslant \\sec \\theta, \\; 0 \\leqslant \\theta \\leqslant \\dfrac{\\pi}{4}\\right\\}$。",
    "correctAnswer": "$I=\\dfrac13-\\dfrac{\\pi}{16}$",
    "explanation": "注意 $r\\,dr\\,d\\theta=dx\\,dy$，$r\\sin\\theta=y$，$r^2\\cos2\\theta=x^2-y^2$，把积分化回直角坐标；区域 $0\\le r\\le\\sec\\theta,0\\le\\theta\\le\\frac\\pi4$ 即三角形 $0\\le y\\le x\\le1$。",
    "steps": [
     "$I=\\iint_D y\\sqrt{1-x^2+y^2}\\;r\\,dr\\,d\\theta=\\iint_{D'}y\\sqrt{1-x^2+y^2}\\,dx\\,dy$，$D'=\\{0\\le x\\le1,\\ 0\\le y\\le x\\}$。",
     "$\\int_0^xy\\sqrt{1-x^2+y^2}\\,dy=\\dfrac13\\left[(1-x^2+y^2)^{3/2}\\right]_0^x=\\dfrac13\\left[1-(1-x^2)^{3/2}\\right]$。",
     "$I=\\dfrac13\\int_0^1\\left[1-(1-x^2)^{3/2}\\right]dx=\\dfrac13-\\dfrac13\\int_0^1(1-x^2)^{3/2}dx$。",
     "令 $x=\\sin t$：$\\int_0^1(1-x^2)^{3/2}dx=\\int_0^{\\pi/2}\\cos^4t\\,dt=\\dfrac34\\cdot\\dfrac12\\cdot\\dfrac\\pi2=\\dfrac{3\\pi}{16}$。",
     "所以 $I=\\dfrac13-\\dfrac{\\pi}{16}$。"
    ],
    "keyPoints": [
     "极坐标与直角坐标互化",
     "三角换元求定积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-21",
    "paperQuestionNumber": 21,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "拉格朗日中值定理（证明）",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在闭区间 $[0, 1]$ 上连续，在开区间 $(0, 1)$ 内可导，且 $f(0) = 0, \\; f(1) = \\dfrac{1}{3}$。\n\n证明：存在 $\\xi \\in \\left(0, \\dfrac{1}{2}\\right)$、$\\eta \\in \\left(\\dfrac{1}{2}, 1\\right)$，使得 $f'(\\xi) + f'(\\eta) = \\xi^2 + \\eta^2$。",
    "correctAnswer": "证明题：令 $F(x)=f(x)-\\dfrac{x^3}{3}$，在 $[0,\\frac12]$、$[\\frac12,1]$ 上分别用拉格朗日中值定理",
    "explanation": "目标式等价于 $[f'(\\xi)-\\xi^2]+[f'(\\eta)-\\eta^2]=0$，因此构造 $F(x)=f(x)-\\frac{x^3}{3}$，它满足 $F(0)=F(1)=0$；在两个半区间上各用一次中值定理。",
    "steps": [
     "令 $F(x)=f(x)-\\dfrac13x^3$，则 $F$ 在 $[0,1]$ 上连续、$(0,1)$ 内可导，$F(0)=0$，$F(1)=\\dfrac13-\\dfrac13=0$。",
     "在 $\\left[0,\\frac12\\right]$ 上：存在 $\\xi\\in\\left(0,\\frac12\\right)$ 使 $F\\left(\\frac12\\right)-F(0)=\\dfrac12F'(\\xi)$。",
     "在 $\\left[\\frac12,1\\right]$ 上：存在 $\\eta\\in\\left(\\frac12,1\\right)$ 使 $F(1)-F\\left(\\frac12\\right)=\\dfrac12F'(\\eta)$。",
     "两式相加：$0=F(1)-F(0)=\\dfrac12[F'(\\xi)+F'(\\eta)]$，即 $f'(\\xi)-\\xi^2+f'(\\eta)-\\eta^2=0$，所以 $f'(\\xi)+f'(\\eta)=\\xi^2+\\eta^2$。"
    ],
    "keyPoints": [
     "构造辅助函数",
     "分段使用拉格朗日中值定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2010-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "含参非齐次线性方程组",
    "type": "analysis",
    "question": "设 $\\boldsymbol{A} = \\begin{pmatrix} \\lambda & 1 & 1 \\\\ 0 & \\lambda - 1 & 0 \\\\ 1 & 1 & \\lambda \\end{pmatrix}, \\; \\boldsymbol{b} = \\begin{pmatrix} a \\\\ 1 \\\\ 1 \\end{pmatrix}$。已知线性方程组 $\\boldsymbol{Ax} = \\boldsymbol{b}$ 存在两个不同的解。\n\n（Ⅰ）求 $\\lambda, a$;\n\n（Ⅱ）求方程组 $\\boldsymbol{Ax} = \\boldsymbol{b}$ 的通解。",
    "correctAnswer": "（Ⅰ）$\\lambda=-1,\\ a=-2$；（Ⅱ）通解 $x=\\left(\\dfrac32,-\\dfrac12,0\\right)^T+k(1,0,1)^T$，$k$ 为任意常数",
    "explanation": "有两个不同的解说明有无穷多解，故 $|A|=0$ 且 $r(A)=r(A,b)<3$。由 $|A|=(\\lambda-1)^2(\\lambda+1)$ 讨论 $\\lambda$，再定 $a$。",
    "steps": [
     "$|A|=\\begin{vmatrix}\\lambda&1&1\\\\0&\\lambda-1&0\\\\1&1&\\lambda\\end{vmatrix}=(\\lambda-1)(\\lambda^2-1)=(\\lambda-1)^2(\\lambda+1)$，须 $|A|=0$，$\\lambda=1$ 或 $-1$。",
     "$\\lambda=1$ 时，第二个方程为 $0=1$，无解，舍去。",
     "$\\lambda=-1$ 时，$(A\\mid b)=\\begin{pmatrix}-1&1&1&a\\\\0&-2&0&1\\\\1&1&-1&1\\end{pmatrix}\\to\\begin{pmatrix}1&-1&-1&-a\\\\0&-2&0&1\\\\0&0&0&a+2\\end{pmatrix}$，须 $a=-2$，此时 $r(A)=r(A,b)=2<3$。",
     "（Ⅱ）$\\lambda=-1,a=-2$ 时：$x_2=-\\frac12$，$x_1-x_3=x_2+2=\\frac32$。令 $x_3=k$：$x=\\left(\\frac32,-\\frac12,0\\right)^T+k(1,0,1)^T$。"
    ],
    "keyPoints": [
     "有两个不同解等价于有无穷多解",
     "r(A)=r(A,b)<n",
     "含参行列式"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2010-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "实对称矩阵的正交相似对角化",
    "type": "analysis",
    "question": "设 $\\boldsymbol{A} = \\begin{pmatrix} 0 & -1 & 4 \\\\ -1 & 3 & a \\\\ 4 & a & 0 \\end{pmatrix}$，正交矩阵 $\\boldsymbol{Q}$ 使 $\\boldsymbol{Q}^T\\boldsymbol{AQ}$ 为对角矩阵，若 $\\boldsymbol{Q}$ 的第1列为 $\\dfrac{1}{\\sqrt{6}}(1, 2, 1)^T$，求 $a, \\boldsymbol{Q}$.",
    "correctAnswer": "$a=-1$；$Q=\\begin{pmatrix}\\frac1{\\sqrt6}&\\frac1{\\sqrt3}&-\\frac1{\\sqrt2}\\\\\\frac2{\\sqrt6}&-\\frac1{\\sqrt3}&0\\\\\\frac1{\\sqrt6}&\\frac1{\\sqrt3}&\\frac1{\\sqrt2}\\end{pmatrix}$，$Q^TAQ=\\mathrm{diag}(2,5,-4)$",
    "explanation": "$Q$ 的第 1 列是 $A$ 的特征向量，由 $A(1,2,1)^T=\\lambda(1,2,1)^T$ 解出 $a$ 与 $\\lambda$；再求其余特征值和特征向量并单位化。",
    "steps": [
     "$A\\begin{pmatrix}1\\\\2\\\\1\\end{pmatrix}=\\begin{pmatrix}2\\\\5+a\\\\4+2a\\end{pmatrix}=\\lambda\\begin{pmatrix}1\\\\2\\\\1\\end{pmatrix}$，得 $\\lambda_1=2$，$5+a=4$，$a=-1$（第三式 $4+2a=2$ 也成立）。",
     "$a=-1$ 时 $|\\lambda E-A|=(\\lambda-2)(\\lambda-5)(\\lambda+4)$，特征值 $2,5,-4$。",
     "$\\lambda=5$：解 $(5E-A)x=0$ 得 $(1,-1,1)^T$；$\\lambda=-4$：解 $(-4E-A)x=0$ 得 $(-1,0,1)^T$。三个特征向量两两正交。",
     "单位化：$\\frac1{\\sqrt6}(1,2,1)^T$，$\\frac1{\\sqrt3}(1,-1,1)^T$，$\\frac1{\\sqrt2}(-1,0,1)^T$，组成 $Q$，则 $Q^TAQ=\\mathrm{diag}(2,5,-4)$。"
    ],
    "keyPoints": [
     "正交矩阵的列是单位正交特征向量",
     "由特征向量定参数",
     "不同特征值的特征向量正交"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2009",
  "year": 2009,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2009 全国统考",
  "title": "2009 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2009 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2009年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2009年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2009/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2009/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2009年考研数学二试题及答案解析.pdf",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2009.6.1.png",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2009.6.2.png"
  ],
  "questions": [
   {
    "id": "m2-2009-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "间断点的分类",
    "type": "choice",
    "question": "函数 $f(x) = \\dfrac{x - x^3}{\\sin \\pi x}$ 的可去间断点的个数为（　）",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 无穷多个"
    ],
    "correctAnswer": "C",
    "explanation": "$\\sin\\pi x=0$ 的点 $x=k$（$k\\in\\mathbb Z$）都是间断点。分子 $x-x^3=x(1-x)(1+x)$ 只在 $0,\\pm1$ 为零，在这三点 $\\frac{0}{0}$ 型极限存在（如 $x\\to0$ 时比值 $\\to\\frac1\\pi$，$x\\to1$ 时 $\\frac{-2(x-1)}{-\\pi(x-1)}\\to\\frac2\\pi$），为可去间断点；其余整数点为无穷间断点。共 3 个，选 C。",
    "keyPoints": [
     "可去间断点",
     "分子分母同时为零"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较",
    "type": "choice",
    "question": "当 $x \\to 0$ 时，$f(x) = x - \\sin ax$ 与 $g(x) = x^2 \\ln(1 - bx)$ 是等价无穷小量，则（　）",
    "options": [
     "A. $a = 1, \\; b = -\\dfrac{1}{6}$",
     "B. $a = 1, \\; b = \\dfrac{1}{6}$",
     "C. $a = -1, \\; b = -\\dfrac{1}{6}$",
     "D. $a = -1, \\; b = \\dfrac{1}{6}$"
    ],
    "correctAnswer": "A",
    "explanation": "$g(x)=x^2\\ln(1-bx)\\sim-bx^3$。$f(x)=x-\\sin ax=(1-a)x+\\frac{a^3}{6}x^3+o(x^3)$，要与三阶无穷小等价须 $a=1$，此时 $f\\sim\\frac{x^3}{6}$。由 $\\frac16=-b$ 得 $b=-\\frac16$，选 A。",
    "keyPoints": [
     "泰勒展开",
     "等价无穷小确定参数"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元函数的极值",
    "type": "choice",
    "question": "设函数 $z = f(x, y)$ 的全微分为 $\\mathrm{d}z = x\\,\\mathrm{d}x + y\\,\\mathrm{d}y$，则点 $(0, 0)$（　）",
    "options": [
     "A. 不是 $f(x, y)$ 的连续点",
     "B. 不是 $f(x, y)$ 的极值点",
     "C. 是 $f(x, y)$ 的极大值点",
     "D. 是 $f(x, y)$ 的极小值点"
    ],
    "correctAnswer": "D",
    "explanation": "由 $dz=x\\,dx+y\\,dy=d\\left(\\frac{x^2+y^2}{2}\\right)$ 得 $f(x,y)=\\frac{x^2+y^2}{2}+C$，在 $(0,0)$ 处取得最小值，即极小值点，选 D。",
    "keyPoints": [
     "由全微分还原函数",
     "极值判定"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分交换积分次序",
    "type": "choice",
    "question": "设函数 $f(x, y)$ 连续，则 $\\int_1^2 \\mathrm{d}x \\int_x^2 f(x, y) \\,\\mathrm{d}y + \\int_1^2 \\mathrm{d}y \\int_y^{4-y} f(x, y) \\,\\mathrm{d}x =$（　）",
    "options": [
     "A. $\\int_1^2 \\mathrm{d}x \\int_1^{4-x} f(x, y) \\,\\mathrm{d}y$",
     "B. $\\int_1^2 \\mathrm{d}x \\int_x^{4-x} f(x, y) \\,\\mathrm{d}y$",
     "C. $\\int_1^2 \\mathrm{d}y \\int_1^{4-y} f(x, y) \\,\\mathrm{d}x$",
     "D. $\\int_1^2 \\mathrm{d}y \\int_y^{2} f(x, y) \\,\\mathrm{d}x$"
    ],
    "correctAnswer": "C",
    "explanation": "第一项区域 $\\{1\\le x\\le2,\\ x\\le y\\le2\\}$ 改写为 $\\{1\\le y\\le2,\\ 1\\le x\\le y\\}$；第二项区域 $\\{1\\le y\\le2,\\ y\\le x\\le4-y\\}$。两区域在 $x=y$ 处拼接，合并为 $\\{1\\le y\\le2,\\ 1\\le x\\le4-y\\}$，选 C。",
    "keyPoints": [
     "画出积分区域",
     "区域合并"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲率圆与函数性态",
    "type": "choice",
    "question": "若 $f''(x)$ 不变号，且曲线 $y = f(x)$ 在点 $(1, 1)$ 处的曲率圆为 $x^2 + y^2 = 2$，则函数 $f(x)$ 在区间 $(1, 2)$ 内（　）",
    "options": [
     "A. 有极值点，无零点",
     "B. 无极值点，有零点",
     "C. 有极值点，有零点",
     "D. 无极值点，无零点"
    ],
    "correctAnswer": "B",
    "explanation": "曲率圆与曲线在 $(1,1)$ 处有相同的切线和二阶导数。对圆 $y=\\sqrt{2-x^2}$，$y'(1)=-1$，$y''(1)=-2$，所以 $f'(1)=-1$，$f''(1)=-2$；$f''$ 不变号故 $f''<0$。于是 $f'$ 单调减，在 $(1,2)$ 内 $f'<-1<0$，无极值点。又曲线在切线下方：$f(2)<1+(-1)(2-1)=0$，而 $f(1)=1>0$，由零点定理在 $(1,2)$ 内有零点。选 B。",
    "keyPoints": [
     "曲率圆与曲线有相同的一阶二阶导数",
     "凹凸性",
     "零点定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分函数的性质",
    "type": "choice",
    "question": "设函数 $y = f(x)$ 在区间 $[-1, 3]$ 上的图形如图所示，则函数 $F(x) = \\int_0^x f(t) \\,\\mathrm{d}t$ 的图形为（　）\n\n【图】$y=f(x)$ 在 $[-1,3]$ 上的图形：在 $[-1,0)$ 上 $f\\equiv1$（水平线段，$x=0$ 处为空心点）；在 $[0,2)$ 上是一条连续上升的曲线，从 $(0,-1)$ 经过 $(1,0)$ 上升到 $(2,2)$（$f(2)=2$）；在 $(2,3]$ 上 $f\\equiv0$（$x=2$ 处在 $x$ 轴上为空心点）。",
    "options": [
     "A. 【图】$F(-1)=1$，$F$ 在 $[-1,0]$ 上为下降线段，$(0,1)$ 内下降到最低点后在 $(1,2)$ 内上升，在 $[2,3]$ 上为水平线段（连续）",
     "B. 【图】$F(-1)=-1$，在 $[-1,0]$ 上为上升线段到原点，$(0,1)$ 内下降、$(1,2)$ 内上升，在 $x=2$ 处跳回 $x$ 轴（$F$ 在 $x=2$ 处不连续），$[2,3]$ 上 $F=0$",
     "C. 【图】$F(-1)=0$，在 $[-1,0]$ 上为上升线段到 $F(0)=1$，$(0,1)$ 内下降、$(1,2)$ 内上升，在 $[2,3]$ 上为水平线段",
     "D. 【图】$F(-1)=-1$，在 $[-1,0]$ 上为上升线段到原点，$(0,1)$ 内下降到最低点、$(1,2)$ 内上升，在 $[2,3]$ 上为水平线段（连续）"
    ],
    "correctAnswer": "D",
    "explanation": "$F(0)=0$，排除 C；$F$ 是变上限积分，在 $[-1,3]$ 上连续，排除 B（在 $x=2$ 处跳跃）。在 $[-1,0]$ 上 $f=1$，$F(x)=x$，$F(-1)=-1<0$，排除 A。再核对 D：$(0,1)$ 内 $f<0$ 使 $F$ 减，$(1,2)$ 内 $f>0$ 使 $F$ 增，$(2,3]$ 上 $f=0$ 使 $F$ 为常数，选 D。",
    "keyPoints": [
     "变上限积分的连续性",
     "F'=f 决定单调性",
     "分段积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2009-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "伴随矩阵与分块矩阵",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}, \\boldsymbol{B}$ 均为2阶方阵，$\\boldsymbol{A}^*, \\boldsymbol{B}^*$ 分别为 $\\boldsymbol{A}, \\boldsymbol{B}$ 的伴随矩阵。若 $|\\boldsymbol{A}| = 2, \\; |\\boldsymbol{B}| = 3$，则分块矩阵 $\\begin{pmatrix} \\boldsymbol{O} & \\boldsymbol{A} \\\\ \\boldsymbol{B} & \\boldsymbol{O} \\end{pmatrix}$ 的伴随矩阵为（　）",
    "options": [
     "A. $\\begin{pmatrix} \\boldsymbol{O} & 3\\boldsymbol{B}^* \\\\ 2\\boldsymbol{A}^* & \\boldsymbol{O} \\end{pmatrix}$",
     "B. $\\begin{pmatrix} \\boldsymbol{O} & 2\\boldsymbol{B}^* \\\\ 3\\boldsymbol{A}^* & \\boldsymbol{O} \\end{pmatrix}$",
     "C. $\\begin{pmatrix} \\boldsymbol{O} & 3\\boldsymbol{A}^* \\\\ 2\\boldsymbol{B}^* & \\boldsymbol{O} \\end{pmatrix}$",
     "D. $\\begin{pmatrix} \\boldsymbol{O} & 2\\boldsymbol{A}^* \\\\ 3\\boldsymbol{B}^* & \\boldsymbol{O} \\end{pmatrix}$"
    ],
    "correctAnswer": "B",
    "explanation": "记 $C=\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}$，$|C|=(-1)^{2\\times2}|A||B|=6$，$C^{-1}=\\begin{pmatrix}O&B^{-1}\\\\A^{-1}&O\\end{pmatrix}$。于是 $C^*=6C^{-1}=\\begin{pmatrix}O&6\\cdot\\frac{B^*}{3}\\\\6\\cdot\\frac{A^*}{2}&O\\end{pmatrix}=\\begin{pmatrix}O&2B^*\\\\3A^*&O\\end{pmatrix}$，选 B。",
    "keyPoints": [
     "C^*=|C|C^{-1}",
     "分块矩阵求逆",
     "A^{-1}=A^*/|A|"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2009-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的合同变换",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}, \\boldsymbol{P}$ 均为3阶矩阵，$\\boldsymbol{P}^T$ 为 $\\boldsymbol{P}$ 的转置矩阵，且 $\\boldsymbol{P}^T\\boldsymbol{AP} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$。若 $\\boldsymbol{P} = (\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$，$\\boldsymbol{Q} = (\\boldsymbol{\\alpha}_1 + \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$，则 $\\boldsymbol{Q}^T\\boldsymbol{AQ}$ 为（　）",
    "options": [
     "A. $\\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$",
     "B. $\\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$",
     "C. $\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$",
     "D. $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$"
    ],
    "correctAnswer": "A",
    "explanation": "$Q=P\\begin{pmatrix}1&0&0\\\\1&1&0\\\\0&0&1\\end{pmatrix}=PE$，故 $Q^TAQ=E^T(P^TAP)E=E^T\\,\\mathrm{diag}(1,1,2)\\,E$。计算得 $\\begin{pmatrix}2&1&0\\\\1&1&0\\\\0&0&2\\end{pmatrix}$，选 A。",
    "keyPoints": [
     "列变换用右乘初等矩阵表示",
     "Q^TAQ 的计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2009-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程求导与切线",
    "type": "blank",
    "question": "曲线 $\\begin{cases} x = \\int_0^{1-t} e^{-u^2} \\,\\mathrm{d}u, \\\\ y = t^2 \\ln(2 - t^2) \\end{cases}$ 在点 $(0, 0)$ 处的切线方程为 ________.",
    "correctAnswer": "$y=2x$",
    "explanation": "点 $(0,0)$ 对应 $t=1$（$x=0$ 要求 $1-t=0$）。$\\frac{dx}{dt}=-e^{-(1-t)^2}$，在 $t=1$ 为 $-1$；$\\frac{dy}{dt}=2t\\ln(2-t^2)-\\frac{2t^3}{2-t^2}$，在 $t=1$ 为 $-2$。切线斜率 $2$，切线 $y=2x$。",
    "keyPoints": [
     "参数方程求导",
     "变限积分求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "反常积分",
    "type": "blank",
    "question": "已知 $\\int_{-\\infty}^{+\\infty} e^{k|x|} \\,\\mathrm{d}x = 1$，则 $k =$ ________.",
    "correctAnswer": "$-2$",
    "explanation": "被积函数为偶函数，积分收敛须 $k<0$，此时 $\\int_{-\\infty}^{+\\infty}e^{k|x|}dx=2\\int_0^{+\\infty}e^{kx}dx=-\\frac2k=1$，得 $k=-2$。",
    "keyPoints": [
     "偶函数积分",
     "反常积分收敛条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分与数列极限",
    "type": "blank",
    "question": "$\\lim_{n \\to \\infty} \\int_0^1 e^{-x} \\sin nx \\,\\mathrm{d}x =$ ________.",
    "correctAnswer": "$0$",
    "explanation": "分部积分：$\\int_0^1e^{-x}\\sin nx\\,dx=\\left[-\\frac{e^{-x}\\cos nx}{n}\\right]_0^1-\\frac1n\\int_0^1e^{-x}\\cos nx\\,dx$，右端各项绝对值都不超过 $\\frac{C}{n}$，故极限为 0。",
    "keyPoints": [
     "分部积分",
     "有界量乘无穷小"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数的二阶导数",
    "type": "blank",
    "question": "设 $y = y(x)$ 是由方程 $xy + e^y = x + 1$ 确定的隐函数，则 $\\left. \\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} \\right|_{x=0} =$ ________.",
    "correctAnswer": "$-3$",
    "explanation": "$x=0$ 时 $e^y=1$，$y=0$。求导：$y+xy'+e^yy'=1$，代入得 $y'(0)=1$。再求导：$2y'+xy''+e^yy'^2+e^yy''=0$，代入 $x=0,y=0,y'=1$：$2+1+y''(0)=0$，$y''(0)=-3$。",
    "keyPoints": [
     "隐函数求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数的最值",
    "type": "blank",
    "question": "函数 $y = x^{2x}$ 在区间 $(0, 1]$ 上的最小值为 ________.",
    "correctAnswer": "$e^{-\\frac{2}{e}}$",
    "explanation": "$y=e^{2x\\ln x}$，$y'=2(\\ln x+1)x^{2x}$，在 $(0,\\frac1e)$ 上为负、$(\\frac1e,1]$ 上为正，最小值在 $x=\\frac1e$ 处：$y=e^{2\\cdot\\frac1e\\cdot(-1)}=e^{-2/e}$。",
    "keyPoints": [
     "幂指函数求导",
     "最值"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "相似矩阵与秩一矩阵",
    "type": "blank",
    "question": "设 $\\boldsymbol{\\alpha}, \\boldsymbol{\\beta}$ 为3维列向量，$\\boldsymbol{\\beta}^T$ 为 $\\boldsymbol{\\beta}$ 的转置。若矩阵 $\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^T$ 相似于 $\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$，则 $\\boldsymbol{\\beta}^T\\boldsymbol{\\alpha} =$ ________.",
    "correctAnswer": "$2$",
    "explanation": "相似矩阵迹相等，$\\mathrm{tr}(\\alpha\\beta^T)=2$。而 $\\mathrm{tr}(\\alpha\\beta^T)=\\sum a_ib_i=\\beta^T\\alpha$，所以 $\\beta^T\\alpha=2$。",
    "keyPoints": [
     "相似矩阵迹相同",
     "tr(αβ^T)=β^Tα"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2009-15",
    "paperQuestionNumber": 15,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（等价无穷小与泰勒公式）",
    "type": "analysis",
    "question": "求极限 $\\lim_{x \\to 0} \\dfrac{(1 - \\cos x)[x - \\ln(1 + \\tan x)]}{\\sin^4 x}$.",
    "correctAnswer": "$\\dfrac14$",
    "explanation": "先用等价代换处理 $1-\\cos x$ 与 $\\sin^4x$，剩下的 $x-\\ln(1+\\tan x)$ 用泰勒展开或洛必达法则。",
    "steps": [
     "$1-\\cos x\\sim\\dfrac{x^2}{2}$，$\\sin^4x\\sim x^4$，原式 $=\\lim\\limits_{x\\to0}\\dfrac{x-\\ln(1+\\tan x)}{2x^2}$。",
     "$\\tan x=x+O(x^3)$，$\\ln(1+\\tan x)=\\tan x-\\dfrac{\\tan^2x}{2}+O(x^3)=x-\\dfrac{x^2}{2}+O(x^3)$。",
     "故 $x-\\ln(1+\\tan x)=\\dfrac{x^2}{2}+O(x^3)$，原式 $=\\dfrac{1/2}{2}=\\dfrac14$。"
    ],
    "keyPoints": [
     "等价无穷小",
     "泰勒展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "不定积分（换元与分部积分）",
    "type": "analysis",
    "question": "计算不定积分 $\\int \\ln\\left(1 + \\sqrt{\\dfrac{1+x}{x}}\\right)\\mathrm{d}x$（$x > 0$）.",
    "correctAnswer": "$x\\ln\\left(1+\\sqrt{\\dfrac{1+x}{x}}\\right)+\\dfrac12\\ln\\left(\\sqrt{1+x}+\\sqrt x\\right)-\\dfrac12\\sqrt{x(1+x)}+\\dfrac x2+C$（各版本可相差常数）",
    "explanation": "先分部积分把对数求导去掉，剩下的积分含根式，再用 $t=\\sqrt{\\frac{1+x}{x}}$ 或直接对 $\\sqrt x,\\sqrt{1+x}$ 处理。下面给出一种直接的做法。",
    "steps": [
     "分部积分：$\\int\\ln\\left(1+\\sqrt{\\tfrac{1+x}{x}}\\right)dx=x\\ln\\left(1+\\sqrt{\\tfrac{1+x}{x}}\\right)-\\int x\\,d\\ln\\left(1+\\sqrt{\\tfrac{1+x}{x}}\\right)$。",
     "记 $s=\\sqrt{\\frac{1+x}{x}}$，$\\frac{ds}{dx}=\\frac{1}{2s}\\cdot\\left(-\\frac1{x^2}\\right)$，所以 $x\\,d\\ln(1+s)=\\dfrac{x}{1+s}\\cdot\\dfrac{-1}{2sx^2}dx=-\\dfrac{dx}{2x s(1+s)}$。",
     "$xs=\\sqrt{x(1+x)}$，$xs^2=1+x$，故 $\\dfrac{1}{2xs(1+s)}=\\dfrac{1}{2(\\sqrt{x(1+x)}+1+x)}=\\dfrac{1}{2\\sqrt{1+x}(\\sqrt x+\\sqrt{1+x})}=\\dfrac{\\sqrt{1+x}-\\sqrt x}{2\\sqrt{1+x}}=\\dfrac12-\\dfrac12\\sqrt{\\dfrac{x}{1+x}}$。",
     "于是要求 $\\int\\left(\\dfrac12-\\dfrac12\\sqrt{\\dfrac{x}{1+x}}\\right)dx=\\dfrac x2-\\dfrac12\\int\\sqrt{\\dfrac{x}{1+x}}dx$。（求导即可验证）$\\int\\sqrt{\\dfrac{x}{1+x}}dx=\\sqrt{x(1+x)}-\\ln(\\sqrt x+\\sqrt{1+x})+C$。",
     "合并得原式 $=x\\ln\\left(1+\\sqrt{\\tfrac{1+x}{x}}\\right)+\\dfrac x2-\\dfrac12\\sqrt{x(1+x)}+\\dfrac12\\ln(\\sqrt x+\\sqrt{1+x})+C$。可对结果求导验证（已数值验证导数与被积函数一致）。"
    ],
    "keyPoints": [
     "根式换元",
     "分部积分",
     "有理函数积分"
    ],
    "difficulty": "困难",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数的全微分与二阶偏导",
    "type": "analysis",
    "question": "设 $z = f(x+y, \\, x-y, \\, xy)$，其中 $f$ 具有二阶连续偏导数，求 $\\mathrm{d}z$ 与 $\\dfrac{\\partial^2 z}{\\partial x \\partial y}$.",
    "correctAnswer": "$dz=(f'_1+f'_2+yf'_3)dx+(f'_1-f'_2+xf'_3)dy$；$\\dfrac{\\partial^2z}{\\partial x\\partial y}=f'_3+f''_{11}-f''_{22}+xyf''_{33}+(x+y)f''_{13}+(x-y)f''_{23}$",
    "explanation": "按链式法则先求 $z_x,z_y$ 得全微分，再对 $z_x$ 关于 $y$ 求导，注意 $f'_i$ 仍是三个中间变量的函数。",
    "steps": [
     "$z_x=f'_1+f'_2+yf'_3$，$z_y=f'_1-f'_2+xf'_3$，故 $dz=(f'_1+f'_2+yf'_3)dx+(f'_1-f'_2+xf'_3)dy$。",
     "$\\dfrac{\\partial}{\\partial y}f'_i=f''_{i1}-f''_{i2}+xf''_{i3}$（$i=1,2,3$）。",
     "$z_{xy}=(f''_{11}-f''_{12}+xf''_{13})+(f''_{21}-f''_{22}+xf''_{23})+f'_3+y(f''_{31}-f''_{32}+xf''_{33})$。",
     "利用 $f''_{ij}=f''_{ji}$ 合并：$z_{xy}=f'_3+f''_{11}-f''_{22}+xyf''_{33}+(x+y)f''_{13}+(x-y)f''_{23}$。"
    ],
    "keyPoints": [
     "链式法则",
     "二阶混合偏导",
     "f 二阶连续时混合偏导相等"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "可降阶微分方程与旋转体体积",
    "type": "analysis",
    "question": "设非负函数 $y = y(x) \\; (x \\geqslant 0)$ 满足微分方程 $xy'' - y' + 2 = 0$。当曲线 $y = y(x)$ 过原点时，其与直线 $x = 1$ 及 $y = 0$ 围成平面区域 $D$ 的面积为2，求 $D$ 绕 $y$ 轴旋转所得旋转体的体积。",
    "correctAnswer": "$y=2x+3x^2$，旋转体体积 $V=\\dfrac{17\\pi}{6}$",
    "explanation": "方程不含 $y$，令 $p=y'$ 化为一阶线性方程；过原点与面积为 2 两个条件定出常数，再用柱壳法求绕 $y$ 轴的体积。",
    "steps": [
     "令 $p=y'$：$xp'-p+2=0$，即 $\\left(\\dfrac px\\right)'=-\\dfrac{2}{x^2}$，积分得 $\\dfrac px=\\dfrac2x+C_1$，$y'=2+C_1x$。",
     "$y=2x+\\dfrac{C_1}{2}x^2+C_2$，过原点得 $C_2=0$。",
     "面积 $\\int_0^1\\left(2x+\\frac{C_1}2x^2\\right)dx=1+\\dfrac{C_1}{6}=2$，得 $C_1=6$，$y=2x+3x^2$（在 $[0,1]$ 上非负，符合题意）。",
     "绕 $y$ 轴旋转体积（柱壳法）$V=2\\pi\\int_0^1x\\,y(x)\\,dx=2\\pi\\int_0^1(2x^2+3x^3)dx=2\\pi\\left(\\dfrac23+\\dfrac34\\right)=\\dfrac{17\\pi}{6}$。"
    ],
    "keyPoints": [
     "令 p=y' 降阶",
     "面积条件定常数",
     "柱壳法求绕 y 轴旋转体积"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（平移与极坐标）",
    "type": "analysis",
    "question": "计算二重积分 $\\iint_D (x - y) \\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D = \\{(x, y) \\mid (x-1)^2 + (y-1)^2 \\leqslant 2, \\; y \\geqslant x\\}$.",
    "correctAnswer": "$-\\dfrac83$",
    "explanation": "把圆心平移到原点，$x-y$ 不变形式；直线 $y=x$ 平移后仍过原点，区域变为半圆，用极坐标计算。",
    "steps": [
     "令 $u=x-1,v=y-1$，则 $x-y=u-v$，区域变为 $\\{u^2+v^2\\le2,\\ v\\ge u\\}$，即极坐标下 $0\\le r\\le\\sqrt2$，$\\frac\\pi4\\le\\theta\\le\\frac{5\\pi}{4}$。",
     "原式 $=\\int_{\\pi/4}^{5\\pi/4}(\\cos\\theta-\\sin\\theta)d\\theta\\int_0^{\\sqrt2}r^2dr$。",
     "$\\int_0^{\\sqrt2}r^2dr=\\dfrac{2\\sqrt2}{3}$；$\\int_{\\pi/4}^{5\\pi/4}(\\cos\\theta-\\sin\\theta)d\\theta=[\\sin\\theta+\\cos\\theta]_{\\pi/4}^{5\\pi/4}=-\\sqrt2-\\sqrt2=-2\\sqrt2$。",
     "原式 $=\\dfrac{2\\sqrt2}{3}\\cdot(-2\\sqrt2)=-\\dfrac83$。"
    ],
    "keyPoints": [
     "平移变换",
     "极坐标",
     "对称性"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "微分方程的应用（分段曲线）",
    "type": "analysis",
    "question": "设 $y = y(x)$ 是区间 $(-\\pi, \\pi)$ 内过点 $\\left(-\\dfrac{\\pi}{\\sqrt{2}}, \\dfrac{\\pi}{\\sqrt{2}}\\right)$ 的光滑曲线。当 $-\\pi < x < 0$ 时，曲线上任一点处的法线都过原点；当 $0 \\leqslant x < \\pi$ 时，函数 $y(x)$ 满足 $y'' + y + x = 0$。求 $y(x)$ 的表达式。",
    "correctAnswer": "$y(x)=\\begin{cases}\\sqrt{\\pi^2-x^2},&-\\pi<x<0,\\\\\\pi\\cos x+\\sin x-x,&0\\le x<\\pi.\\end{cases}$",
    "explanation": "左段由“法线过原点”得到 $yy'=-x$，即圆；右段解二阶线性方程，再用曲线在 $x=0$ 处光滑（函数值与导数连续）定常数。",
    "steps": [
     "当 $-\\pi<x<0$：点 $(x,y)$ 处法线 $Y-y=-\\dfrac{1}{y'}(X-x)$ 过原点，得 $-y=\\dfrac{x}{y'}$，即 $yy'=-x$。",
     "积分得 $x^2+y^2=C$，代入 $\\left(-\\frac{\\pi}{\\sqrt2},\\frac{\\pi}{\\sqrt2}\\right)$ 得 $C=\\pi^2$，取 $y>0$ 一支：$y=\\sqrt{\\pi^2-x^2}$。",
     "当 $0\\le x<\\pi$：$y''+y=-x$，齐次通解 $C_1\\cos x+C_2\\sin x$，特解 $-x$，故 $y=C_1\\cos x+C_2\\sin x-x$。",
     "光滑衔接：左段 $y(0^-)=\\pi$，$y'(0^-)=\\left.\\dfrac{-x}{\\sqrt{\\pi^2-x^2}}\\right|_{x=0}=0$。右段 $y(0)=C_1=\\pi$，$y'(0)=C_2-1=0$，得 $C_2=1$。",
     "所以 $y(x)=\\sqrt{\\pi^2-x^2}$（$-\\pi<x<0$），$y(x)=\\pi\\cos x+\\sin x-x$（$0\\le x<\\pi$）。"
    ],
    "keyPoints": [
     "法线方程",
     "可分离变量方程",
     "二阶常系数非齐次方程",
     "光滑衔接条件"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "拉格朗日中值定理及其应用（证明）",
    "type": "analysis",
    "question": "（Ⅰ）证明拉格朗日中值定理：若函数 $f(x)$ 在 $[a, b]$ 上连续，在 $(a, b)$ 内可导，则存在点 $\\xi \\in (a, b)$，使得 $f(b) - f(a) = f'(\\xi)(b - a)$；\n\n（Ⅱ）证明：若函数 $f(x)$ 在 $x = 0$ 处连续，在 $(0, \\delta)$（$\\delta > 0$）内可导，且 $\\lim_{x \\to 0^+} f'(x) = A$，则 $f'_+(0)$ 存在，且 $f'_+(0) = A$。",
    "correctAnswer": "证明题：（Ⅰ）构造辅助函数用罗尔定理；（Ⅱ）在 $[0,x]$ 上用拉格朗日中值定理后取极限，得 $f'_+(0)=A$",
    "explanation": "（Ⅰ）减去连接端点的弦，使辅助函数两端值相等。（Ⅱ）把差商写成某点导数，再让 $x\\to0^+$。",
    "steps": [
     "（Ⅰ）令 $\\varphi(x)=f(x)-f(a)-\\dfrac{f(b)-f(a)}{b-a}(x-a)$，则 $\\varphi$ 在 $[a,b]$ 上连续、$(a,b)$ 内可导，且 $\\varphi(a)=\\varphi(b)=0$。",
     "由罗尔定理存在 $\\xi\\in(a,b)$ 使 $\\varphi'(\\xi)=f'(\\xi)-\\dfrac{f(b)-f(a)}{b-a}=0$，即 $f(b)-f(a)=f'(\\xi)(b-a)$。",
     "（Ⅱ）任取 $x\\in(0,\\delta)$，$f$ 在 $[0,x]$ 上连续（$x=0$ 处连续、$(0,\\delta)$ 内可导因而连续），在 $(0,x)$ 内可导。由（Ⅰ）存在 $\\xi_x\\in(0,x)$ 使 $\\dfrac{f(x)-f(0)}{x}=f'(\\xi_x)$。",
     "当 $x\\to0^+$ 时 $\\xi_x\\to0^+$，由 $\\lim\\limits_{t\\to0^+}f'(t)=A$ 得 $\\lim\\limits_{x\\to0^+}\\dfrac{f(x)-f(0)}{x}=A$，即 $f'_+(0)$ 存在且等于 $A$。"
    ],
    "keyPoints": [
     "辅助函数",
     "罗尔定理",
     "右导数定义",
     "导数极限定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2009-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "非齐次线性方程组与线性无关性",
    "type": "analysis",
    "question": "设\n\n$$\n\\boldsymbol{A} = \\begin{pmatrix} 1 & -1 & -1 \\\\ -1 & 1 & 1 \\\\ 0 & -4 & -2 \\end{pmatrix}, \\quad \\boldsymbol{\\xi}_1 = \\begin{pmatrix} -1 \\\\ 1 \\\\ -2 \\end{pmatrix}.\n$$\n\n（Ⅰ）求满足 $\\boldsymbol{A\\xi}_2 = \\boldsymbol{\\xi}_1$，$\\boldsymbol{A}^2\\boldsymbol{\\xi}_3 = \\boldsymbol{\\xi}_1$ 的所有向量 $\\boldsymbol{\\xi}_2, \\boldsymbol{\\xi}_3$;\n\n（Ⅱ）对（Ⅰ）中的任意向量 $\\boldsymbol{\\xi}_2, \\boldsymbol{\\xi}_3$，证明 $\\boldsymbol{\\xi}_1, \\boldsymbol{\\xi}_2, \\boldsymbol{\\xi}_3$ 线性无关。",
    "correctAnswer": "（Ⅰ）$\\xi_2=\\left(-k,k,1-2k\\right)^T$；$\\xi_3=\\left(-\\frac12-m,\\ m,\\ n\\right)^T$（$k,m,n$ 为任意常数）；（Ⅱ）$|\\xi_1,\\xi_2,\\xi_3|=-\\frac12\\ne0$，线性无关",
    "explanation": "分别解 $A\\xi_2=\\xi_1$ 与 $A^2\\xi_3=\\xi_1$ 两个非齐次方程组，然后计算三个向量组成的行列式，它与参数无关且不为零。",
    "steps": [
     "（Ⅰ）对 $(A\\mid\\xi_1)$ 行变换：方程为 $x_1-x_2-x_3=-1$，$-4x_2-2x_3=-2$（第二行与第一行成比例）。由第二式 $x_3=1-2x_2$，代入第一式 $x_1=-x_2$。令 $x_2=k$：$\\xi_2=(-k,k,1-2k)^T$。",
     "$A^2=\\begin{pmatrix}2&2&0\\\\-2&-2&0\\\\4&4&0\\end{pmatrix}$，$A^2\\xi_3=\\xi_1$ 化为 $2x_1+2x_2=-1$（另两式与之相容），$x_3$ 任意。令 $x_2=m,x_3=n$：$\\xi_3=\\left(-\\frac12-m,m,n\\right)^T$。",
     "（Ⅱ）记 $D=\\begin{vmatrix}-1&-k&-\\frac12-m\\\\1&k&m\\\\-2&1-2k&n\\end{vmatrix}$。把第一行加到第二行，第二行变为 $(0,0,-\\frac12)$；按第二行展开：$D=\\left(-\\frac12\\right)(-1)^{2+3}\\begin{vmatrix}-1&-k\\\\-2&1-2k\\end{vmatrix}=\\frac12\\left[-(1-2k)-2k\\right]=-\\frac12$。",
     "行列式 $=-\\frac12\\ne0$，与 $k,m,n$ 无关，所以对任意满足条件的 $\\xi_2,\\xi_3$，$\\xi_1,\\xi_2,\\xi_3$ 线性无关。"
    ],
    "keyPoints": [
     "非齐次方程组通解",
     "矩阵乘方",
     "行列式判定线性无关"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2009-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "二次型的特征值与规范形",
    "type": "analysis",
    "question": "设二次型\n\n$$\nf(x_1, x_2, x_3) = ax_1^2 + ax_2^2 + (a-1)x_3^2 + 2x_1 x_3 - 2x_2 x_3.\n$$\n\n（Ⅰ）求二次型 $f$ 的矩阵的所有特征值；\n\n（Ⅱ）若二次型 $f$ 的规范形为 $y_1^2 + y_2^2$，求 $a$ 的值。",
    "correctAnswer": "（Ⅰ）特征值 $a-2,\\ a,\\ a+1$；（Ⅱ）$a=2$",
    "explanation": "写出二次型矩阵求特征多项式；规范形 $y_1^2+y_2^2$ 表示两个正特征值、一个零特征值，据此确定 $a$。",
    "steps": [
     "二次型矩阵 $A=\\begin{pmatrix}a&0&1\\\\0&a&-1\\\\1&-1&a-1\\end{pmatrix}$。",
     "$|\\lambda E-A|=(\\lambda-a)\\left[(\\lambda-a)(\\lambda-a+1)-2\\right]=(\\lambda-a)(\\lambda-a-1)(\\lambda-a+2)$，特征值为 $a,\\ a+1,\\ a-2$。",
     "（Ⅱ）规范形为 $y_1^2+y_2^2$，即正惯性指数 2、负惯性指数 0，特征值两正一零。三个特征值中 $a-2$ 最小，必须 $a-2=0$，此时特征值为 $0,2,3$，满足要求。故 $a=2$。"
    ],
    "keyPoints": [
     "二次型矩阵",
     "特征多项式",
     "规范形由正负惯性指数决定"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2008",
  "year": 2008,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2008 全国统考",
  "title": "2008 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2008 年数二全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2008年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2008年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2008/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2008/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2008年考研数学二试题及答案解析.pdf",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2008.2.png",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2008.6.png"
  ],
  "questions": [
   {
    "id": "m2-2008-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "罗尔定理与导函数零点",
    "type": "choice",
    "question": "设函数 $f(x) = x^2 (x-1)(x-2)$，则 $f'(x)$ 的零点个数为（　）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "D",
    "explanation": "$f$ 有零点 $0$（二重）、$1$、$2$。由罗尔定理，$f'$ 在 $(0,1)$、$(1,2)$ 内各有一个零点；又 $x=0$ 是 $f$ 的二重零点，故 $f'(0)=0$。$f'$ 是三次多项式，最多 3 个零点，所以恰有 3 个，选 D。",
    "keyPoints": [
     "罗尔定理",
     "重根与导数零点"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分的几何意义与分部积分",
    "type": "choice",
    "question": "如图，曲线段的方程为 $y = f(x)$，函数 $f(x)$ 在区间 $[0, a]$ 上有连续导数，则定积分 $\\int_0^a x f'(x) \\,\\mathrm{d}x$ 等于（　）\n\n【图】第一象限中，曲线 $y=f(x)$ 从 $y$ 轴上的点 $D(0,f(0))$ 单调上升、向上凸，到达点 $A(a,f(a))$；$B(a,0)$ 在 $x$ 轴上，$C(0,f(a))$ 在 $y$ 轴上，$O$ 为原点。图中画出矩形 $OBAC$、线段 $AD$ 与 $AC$。曲边三角形 $ACD$ 由线段 $CA$、线段 $CD$ 与曲线弧 $DA$ 围成。",
    "options": [
     "A. 曲边梯形 $ABOD$ 的面积",
     "B. 梯形 $ABOD$ 的面积",
     "C. 曲边三角形 $ACD$ 的面积",
     "D. 三角形 $ACD$ 的面积"
    ],
    "correctAnswer": "C",
    "explanation": "$\\int_0^a xf'(x)dx=af(a)-\\int_0^af(x)dx$。$af(a)$ 是矩形 $OBAC$ 的面积，$\\int_0^af(x)dx$ 是曲边梯形 $OBAD$ 的面积，两者之差正是矩形中曲线上方的部分，即曲边三角形 $ACD$ 的面积，选 C。",
    "keyPoints": [
     "分部积分",
     "面积的几何解释"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2008-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶常系数线性齐次微分方程",
    "type": "choice",
    "question": "在下列微分方程中，以 $y = C_1 e^x + C_2 \\cos 2x + C_3 \\sin 2x$（$C_1, C_2, C_3$ 为任意常数）为通解的是（　）",
    "options": [
     "A. $y''' + y'' - 4y' - 4y = 0$",
     "B. $y''' + y'' + 4y' + 4y = 0$",
     "C. $y''' - y'' - 4y' + 4y = 0$",
     "D. $y''' - y'' + 4y' - 4y = 0$"
    ],
    "correctAnswer": "D",
    "explanation": "通解对应特征根 $1,\\pm2i$，特征方程为 $(r-1)(r^2+4)=r^3-r^2+4r-4=0$，对应方程 $y'''-y''+4y'-4y=0$，选 D。",
    "keyPoints": [
     "由通解反求特征方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "间断点的分类",
    "type": "choice",
    "question": "设函数 $f(x) = \\dfrac{\\ln|x|}{|x-1|} \\sin x$，则 $f(x)$ 有（　）",
    "options": [
     "A. 1个可去间断点，1个跳跃间断点",
     "B. 1个可去间断点，1个无穷间断点",
     "C. 2个跳跃间断点",
     "D. 2个无穷间断点"
    ],
    "correctAnswer": "A",
    "explanation": "间断点为 $x=0$ 和 $x=1$。$x\\to0$ 时 $\\ln|x|\\sin x\\sim x\\ln|x|\\to0$，分母 $\\to1$，极限为 0，$x=0$ 是可去间断点。$x\\to1$ 时 $\\ln x\\sim x-1$，$\\frac{\\ln|x|}{|x-1|}\\to\\pm1$，左右极限为 $-\\sin1$ 与 $\\sin1$，是跳跃间断点。选 A。",
    "keyPoints": [
     "可去间断点",
     "跳跃间断点",
     "x ln x 型极限"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "数列极限（单调有界准则）",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $(-\\infty, +\\infty)$ 内单调有界，$\\{x_n\\}$ 为数列，下列命题正确的是（　）",
    "options": [
     "A. 若 $\\{x_n\\}$ 收敛，则 $\\{f(x_n)\\}$ 收敛",
     "B. 若 $\\{x_n\\}$ 单调，则 $\\{f(x_n)\\}$ 收敛",
     "C. 若 $\\{f(x_n)\\}$ 收敛，则 $\\{x_n\\}$ 收敛",
     "D. 若 $\\{f(x_n)\\}$ 单调，则 $\\{x_n\\}$ 收敛"
    ],
    "correctAnswer": "B",
    "explanation": "若 $\\{x_n\\}$ 单调，$f$ 单调，则 $\\{f(x_n)\\}$ 单调；又 $f$ 有界，故 $\\{f(x_n)\\}$ 收敛，B 正确。A 的反例：取 $f(x)=\\arctan x\\ (x<0)$，$f(x)=\\arctan x+1\\ (x\\ge0)$，它单调有界，但 $x_n=\\frac{(-1)^n}{n}\\to0$ 时 $f(x_n)$ 在 0 与 1 附近交替，不收敛；C、D 反例：$f=\\arctan x$，$x_n=n$，$f(x_n)$ 单调收敛而 $x_n$ 发散。",
    "keyPoints": [
     "单调有界准则",
     "复合数列的单调性"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（极坐标）与变限积分求导",
    "type": "choice",
    "question": "设函数 $f$ 连续。若 $F(u, v) = \\iint_{D_{uv}} \\dfrac{f(x^2 + y^2)}{\\sqrt{x^2 + y^2}} \\,\\mathrm{d}x\\,\\mathrm{d}y$，其中区域 $D_{uv}$ 为图中阴影部分，则 $\\dfrac{\\partial F}{\\partial u} =$（　）\n\n【图】第一象限中两条圆弧 $x^2+y^2=1$ 与 $x^2+y^2=u^2$（$u>1$），以及从原点出发、与 $x$ 轴正向夹角为 $v$ 的射线；阴影区域 $D_{uv}$ 是两圆弧之间、$x$ 轴正半轴与该射线之间的环扇形，即 $1\\le r\\le u,\\ 0\\le\\theta\\le v$。",
    "options": [
     "A. $v f(u^2)$",
     "B. $\\dfrac{v}{u} f(u^2)$",
     "C. $v f(u)$",
     "D. $\\dfrac{v}{u} f(u)$"
    ],
    "correctAnswer": "A",
    "explanation": "在极坐标下 $D_{uv}:1\\le r\\le u,\\ 0\\le\\theta\\le v$，被积函数 $\\frac{f(r^2)}{r}$，面积元 $r\\,dr\\,d\\theta$，故 $F(u,v)=\\int_0^vd\\theta\\int_1^uf(r^2)dr=v\\int_1^uf(r^2)dr$。对 $u$ 求偏导得 $vf(u^2)$，选 A。",
    "keyPoints": [
     "极坐标",
     "积分上限函数求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2008-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的逆",
    "type": "choice",
    "question": "设 $\\boldsymbol{A}$ 为 $n$ 阶非零矩阵，$\\boldsymbol{E}$ 为 $n$ 阶单位矩阵，若 $\\boldsymbol{A}^3 = \\boldsymbol{O}$，则（　）",
    "options": [
     "A. $\\boldsymbol{E} - \\boldsymbol{A}$ 不可逆，$\\boldsymbol{E} + \\boldsymbol{A}$ 不可逆",
     "B. $\\boldsymbol{E} - \\boldsymbol{A}$ 不可逆，$\\boldsymbol{E} + \\boldsymbol{A}$ 可逆",
     "C. $\\boldsymbol{E} - \\boldsymbol{A}$ 可逆，$\\boldsymbol{E} + \\boldsymbol{A}$ 可逆",
     "D. $\\boldsymbol{E} - \\boldsymbol{A}$ 可逆，$\\boldsymbol{E} + \\boldsymbol{A}$ 不可逆"
    ],
    "correctAnswer": "C",
    "explanation": "由 $A^3=O$，$(E-A)(E+A+A^2)=E-A^3=E$，$(E+A)(E-A+A^2)=E+A^3=E$，故 $E-A$ 与 $E+A$ 都可逆，选 C。",
    "keyPoints": [
     "幂零矩阵",
     "用因式分解构造逆矩阵"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2008-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "实对称矩阵的合同",
    "type": "choice",
    "question": "设 $\\boldsymbol{A} = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$，则在实数域上与 $\\boldsymbol{A}$ 合同的矩阵为（　）",
    "options": [
     "A. $\\begin{pmatrix} -2 & 1 \\\\ 1 & -2 \\end{pmatrix}$",
     "B. $\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$",
     "C. $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$",
     "D. $\\begin{pmatrix} 1 & -2 \\\\ -2 & 1 \\end{pmatrix}$"
    ],
    "correctAnswer": "D",
    "explanation": "$|A|=1-4=-3<0$，$A$ 的两个特征值一正一负。2 阶实对称矩阵行列式为负即一正一负。A、B、C 的行列式分别为 $3,3,3$，且迹分别为 $-4,4,4$，对应负定、正定、正定；D 的行列式为 $-3<0$，与 $A$ 惯性指数相同，选 D。",
    "keyPoints": [
     "合同等价于正负惯性指数相同",
     "2阶矩阵用行列式判断特征值符号"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2008-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（等价无穷小）",
    "type": "blank",
    "question": "已知函数 $f(x)$ 连续，且 $\\lim_{x \\to 0} \\dfrac{1 - \\cos[x f(x)]}{(e^{x^2} - 1) f(x)} = 1$，则 $f(0) =$ ________.",
    "correctAnswer": "$2$",
    "explanation": "由于极限存在且为 1，$f(0)\\ne0$ 才有意义。$1-\\cos[xf(x)]\\sim\\frac12x^2f^2(x)$，$e^{x^2}-1\\sim x^2$，原式 $=\\lim\\frac{\\frac12x^2f^2(x)}{x^2f(x)}=\\frac12f(0)=1$，故 $f(0)=2$。",
    "keyPoints": [
     "等价无穷小替换"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "一阶线性微分方程",
    "type": "blank",
    "question": "微分方程 $(y + x^2 e^{-x}) \\,\\mathrm{d}x - x \\,\\mathrm{d}y = 0$ 的通解是 $y =$ ________.",
    "correctAnswer": "$y=x(C-e^{-x})$，即 $y=Cx-xe^{-x}$",
    "explanation": "化为 $y'-\\frac1xy=xe^{-x}$。积分因子 $\\frac1x$：$\\left(\\frac yx\\right)'=e^{-x}$，积分得 $\\frac yx=-e^{-x}+C$，即 $y=x(C-e^{-x})$。",
    "keyPoints": [
     "一阶线性方程通解公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数求导与切线",
    "type": "blank",
    "question": "曲线 $\\sin(xy) + \\ln(y - x) = x$ 在点 $(0, 1)$ 处的切线方程是 ________.",
    "correctAnswer": "$y=x+1$",
    "explanation": "两边对 $x$ 求导：$\\cos(xy)(y+xy')+\\frac{y'-1}{y-x}=1$。代入 $(0,1)$：$1+(y'-1)=1$，得 $y'=1$，切线 $y-1=x$，即 $y=x+1$。",
    "keyPoints": [
     "隐函数求导",
     "切线方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲线的拐点",
    "type": "blank",
    "question": "曲线 $y = (x - 5) x^{\\frac{2}{3}}$ 的拐点坐标为 ________.",
    "correctAnswer": "$(-1,-6)$",
    "explanation": "$y=x^{5/3}-5x^{2/3}$，$y''=\\frac{10}{9}x^{-1/3}+\\frac{10}{9}x^{-4/3}=\\frac{10}{9}x^{-4/3}(x+1)$。$x^{-4/3}>0$，所以 $y''$ 只在 $x=-1$ 两侧变号；$x=0$ 处虽不可导但两侧同号，不是拐点。拐点为 $(-1,-6)$。",
    "keyPoints": [
     "二阶导数变号",
     "不可导点也需检查"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "幂指函数的偏导数",
    "type": "blank",
    "question": "设 $z = \\left(\\dfrac{y}{x}\\right)^{\\frac{x}{y}}$，则 $\\left. \\dfrac{\\partial z}{\\partial x} \\right|_{(1,2)} =$ ________.",
    "correctAnswer": "$\\dfrac{\\sqrt2}{2}(\\ln2-1)$",
    "explanation": "$\\ln z=\\frac xy(\\ln y-\\ln x)$，对 $x$ 求偏导：$\\frac{z_x}{z}=\\frac1y(\\ln y-\\ln x)-\\frac1y$。在 $(1,2)$ 处 $z=2^{1/2}=\\sqrt2$，$\\frac{z_x}{z}=\\frac12(\\ln2-1)$，故 $z_x=\\frac{\\sqrt2}{2}(\\ln2-1)$。",
    "keyPoints": [
     "对数求导法",
     "偏导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "特征值与行列式",
    "type": "blank",
    "question": "设3阶矩阵 $\\boldsymbol{A}$ 的特征值为 $2, 3, \\lambda$。若行列式 $|2\\boldsymbol{A}| = -48$，则 $\\lambda =$ ________.",
    "correctAnswer": "$-1$",
    "explanation": "$|A|=2\\cdot3\\cdot\\lambda=6\\lambda$，$|2A|=2^3|A|=48\\lambda=-48$，得 $\\lambda=-1$。",
    "keyPoints": [
     "行列式等于特征值之积",
     "|kA|=k^n|A|"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2008-15",
    "paperQuestionNumber": 15,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（泰勒公式/等价代换）",
    "type": "analysis",
    "question": "求极限 $\\lim_{x \\to 0} \\dfrac{[\\sin x - \\sin(\\sin x)] \\sin x}{x^4}$.",
    "correctAnswer": "$\\dfrac16$",
    "explanation": "令 $t=\\sin x$，则 $t\\sim x$；利用 $t-\\sin t\\sim\\frac{t^3}{6}$ 把分子化为四次无穷小。",
    "steps": [
     "记 $t=\\sin x$，$x\\to0$ 时 $t\\to0$ 且 $t\\sim x$。",
     "$\\sin x-\\sin(\\sin x)=t-\\sin t\\sim\\dfrac{t^3}{6}\\sim\\dfrac{x^3}{6}$。",
     "原式 $=\\lim\\limits_{x\\to0}\\dfrac{\\frac{x^3}{6}\\cdot x}{x^4}=\\dfrac16$。"
    ],
    "keyPoints": [
     "等价无穷小",
     "t-sin t ~ t^3/6"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程二阶导数与可分离变量方程",
    "type": "analysis",
    "question": "设函数 $y = y(x)$ 由参数方程 $\\begin{cases} x = x(t), \\\\ y = \\int_0^{t^2} \\ln(1+u) \\,\\mathrm{d}u \\end{cases}$ 确定，其中 $x(t)$ 是初值问题\n\n$$\n\\begin{cases}\n\\dfrac{\\mathrm{d}x}{\\mathrm{d}t} - 2t e^{-x} = 0, \\\\[4pt]\nx|_{t=0} = 0\n\\end{cases}\n$$\n\n的解，求 $\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}$.",
    "correctAnswer": "$\\dfrac{d^2y}{dx^2}=(1+t^2)\\left[\\ln(1+t^2)+1\\right]=(x+1)e^x$",
    "explanation": "先解初值问题得到 $x(t)$，再用参数方程求导公式。",
    "steps": [
     "由 $\\dfrac{dx}{dt}=2te^{-x}$ 分离变量：$e^xdx=2tdt$，积分得 $e^x=t^2+C$；由 $x(0)=0$ 得 $C=1$，故 $e^x=1+t^2$，$x=\\ln(1+t^2)$。",
     "$\\dfrac{dx}{dt}=\\dfrac{2t}{1+t^2}$，$\\dfrac{dy}{dt}=2t\\ln(1+t^2)$。",
     "$\\dfrac{dy}{dx}=\\dfrac{2t\\ln(1+t^2)}{2t/(1+t^2)}=(1+t^2)\\ln(1+t^2)$。",
     "$\\dfrac{d^2y}{dx^2}=\\dfrac{\\frac{d}{dt}\\left[(1+t^2)\\ln(1+t^2)\\right]}{dx/dt}=\\dfrac{2t\\ln(1+t^2)+2t}{2t/(1+t^2)}=(1+t^2)\\left[\\ln(1+t^2)+1\\right]$。",
     "用 $1+t^2=e^x$ 表示即 $\\dfrac{d^2y}{dx^2}=(x+1)e^x$。"
    ],
    "keyPoints": [
     "可分离变量微分方程",
     "参数方程二阶导数",
     "变限积分求导"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-17",
    "paperQuestionNumber": 17,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "定积分（三角换元）",
    "type": "analysis",
    "question": "计算 $\\int_0^1 \\dfrac{x^2 \\arcsin x}{\\sqrt{1 - x^2}} \\,\\mathrm{d}x$.",
    "correctAnswer": "$\\dfrac{\\pi^2}{16}+\\dfrac14$",
    "explanation": "令 $x=\\sin t$ 把根式与反正弦同时化掉，再用降幂与分部积分。",
    "steps": [
     "令 $x=\\sin t$，$t\\in[0,\\frac\\pi2]$，$dx=\\cos t\\,dt$，$\\sqrt{1-x^2}=\\cos t$，$\\arcsin x=t$。",
     "原式 $=\\int_0^{\\pi/2}t\\sin^2t\\,dt=\\int_0^{\\pi/2}\\dfrac{t}{2}dt-\\int_0^{\\pi/2}\\dfrac{t\\cos2t}{2}dt$。",
     "$\\int_0^{\\pi/2}\\frac t2dt=\\frac{\\pi^2}{16}$；$\\int_0^{\\pi/2}t\\cos2t\\,dt=\\left[\\frac{t\\sin2t}{2}\\right]_0^{\\pi/2}-\\int_0^{\\pi/2}\\frac{\\sin2t}{2}dt=0-\\frac12=-\\frac12$。",
     "所以原式 $=\\dfrac{\\pi^2}{16}-\\dfrac12\\cdot\\left(-\\dfrac12\\right)=\\dfrac{\\pi^2}{16}+\\dfrac14$。"
    ],
    "keyPoints": [
     "三角换元 x=sin t",
     "分部积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-18",
    "paperQuestionNumber": 18,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（分区域）",
    "type": "analysis",
    "question": "计算 $\\iint_D \\max\\{xy, 1\\} \\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D = \\{(x, y) \\mid 0 \\leqslant x \\leqslant 2, \\; 0 \\leqslant y \\leqslant 2\\}$.",
    "correctAnswer": "$\\dfrac{19}{4}+\\ln2$",
    "explanation": "用曲线 $xy=1$ 把正方形分成 $xy\\ge1$ 与 $xy<1$ 两部分，分别积分 $xy$ 与 $1$。",
    "steps": [
     "记 $D_1=\\{(x,y)\\in D:xy\\ge1\\}=\\{\\frac12\\le x\\le2,\\ \\frac1x\\le y\\le2\\}$，$D_2=D\\setminus D_1$。",
     "$\\iint_{D_1}xy\\,d\\sigma=\\int_{1/2}^2x\\cdot\\frac12\\left(4-\\frac1{x^2}\\right)dx=\\int_{1/2}^2\\left(2x-\\frac1{2x}\\right)dx=\\left[x^2-\\frac12\\ln x\\right]_{1/2}^2=\\frac{15}{4}-\\ln2$。",
     "$D_1$ 的面积 $=\\int_{1/2}^2\\left(2-\\frac1x\\right)dx=3-2\\ln2$，所以 $\\iint_{D_2}1\\,d\\sigma=4-(3-2\\ln2)=1+2\\ln2$。",
     "原积分 $=\\frac{15}{4}-\\ln2+1+2\\ln2=\\dfrac{19}{4}+\\ln2$。"
    ],
    "keyPoints": [
     "被积函数含 max 时分区域",
     "双曲线 xy=1 划分区域"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-19",
    "paperQuestionNumber": 19,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "旋转体侧面积与体积、微分方程",
    "type": "analysis",
    "question": "设 $f(x)$ 是区间 $[0, +\\infty)$ 上具有连续导数的单调增加函数，且 $f(0) = 1$。对任意的 $t \\in [0, +\\infty)$，直线 $x = 0$、$x = t$，曲线 $y = f(x)$ 以及 $x$ 轴所围成的曲边梯形绕 $x$ 轴旋转一周生成一旋转体。若该旋转体的侧面积在数值上等于其体积的2倍，求函数 $f(x)$ 的表达式。",
    "correctAnswer": "$f(x)=\\dfrac{e^x+e^{-x}}{2}$",
    "explanation": "写出侧面积与体积的积分表达式，由等式对 $t$ 求导得到微分方程 $\\sqrt{1+f'^2}=f$，再解之。",
    "steps": [
     "侧面积 $S(t)=2\\pi\\int_0^tf(x)\\sqrt{1+f'^2(x)}dx$，体积 $V(t)=\\pi\\int_0^tf^2(x)dx$，题设 $S(t)=2V(t)$。",
     "两边对 $t$ 求导：$2\\pi f(t)\\sqrt{1+f'^2(t)}=2\\pi f^2(t)$。由 $f$ 单调增且 $f(0)=1$ 知 $f>0$，得 $\\sqrt{1+f'^2}=f$，即 $f'=\\sqrt{f^2-1}$（$f'\\ge0$）。",
     "分离变量：$\\dfrac{df}{\\sqrt{f^2-1}}=dx$，积分得 $\\ln\\left(f+\\sqrt{f^2-1}\\right)=x+C$；由 $f(0)=1$ 得 $C=0$。",
     "于是 $f+\\sqrt{f^2-1}=e^x$，又 $f-\\sqrt{f^2-1}=e^{-x}$，相加得 $f(x)=\\dfrac{e^x+e^{-x}}{2}$。（常函数 $f\\equiv1$ 虽满足方程，但不是单调增加函数，舍去。）"
    ],
    "keyPoints": [
     "旋转体侧面积公式",
     "变限积分求导",
     "可分离变量方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "积分中值定理与拉格朗日中值定理（证明）",
    "type": "analysis",
    "question": "（Ⅰ）证明积分中值定理：若函数 $f(x)$ 在闭区间 $[a, b]$ 上连续，则至少存在一点 $\\eta \\in [a, b]$，使得 $\\int_a^b f(x) \\,\\mathrm{d}x = f(\\eta)(b - a)$；\n\n（Ⅱ）若函数 $\\varphi(x)$ 具有二阶导数，且满足 $\\varphi(2) > \\varphi(1)$，$\\varphi(2) > \\int_2^3 \\varphi(x) \\,\\mathrm{d}x$，则至少存在一点 $\\xi \\in (1, 3)$，使得 $\\varphi''(\\xi) < 0$.",
    "correctAnswer": "证明题：（Ⅰ）用最值定理与介值定理；（Ⅱ）由（Ⅰ）取 $\\eta\\in(2,3]$ 使 $\\varphi(\\eta)<\\varphi(2)$，再两次用拉格朗日中值定理",
    "explanation": "（Ⅰ）用连续函数的最大最小值夹住平均值，再用介值定理。（Ⅱ）由（Ⅰ）把积分化为某点函数值，得到 $\\varphi$ 先升后降的三点，用两次拉格朗日中值定理得一正一负的导数值，再对 $\\varphi'$ 用一次。",
    "steps": [
     "（Ⅰ）$f$ 在 $[a,b]$ 上连续，有最大值 $M$、最小值 $m$，于是 $m(b-a)\\le\\int_a^bf(x)dx\\le M(b-a)$，即 $m\\le\\dfrac{1}{b-a}\\int_a^bf\\le M$。",
     "由介值定理，存在 $\\eta\\in[a,b]$ 使 $f(\\eta)=\\dfrac1{b-a}\\int_a^bf(x)dx$，即 $\\int_a^bf(x)dx=f(\\eta)(b-a)$。",
     "（Ⅱ）由（Ⅰ），存在 $\\eta\\in[2,3]$ 使 $\\varphi(\\eta)=\\int_2^3\\varphi(x)dx<\\varphi(2)$，故 $\\eta\\ne2$，$\\eta\\in(2,3]$。",
     "在 $[1,2]$ 上用拉格朗日中值定理：存在 $\\xi_1\\in(1,2)$，$\\varphi'(\\xi_1)=\\varphi(2)-\\varphi(1)>0$；在 $[2,\\eta]$ 上：存在 $\\xi_2\\in(2,\\eta)$，$\\varphi'(\\xi_2)=\\dfrac{\\varphi(\\eta)-\\varphi(2)}{\\eta-2}<0$。",
     "在 $[\\xi_1,\\xi_2]$ 上对 $\\varphi'$ 用拉格朗日中值定理：存在 $\\xi\\in(\\xi_1,\\xi_2)\\subset(1,3)$，$\\varphi''(\\xi)=\\dfrac{\\varphi'(\\xi_2)-\\varphi'(\\xi_1)}{\\xi_2-\\xi_1}<0$。"
    ],
    "keyPoints": [
     "最值定理",
     "介值定理",
     "拉格朗日中值定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "条件极值（拉格朗日乘数法）",
    "type": "analysis",
    "question": "求函数 $u = x^2 + y^2 + z^2$ 在约束条件 $z = x^2 + y^2$ 和 $x + y + z = 4$ 下的最大值与最小值。",
    "correctAnswer": "最大值 $72$（在 $(-2,-2,8)$ 处），最小值 $6$（在 $(1,1,2)$ 处）",
    "explanation": "约束曲线是抛物面与平面的交线（闭曲线），$u$ 在其上必有最大值与最小值；用两个乘数的拉格朗日函数求驻点，比较函数值。",
    "steps": [
     "令 $L=x^2+y^2+z^2+\\lambda(x^2+y^2-z)+\\mu(x+y+z-4)$。",
     "$L_x=2x+2\\lambda x+\\mu=0$，$L_y=2y+2\\lambda y+\\mu=0$，$L_z=2z-\\lambda+\\mu=0$，以及 $z=x^2+y^2$，$x+y+z=4$。",
     "由前两式相减：$2(1+\\lambda)(x-y)=0$。若 $\\lambda=-1$，则 $\\mu=0$，第三式给出 $z=-\\frac12$，与 $z=x^2+y^2\\ge0$ 矛盾，故 $x=y$。",
     "代入约束：$z=2x^2$，$2x+2x^2=4$，得 $x=1$ 或 $x=-2$，对应点 $(1,1,2)$ 与 $(-2,-2,8)$。",
     "$u(1,1,2)=6$，$u(-2,-2,8)=72$。约束集为有界闭集，故最大值 72，最小值 6。"
    ],
    "keyPoints": [
     "两个约束的拉格朗日乘数法",
     "有界闭集上连续函数的最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2008-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "三对角行列式与线性方程组",
    "type": "analysis",
    "question": "设 $n$ 元线性方程组 $\\boldsymbol{Ax} = \\boldsymbol{b}$，其中\n\n$$\n\\boldsymbol{A} = \\begin{pmatrix}\n2a & 1 & & & \\\\\na^2 & 2a & 1 & & \\\\\n& a^2 & 2a & 1 & \\\\\n& & \\ddots & \\ddots & \\ddots \\\\\n& & & a^2 & 2a & 1 \\\\\n& & & & a^2 & 2a\n\\end{pmatrix}_{n \\times n}, \\quad\n\\boldsymbol{x} = \\begin{pmatrix} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{pmatrix}, \\quad\n\\boldsymbol{b} = \\begin{pmatrix} 1 \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{pmatrix}.\n$$\n\n（Ⅰ）证明行列式 $|\\boldsymbol{A}| = (n+1)a^n$;\n\n（Ⅱ）当 $a$ 为何值时，该方程组有唯一解，并求 $x_1$;\n\n（Ⅲ）当 $a$ 为何值时，该方程组有无穷多解，并求通解。",
    "correctAnswer": "（Ⅰ）$|A|=(n+1)a^n$；（Ⅱ）$a\\ne0$ 时有唯一解，$x_1=\\dfrac{n}{(n+1)a}$；（Ⅲ）$a=0$ 时有无穷多解，通解 $x=(0,1,0,\\cdots,0)^T+k(1,0,\\cdots,0)^T$",
    "explanation": "按第一行展开得递推 $D_n=2aD_{n-1}-a^2D_{n-2}$，用数学归纳法证明 $D_n=(n+1)a^n$；唯一解时用克拉默法则求 $x_1$；$a=0$ 时系数矩阵是上移位矩阵，直接解。",
    "steps": [
     "（Ⅰ）记 $D_n=|A|$。$D_1=2a$，$D_2=4a^2-a^2=3a^2$。按第一行展开得 $D_n=2aD_{n-1}-a^2D_{n-2}$（$n\\ge3$）。",
     "设 $D_{k}=(k+1)a^{k}$ 对 $k<n$ 成立，则 $D_n=2a\\cdot na^{n-1}-a^2(n-1)a^{n-2}=(n+1)a^n$。由数学归纳法，$|A|=(n+1)a^n$。",
     "（Ⅱ）$a\\ne0$ 时 $|A|\\ne0$，方程组有唯一解。由克拉默法则，$x_1=\\dfrac{D^{(1)}}{|A|}$，其中把第 1 列换成 $b$ 后按第 1 列展开，$D^{(1)}$ 等于去掉第 1 行第 1 列的 $n-1$ 阶同型行列式 $D_{n-1}=na^{n-1}$。",
     "故 $x_1=\\dfrac{na^{n-1}}{(n+1)a^n}=\\dfrac{n}{(n+1)a}$。",
     "（Ⅲ）$a=0$ 时 $A$ 只有上次对角线为 1，方程组为 $x_2=1,x_3=0,\\cdots,x_n=0$，$r(A)=r(A,b)=n-1<n$，有无穷多解，$x_1$ 任意。",
     "通解为 $x=(0,1,0,\\cdots,0)^T+k(1,0,0,\\cdots,0)^T$，$k$ 为任意常数。"
    ],
    "keyPoints": [
     "三对角行列式递推",
     "数学归纳法",
     "克拉默法则",
     "含参方程组"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2008-23",
    "paperQuestionNumber": 23,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "特征向量与相似变换",
    "type": "analysis",
    "question": "设 $\\boldsymbol{A}$ 为3阶矩阵，$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2$ 为 $\\boldsymbol{A}$ 的分别属于特征值 $-1, 1$ 的特征向量，向量 $\\boldsymbol{\\alpha}_3$ 满足 $\\boldsymbol{A\\alpha}_3 = \\boldsymbol{\\alpha}_2 + \\boldsymbol{\\alpha}_3$.\n\n（Ⅰ）证明 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 线性无关；\n\n（Ⅱ）令 $\\boldsymbol{P} = (\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3)$，求 $\\boldsymbol{P}^{-1}\\boldsymbol{AP}$.",
    "correctAnswer": "（Ⅰ）证明见解析；（Ⅱ）$P^{-1}AP=\\begin{pmatrix}-1&0&0\\\\0&1&1\\\\0&0&1\\end{pmatrix}$",
    "explanation": "（Ⅰ）设线性组合为零，用 $A$ 作用后与原式比较消元。（Ⅱ）由 $A\\alpha_1=-\\alpha_1$，$A\\alpha_2=\\alpha_2$，$A\\alpha_3=\\alpha_2+\\alpha_3$ 直接写出 $AP=P\\Lambda$。",
    "steps": [
     "（Ⅰ）设 $k_1\\alpha_1+k_2\\alpha_2+k_3\\alpha_3=0$ ①。左乘 $A$：$-k_1\\alpha_1+k_2\\alpha_2+k_3(\\alpha_2+\\alpha_3)=0$ ②。",
     "①−②：$2k_1\\alpha_1-k_3\\alpha_2=0$。$\\alpha_1,\\alpha_2$ 属于不同特征值，线性无关，故 $k_1=0,k_3=0$。",
     "代回①：$k_2\\alpha_2=0$，$\\alpha_2\\ne0$，得 $k_2=0$。所以 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关。",
     "（Ⅱ）$AP=(A\\alpha_1,A\\alpha_2,A\\alpha_3)=(-\\alpha_1,\\alpha_2,\\alpha_2+\\alpha_3)=P\\begin{pmatrix}-1&0&0\\\\0&1&1\\\\0&0&1\\end{pmatrix}$。",
     "由（Ⅰ）$P$ 可逆，故 $P^{-1}AP=\\begin{pmatrix}-1&0&0\\\\0&1&1\\\\0&0&1\\end{pmatrix}$。"
    ],
    "keyPoints": [
     "不同特征值的特征向量线性无关",
     "用定义证明线性无关",
     "AP=PB 求 P^{-1}AP"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 },
 {
  "id": "paper-math2-2007",
  "year": 2007,
  "domain": "math",
  "category": "数二",
  "paperType": "real",
  "badgeLabel": "2007 全国统考",
  "title": "2007 年全国硕士研究生招生考试 · 数学（二）真题",
  "subtitle": "全国统考 · 代码 302 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2007 年数二全国统考真题整卷，共 24 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2007年考研数学二试题.md",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/2007年考研数学二答案与解析.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2007/题面.md",
   "https://raw.githubusercontent.com/luxiaolu-30/22408_Notebook/main/数学二/历年真题/2007/答案与解析.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数二/2007年考研数学二试题及答案解析.pdf",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/main/_题图/2007.3.png"
  ],
  "questions": [
   {
    "id": "m2-2007-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "无穷小的比较",
    "type": "choice",
    "question": "当 $x \\to 0^+$ 时，与 $\\sqrt{x}$ 等价的无穷小量是（ ）",
    "options": [
     "A. $1 - e^{\\sqrt{x}}$.",
     "B. $\\ln\\dfrac{1+x}{1-\\sqrt{x}}$.",
     "C. $\\sqrt{1+\\sqrt{x}} - 1$.",
     "D. $1 - \\cos\\sqrt{x}$."
    ],
    "correctAnswer": "B",
    "explanation": "逐项求与 $\\sqrt{x}$ 之比的极限。A 中 $1-e^{\\sqrt x}\\sim-\\sqrt x$，比值 $-1$；C 中 $\\sqrt{1+\\sqrt x}-1\\sim\\frac{\\sqrt x}{2}$；D 中 $1-\\cos\\sqrt x\\sim\\frac x2$ 是高阶无穷小。B 中 $\\ln\\frac{1+x}{1-\\sqrt x}=\\ln(1+x)-\\ln(1-\\sqrt x)=\\sqrt x+O(x)$，与 $\\sqrt x$ 之比趋于 1，故选 B。",
    "keyPoints": [
     "等价无穷小",
     "对数型等价"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "间断点的分类",
    "type": "choice",
    "question": "函数 $f(x) = \\dfrac{(e^{\\frac{1}{x}} + e)\\tan x}{x(e^{\\frac{1}{x}} - e)}$ 在 $[-\\pi,\\pi]$ 上的第一类间断点是 $x =$（ ）",
    "options": [
     "A. $0$.",
     "B. $1$.",
     "C. $-\\dfrac{\\pi}{2}$.",
     "D. $\\dfrac{\\pi}{2}$."
    ],
    "correctAnswer": "A",
    "explanation": "可疑点为 $x=0,1,\\pm\\frac{\\pi}{2}$。$x\\to0^+$ 时 $e^{1/x}\\to+\\infty$，$f\\to\\lim\\frac{\\tan x}{x}=1$；$x\\to0^-$ 时 $e^{1/x}\\to0$，$f\\to-1$，左右极限都存在但不等，是跳跃间断点（第一类）。$x=1$ 处分母 $e^{1/x}-e\\to0$ 而分子不为零，$x=\\pm\\frac\\pi2$ 处 $\\tan x\\to\\infty$，均为无穷间断点。故选 A。",
    "keyPoints": [
     "单侧极限",
     "第一类间断点",
     "e^{1/x} 的单侧行为"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分与定积分的几何意义",
    "type": "choice",
    "question": "如图，连续函数 $y = f(x)$ 在区间 $[-3,-2]$，$[2,3]$ 上的图形分别是直径为 1 的上、下半圆周，在区间 $[-2,0]$，$[0,2]$ 上的图形分别是直径为 2 的下、上半圆周. 设 $F(x) = \\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t$，则下列结论正确的是（ ）\n\n【图】$y=f(x)$ 的图形关于原点对称（$f$ 为奇函数）：在 $[-3,-2]$ 上是直径为 1 的上半圆周，在 $[-2,0]$ 上是直径为 2 的下半圆周，在 $[0,2]$ 上是直径为 2 的上半圆周，在 $[2,3]$ 上是直径为 1 的下半圆周；各段首尾相接于 $x$ 轴上的点 $-3,-2,0,2,3$。",
    "options": [
     "A. $F(3) = -\\dfrac{3}{4}F(-2)$.",
     "B. $F(3) = \\dfrac{5}{4}F(2)$.",
     "C. $F(-3) = \\dfrac{3}{4}F(2)$.",
     "D. $F(-3) = -\\dfrac{5}{4}F(-2)$."
    ],
    "correctAnswer": "C",
    "explanation": "由图 $f$ 为奇函数，故 $F(x)=\\int_0^x f$ 为偶函数。$F(2)$ 等于半径 1 的上半圆面积 $\\frac{\\pi}{2}$；$\\int_2^3 f=-\\frac{\\pi}{8}$（半径 $\\frac12$ 的半圆在轴下方），所以 $F(3)=\\frac{\\pi}{2}-\\frac{\\pi}{8}=\\frac{3\\pi}{8}=\\frac34F(2)$。于是 $F(-3)=F(3)=\\frac34F(2)$，选 C；同时可验证 A、B、D 的系数都不对。",
    "keyPoints": [
     "变上限积分",
     "奇函数的原函数为偶函数",
     "定积分几何意义"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m2-2007-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "导数的定义",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $x = 0$ 处连续，下列命题错误的是（ ）",
    "options": [
     "A. 若 $\\lim_{x \\to 0}\\dfrac{f(x)}{x}$ 存在，则 $f(0) = 0$.",
     "B. 若 $\\lim_{x \\to 0}\\dfrac{f(x)+f(-x)}{x}$ 存在，则 $f(0) = 0$.",
     "C. 若 $\\lim_{x \\to 0}\\dfrac{f(x)}{x}$ 存在，则 $f'(0)$ 存在.",
     "D. 若 $\\lim_{x \\to 0}\\dfrac{f(x)-f(-x)}{x}$ 存在，则 $f'(0)$ 存在."
    ],
    "correctAnswer": "D",
    "explanation": "由连续性，若 $\\lim\\frac{f(x)}{x}$ 存在则分子必趋于 0，得 $f(0)=0$，进而 $\\lim\\frac{f(x)-f(0)}{x}$ 存在即 $f'(0)$ 存在，A、C 正确；同理 B 中 $2f(0)=0$。D 错：取 $f(x)=|x|$，$\\frac{f(x)-f(-x)}{x}\\equiv0$ 极限存在，但 $f'(0)$ 不存在。",
    "keyPoints": [
     "导数定义",
     "连续性推出函数值",
     "反例"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "曲线的渐近线",
    "type": "choice",
    "question": "曲线 $y = \\dfrac{1}{x} + \\ln(1+e^x)$ 渐近线的条数为（ ）",
    "options": [
     "A. $0$.",
     "B. $1$.",
     "C. $2$.",
     "D. $3$."
    ],
    "correctAnswer": "D",
    "explanation": "$x\\to0$ 时 $y\\to\\infty$，$x=0$ 为铅直渐近线；$x\\to-\\infty$ 时 $\\frac1x\\to0$、$\\ln(1+e^x)\\to0$，$y=0$ 为水平渐近线；$x\\to+\\infty$ 时 $\\ln(1+e^x)=x+\\ln(1+e^{-x})$，故 $y-x\\to0$，$y=x$ 为斜渐近线。共 3 条，选 D。",
    "keyPoints": [
     "铅直渐近线",
     "水平渐近线",
     "斜渐近线"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "中值定理与函数凹凸性",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $(0,+\\infty)$ 内具有二阶导数，且 $f''(x) > 0$，令 $u_n = f(n)\\,(n = 1,2,\\cdots)$，则下列结论正确的是（ ）",
    "options": [
     "A. 若 $u_1 > u_2$，则 $\\{u_n\\}$ 必收敛.",
     "B. 若 $u_1 > u_2$，则 $\\{u_n\\}$ 必发散.",
     "C. 若 $u_1 < u_2$，则 $\\{u_n\\}$ 必收敛.",
     "D. 若 $u_1 < u_2$，则 $\\{u_n\\}$ 必发散."
    ],
    "correctAnswer": "D",
    "explanation": "$f''>0$ 说明 $f'$ 单调增加。$u_{n+1}-u_n=f'(\\xi_n)$，$\\xi_n\\in(n,n+1)$。若 $u_1<u_2$，则 $f'(\\xi_1)>0$，且对 $n\\ge2$ 有 $u_{n+1}-u_n=f'(\\xi_n)\\ge f'(\\xi_1)>0$，故 $u_n\\ge u_1+(n-1)f'(\\xi_1)\\to+\\infty$，必发散，选 D。若 $u_1>u_2$，可收敛（如 $f=1/x$）也可发散（如 $f=(x-3)^2$），A、B 都不必然成立。",
    "keyPoints": [
     "拉格朗日中值定理",
     "导函数单调",
     "数列发散"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元函数的可微性",
    "type": "choice",
    "question": "二元函数 $f(x,y)$ 在点 $(0,0)$ 处可微的一个充分条件是（ ）",
    "options": [
     "A. $\\lim_{(x,y) \\to (0,0)}\\left[f(x,y)-f(0,0)\\right] = 0$.",
     "B. $\\lim_{x \\to 0}\\dfrac{f(x,0)-f(0,0)}{x} = 0$，且 $\\lim_{y \\to 0}\\dfrac{f(0,y)-f(0,0)}{y} = 0$.",
     "C. $\\lim_{(x,y) \\to (0,0)}\\dfrac{f(x,y)-f(0,0)}{\\sqrt{x^2+y^2}} = 0$.",
     "D. $\\lim_{x \\to 0}\\left[f'_x(x,0)-f'_x(0,0)\\right] = 0$，且 $\\lim_{y \\to 0}\\left[f'_y(0,y)-f'_y(0,0)\\right] = 0$."
    ],
    "correctAnswer": "C",
    "explanation": "C 给出 $f(x,y)-f(0,0)=o(\\sqrt{x^2+y^2})$，可见 $f_x(0,0)=f_y(0,0)=0$，且增量满足可微定义（线性部分为 0），故可微。A 只是连续；B 只说明偏导数存在；D 只说明偏导数沿坐标轴方向的某种连续性，不能推出偏导数在点处连续，均不充分。",
    "keyPoints": [
     "可微的定义",
     "偏导数存在与可微的关系"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分交换积分次序",
    "type": "choice",
    "question": "设函数 $f(x,y)$ 连续，则二次积分 $\\displaystyle\\int_{\\frac{\\pi}{2}}^{\\pi}\\mathrm{d}x\\int_{\\sin x}^{1} f(x,y)\\,\\mathrm{d}y$ 等于（ ）",
    "options": [
     "A. $\\displaystyle\\int_0^1 \\mathrm{d}y\\int_{\\pi+\\arcsin y}^{\\pi} f(x,y)\\,\\mathrm{d}x$.",
     "B. $\\displaystyle\\int_0^1 \\mathrm{d}y\\int_{\\pi-\\arcsin y}^{\\pi} f(x,y)\\,\\mathrm{d}x$.",
     "C. $\\displaystyle\\int_0^1 \\mathrm{d}y\\int_{\\frac{\\pi}{2}}^{\\pi+\\arcsin y} f(x,y)\\,\\mathrm{d}x$.",
     "D. $\\displaystyle\\int_0^1 \\mathrm{d}y\\int_{\\frac{\\pi}{2}}^{\\pi-\\arcsin y} f(x,y)\\,\\mathrm{d}x$."
    ],
    "correctAnswer": "B",
    "explanation": "积分区域为 $\\frac\\pi2\\le x\\le\\pi,\\ \\sin x\\le y\\le1$，$y$ 的范围是 $[0,1]$。在 $[\\frac\\pi2,\\pi]$ 上 $y=\\sin x$ 的反函数为 $x=\\pi-\\arcsin y$，区域位于曲线右侧，即 $\\pi-\\arcsin y\\le x\\le\\pi$。故原式 $=\\int_0^1dy\\int_{\\pi-\\arcsin y}^{\\pi}f\\,dx$，选 B。",
    "keyPoints": [
     "交换积分次序",
     "反正弦在第二象限的表示"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "向量组的线性相关性",
    "type": "choice",
    "question": "设向量组 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3$ 线性无关，则下列向量组线性相关的是（ ）",
    "options": [
     "A. $\\boldsymbol{\\alpha}_1-\\boldsymbol{\\alpha}_2,\\ \\boldsymbol{\\alpha}_2-\\boldsymbol{\\alpha}_3,\\ \\boldsymbol{\\alpha}_3-\\boldsymbol{\\alpha}_1$.",
     "B. $\\boldsymbol{\\alpha}_1+\\boldsymbol{\\alpha}_2,\\ \\boldsymbol{\\alpha}_2+\\boldsymbol{\\alpha}_3,\\ \\boldsymbol{\\alpha}_3+\\boldsymbol{\\alpha}_1$.",
     "C. $\\boldsymbol{\\alpha}_1-2\\boldsymbol{\\alpha}_2,\\ \\boldsymbol{\\alpha}_2-2\\boldsymbol{\\alpha}_3,\\ \\boldsymbol{\\alpha}_3-2\\boldsymbol{\\alpha}_1$.",
     "D. $\\boldsymbol{\\alpha}_1+2\\boldsymbol{\\alpha}_2,\\ \\boldsymbol{\\alpha}_2+2\\boldsymbol{\\alpha}_3,\\ \\boldsymbol{\\alpha}_3+2\\boldsymbol{\\alpha}_1$."
    ],
    "correctAnswer": "A",
    "explanation": "A 中三向量之和 $(\\alpha_1-\\alpha_2)+(\\alpha_2-\\alpha_3)+(\\alpha_3-\\alpha_1)=0$，存在不全为零的系数使组合为零，故线性相关。其余三组可写成 $(\\alpha_1,\\alpha_2,\\alpha_3)K$，对应 $|K|$ 分别为 $2$、$-7$、$9$，都非零，线性无关。选 A。",
    "keyPoints": [
     "线性相关的判定",
     "过渡矩阵行列式"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2007-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的合同与相似",
    "type": "choice",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 2 & -1 & -1 \\\\ -1 & 2 & -1 \\\\ -1 & -1 & 2 \\end{pmatrix}$，$\\boldsymbol{B} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$，则 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$（ ）",
    "options": [
     "A. 合同且相似.",
     "B. 合同，但不相似.",
     "C. 不合同，但相似.",
     "D. 既不合同，也不相似."
    ],
    "correctAnswer": "B",
    "explanation": "$A=3E-J$（$J$ 为全 1 矩阵，特征值 $3,0,0$），所以 $A$ 的特征值为 $0,3,3$；$B$ 的特征值为 $1,1,0$。两者都是实对称矩阵，特征值不同故不相似；但正惯性指数都是 2、负惯性指数都是 0，故合同。选 B。",
    "keyPoints": [
     "实对称矩阵相似看特征值",
     "合同看正负惯性指数"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2007-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "函数极限（泰勒公式）",
    "type": "blank",
    "question": "$\\lim_{x \\to 0}\\dfrac{\\arctan x - \\sin x}{x^3} = \\_\\_\\_\\_\\_\\_.$",
    "correctAnswer": "$-\\dfrac{1}{6}$",
    "explanation": "$\\arctan x=x-\\frac{x^3}{3}+o(x^3)$，$\\sin x=x-\\frac{x^3}{6}+o(x^3)$，相减得 $-\\frac{x^3}{6}+o(x^3)$，除以 $x^3$ 得极限 $-\\frac16$。",
    "keyPoints": [
     "泰勒展开",
     "arctan 与 sin 的三阶展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "参数方程求导与法线",
    "type": "blank",
    "question": "曲线 $\\begin{cases} x = \\cos t + \\cos^2 t \\\\ y = 1 + \\sin t \\end{cases}$ 上对应于 $t = \\dfrac{\\pi}{4}$ 的点处的法线斜率为 $\\_\\_\\_\\_\\_\\_.$",
    "correctAnswer": "$1+\\sqrt{2}$",
    "explanation": "$\\frac{dy}{dx}=\\frac{\\cos t}{-\\sin t-2\\sin t\\cos t}$，在 $t=\\frac\\pi4$ 处为 $\\frac{\\sqrt2/2}{-\\sqrt2/2-1}=-\\frac{1}{1+\\sqrt2}$。法线斜率是其负倒数 $1+\\sqrt2$。",
    "keyPoints": [
     "参数方程求导",
     "法线斜率为切线斜率负倒数"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "高阶导数",
    "type": "blank",
    "question": "设函数 $y = \\dfrac{1}{2x+3}$，则 $y^{(n)}(0) = \\_\\_\\_\\_\\_\\_.$",
    "correctAnswer": "$\\dfrac{(-1)^n 2^n n!}{3^{n+1}}$",
    "explanation": "$y=(2x+3)^{-1}$，逐次求导得 $y^{(n)}=(-1)^n n!\\,2^n(2x+3)^{-(n+1)}$，代入 $x=0$ 得 $\\frac{(-1)^n2^nn!}{3^{n+1}}$（可验证 $n=1$ 时为 $-\\frac29$）。",
    "keyPoints": [
     "(ax+b)^{-1} 的 n 阶导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二阶常系数非齐次线性微分方程",
    "type": "blank",
    "question": "二阶常系数非齐次线性微分方程 $y'' - 4y' + 3y = 2e^{2x}$ 的通解为 $\\_\\_\\_\\_\\_\\_.$",
    "correctAnswer": "$y=C_1e^{x}+C_2e^{3x}-2e^{2x}$",
    "explanation": "特征方程 $r^2-4r+3=0$ 的根为 $1,3$，齐次通解 $C_1e^x+C_2e^{3x}$。$2$ 不是特征根，设特解 $Ae^{2x}$，代入得 $(4-8+3)A=2$，$A=-2$。",
    "keyPoints": [
     "特征方程",
     "待定系数法求特解"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-15",
    "paperQuestionNumber": 15,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "多元复合函数求偏导",
    "type": "blank",
    "question": "设 $f(u,v)$ 是二元可微函数，$z = f\\left(\\dfrac{y}{x}, \\dfrac{x}{y}\\right)$，则 $x\\dfrac{\\partial z}{\\partial x} - y\\dfrac{\\partial z}{\\partial y} = \\_\\_\\_\\_\\_\\_.$",
    "correctAnswer": "$2\\left(\\dfrac{x}{y}f'_2-\\dfrac{y}{x}f'_1\\right)$",
    "explanation": "$z_x=-\\frac{y}{x^2}f'_1+\\frac1yf'_2$，$z_y=\\frac1xf'_1-\\frac{x}{y^2}f'_2$。于是 $xz_x=-\\frac yxf'_1+\\frac xyf'_2$，$yz_y=\\frac yxf'_1-\\frac xyf'_2$，相减得 $-2\\frac yxf'_1+2\\frac xyf'_2$。",
    "keyPoints": [
     "链式法则"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-16",
    "paperQuestionNumber": 16,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "矩阵的秩与幂零矩阵",
    "type": "blank",
    "question": "设矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$，则 $\\boldsymbol{A}^3$ 的秩为 $\\_\\_\\_\\_\\_\\_.$",
    "correctAnswer": "$1$",
    "explanation": "$A$ 把 $e_{j}$ 映到 $e_{j-1}$，是 4 阶移位矩阵。每乘一次 $A$，非零的次对角线向右上平移一格：$A^3$ 只有 $(1,4)$ 元为 1，其余为 0，故 $r(A^3)=1$。",
    "keyPoints": [
     "移位矩阵的幂",
     "矩阵的秩"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2007-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "变限积分求导与反函数",
    "type": "analysis",
    "question": "设 $f(x)$ 是区间 $\\left[0, \\dfrac{\\pi}{4}\\right]$ 上的单调、可导函数，且满足\n$$\\int_0^{f(x)} f^{-1}(t)\\,\\mathrm{d}t = \\int_0^x t\\frac{\\cos t - \\sin t}{\\sin t + \\cos t}\\,\\mathrm{d}t,$$\n其中 $f^{-1}$ 是 $f$ 的反函数，求 $f(x)$.",
    "correctAnswer": "$f(x)=\\ln(\\sin x+\\cos x)$，$x\\in\\left[0,\\frac{\\pi}{4}\\right]$",
    "explanation": "对等式两边关于 $x$ 求导，利用 $f^{-1}(f(x))=x$ 化简得到 $f'(x)$，积分后用 $x=0$ 时两边都为 0 定出常数。",
    "steps": [
     "两边对 $x$ 求导：$f^{-1}(f(x))\\,f'(x)=x\\dfrac{\\cos x-\\sin x}{\\sin x+\\cos x}$，即 $x f'(x)=x\\dfrac{\\cos x-\\sin x}{\\sin x+\\cos x}$。",
     "当 $x\\in\\left(0,\\frac\\pi4\\right]$ 时约去 $x$：$f'(x)=\\dfrac{\\cos x-\\sin x}{\\sin x+\\cos x}=\\dfrac{(\\sin x+\\cos x)'}{\\sin x+\\cos x}$。",
     "积分得 $f(x)=\\ln(\\sin x+\\cos x)+C$（由 $f$ 连续，在 $x=0$ 处也成立）。",
     "在原等式中令 $x=0$：右边为 0，左边 $\\int_0^{f(0)}f^{-1}(t)dt=0$。由于 $f$ 单调，$f^{-1}$ 在 $0$ 与 $f(0)$ 之间不变号且不恒为零（若 $f(0)\\neq0$），故 $f(0)=0$，得 $C=0$。",
     "所以 $f(x)=\\ln(\\sin x+\\cos x)$，$0\\le x\\le\\frac\\pi4$。"
    ],
    "keyPoints": [
     "变限积分求导",
     "反函数性质 f^{-1}(f(x))=x",
     "由初值定常数"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-18",
    "paperQuestionNumber": 18,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "旋转体体积与一元函数最值",
    "type": "analysis",
    "question": "设 $D$ 是位于曲线 $y = \\sqrt{x}a^{-\\frac{x}{2a}}\\,(a > 1,\\ 0 \\leqslant x < +\\infty)$ 下方、$x$ 轴上方的无界区域.\n\n（Ⅰ）求区域 $D$ 绕 $x$ 轴旋转一周所成旋转体的体积 $V(a)$；\n\n（Ⅱ）当 $a$ 为何值时，$V(a)$ 最小？并求此最小值.",
    "correctAnswer": "$V(a)=\\dfrac{\\pi a^2}{(\\ln a)^2}$；$a=e$ 时最小，最小值 $\\pi e^2$",
    "explanation": "按旋转体体积公式写出反常积分，换底为 $e$ 后用分部积分（或 Γ 积分）求出 $V(a)$，再对 $a$ 求导找最小值。",
    "steps": [
     "$V(a)=\\pi\\int_0^{+\\infty}y^2dx=\\pi\\int_0^{+\\infty}x\\,a^{-x/a}dx=\\pi\\int_0^{+\\infty}x\\,e^{-\\frac{\\ln a}{a}x}dx$。",
     "记 $k=\\frac{\\ln a}{a}>0$（因 $a>1$），$\\int_0^{+\\infty}xe^{-kx}dx=\\frac1{k^2}$，故 $V(a)=\\pi\\dfrac{a^2}{(\\ln a)^2}$。",
     "$V'(a)=\\pi\\dfrac{2a(\\ln a)^2-a^2\\cdot2\\ln a\\cdot\\frac1a}{(\\ln a)^4}=\\dfrac{2\\pi a(\\ln a-1)}{(\\ln a)^3}$。",
     "在 $(1,e)$ 上 $V'<0$，在 $(e,+\\infty)$ 上 $V'>0$，所以 $a=e$ 为唯一极小值点即最小值点，$V_{\\min}=V(e)=\\pi e^2$。"
    ],
    "keyPoints": [
     "旋转体体积",
     "反常积分",
     "求最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "可降阶的高阶微分方程",
    "type": "analysis",
    "question": "求微分方程 $y''(x+y'^2) = y'$ 满足初始条件 $y(1) = y'(1) = 1$ 的特解.",
    "correctAnswer": "$y=\\dfrac23x^{\\frac32}+\\dfrac13$",
    "explanation": "方程不显含 $y$，令 $p=y'$ 降为一阶；该一阶方程关于 $x$ 不易解，但把 $x$ 看成 $p$ 的函数时是一阶线性方程。",
    "steps": [
     "令 $p=y'$，则 $p'(x+p^2)=p$，即 $\\dfrac{dp}{dx}=\\dfrac{p}{x+p^2}$。",
     "改写为 $\\dfrac{dx}{dp}=\\dfrac{x+p^2}{p}$，即 $\\dfrac{dx}{dp}-\\dfrac1px=p$，这是以 $p$ 为自变量的一阶线性方程。",
     "乘积分因子 $\\frac1p$：$\\left(\\dfrac xp\\right)'_p=1$，得 $x=p^2+Cp$。",
     "由 $x=1$ 时 $p=y'(1)=1$ 得 $C=0$，故 $x=p^2$；又 $p(1)=1>0$，取 $y'=\\sqrt x$。",
     "积分得 $y=\\frac23x^{3/2}+C_1$，由 $y(1)=1$ 得 $C_1=\\frac13$，特解 $y=\\frac23x^{3/2}+\\frac13$。"
    ],
    "keyPoints": [
     "令 p=y' 降阶",
     "把 x 视为 p 的函数化为一阶线性方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "隐函数求导与复合函数高阶导数",
    "type": "analysis",
    "question": "已知函数 $f(u)$ 具有二阶导数，且 $f'(0) = 1$，函数 $y = y(x)$ 由方程 $y - xe^{y-1} = 1$ 所确定. 设 $z = f(\\ln y - \\sin x)$，求 $\\left.\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}\\right|_{x=0}$，$\\left.\\dfrac{\\mathrm{d}^2z}{\\mathrm{d}x^2}\\right|_{x=0}$.",
    "correctAnswer": "$\\left.\\dfrac{dz}{dx}\\right|_{x=0}=0$，$\\left.\\dfrac{d^2z}{dx^2}\\right|_{x=0}=1$",
    "explanation": "先由隐函数方程求出 $y(0),y'(0),y''(0)$，再对 $z=f(g(x))$（$g=\\ln y-\\sin x$）用链式法则求一阶、二阶导数。",
    "steps": [
     "$x=0$ 时由 $y-xe^{y-1}=1$ 得 $y(0)=1$。",
     "对方程求导：$y'-e^{y-1}-xe^{y-1}y'=0$，代入 $x=0,y=1$ 得 $y'(0)=1$。",
     "再求导：$y''-2e^{y-1}y'-xe^{y-1}(y'^2+y'')=0$，代入得 $y''(0)=2$。",
     "令 $g(x)=\\ln y-\\sin x$，则 $g(0)=0$，$g'=\\dfrac{y'}{y}-\\cos x$，$g'(0)=0$；$g''=\\dfrac{y''y-y'^2}{y^2}+\\sin x$，$g''(0)=1$。",
     "$z'=f'(g)g'$，$z''=f''(g)g'^2+f'(g)g''$。代入 $x=0$：$z'(0)=f'(0)\\cdot0=0$，$z''(0)=f''(0)\\cdot0+f'(0)\\cdot1=1$。"
    ],
    "keyPoints": [
     "隐函数求导",
     "复合函数二阶导数"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "罗尔定理与介值定理（证明）",
    "type": "analysis",
    "question": "设函数 $f(x),g(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内具有二阶导数且存在相等的最大值，$f(a) = g(a)$，$f(b) = g(b)$，证明：存在 $\\xi \\in (a,b)$，使得 $f''(\\xi) = g''(\\xi)$.",
    "correctAnswer": "证明题：令 $h=f-g$，找到 $h$ 的三个零点后两次使用罗尔定理",
    "explanation": "令 $h=f-g$，端点处 $h=0$；利用两函数有相同最大值，在内部再找到 $h$ 的一个零点，然后对 $h$ 用两次罗尔定理、对 $h'$ 再用一次。",
    "steps": [
     "令 $h(x)=f(x)-g(x)$，则 $h(a)=h(b)=0$。设 $M$ 为共同最大值，$f(c)=M$，$g(d)=M$，按常规解法设 $c,d\\in(a,b)$（题意中“在 $(a,b)$ 内存在相等的最大值”）。",
     "$h(c)=M-g(c)\\ge0$，$h(d)=f(d)-M\\le0$。若 $c=d$ 则 $h(c)=0$；否则由介值定理，存在 $e$ 介于 $c,d$ 之间使 $h(e)=0$。总之存在 $e\\in(a,b)$ 使 $h(e)=0$。",
     "在 $[a,e]$ 与 $[e,b]$ 上分别对 $h$ 用罗尔定理：存在 $\\xi_1\\in(a,e)$，$\\xi_2\\in(e,b)$ 使 $h'(\\xi_1)=h'(\\xi_2)=0$。",
     "在 $[\\xi_1,\\xi_2]$ 上对 $h'$ 用罗尔定理：存在 $\\xi\\in(\\xi_1,\\xi_2)\\subset(a,b)$ 使 $h''(\\xi)=0$，即 $f''(\\xi)=g''(\\xi)$。"
    ],
    "keyPoints": [
     "构造辅助函数",
     "介值定理",
     "罗尔定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数二"
    ],
    "chapter": "二重积分（对称性与极坐标）",
    "type": "analysis",
    "question": "设二元函数\n$$f(x,y) = \\begin{cases} x^2, & |x|+|y| \\leqslant 1, \\\\ \\dfrac{1}{\\sqrt{x^2+y^2}}, & 1 < |x|+|y| \\leqslant 2, \\end{cases}$$\n计算二重积分 $\\displaystyle\\iint_D f(x,y)\\,\\mathrm{d}\\sigma$，其中 $D = \\{(x,y) \\mid |x|+|y| \\leqslant 2\\}$.",
    "correctAnswer": "$\\dfrac13+4\\sqrt2\\ln(1+\\sqrt2)$",
    "explanation": "区域与被积函数关于两坐标轴都对称，只算第一象限再乘 4。内部菱形上直接积分 $x^2$，外圈用极坐标，直线 $x+y=c$ 在极坐标下为 $r=\\frac{c}{\\cos\\theta+\\sin\\theta}$。",
    "steps": [
     "记 $D_1=\\{|x|+|y|\\le1\\}$，$D_2=\\{1<|x|+|y|\\le2\\}$，被积函数关于 $x,y$ 都是偶函数，区域关于两轴对称。",
     "$\\iint_{D_1}x^2d\\sigma=4\\int_0^1dx\\int_0^{1-x}x^2dy=4\\int_0^1x^2(1-x)dx=4\\cdot\\frac1{12}=\\frac13$。",
     "$\\iint_{D_2}\\frac{d\\sigma}{\\sqrt{x^2+y^2}}=4\\int_0^{\\pi/2}d\\theta\\int_{\\frac1{\\cos\\theta+\\sin\\theta}}^{\\frac2{\\cos\\theta+\\sin\\theta}}\\frac1r\\,r\\,dr=4\\int_0^{\\pi/2}\\frac{d\\theta}{\\cos\\theta+\\sin\\theta}$。",
     "$\\cos\\theta+\\sin\\theta=\\sqrt2\\sin(\\theta+\\frac\\pi4)$，$\\int_0^{\\pi/2}\\frac{d\\theta}{\\sqrt2\\sin(\\theta+\\pi/4)}=\\frac1{\\sqrt2}\\int_{\\pi/4}^{3\\pi/4}\\csc u\\,du=\\frac{1}{\\sqrt2}\\cdot2\\ln(1+\\sqrt2)=\\sqrt2\\ln(1+\\sqrt2)$。",
     "故 $\\iint_{D_2}=4\\sqrt2\\ln(1+\\sqrt2)$，总和 $\\dfrac13+4\\sqrt2\\ln(1+\\sqrt2)$。"
    ],
    "keyPoints": [
     "积分区域对称性",
     "分区域积分",
     "极坐标"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "高等数学"
    ]
   },
   {
    "id": "m2-2007-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "线性方程组的公共解",
    "type": "analysis",
    "question": "设线性方程组\n$$\\begin{cases} x_1 + x_2 + x_3 = 0, \\\\ x_1 + 2x_2 + ax_3 = 0, \\\\ x_1 + 4x_2 + a^2x_3 = 0, \\end{cases} \\quad \\text{①}$$\n与方程\n$$x_1 + 2x_2 + x_3 = a - 1 \\quad \\text{②}$$\n有公共解，求 $a$ 的值及所有公共解.",
    "correctAnswer": "$a=1$ 时公共解为 $k(-1,0,1)^T$（$k$ 任意）；$a=2$ 时唯一公共解 $(0,1,-1)^T$",
    "explanation": "方程组①的系数行列式是范德蒙德行列式 $(a-1)(a-2)$。$a\\ne1,2$ 时①只有零解，代入②要求 $a=1$，矛盾；再分别讨论 $a=1$、$a=2$。",
    "steps": [
     "①的系数行列式 $\\begin{vmatrix}1&1&1\\\\1&2&a\\\\1&4&a^2\\end{vmatrix}=(a-1)(a-2)$。",
     "若 $a\\ne1,2$：①只有零解，零解满足②当且仅当 $a-1=0$，矛盾，无公共解。",
     "若 $a=1$：①化为 $x_1+x_2+x_3=0,\\ x_2=0$，通解 $k(-1,0,1)^T$；此时②为 $x_1+2x_2+x_3=0$，这些解都满足，故公共解为 $k(-1,0,1)^T$，$k$ 为任意常数。",
     "若 $a=2$：①化为 $x_1+x_2+x_3=0,\\ x_2+x_3=0$，即 $x_1=0,x_2=-x_3$，通解 $k(0,1,-1)^T$；代入②：$2k-k=k=a-1=1$，得唯一公共解 $(0,1,-1)^T$。"
    ],
    "keyPoints": [
     "范德蒙德行列式",
     "联立方程组求公共解",
     "分类讨论"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "线性代数"
    ]
   },
   {
    "id": "m2-2007-24",
    "paperQuestionNumber": 24,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数二"
    ],
    "chapter": "实对称矩阵的特征值与特征向量",
    "type": "analysis",
    "question": "设 3 阶实对称矩阵 $\\boldsymbol{A}$ 的特征值为 $\\lambda_1 = 1,\\ \\lambda_2 = 2,\\ \\lambda_3 = -2$，$\\boldsymbol{\\alpha}_1 = (1,-1,1)^T$ 是 $\\boldsymbol{A}$ 的属于 $\\lambda_1$ 的一个特征向量. 记 $\\boldsymbol{B} = \\boldsymbol{A}^5 - 4\\boldsymbol{A}^3 + \\boldsymbol{E}$，其中 $\\boldsymbol{E}$ 为 3 阶单位矩阵.\n\n（Ⅰ）验证 $\\boldsymbol{\\alpha}_1$ 是矩阵 $\\boldsymbol{B}$ 的特征向量，并求 $\\boldsymbol{B}$ 的全部特征值与特征向量；\n\n（Ⅱ）求矩阵 $\\boldsymbol{B}$.",
    "correctAnswer": "$B$ 的特征值为 $-2,1,1$；属于 $-2$ 的特征向量 $k_1(1,-1,1)^T$（$k_1\\ne0$），属于 $1$ 的特征向量 $k_2(1,1,0)^T+k_3(-1,0,1)^T$（$k_2,k_3$ 不全为 0）；$B=\\begin{pmatrix}0&1&-1\\\\1&0&1\\\\-1&1&0\\end{pmatrix}$",
    "explanation": "若 $A\\alpha=\\lambda\\alpha$，则 $B\\alpha=(\\lambda^5-4\\lambda^3+1)\\alpha$。由此得 $B$ 的特征值；$B$ 也是实对称矩阵，属于 1 的特征向量与 $\\alpha_1$ 正交，最后用 $B=E-\\alpha_1\\alpha_1^T$ 或 $P\\Lambda P^{-1}$ 求出 $B$。",
    "steps": [
     "$B\\alpha_1=A^5\\alpha_1-4A^3\\alpha_1+\\alpha_1=(1-4+1)\\alpha_1=-2\\alpha_1$，所以 $\\alpha_1$ 是 $B$ 属于 $-2$ 的特征向量。",
     "$B$ 的特征值为 $\\varphi(\\lambda_i)$，$\\varphi(t)=t^5-4t^3+1$：$\\varphi(1)=-2$，$\\varphi(2)=32-32+1=1$，$\\varphi(-2)=-32+32+1=1$。故特征值为 $-2,1,1$。",
     "$B$ 为实对称矩阵，属于 1 的特征向量与 $\\alpha_1$ 正交：$x_1-x_2+x_3=0$，基础解系 $(1,1,0)^T,(-1,0,1)^T$。属于 $-2$：$k_1\\alpha_1\\ (k_1\\ne0)$；属于 1：$k_2(1,1,0)^T+k_3(-1,0,1)^T$（不全为 0）。",
     "由于 $B$ 在 $\\alpha_1$ 方向乘 $-2$、在其正交补上为恒等，$B=E-3\\cdot\\dfrac{\\alpha_1\\alpha_1^T}{\\alpha_1^T\\alpha_1}=E-\\alpha_1\\alpha_1^T$。",
     "$\\alpha_1\\alpha_1^T=\\begin{pmatrix}1&-1&1\\\\-1&1&-1\\\\1&-1&1\\end{pmatrix}$，故 $B=\\begin{pmatrix}0&1&-1\\\\1&0&1\\\\-1&1&0\\end{pmatrix}$。"
    ],
    "keyPoints": [
     "矩阵多项式的特征值",
     "实对称矩阵不同特征值的特征向量正交",
     "由特征分解求矩阵"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数二",
     "线性代数"
    ]
   }
  ]
 }
]
