import type { ExamPaper } from '../types'

/**
 * 自动生成：/workspace 真题收集脚本输出（原题 + 答案 + 解析）。请勿手改，改源数据后重新生成。
 */
export const MATH1_EXTRA_EXAM_PAPERS: ExamPaper[] = [
 {
  "id": "paper-math1-2026",
  "year": 2026,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2026 全国统考",
  "title": "2026 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2026 年数一全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://www.kaoyan.cn/ 掌上考研《2026 年全国硕士研究生招生考试数学（一）真题及答案》PDF",
   "https://www.eduego.com/ 在职研究生招生信息网《2026 年全国硕士研究生招生考试 真题及参考答案完整版 数学（一）》PDF",
   "https://github.com/zhongguohaoqingnian-dev/kaoyan-math-review（2026 数一，整理版题面与答案）",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2026年考研数学二答案与解析.md（与数二共用的第 1、3、5、12、17、21 题核对）"
  ],
  "questions": [
   {
    "id": "m1-2026-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·隐函数求偏导",
    "type": "choice",
    "question": "设函数 $z=z(x,y)$ 由方程 $x-az=\\mathrm e^{y+az}$（$a$ 是非 0 常数）确定，则（　）",
    "options": [
     "A. $\\dfrac{\\partial z}{\\partial x}-\\dfrac{\\partial z}{\\partial y}=\\dfrac1a$",
     "B. $\\dfrac{\\partial z}{\\partial x}+\\dfrac{\\partial z}{\\partial y}=\\dfrac1a$",
     "C. $\\dfrac{\\partial z}{\\partial x}-\\dfrac{\\partial z}{\\partial y}=-\\dfrac1a$",
     "D. $\\dfrac{\\partial z}{\\partial x}+\\dfrac{\\partial z}{\\partial y}=-\\dfrac1a$"
    ],
    "correctAnswer": "A",
    "explanation": "记 $F=x-az-\\mathrm e^{y+az}$，则 $F_x=1$，$F_y=-\\mathrm e^{y+az}$，$F_z=-a(1+\\mathrm e^{y+az})$。于是 $z_x=\\dfrac{1}{a(1+\\mathrm e^{y+az})}$，$z_y=-\\dfrac{\\mathrm e^{y+az}}{a(1+\\mathrm e^{y+az})}$，相减得 $z_x-z_y=\\dfrac1a$。选 A。",
    "ownSolution": "直接对原方程两边求偏导。对 $x$ 求导：$1-a z_x=\\mathrm e^{y+az}\\cdot a z_x$，得 $z_x=\\dfrac{1}{a(1+\\mathrm e^{y+az})}$；对 $y$ 求导：$-a z_y=\\mathrm e^{y+az}(1+a z_y)$，得 $z_y=-\\dfrac{\\mathrm e^{y+az}}{a(1+\\mathrm e^{y+az})}$。两式相减，$z_x-z_y=\\dfrac{1+\\mathrm e^{y+az}}{a(1+\\mathrm e^{y+az})}=\\dfrac1a$。选 A。",
    "keyPoints": [
     "隐函数求偏导公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数收敛域",
    "type": "choice",
    "question": "幂级数 $\\sum\\limits_{n=1}^{\\infty}\\left(\\dfrac{3+(-1)^n}{4}\\right)^nx^{2n}$ 的收敛域是（　）",
    "options": [
     "A. $[-2,2]$",
     "B. $[-1,1]$",
     "C. $(-2,2)$",
     "D. $(-1,1)$"
    ],
    "correctAnswer": "D",
    "explanation": "$n$ 为偶数时系数为 $1^n=1$，$n$ 为奇数时为 $\\left(\\frac12\\right)^n$。由根值法，$\\varlimsup\\sqrt[n]{|c_nx^{2n}|}=x^2$，收敛半径为 1。在 $x=\\pm1$ 处偶数项恒为 1，通项不趋于 0，级数发散。故收敛域为 $(-1,1)$，选 D。",
    "ownSolution": "按 $n$ 的奇偶拆成两个子级数。$n=2k$ 时通项为 $x^{4k}$，$\\sum x^{4k}$ 收敛当且仅当 $|x|<1$；$n=2k+1$ 时通项为 $\\frac12 x^2\\left(\\frac{x^4}{4}\\right)^k$，收敛当且仅当 $|x|<\\sqrt2$。原级数收敛当且仅当两个子级数都收敛，即 $|x|<1$。端点 $x=\\pm1$ 处偶数项恒为 $1$，通项不趋于 $0$，发散。故收敛域为 $(-1,1)$。选 D。",
    "keyPoints": [
     "幂级数收敛半径（根值法/上极限）",
     "端点敛散性"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·极值与凹凸性",
    "type": "choice",
    "question": "设函数 $f(x)$ 在区间 $[-1,1]$ 上有定义，则（　）",
    "options": [
     "A. 当 $f(x)$ 在 $(-1,0)$ 单调递减，在 $(0,1)$ 单调递增时，$f(0)$ 是极小值",
     "B. 当 $f(0)$ 是极小值时，$f(x)$ 在 $(-1,0)$ 单调递减，在 $(0,1)$ 单调递增",
     "C. 当 $f(x)$ 的图形在 $[-1,1]$ 上是凹的时，$\\dfrac{f(x)-f(1)}{x-1}$ 在 $[-1,1)$ 上单调递增",
     "D. 当 $\\dfrac{f(x)-f(1)}{x-1}$ 在 $[-1,1)$ 上单调递增时，$f(x)$ 的图形在 $[-1,1]$ 上是凹的"
    ],
    "correctAnswer": "C",
    "explanation": "A：$f$ 未必在 0 连续，如在单调性不变的前提下把 $f(0)$ 改成很大的值，$f(0)$ 便不是极小值。B：极小值只是局部性质，如 $f(x)=x^2\\left(2+\\sin\\frac1x\\right)$（$f(0)=0$）在 0 取极小值，但在 0 的任何一侧都不单调。C：凹（下凸）函数的割线斜率关于端点单调不减，固定右端点 1，左端点右移时斜率递增，正确。D 反例：$f(x)=(x-1)^2(x+3)$，割线斜率为 $(x-1)(x+3)$，在 $[-1,1)$ 上递增，但 $f''(x)=6x+2$ 变号，图形不是凹的。选 C。",
    "ownSolution": "只看 C。取 $-1\\le x_1<x_2<1$，记 $\\lambda=\\dfrac{1-x_2}{1-x_1}\\in(0,1)$，则 $x_2=\\lambda x_1+(1-\\lambda)\\cdot1$。$f$ 为凹函数（图象下凸），故 $f(x_2)\\le\\lambda f(x_1)+(1-\\lambda)f(1)$，即 $f(x_2)-f(1)\\le\\lambda\\big(f(x_1)-f(1)\\big)$。两边除以 $x_2-1=\\lambda(x_1-1)<0$，不等号反向，得 $\\dfrac{f(x_2)-f(1)}{x_2-1}\\ge\\dfrac{f(x_1)-f(1)}{x_1-1}$，即斜率单调递增，C 正确。\n\nA 错：取 $f(x)=x^2\\ (x\\ne0)$，$f(0)=1$，在 $(-1,0)$ 递减、$(0,1)$ 递增，但 $f(0)=1$ 不是极小值。B 错：$f(x)=x^2\\left(2+\\sin\\frac1x\\right)\\ (x\\ne0)$，$f(0)=0$，$f(x)\\ge x^2\\ge0$ 故 $f(0)$ 是极小值，但 $f'(x)=2x\\left(2+\\sin\\frac1x\\right)-\\cos\\frac1x$ 在 $0$ 附近无限次变号，$f$ 在 $(0,1)$ 上不单调。D 错：$f(x)=(x-1)^2(x+3)$ 时斜率为 $(x-1)(x+3)$，在 $[-1,1)$ 上递增，但 $f''(x)=6x+2$ 在 $x=-\\frac13$ 处变号，图形不是凹的。选 C。",
    "keyPoints": [
     "极值的定义",
     "凹函数的割线斜率性质"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·三重积分（柱面/球面坐标）",
    "type": "choice",
    "question": "设 $\\Omega$ 是由曲面 $z=\\sqrt{4-x^2-y^2}$ 与 $z=\\sqrt{x^2+y^2}$ 围成的有界区域，$f(u)$ 为连续函数，则 $\\iiint\\limits_{\\Omega}f(x^2+y^2+z^2)\\,\\mathrm dV=$（　）",
    "options": [
     "A. $\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{2}\\mathrm dr\\int_r^{\\sqrt{4-r^2}}f(r^2+z^2)\\,r\\,\\mathrm dz$",
     "B. $\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{\\sqrt2}\\mathrm dr\\int_0^{\\sqrt{4-r^2}}f(r^2+z^2)\\,r\\,\\mathrm dz$",
     "C. $\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{\\frac\\pi4}\\mathrm d\\varphi\\int_0^{2}f(r^2)\\,r^2\\sin\\varphi\\,\\mathrm dr$",
     "D. $\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{\\frac\\pi2}\\mathrm d\\varphi\\int_0^{2}f(r^2)\\,r^2\\sin\\varphi\\,\\mathrm dr$"
    ],
    "correctAnswer": "C",
    "explanation": "两曲面交于 $x^2+y^2=2,\\ z=\\sqrt2$。球面坐标下，上半球面是 $r=2$，圆锥面 $z=\\sqrt{x^2+y^2}$ 是 $\\varphi=\\frac\\pi4$，区域为 $0\\le\\theta\\le2\\pi,\\ 0\\le\\varphi\\le\\frac\\pi4,\\ 0\\le r\\le2$，体积元 $r^2\\sin\\varphi$，即 C。柱面坐标下应为 $0\\le r\\le\\sqrt2,\\ r\\le z\\le\\sqrt{4-r^2}$ 且带因子 $r$，A 的 $r$ 上限应为 $\\sqrt2$，B 的 $z$ 下限应为 $r$。选 C。",
    "ownSolution": "直接用球面坐标。锥面 $z=\\sqrt{x^2+y^2}$ 与 $z$ 轴的夹角为 $\\frac\\pi4$，球面 $x^2+y^2+z^2=4$ 的半径为 $2$，区域可写成 $0\\le\\theta\\le2\\pi$，$0\\le\\varphi\\le\\frac\\pi4$，$0\\le r\\le2$，体积元 $r^2\\sin\\varphi\\,\\mathrm dr\\,\\mathrm d\\varphi\\,\\mathrm d\\theta$，被积函数 $f(x^2+y^2+z^2)=f(r^2)$，即 C。A、B 是柱面坐标的错误写法：柱面坐标下 $r$ 的上限是两曲面交线处的 $\\sqrt2$（不是 $2$），$z$ 的下限是锥面 $z=r$（不是 $0$）。",
    "keyPoints": [
     "球面坐标",
     "柱面坐标",
     "锥面与球面围成区域"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·初等矩阵与伴随矩阵",
    "type": "choice",
    "question": "单位矩阵经过若干次两行互换得到的矩阵为置换矩阵，设 $A$ 为 $n$ 阶置换矩阵，$A^*$ 为 $A$ 的伴随矩阵，则（　）",
    "options": [
     "A. $A^*$ 为置换矩阵",
     "B. $A^{-1}$ 为置换矩阵",
     "C. $A^*=A^{-1}$",
     "D. $A^*=-A^{-1}$"
    ],
    "correctAnswer": "B",
    "explanation": "$A=P_1P_2\\cdots P_s$，每个 $P_i$ 是互换两行的初等矩阵，满足 $P_i^{-1}=P_i$，所以 $A^{-1}=P_s\\cdots P_1$ 仍是置换矩阵，B 正确。$|A|=(-1)^s$，$A^*=|A|A^{-1}=(-1)^sA^{-1}$：$s$ 为奇数时 $A^*=-A^{-1}$ 不是置换矩阵且 C 不成立，$s$ 为偶数时 D 不成立。选 B。",
    "ownSolution": "置换矩阵是正交矩阵：$A^{\\mathrm T}A=E$，故 $A^{-1}=A^{\\mathrm T}$。转置仍是置换矩阵（行置换变列置换），B 正确。再看其余选项：取二阶行互换矩阵 $A=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$，则 $A^{-1}=A$，$|A|=-1$，$A^*=|A|A^{-1}=-A$，含 $-1$ 元素不是置换矩阵，A 错；此时 $A^*\\ne A^{-1}$，C 错；取 $A=E$ 则 $A^*=E=A^{-1}$，D 错。选 B。",
    "keyPoints": [
     "初等矩阵的逆",
     "伴随矩阵 $A^*=|A|A^{-1}$"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2026-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量组·线性表示与方程组有解",
    "type": "choice",
    "question": "设 $A,B$ 为 $n$ 阶矩阵，$\\beta$ 是 $n$ 维列向量，若 $A$ 的列向量组可由 $B$ 的列向量组线性表示，则（　）",
    "options": [
     "A. 当 $Ax=\\beta$ 有解时，$Bx=\\beta$ 有解",
     "B. 当 $A^{\\mathrm T}x=\\beta$ 有解时，$B^{\\mathrm T}x=\\beta$ 有解",
     "C. 当 $Bx=\\beta$ 有解时，$Ax=\\beta$ 有解",
     "D. 当 $B^{\\mathrm T}x=\\beta$ 有解时，$A^{\\mathrm T}x=\\beta$ 有解"
    ],
    "correctAnswer": "A",
    "explanation": "由题设存在矩阵 $C$ 使 $A=BC$。若 $Ax_0=\\beta$，则 $B(Cx_0)=\\beta$，A 正确。C、D 反例：$A=O,\\ B=E,\\ \\beta\\ne0$。B 反例（$n=2$）：$B=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$（列都是 $(1,0)^{\\mathrm T}$ 的倍数），$\\beta=(0,1)^{\\mathrm T}$ 时 $A^{\\mathrm T}x=\\beta$ 有解而 $B^{\\mathrm T}x=\\beta$ 无解。选 A。",
    "ownSolution": "用列空间的语言说：$A$ 的列可由 $B$ 的列线性表示，就是 $\\operatorname{col}(A)\\subseteq\\operatorname{col}(B)$。$Ax=\\beta$ 有解当且仅当 $\\beta\\in\\operatorname{col}(A)$，此时 $\\beta\\in\\operatorname{col}(B)$，即 $Bx=\\beta$ 有解，A 正确。\n\n其余三项都可用小反例否定。C、D：取 $n=1$，$A=[0]$，$B=[1]$，$\\beta=1$（$A$ 的列 $0$ 可由 $B$ 的列 $1$ 表示）。$Bx=\\beta$ 与 $B^{\\mathrm T}x=\\beta$ 都有解（$x=1$），$Ax=\\beta$ 与 $A^{\\mathrm T}x=\\beta$ 都无解。B：取 $n=2$，$A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，$\\beta=(1,0)^{\\mathrm T}$，$A$ 的列可由 $B$ 的列表示，$A^{\\mathrm T}x=\\beta$ 有解（$x_1=1$）而 $B^{\\mathrm T}x=\\beta$ 无解。选 A。",
    "keyPoints": [
     "线性表示的矩阵形式 $A=BC$",
     "列空间包含关系"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2026-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型·特征值与二次曲面",
    "type": "choice",
    "question": "设二次型 $f(x_1,x_2,x_3)=a(x_1^2+x_2^2+x_3^2)+4x_1x_2+4x_1x_3+4x_2x_3$．若方程 $f(x_1,x_2,x_3)=-1$ 表示的曲面为圆柱面，则（　）",
    "options": [
     "A. $a=-4$，且 $f(x_1,x_2,x_3)$ 的规范形为 $-y_1^2-y_2^2-y_3^2$",
     "B. $a=-4$，且 $f(x_1,x_2,x_3)$ 在正交变换下的标准形为 $-6y_1^2-6y_2^2$",
     "C. $a=2$，且 $f(x_1,x_2,x_3)$ 的规范形为 $-y_1^2-y_2^2-y_3^2$",
     "D. $a=2$，且 $f(x_1,x_2,x_3)$ 在正交变换下的标准形为 $-6y_1^2-6y_2^2$"
    ],
    "correctAnswer": "B",
    "explanation": "二次型矩阵 $aE+2(J-E)$（$J$ 为全 1 矩阵）的特征值为 $a+4,\\ a-2,\\ a-2$。圆柱面要求有一个特征值为 0、另两个相等且与 $-1$ 同号（为负）。$a=2$ 时特征值为 $6,0,0$，$6y_1^2=-1$ 无图形；$a=-4$ 时特征值为 $0,-6,-6$，标准形 $-6y_1^2-6y_2^2=-1$ 是圆柱面。选 B。",
    "ownSolution": "先找特征向量。$(1,1,1)^{\\mathrm T}$ 是特征向量，对应特征值 $a+4$；与 $(1,1,1)^{\\mathrm T}$ 正交的向量对应的特征值都是 $a-2$（直接代入可验），故三个特征值为 $a+4,a-2,a-2$。$f=-1$ 要表示圆柱面，需要恰一个特征值为 $0$ 且其余两个同为负（这样 $-6y_1^2-6y_2^2=-1$ 是椭圆柱面；若其余两个为正，$f=-1$ 无实点）。$a=2$ 时特征值为 $6,0,0$，方程 $6y_1^2=-1$ 无解；$a=-4$ 时特征值为 $0,-6,-6$，正交标准形为 $-6y_1^2-6y_2^2=-1$，是圆柱面。A 的规范形写了三项（秩 3），与特征值不符；D 的 $a=2$ 对不上。选 B。",
    "keyPoints": [
     "二次型的正交标准形",
     "特征值",
     "二次曲面类型"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2026-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·期望与方差",
    "type": "choice",
    "question": "设随机变量 $X\\sim N(1,2)$，令 $f(t)=E\\big[(X+t)^2\\big]$，则 $f(t)$ 的最小值点和最小值分别为（　）",
    "options": [
     "A. $1,2$",
     "B. $1,4$",
     "C. $-1,2$",
     "D. $-1,4$"
    ],
    "correctAnswer": "C",
    "explanation": "$E(X^2)=DX+(EX)^2=3$，$f(t)=E(X^2)+2tEX+t^2=t^2+2t+3=(t+1)^2+2$，最小值点 $t=-1$，最小值 2。选 C。",
    "ownSolution": "把平方拆成中心化形式：$(X+t)^2=\\big[(X-1)+(t+1)\\big]^2$。$X-1$ 的均值为 $0$、方差为 $2$，展开取期望，交叉项为 $0$，得 $f(t)=E(X-1)^2+(t+1)^2=2+(t+1)^2$。最小值点 $t=-1$，最小值 $2$。选 C。",
    "keyPoints": [
     "期望的线性性",
     "$E(X^2)=DX+(EX)^2$"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2026-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·线性变换",
    "type": "choice",
    "question": "设连续型随机变量 $X$ 的分布函数为 $F(x)$，随机变量 $Y$ 的分布函数为 $F(ay+b)$，$X$ 的数学期望为 $\\mu$，方差为 $\\sigma^2\\ (\\sigma>0)$，若 $Y$ 的数学期望和方差分别为 0 和 1，则（　）",
    "options": [
     "A. $a=\\sigma,\\ b=\\mu$",
     "B. $a=\\sigma,\\ b=-\\mu$",
     "C. $a=\\dfrac1\\sigma,\\ b=\\mu$",
     "D. $a=\\dfrac1\\sigma,\\ b=-\\mu$"
    ],
    "correctAnswer": "A",
    "explanation": "$F(ay+b)$ 作为分布函数须关于 $y$ 单调不减且趋于 0、1，故 $a>0$，此时 $F(ay+b)=P\\{X\\le ay+b\\}=P\\left\\{\\frac{X-b}{a}\\le y\\right\\}$，即 $Y$ 与 $\\frac{X-b}{a}$ 同分布。由 $EY=\\frac{\\mu-b}{a}=0$ 得 $b=\\mu$，由 $DY=\\frac{\\sigma^2}{a^2}=1$ 得 $a=\\sigma$。选 A。",
    "ownSolution": "先看 $a$ 的符号。$F(ay+b)$ 作为 $y$ 的分布函数，当 $y\\to+\\infty$ 时必须趋于 $1$，即 $ay+b\\to+\\infty$，故 $a>0$。此时 $P\\{Y\\le y\\}=P\\{X\\le ay+b\\}=P\\left\\{\\frac{X-b}{a}\\le y\\right\\}$，即 $Y$ 与 $\\frac{X-b}{a}$ 同分布——这正是标准化变换。$EY=\\frac{\\mu-b}{a}=0$ 得 $b=\\mu$；$DY=\\frac{\\sigma^2}{a^2}=1$ 且 $a>0$，得 $a=\\sigma$。选 A。",
    "keyPoints": [
     "分布函数与随机变量的线性变换",
     "期望方差的性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2026-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布·条件概率",
    "type": "choice",
    "question": "设随机变量 $X$ 的概率分布为 $P\\{X=k\\}=\\dfrac{1}{2^{k+1}}+\\dfrac{1}{3^k}\\ (k=1,2,\\cdots)$，则对于正整数 $m,n$，有（　）",
    "options": [
     "A. $P\\{X>m+n\\mid X>m\\}=P\\{X>m\\}$",
     "B. $P\\{X>m+n\\mid X>m\\}=P\\{X>n\\}$",
     "C. $P\\{X>m+n\\mid X>m\\}>P\\{X>m\\}$",
     "D. $P\\{X>m+n\\mid X>m\\}>P\\{X>n\\}$"
    ],
    "correctAnswer": "D",
    "explanation": "求尾概率：$P\\{X>k\\}=\\sum_{j>k}\\left(\\frac1{2^{j+1}}+\\frac1{3^j}\\right)=\\frac12\\left(\\frac1{2^k}+\\frac1{3^k}\\right)$。于是 $P\\{X>m+n\\mid X>m\\}=\\dfrac{2^{-m}\\cdot2^{-n}+3^{-m}\\cdot3^{-n}}{2^{-m}+3^{-m}}$，它是 $2^{-n}$ 与 $3^{-n}$ 的加权平均，且较大的 $2^{-n}$ 权重 $\\frac{2^{-m}}{2^{-m}+3^{-m}}>\\frac12$，所以严格大于等权平均 $\\frac12(2^{-n}+3^{-n})=P\\{X>n\\}$，D 对、B 错。A、C 与 $m,n$ 的大小有关（如 $m=1$、$n$ 很大时条件概率小于 $P\\{X>1\\}=\\frac5{12}$），不恒成立。选 D。",
    "ownSolution": "先算尾概率：$P\\{X>k\\}=\\sum_{j>k}\\left(\\frac1{2^{j+1}}+\\frac1{3^j}\\right)=\\frac1{2^{k+1}}+\\frac1{2\\cdot3^k}=\\frac12\\left(\\frac1{2^k}+\\frac1{3^k}\\right)$。于是 $P\\{X>m+n\\mid X>m\\}=\\dfrac{2^{-m}\\cdot2^{-n}+3^{-m}\\cdot3^{-n}}{2^{-m}+3^{-m}}$，这是 $2^{-n}$ 与 $3^{-n}$ 的加权平均，权重分别为 $\\lambda=\\frac{2^{-m}}{2^{-m}+3^{-m}}$ 与 $1-\\lambda$。由于 $2^{-m}>3^{-m}$，$\\lambda>\\frac12$，较大的 $2^{-n}$ 占了更大权重，故加权平均严格大于等权平均 $\\frac12(2^{-n}+3^{-n})=P\\{X>n\\}$，D 正确、B 错误。\n\n再看 A、C：固定 $m$ 让 $n\\to\\infty$，条件概率趋于 $0$，而 $P\\{X>m\\}$ 是固定正数，故条件概率不可能恒等于或恒大于 $P\\{X>m\\}$，A、C 错误。选 D。",
    "keyPoints": [
     "尾概率求和",
     "条件概率",
     "无记忆性的比较"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2026-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·向量积与散度",
    "type": "blank",
    "question": "设向量 $\\boldsymbol v_1=(0,x,z)$，$\\boldsymbol v_2=(y,0,1)$，令 $\\boldsymbol F(x,y,z)=\\boldsymbol v_1\\times\\boldsymbol v_2$，则 $\\operatorname{div}\\boldsymbol F=$ ________",
    "correctAnswer": "$1+z$",
    "explanation": "$\\boldsymbol v_1\\times\\boldsymbol v_2=\\begin{vmatrix}\\boldsymbol i&\\boldsymbol j&\\boldsymbol k\\\\0&x&z\\\\y&0&1\\end{vmatrix}=(x,\\ yz,\\ -xy)$，$\\operatorname{div}\\boldsymbol F=\\frac{\\partial x}{\\partial x}+\\frac{\\partial(yz)}{\\partial y}+\\frac{\\partial(-xy)}{\\partial z}=1+z$。",
    "ownSolution": "用恒等式 $\\operatorname{div}(\\boldsymbol v_1\\times\\boldsymbol v_2)=\\boldsymbol v_2\\cdot(\\nabla\\times\\boldsymbol v_1)-\\boldsymbol v_1\\cdot(\\nabla\\times\\boldsymbol v_2)$。$\\nabla\\times\\boldsymbol v_1=\\nabla\\times(0,x,z)=(0,0,1)$，$\\nabla\\times\\boldsymbol v_2=\\nabla\\times(y,0,1)=(0,0,-1)$，故 $\\operatorname{div}\\boldsymbol F=(y,0,1)\\cdot(0,0,1)-(0,x,z)\\cdot(0,0,-1)=1+z$。",
    "keyPoints": [
     "向量积",
     "散度"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·未定式极限",
    "type": "blank",
    "question": "$\\lim\\limits_{x\\to0}\\left(\\dfrac1x-\\dfrac{\\ln(1+x)}{x\\sin x}\\right)=$ ________",
    "correctAnswer": "$\\dfrac12$",
    "explanation": "通分得 $\\dfrac{\\sin x-\\ln(1+x)}{x\\sin x}$，分母 $\\sim x^2$；分子 $=\\left(x+o(x^2)\\right)-\\left(x-\\frac{x^2}2+o(x^2)\\right)=\\frac{x^2}{2}+o(x^2)$，极限为 $\\frac12$。",
    "ownSolution": "通分后用两次洛必达法则。原式 $=\\dfrac{\\sin x-\\ln(1+x)}{x\\sin x}$，分子分母在 $x=0$ 处都为 $0$。求导一次得 $\\dfrac{\\cos x-\\frac1{1+x}}{\\sin x+x\\cos x}$，仍为 $\\frac00$ 型；再求导一次得 $\\dfrac{-\\sin x+\\frac1{(1+x)^2}}{2\\cos x-x\\sin x}$，$x=0$ 处为 $\\dfrac{1}{2}$。故极限为 $\\frac12$。",
    "keyPoints": [
     "泰勒展开",
     "通分化为 $\\frac00$ 型"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·参数方程求二阶导",
    "type": "blank",
    "question": "设函数 $y=y(x)$ 由参数方程 $\\begin{cases}x=2\\sin^2t,\\\\y=t+\\cos t\\end{cases}\\ \\left(t\\in\\left(0,\\dfrac\\pi2\\right)\\right)$ 确定，则 $\\left.\\dfrac{\\mathrm d^2y}{\\mathrm dx^2}\\right|_{t=\\frac\\pi4}=$ ________",
    "correctAnswer": "$-\\dfrac{\\sqrt2}{8}$",
    "explanation": "$x'(t)=4\\sin t\\cos t=2\\sin2t$，$y'(t)=1-\\sin t$，$\\dfrac{\\mathrm dy}{\\mathrm dx}=\\dfrac{1-\\sin t}{2\\sin2t}$。$\\dfrac{\\mathrm d^2y}{\\mathrm dx^2}=\\dfrac{1}{2\\sin2t}\\cdot\\dfrac{\\mathrm d}{\\mathrm dt}\\dfrac{1-\\sin t}{2\\sin2t}=\\dfrac{-\\cos t\\sin2t-2(1-\\sin t)\\cos2t}{4\\sin^32t}$。$t=\\frac\\pi4$ 时 $\\cos2t=0$，$\\sin2t=1$，得 $\\dfrac{-\\frac{\\sqrt2}2}{4}=-\\dfrac{\\sqrt2}8$（sympy 验算一致）。",
    "ownSolution": "用参数方程二阶导公式 $\\dfrac{\\mathrm d^2y}{\\mathrm dx^2}=\\dfrac{x'y''-y'x''}{(x')^3}$。$x'(t)=4\\sin t\\cos t$，$x''(t)=4\\cos2t$，$y'(t)=1-\\sin t$，$y''(t)=-\\cos t$。$t=\\frac\\pi4$ 时 $x'=2$，$x''=0$，$y''=-\\frac{\\sqrt2}{2}$，代入得 $\\dfrac{2\\cdot\\left(-\\frac{\\sqrt2}{2}\\right)-0}{2^3}=-\\dfrac{\\sqrt2}{8}$。",
    "keyPoints": [
     "参数方程二阶导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·反常积分",
    "type": "blank",
    "question": "$\\displaystyle\\int_1^{+\\infty}\\frac{\\ln(1+x)}{x^2}\\,\\mathrm dx=$ ________",
    "correctAnswer": "$2\\ln2$",
    "explanation": "分部积分：$\\int_1^{+\\infty}\\ln(1+x)\\,\\mathrm d\\left(-\\frac1x\\right)=\\left[-\\frac{\\ln(1+x)}{x}\\right]_1^{+\\infty}+\\int_1^{+\\infty}\\frac{\\mathrm dx}{x(1+x)}=\\ln2+\\left[\\ln\\frac{x}{1+x}\\right]_1^{+\\infty}=\\ln2+\\ln2=2\\ln2$。",
    "ownSolution": "作倒代换 $x=\\frac1t$，$\\mathrm dx=-\\frac{\\mathrm dt}{t^2}$，积分化为 $\\int_0^1\\ln\\left(1+\\frac1t\\right)\\mathrm dt=\\int_0^1\\big[\\ln(1+t)-\\ln t\\big]\\mathrm dt$。$\\int_0^1\\ln(1+t)\\mathrm dt=2\\ln2-1$，$\\int_0^1\\ln t\\,\\mathrm dt=-1$，相减得 $2\\ln2$。",
    "keyPoints": [
     "分部积分",
     "反常积分计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "特征值与特征向量·特征值计算",
    "type": "blank",
    "question": "设矩阵 $A=\\begin{pmatrix}1&0&0\\\\2&a&2\\\\0&2&a\\end{pmatrix}$，$B=\\begin{pmatrix}a&-1&-1\\\\-1&2&1\\\\-1&-1&a\\end{pmatrix}$，记 $m(X)$ 为 3 阶矩阵 $X$ 的实特征值中的最大值，若 $m(A)<m(B)$，则 $a$ 的取值范围为 ________",
    "correctAnswer": "$a<0$（即 $(-\\infty,0)$）",
    "explanation": "$A$ 按第一行展开，特征值为 $1$ 及 $\\begin{pmatrix}a&2\\\\2&a\\end{pmatrix}$ 的特征值 $a\\pm2$，故 $m(A)=\\max\\{1,a+2\\}$。$B$ 的特征值为 $2,\\ a-1,\\ a+1$（sympy 验算），$m(B)=\\max\\{2,a+1\\}$。当 $a\\le-1$ 时 $m(A)=1<2=m(B)$；当 $-1<a\\le1$ 时需 $a+2<2$，即 $a<0$；当 $a>1$ 时 $a+2<a+1$ 不可能。合并得 $a<0$。",
    "ownSolution": "先求 $B$ 的特征值。作代换 $u=a-\\lambda$，特征多项式化为 $u^3+(2-a)u^2-u+(a-2)=(u-a+2)(u-1)(u+1)$，故 $B$ 的特征值为 $2,a-1,a+1$。$A$ 的特征值为 $1,a\\pm2$（第一行只有一个非零元，剩下二阶块的特征值为 $a\\pm2$）。于是 $m(A)=\\max\\{1,a+2\\}$，$m(B)=\\max\\{2,a+1\\}$。分段比较：$a\\le-1$ 时 $m(A)=1<2=m(B)$；$-1<a\\le1$ 时 $m(A)=a+2<2$ 当且仅当 $a<0$；$a>1$ 时 $m(A)=a+2>a+1=m(B)$。合并得 $a<0$。",
    "keyPoints": [
     "特征值计算",
     "分类讨论"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2026-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·独立性与期望",
    "type": "blank",
    "question": "设随机变量 $X$ 服从参数为 1 的泊松分布，随机变量 $Y$ 服从参数为 3 的泊松分布，$X$ 与 $Y-X$ 相互独立，则 $E(XY)=$ ________",
    "correctAnswer": "$4$",
    "explanation": "写 $XY=X^2+X(Y-X)$。$E(X^2)=DX+(EX)^2=1+1=2$；由独立性 $E[X(Y-X)]=EX\\cdot E(Y-X)=1\\times(3-1)=2$。故 $E(XY)=4$。",
    "ownSolution": "用协方差拆：$E(XY)=\\operatorname{Cov}(X,Y)+EX\\cdot EY$。$Y=X+(Y-X)$，而 $X$ 与 $Y-X$ 独立，故 $\\operatorname{Cov}(X,Y)=\\operatorname{Cov}(X,X)+\\operatorname{Cov}(X,Y-X)=DX+0=1$。又 $EX=1$，$EY=3$，得 $E(XY)=1+1\\times3=4$。",
    "keyPoints": [
     "泊松分布的期望与方差",
     "独立随机变量乘积的期望"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2026-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·无条件极值",
    "type": "analysis",
    "question": "求函数 $f(x,y)=(2x^2-y^2)\\mathrm e^x$ 的极值．",
    "correctAnswer": "极大值 $f(-2,0)=8\\mathrm e^{-2}$；$(0,0)$ 不是极值点，无极小值",
    "explanation": "先求驻点，再用二阶偏导数（$AC-B^2$）判别。",
    "ownSolution": "先对 $y$ 降维：$f(x,y)=(2x^2-y^2)\\mathrm e^x\\le2x^2\\mathrm e^x=:g(x)$，等号在 $y=0$ 处取得。$g'(x)=2x(x+2)\\mathrm e^x$，故 $g$ 在 $(-\\infty,-2)$ 递增、$(-2,0)$ 递减、$(0,+\\infty)$ 递增；$g(-2)=8\\mathrm e^{-2}$ 是极大值，$g(0)=0$ 是极小值。\n\n于是 $f(x,y)\\le g(x)\\le g(-2)=f(-2,0)$（$x$ 靠近 $-2$ 时），$(-2,0)$ 为极大值点，极大值 $8\\mathrm e^{-2}$。$(0,0)$ 不是极值点：沿 $y$ 轴 $f(0,y)=-y^2<0=f(0,0)$，沿 $x$ 轴 $f(x,0)=2x^2\\mathrm e^x>0=f(0,0)$（$x\\ne0$），两侧符号相反。故无极小值。",
    "steps": [
     "$f_x=(2x^2+4x-y^2)\\mathrm e^x=0$，$f_y=-2y\\mathrm e^x=0$，得 $y=0$，$2x^2+4x=0$，驻点 $(0,0)$、$(-2,0)$。",
     "$f_{xx}=(2x^2+8x+4-y^2)\\mathrm e^x$，$f_{xy}=-2y\\mathrm e^x$，$f_{yy}=-2\\mathrm e^x$。",
     "在 $(0,0)$：$A=4,\\ B=0,\\ C=-2$，$AC-B^2=-8<0$，不是极值点。",
     "在 $(-2,0)$：$A=-4\\mathrm e^{-2},\\ B=0,\\ C=-2\\mathrm e^{-2}$，$AC-B^2=8\\mathrm e^{-4}>0$ 且 $A<0$，为极大值点，极大值 $f(-2,0)=8\\mathrm e^{-2}$。"
    ],
    "keyPoints": [
     "驻点",
     "二元函数极值的充分条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·全微分条件与微分方程",
    "type": "analysis",
    "question": "设 $f(u)$ 在 $(0,+\\infty)$ 内具有 3 阶连续导数，且存在可微函数 $F(x,y)$ 使\n$$\\mathrm dF(x,y)=\\frac{f(xy)}{x^2y}\\,\\mathrm dx+\\frac{f''(xy)}{xy^2}\\,\\mathrm dy\\quad(xy>0).$$\n（1）证明：$\\dfrac{f''(u)}{u}-\\dfrac{f(u)}{u}=c$，$c$ 为常数；\n\n（2）设 $f(1)=1$，$f'(1)=-1$，$f''(1)=0$，求 $f(u)$ 的表达式．",
    "correctAnswer": "（1）见步骤；（2）$f(u)=\\mathrm e^{1-u}-\\mathrm e^{u-1}+u$",
    "explanation": "全微分存在且两个系数的偏导连续，故混合偏导相等 $P_y=Q_x$；令 $u=xy$ 后它恰好是 $\\left(\\frac{f''}{u}\\right)'=\\left(\\frac fu\\right)'$。第二问解常系数方程 $f''-f=-u$。",
    "ownSolution": "把 $P,Q$ 按 $u=xy$ 改写：$P=\\dfrac{f(xy)}{x^2y}=\\dfrac1x\\cdot\\dfrac{f(u)}u$，$Q=\\dfrac{f''(xy)}{xy^2}=\\dfrac1y\\cdot\\dfrac{f''(u)}u$（其中 $u=xy$）。\n\n（1）$F$ 可微且 $f$ 有 3 阶连续导数，混合偏导连续，故 $P_y=F_{xy}=F_{yx}=Q_x$。$P_y=\\dfrac1x\\cdot\\left(\\dfrac{f(u)}u\\right)'\\cdot x=\\left(\\dfrac{f(u)}u\\right)'$，同理 $Q_x=\\left(\\dfrac{f''(u)}u\\right)'$，故 $\\left(\\dfrac{f''(u)-f(u)}u\\right)'=0$，在 $(0,+\\infty)$ 上 $\\dfrac{f''(u)}u-\\dfrac{f(u)}u=c$。\n\n（2）取 $u=1$ 得 $c=f''(1)-f(1)=-1$，即 $f''(u)-f(u)=-u$。先找特解：设 $f_p=Au$，代入得 $-Au=-u$，故 $f_p=u$；通解为 $f(u)=C_1\\mathrm e^u+C_2\\mathrm e^{-u}+u$。由 $f(1)=1$、$f'(1)=-1$ 解得 $C_1=-\\mathrm e^{-1}$，$C_2=\\mathrm e$，所以 $f(u)=\\mathrm e^{1-u}-\\mathrm e^{u-1}+u$。",
    "steps": [
     "记 $P=\\dfrac{f(xy)}{x^2y}$，$Q=\\dfrac{f''(xy)}{xy^2}$，则 $F_x=P,\\ F_y=Q$。由 $f'''$ 连续，$F_{xy}=P_y$、$F_{yx}=Q_x$ 均连续，故 $P_y=Q_x$。",
     "计算：$P_y=\\dfrac{f'(xy)}{xy}-\\dfrac{f(xy)}{x^2y^2}$，$Q_x=\\dfrac{f'''(xy)}{xy}-\\dfrac{f''(xy)}{x^2y^2}$。令 $u=xy>0$，得 $\\dfrac{f'(u)}u-\\dfrac{f(u)}{u^2}=\\dfrac{f'''(u)}u-\\dfrac{f''(u)}{u^2}$。",
     "左边是 $\\left(\\dfrac{f(u)}u\\right)'$，右边是 $\\left(\\dfrac{f''(u)}u\\right)'$，所以 $\\left(\\dfrac{f''(u)-f(u)}{u}\\right)'=0$，在区间 $(0,+\\infty)$ 上 $\\dfrac{f''(u)}u-\\dfrac{f(u)}u=c$（常数）。",
     "（2）代入 $u=1$：$c=f''(1)-f(1)=-1$，得 $f''(u)-f(u)=-u$。通解 $f(u)=C_1\\mathrm e^u+C_2\\mathrm e^{-u}+u$。",
     "由 $f(1)=1$：$C_1\\mathrm e+C_2\\mathrm e^{-1}=0$；由 $f'(1)=-1$：$C_1\\mathrm e-C_2\\mathrm e^{-1}+1=-1$。解得 $C_1=-\\mathrm e^{-1},\\ C_2=\\mathrm e$。",
     "所以 $f(u)=\\mathrm e^{1-u}-\\mathrm e^{u-1}+u$（验算 $f''(1)=0$ 且满足 $P_y=Q_x$）。"
    ],
    "keyPoints": [
     "全微分存在的必要条件",
     "二阶常系数非齐次线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分（格林公式）",
    "type": "analysis",
    "question": "设有向曲线 $L$ 为椭圆 $x^2+3y^2=1$ 上沿逆时针方向从点 $A\\left(-\\dfrac12,-\\dfrac12\\right)$ 到点 $B\\left(\\dfrac12,\\dfrac12\\right)$ 的部分，计算曲线积分 $I=\\displaystyle\\int_L\\left(\\mathrm e^{x^2}\\sin x-2xy\\right)\\mathrm dx+\\left(6x-x^2-y\\cos^4y\\right)\\mathrm dy$．",
    "correctAnswer": "$I=\\sqrt3\\pi-\\dfrac14$",
    "explanation": "补直线段 $y=x$（从 $B$ 到 $A$）成闭曲线用格林公式。$A,B$ 关于原点对称，弦过椭圆中心，所围区域恰为半个椭圆。",
    "ownSolution": "用补线法。$P=\\mathrm e^{x^2}\\sin x-2xy$，$Q=6x-x^2-y\\cos^4y$，$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=6$。补直线段 $L_1$：$y=x$ 从 $B$ 回到 $A$，则 $L+L_1$ 围成半个椭圆 $D$（直线 $y=x$ 过椭圆中心，把椭圆分成面积相等的两半，面积 $\\frac12\\pi\\cdot1\\cdot\\frac1{\\sqrt3}=\\frac{\\pi}{2\\sqrt3}$），且为正向边界。由格林公式 $\\oint_{L+L_1}=\\iint_D6\\,\\mathrm d\\sigma=\\sqrt3\\pi$。\n\n在 $L_1$ 上 $y=x$，$\\mathrm dy=\\mathrm dx$，被积式化为 $\\mathrm e^{x^2}\\sin x-3x^2+6x-x\\cos^4x$，其中奇函数部分在对称区间 $[-\\frac12,\\frac12]$ 上积分为 $0$，只剩 $\\int_{1/2}^{-1/2}(-3x^2)\\mathrm dx=\\frac14$。故 $I=\\sqrt3\\pi-\\frac14$。",
    "steps": [
     "$P=\\mathrm e^{x^2}\\sin x-2xy$，$Q=6x-x^2-y\\cos^4y$，$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=(6-2x)-(-2x)=6$。",
     "取 $L_1$：$y=x$，$x$ 从 $\\frac12$ 到 $-\\frac12$。$L+L_1$ 为区域 $D$（椭圆在直线 $y=x$ 右下方的一半）的正向边界，$D$ 的面积 $=\\frac12\\pi\\cdot1\\cdot\\frac1{\\sqrt3}=\\frac{\\pi}{2\\sqrt3}$。",
     "由格林公式 $\\oint_{L+L_1}=\\iint_D6\\,\\mathrm d\\sigma=\\dfrac{6\\pi}{2\\sqrt3}=\\sqrt3\\pi$。",
     "$\\int_{L_1}=\\int_{1/2}^{-1/2}\\left(\\mathrm e^{x^2}\\sin x-2x^2+6x-x^2-x\\cos^4x\\right)\\mathrm dx$，奇函数部分在对称区间上积分为 0，只剩 $\\int_{1/2}^{-1/2}(-3x^2)\\mathrm dx=\\int_{-1/2}^{1/2}3x^2\\mathrm dx=\\dfrac14$。",
     "$I=\\sqrt3\\pi-\\dfrac14$（数值积分验算 $\\approx5.1914$ 一致）。"
    ],
    "keyPoints": [
     "格林公式",
     "补线法",
     "对称性"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·积分不等式与罗尔定理",
    "type": "analysis",
    "question": "设可导函数 $f(x)$ 严格单调递增且满足 $\\displaystyle\\int_{-1}^{1}f(x)\\,\\mathrm dx=0$，记 $a=\\displaystyle\\int_0^1f(x)\\,\\mathrm dx$．\n\n（1）证明 $a>0$；\n\n（2）令 $F(x)=a(1-x^2)+\\displaystyle\\int_1^xf(t)\\,\\mathrm dt$，证明：存在 $\\xi\\in(-1,1)$ 使 $F''(\\xi)=0$．",
    "correctAnswer": "证明见步骤",
    "explanation": "（1）把 $[-1,0]$ 上的积分平移到 $[0,1]$ 与原积分比较；（2）找出 $F$ 的三个零点 $-1,0,1$，两次罗尔定理。",
    "ownSolution": "（1）把 $[-1,0]$ 上的积分搬到 $[0,1]$ 上比较。令 $u=x+1$，$\\int_{-1}^0f(x)\\mathrm dx=\\int_0^1f(u-1)\\mathrm du=-a$（由 $\\int_{-1}^1f=0$）。于是 $2a=\\int_0^1f(x)\\mathrm dx-\\int_0^1f(x-1)\\mathrm dx=\\int_0^1\\big[f(x)-f(x-1)\\big]\\mathrm dx$。$f$ 严格递增，被积函数在 $[0,1]$ 上连续且恒正，故 $2a>0$，即 $a>0$。\n\n（2）直接验证 $F$ 有三个零点：$F(1)=0$；$F(-1)=\\int_1^{-1}f(t)\\mathrm dt=-\\int_{-1}^1f=0$；$F(0)=a-\\int_0^1f=a-a=0$。$F$ 可导，在 $[-1,0]$、$[0,1]$ 上各用一次罗尔定理，得 $\\xi_1\\in(-1,0)$、$\\xi_2\\in(0,1)$ 使 $F'(\\xi_1)=F'(\\xi_2)=0$；再对 $F'$ 在 $[\\xi_1,\\xi_2]$ 上用罗尔定理，存在 $\\xi\\in(\\xi_1,\\xi_2)\\subset(-1,1)$ 使 $F''(\\xi)=0$。证毕。",
    "steps": [
     "（1）由 $\\int_{-1}^1f=0$ 得 $\\int_{-1}^0f(x)\\mathrm dx=-a$。令 $x=t-1$：$\\int_{-1}^0f(x)\\mathrm dx=\\int_0^1f(t-1)\\mathrm dt$。",
     "于是 $2a=\\int_0^1f(x)\\mathrm dx-\\int_0^1f(x-1)\\mathrm dx=\\int_0^1\\big[f(x)-f(x-1)\\big]\\mathrm dx$。$f$ 严格递增，被积函数连续且在 $[0,1]$ 上恒正，故 $2a>0$，即 $a>0$。",
     "（2）$F(1)=0$；$F(-1)=\\int_1^{-1}f(t)\\mathrm dt=-\\int_{-1}^1f=0$；$F(0)=a-\\int_0^1f(t)\\mathrm dt=a-a=0$。",
     "$F$ 可导，$F'(x)=-2ax+f(x)$ 也可导（$f$ 可导）。在 $[-1,0]$、$[0,1]$ 上分别用罗尔定理，得 $\\xi_1\\in(-1,0),\\ \\xi_2\\in(0,1)$ 使 $F'(\\xi_1)=F'(\\xi_2)=0$。",
     "再对 $F'$ 在 $[\\xi_1,\\xi_2]$ 上用罗尔定理，存在 $\\xi\\in(\\xi_1,\\xi_2)\\subset(-1,1)$ 使 $F''(\\xi)=f'(\\xi)-2a=0$。证毕。"
    ],
    "keyPoints": [
     "定积分换元",
     "单调性与积分比较",
     "罗尔定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2026-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量组·极大无关组与矩阵乘幂",
    "type": "analysis",
    "question": "已知向量组 $\\alpha_1=\\begin{pmatrix}1\\\\0\\\\-1\\\\-1\\end{pmatrix}$，$\\alpha_2=\\begin{pmatrix}1\\\\-1\\\\0\\\\-2\\end{pmatrix}$，$\\alpha_3=\\begin{pmatrix}0\\\\-1\\\\1\\\\-1\\end{pmatrix}$，$\\alpha_4=\\begin{pmatrix}0\\\\1\\\\-1\\\\1\\end{pmatrix}$，记 $A=(\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4)$，$G=(\\alpha_1,\\alpha_2)$．\n\n（1）证明：$\\alpha_1,\\alpha_2$ 是 $\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$ 的极大线性无关组；\n\n（2）求矩阵 $H$ 使得 $A=GH$，并求 $A^{10}$．",
    "correctAnswer": "（1）见步骤；（2）$H=\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}$，$A^{10}=G(HG)^9H=\\begin{pmatrix}1&-8&-9&9\\\\0&-1&-1&1\\\\-1&9&10&-10\\\\-1&7&8&-8\\end{pmatrix}$",
    "explanation": "行化简得秩为 2 且 $\\alpha_3=-\\alpha_1+\\alpha_2,\\ \\alpha_4=\\alpha_1-\\alpha_2$；利用满秩分解 $A=GH$，$A^{10}=G(HG)^9H$，只需算 $2\\times2$ 矩阵的幂。",
    "ownSolution": "（1）直接配出线性关系：验算得 $\\alpha_3=-\\alpha_1+\\alpha_2$，$\\alpha_4=\\alpha_1-\\alpha_2$，故四个向量都在 $\\operatorname{span}\\{\\alpha_1,\\alpha_2\\}$ 中；$\\alpha_1,\\alpha_2$ 不成比例，线性无关。因此 $r(A)=2$，$\\alpha_1,\\alpha_2$ 是极大线性无关组。\n\n（2）由（1），$A=(\\alpha_1,\\alpha_2)\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}$，即 $H=\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}$。记 $N=HG-I=\\begin{pmatrix}0&-1\\\\0&0\\end{pmatrix}$，$N^2=0$，故 $(HG)^9=(I+N)^9=I+9N=\\begin{pmatrix}1&-9\\\\0&1\\end{pmatrix}$。于是 $A^{10}=(GH)^{10}=G(HG)^9H=\\begin{pmatrix}1&-8&-9&9\\\\0&-1&-1&1\\\\-1&9&10&-10\\\\-1&7&8&-8\\end{pmatrix}$。",
    "steps": [
     "对 $A$ 作初等行变换得 $A\\to\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\\\0&0&0&0\\\\0&0&0&0\\end{pmatrix}$，故 $r(A)=2$；$\\alpha_1,\\alpha_2$ 对应主元列，线性无关，且 $\\alpha_3=-\\alpha_1+\\alpha_2$，$\\alpha_4=\\alpha_1-\\alpha_2$。因此 $\\alpha_1,\\alpha_2$ 是极大线性无关组。",
     "由上，$A=(\\alpha_1,\\alpha_2)\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}$，即 $H=\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}$。",
     "$HG=\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}\\begin{pmatrix}1&1\\\\0&-1\\\\-1&0\\\\-1&-2\\end{pmatrix}=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}$，故 $(HG)^9=\\begin{pmatrix}1&-9\\\\0&1\\end{pmatrix}$。",
     "$A^{10}=(GH)^{10}=G(HG)^9H$。先算 $G(HG)^9=\\begin{pmatrix}1&-8\\\\0&-1\\\\-1&9\\\\-1&7\\end{pmatrix}$，再右乘 $H$ 得 $A^{10}=\\begin{pmatrix}1&-8&-9&9\\\\0&-1&-1&1\\\\-1&9&10&-10\\\\-1&7&8&-8\\end{pmatrix}$（sympy 直接计算 $A^{10}$ 一致）。"
    ],
    "keyPoints": [
     "极大线性无关组",
     "满秩分解",
     "矩阵乘幂 $(GH)^n=G(HG)^{n-1}H$"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2026-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计·无偏估计与最大似然估计",
    "type": "analysis",
    "question": "假设某种元件的寿命服从指数分布，其均值 $\\theta$ 是未知参数．为估计 $\\theta$，取 $n$ 个这种元件同时做寿命试验，试验直到出现 $k\\ (1\\leqslant k\\leqslant n)$ 个元件失效时停止．\n\n（1）若 $k=1$，失效元件的寿命记为 $T$．（i）求 $T$ 的概率密度；（ii）确定 $a$，使 $\\hat\\theta=aT$ 是 $\\theta$ 的无偏估计，并求 $D(\\hat\\theta)$．\n\n（2）已知 $k$ 个失效元件的寿命值分别为 $t_1,t_2,\\cdots,t_k$，且 $t_1\\leqslant t_2\\leqslant\\cdots\\leqslant t_k$，似然函数为 $L(\\theta)=\\dfrac1{\\theta^k}\\exp\\left\\{-\\dfrac1\\theta\\left[\\sum\\limits_{i=1}^kt_i+(n-k)t_k\\right]\\right\\}$，求 $\\theta$ 的最大似然估计值．",
    "correctAnswer": "（1）$f_T(t)=\\begin{cases}\\dfrac n\\theta\\mathrm e^{-\\frac{nt}\\theta},&t>0\\\\0,&t\\le0\\end{cases}$；$a=n$，$D(\\hat\\theta)=\\theta^2$；（2）$\\hat\\theta=\\dfrac1k\\left[\\sum\\limits_{i=1}^kt_i+(n-k)t_k\\right]$",
    "explanation": "$T$ 是 $n$ 个独立同分布指数变量的最小值，仍服从指数分布，均值 $\\theta/n$；第二问对数似然求导。",
    "ownSolution": "（1）(i) $T=\\min\\{X_1,\\cdots,X_n\\}$，各 $X_i$ 独立同分布，$P\\{T>t\\}=\\prod_{i=1}^nP\\{X_i>t\\}=\\mathrm e^{-nt/\\theta}\\ (t>0)$，求导得 $f_T(t)=\\dfrac n\\theta\\mathrm e^{-nt/\\theta}\\ (t>0)$，$t\\le0$ 时为 $0$。(ii) $T$ 仍是指数分布，均值 $\\frac\\theta n$、方差 $\\frac{\\theta^2}{n^2}$，故 $E(aT)=\\frac{a\\theta}{n}=\\theta$ 得 $a=n$，$D(\\hat\\theta)=n^2\\cdot\\frac{\\theta^2}{n^2}=\\theta^2$。\n\n（2）记 $S=\\sum_{i=1}^kt_i+(n-k)t_k$，$\\ln L(\\theta)=-k\\ln\\theta-\\frac S\\theta$，$\\frac{\\mathrm d\\ln L}{\\mathrm d\\theta}=-\\frac k\\theta+\\frac S{\\theta^2}$，令其为 $0$ 得 $\\theta=\\frac Sk$。二阶导数 $\\frac{\\mathrm d^2\\ln L}{\\mathrm d\\theta^2}=\\frac k{\\theta^2}-\\frac{2S}{\\theta^3}$ 在 $\\theta=\\frac Sk$ 处为 $-\\frac{k^3}{S^2}<0$，故为极大值点，最大似然估计值 $\\hat\\theta=\\frac1k\\left[\\sum_{i=1}^kt_i+(n-k)t_k\\right]$。",
    "steps": [
     "（1）(i) 设各元件寿命 $X_1,\\cdots,X_n$ 独立，$P\\{X_i>t\\}=\\mathrm e^{-t/\\theta}\\ (t>0)$。$T=\\min X_i$，$P\\{T>t\\}=\\mathrm e^{-nt/\\theta}$，故 $f_T(t)=\\dfrac n\\theta\\mathrm e^{-nt/\\theta}\\ (t>0)$，$t\\le0$ 时为 0。",
     "(ii) $T$ 服从均值为 $\\frac\\theta n$ 的指数分布，$ET=\\frac\\theta n$，$DT=\\frac{\\theta^2}{n^2}$。$E(aT)=\\frac{a\\theta}{n}=\\theta$ 得 $a=n$，$D(\\hat\\theta)=n^2DT=\\theta^2$。",
     "（2）记 $S=\\sum_{i=1}^kt_i+(n-k)t_k$，$\\ln L(\\theta)=-k\\ln\\theta-\\dfrac S\\theta$，$\\dfrac{\\mathrm d\\ln L}{\\mathrm d\\theta}=-\\dfrac k\\theta+\\dfrac S{\\theta^2}$。",
     "令其为 0 得 $\\theta=\\frac Sk$；当 $\\theta<\\frac Sk$ 时导数为正，$\\theta>\\frac Sk$ 时为负，故为最大值点。最大似然估计值 $\\hat\\theta=\\dfrac1k\\left[\\sum_{i=1}^kt_i+(n-k)t_k\\right]$。"
    ],
    "keyPoints": [
     "次序统计量（最小值）的分布",
     "无偏估计",
     "最大似然估计"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2025",
  "year": 2025,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2025 全国统考",
  "title": "2025 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2025 年数一全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_by_topic/数学一/…/2025_Qxx.png 题目图片与 answers/2025_Qxx_answer.png 答案图片）",
   "https://github.com/zhongguohaoqingnian-dev/kaoyan-math-review（2025 数一 题面与答案）",
   "https://raw.githubusercontent.com/wangziyu1234/Mathematics-II-/HEAD/2025年考研数学二答案与解析.md（与数一共用的第 17 题、第 19 题核对）"
  ],
  "questions": [
   {
    "id": "m1-2025-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·极值与拐点",
    "type": "choice",
    "question": "已知函数 $f(x)=\\int_0^x \\mathrm{e}^{t^2}\\sin t\\,\\mathrm{d}t,\\ g(x)=\\int_0^x \\mathrm{e}^{t^2}\\mathrm{d}t\\cdot\\sin^2 x$，则（　）",
    "options": [
     "A. $x=0$ 是 $f(x)$ 的极值点，也是 $g(x)$ 的极值点",
     "B. $x=0$ 是 $f(x)$ 的极值点，$(0,0)$ 是曲线 $y=g(x)$ 的拐点",
     "C. $x=0$ 是 $f(x)$ 的极值点，$(0,0)$ 是曲线 $y=f(x)$ 的拐点",
     "D. $(0,0)$ 是曲线 $y=f(x)$ 的拐点，也是曲线 $y=g(x)$ 的拐点"
    ],
    "correctAnswer": "B",
    "explanation": "$f'(x)=\\mathrm{e}^{x^2}\\sin x$ 在 $x=0$ 两侧由负变正，故 $x=0$ 是 $f$ 的极小值点；又 $f''(0)=\\mathrm{e}^{0}(0+\\cos0)=1\\neq0$，$(0,0)$ 不是 $y=f(x)$ 的拐点。$g(x)=\\left(\\int_0^x\\mathrm{e}^{t^2}\\mathrm{d}t\\right)\\sin^2x=x^3+o(x^3)$，是奇函数且在 $0$ 附近与 $x^3$ 同号，故 $x=0$ 不是极值点，而 $g''(x)$ 在 $0$ 两侧变号，$(0,0)$ 是 $y=g(x)$ 的拐点。选 B。",
    "keyPoints": [
     "变限积分求导",
     "极值第一充分条件",
     "拐点判定",
     "泰勒展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·常数项级数敛散性",
    "type": "choice",
    "question": "已知级数：① $\\sum\\limits_{n=1}^{\\infty}\\sin\\dfrac{n^3\\pi}{n^2+1}$；② $\\sum\\limits_{n=1}^{\\infty}(-1)^n\\left(\\dfrac{1}{\\sqrt[3]{n^2}}-\\tan\\dfrac{1}{\\sqrt[3]{n^2}}\\right)$，则（　）",
    "options": [
     "A. ①与②均条件收敛",
     "B. ①条件收敛，②绝对收敛",
     "C. ①绝对收敛，②条件收敛",
     "D. ①与②均绝对收敛"
    ],
    "correctAnswer": "B",
    "explanation": "① 由 $\\dfrac{n^3}{n^2+1}=n-\\dfrac{n}{n^2+1}$ 得 $\\sin\\dfrac{n^3\\pi}{n^2+1}=(-1)^{n+1}\\sin\\dfrac{n\\pi}{n^2+1}$，而 $\\sin\\dfrac{n\\pi}{n^2+1}\\sim\\dfrac{\\pi}{n}$ 且最终单调趋于 0，由莱布尼茨判别法收敛，但绝对值级数与 $\\sum\\frac1n$ 同敛散而发散，故条件收敛。② 记 $t=n^{-2/3}\\to0$，$t-\\tan t\\sim-\\dfrac{t^3}{3}=-\\dfrac{1}{3n^2}$，绝对值级数与 $\\sum\\frac1{n^2}$ 同敛散，绝对收敛。选 B。",
    "keyPoints": [
     "莱布尼茨判别法",
     "比较判别法",
     "等价无穷小 $\\tan t-t\\sim t^3/3$"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与极限",
    "type": "choice",
    "question": "设函数 $f(x)$ 在区间 $[0,+\\infty)$ 上可导，则（　）",
    "options": [
     "A. 当 $\\lim\\limits_{x\\to+\\infty}f(x)$ 存在时，$\\lim\\limits_{x\\to+\\infty}f'(x)$ 存在",
     "B. 当 $\\lim\\limits_{x\\to+\\infty}f'(x)$ 存在时，$\\lim\\limits_{x\\to+\\infty}f(x)$ 存在",
     "C. 当 $\\lim\\limits_{x\\to+\\infty}\\dfrac{\\int_0^x f(t)\\mathrm{d}t}{x}$ 存在时，$\\lim\\limits_{x\\to+\\infty}f(x)$ 存在",
     "D. 当 $\\lim\\limits_{x\\to+\\infty}f(x)$ 存在时，$\\lim\\limits_{x\\to+\\infty}\\dfrac{\\int_0^x f(t)\\mathrm{d}t}{x}$ 存在"
    ],
    "correctAnswer": "D",
    "explanation": "A 反例：$f(x)=\\dfrac{\\sin x^2}{x+1}\\to0$，但 $f'(x)$ 含 $\\dfrac{2x\\cos x^2}{x+1}$ 振荡无极限。B 反例：$f(x)=\\ln(1+x)$，$f'\\to0$ 而 $f\\to+\\infty$。C 反例：$f(x)=\\sin x$，平均值 $\\frac{1-\\cos x}{x}\\to0$ 但 $\\sin x$ 无极限。D：设 $f(x)\\to A$，$f$ 连续，若 $A\\ne0$ 则分子 $\\to\\infty$，用洛必达法则得极限为 $A$；若 $A=0$ 用 $\\varepsilon$-论证（把积分拆成 $[0,M]$ 与 $[M,x]$）同样得极限为 $0$。选 D。",
    "keyPoints": [
     "函数极限与导数极限的关系",
     "积分平均值",
     "洛必达法则"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "二重积分·交换积分次序",
    "type": "choice",
    "question": "设函数 $f(x,y)$ 连续，则 $\\int_{-2}^{2}\\mathrm{d}x\\int_{4-x^2}^{4}f(x,y)\\mathrm{d}y=$（　）",
    "options": [
     "A. $\\int_0^4\\left[\\int_{-2}^{-\\sqrt{4-y}}f(x,y)\\mathrm{d}x+\\int_{\\sqrt{4-y}}^{2}f(x,y)\\mathrm{d}x\\right]\\mathrm{d}y$",
     "B. $\\int_0^4\\left[\\int_{-2}^{\\sqrt{4-y}}f(x,y)\\mathrm{d}x+\\int_{\\sqrt{4-y}}^{2}f(x,y)\\mathrm{d}x\\right]\\mathrm{d}y$",
     "C. $\\int_0^4\\left[\\int_{-2}^{-\\sqrt{4-y}}f(x,y)\\mathrm{d}x+\\int_{2}^{\\sqrt{4-y}}f(x,y)\\mathrm{d}x\\right]\\mathrm{d}y$",
     "D. $2\\int_0^4\\mathrm{d}y\\int_{\\sqrt{4-y}}^{2}f(x,y)\\mathrm{d}x$"
    ],
    "correctAnswer": "A",
    "explanation": "积分区域为 $-2\\le x\\le2,\\ 4-x^2\\le y\\le4$，即抛物线 $y=4-x^2$ 上方、直线 $y=4$ 下方的部分。按 $y$ 先定：$0\\le y\\le4$，条件 $y\\ge4-x^2$ 等价于 $|x|\\ge\\sqrt{4-y}$，所以 $x$ 分成 $[-2,-\\sqrt{4-y}]$ 与 $[\\sqrt{4-y},2]$ 两段。D 只在 $f$ 关于 $x$ 为偶函数时成立。选 A。",
    "keyPoints": [
     "交换积分次序",
     "画积分区域"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型·惯性指数",
    "type": "choice",
    "question": "二次型 $f(x_1,x_2,x_3)=x_1^2+2x_1x_2+2x_1x_3$ 的正惯性指数为（　）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "B",
    "explanation": "配方：$f=(x_1+x_2+x_3)^2-(x_2+x_3)^2$。令 $y_1=x_1+x_2+x_3,\\ y_2=x_2+x_3,\\ y_3=x_3$（可逆线性变换），得 $f=y_1^2-y_2^2$，正惯性指数为 1。也可由矩阵特征值 $0,\\frac{1\\pm3}{2}$ 即 $0,2,-1$ 验证。选 B。",
    "keyPoints": [
     "配方法",
     "惯性定理"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2025-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组·解的几何意义",
    "type": "choice",
    "question": "设 $\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$ 是 $n$ 维向量，$\\alpha_1,\\alpha_2$ 线性无关，$\\alpha_1,\\alpha_2,\\alpha_3$ 线性相关，且 $\\alpha_1+\\alpha_2+\\alpha_4=0$，在空间直角坐标系 $Oxyz$ 中，关于 $x,y,z$ 的方程组 $x\\alpha_1+y\\alpha_2+z\\alpha_3=\\alpha_4$ 的几何图形是（　）",
    "options": [
     "A. 过原点的一个平面",
     "B. 过原点的一条直线",
     "C. 不过原点的一个平面",
     "D. 不过原点的一条直线"
    ],
    "correctAnswer": "D",
    "explanation": "由 $\\alpha_1,\\alpha_2$ 无关、$\\alpha_1,\\alpha_2,\\alpha_3$ 相关知 $\\alpha_3=k_1\\alpha_1+k_2\\alpha_2$；又 $\\alpha_4=-\\alpha_1-\\alpha_2$。代入得 $(x+k_1z+1)\\alpha_1+(y+k_2z+1)\\alpha_2=0$，由无关性得 $x+k_1z=-1,\\ y+k_2z=-1$。系数矩阵秩为 2、方程组有解，解集是三维空间中的一条直线；$(0,0,0)$ 不满足方程，故不过原点。选 D。",
    "keyPoints": [
     "线性相关性",
     "非齐次线性方程组解的结构",
     "空间直线"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2025-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "choice",
    "question": "设 $n$ 阶矩阵 $A,B,C$ 满足 $r(A)+r(B)+r(C)=r(ABC)+2n$，给出下列四个结论：\n\nⅠ. $r(ABC)+n=r(AB)+r(C)$　　Ⅱ. $r(AB)+n=r(A)+r(B)$\n\nⅢ. $r(A)=r(B)=r(C)=n$　　Ⅳ. $r(AB)=r(BC)=n$\n\n其中正确的选项是（　）",
    "options": [
     "A. Ⅰ、Ⅱ",
     "B. Ⅰ、Ⅲ",
     "C. Ⅱ、Ⅳ",
     "D. Ⅲ、Ⅳ"
    ],
    "correctAnswer": "A",
    "explanation": "由 Sylvester 不等式：$r(ABC)\\ge r(AB)+r(C)-n\\ge r(A)+r(B)+r(C)-2n$。题设说明最左与最右相等，因此中间两个不等号都取等号：$r(ABC)+n=r(AB)+r(C)$ 且 $r(AB)+n=r(A)+r(B)$，即Ⅰ、Ⅱ成立。取 $A=B=C=O$ 时题设 $0=0+2n$ 不成立；而取 $A=B=C=E$ 满足条件，但取 $A=O,B=C=E$ 也满足（$0+2n=0+2n$），此时Ⅲ、Ⅳ都不成立。选 A。",
    "keyPoints": [
     "Sylvester 秩不等式",
     "矩阵乘积的秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2025-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·方差",
    "type": "choice",
    "question": "设二维随机变量 $(X,Y)$ 服从正态分布 $N(0,0;1,1;\\rho)$，其中 $\\rho\\in(-1,1)$，若 $a,b$ 为满足 $a^2+b^2=1$ 的任意实数，则 $D(aX+bY)$ 的最大值为（　）",
    "options": [
     "A. 1",
     "B. 2",
     "C. $1+|\\rho|$",
     "D. $1+\\rho^2$"
    ],
    "correctAnswer": "C",
    "explanation": "$D(aX+bY)=a^2DX+b^2DY+2ab\\,\\mathrm{Cov}(X,Y)=1+2ab\\rho$。在 $a^2+b^2=1$ 下 $2ab\\in[-1,1]$，取 $2ab=\\operatorname{sgn}\\rho$ 得最大值 $1+|\\rho|$。选 C。",
    "keyPoints": [
     "方差的性质",
     "协方差",
     "条件最值"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2025-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "常见分布·泊松近似",
    "type": "choice",
    "question": "设 $X_1,X_2,\\cdots,X_{20}$ 是来自总体 $B(1,0.1)$ 的简单随机样本，令 $T=\\sum\\limits_{i=1}^{20}X_i$，利用泊松分布近似表示二项分布的方法可得 $P\\{T\\leqslant1\\}\\approx$（　）",
    "options": [
     "A. $\\dfrac{1}{\\mathrm{e}^2}$",
     "B. $\\dfrac{2}{\\mathrm{e}^2}$",
     "C. $\\dfrac{3}{\\mathrm{e}^2}$",
     "D. $\\dfrac{4}{\\mathrm{e}^2}$"
    ],
    "correctAnswer": "C",
    "explanation": "$T\\sim B(20,0.1)$，用参数 $\\lambda=np=2$ 的泊松分布近似：$P\\{T\\le1\\}\\approx\\mathrm{e}^{-2}+2\\mathrm{e}^{-2}=\\dfrac{3}{\\mathrm{e}^2}$。选 C。",
    "keyPoints": [
     "二项分布",
     "泊松定理"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2025-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "假设检验·单个正态总体均值检验",
    "type": "choice",
    "question": "设 $X_1,X_2,\\cdots,X_n$ 为来自正态总体 $N(\\mu,2)$ 的简单随机样本，记 $\\bar X=\\dfrac1n\\sum\\limits_{i=1}^nX_i$，$Z_\\alpha$ 表示标准正态分布的上侧 $\\alpha$ 分位数，假设检验问题：$H_0:\\mu\\leqslant1,\\ H_1:\\mu>1$ 的显著性水平为 $\\alpha$ 的检验的拒绝域为（　）",
    "options": [
     "A. $\\left\\{(X_1,X_2,\\cdots,X_n)\\mid\\bar X>1+\\dfrac{2}{n}Z_\\alpha\\right\\}$",
     "B. $\\left\\{(X_1,X_2,\\cdots,X_n)\\mid\\bar X>1+\\dfrac{\\sqrt2}{n}Z_\\alpha\\right\\}$",
     "C. $\\left\\{(X_1,X_2,\\cdots,X_n)\\mid\\bar X>1+\\dfrac{2}{\\sqrt n}Z_\\alpha\\right\\}$",
     "D. $\\left\\{(X_1,X_2,\\cdots,X_n)\\mid\\bar X>1+\\sqrt{\\dfrac{2}{n}}Z_\\alpha\\right\\}$"
    ],
    "correctAnswer": "D",
    "explanation": "方差 $\\sigma^2=2$ 已知，用 $Z$ 检验：统计量 $Z=\\dfrac{\\bar X-1}{\\sqrt{2/n}}$，右侧检验拒绝域为 $Z>Z_\\alpha$，即 $\\bar X>1+\\sqrt{\\dfrac2n}\\,Z_\\alpha$。选 D。",
    "keyPoints": [
     "Z 检验",
     "单侧检验拒绝域"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2025-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·极限计算",
    "type": "blank",
    "question": "$\\lim\\limits_{x\\to0^+}\\dfrac{x^x-1}{\\ln x\\cdot\\ln(1-x)}=$ ________",
    "correctAnswer": "$-1$",
    "explanation": "当 $x\\to0^+$ 时 $x\\ln x\\to0$，故 $x^x-1=\\mathrm{e}^{x\\ln x}-1\\sim x\\ln x$；又 $\\ln(1-x)\\sim-x$。原式 $=\\lim\\dfrac{x\\ln x}{\\ln x\\cdot(-x)}=-1$。（sympy 验算为 $-1$。）",
    "keyPoints": [
     "等价无穷小代换",
     "幂指函数"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·傅里叶级数",
    "type": "blank",
    "question": "已知函数 $f(x)=\\begin{cases}0,&0\\leqslant x<\\dfrac12,\\\\ x^2,&\\dfrac12\\leqslant x\\leqslant1\\end{cases}$ 的傅里叶级数为 $\\sum\\limits_{n=1}^{\\infty}b_n\\sin n\\pi x$，$S(x)$ 为 $\\sum\\limits_{n=1}^{\\infty}b_n\\sin n\\pi x$ 的和函数，则 $S\\left(-\\dfrac72\\right)=$ ________",
    "correctAnswer": "$\\dfrac18$",
    "explanation": "正弦级数对应把 $f$ 作奇延拓到 $[-1,1]$ 再以 2 为周期延拓。$S$ 的周期为 2，故 $S\\left(-\\frac72\\right)=S\\left(-\\frac72+4\\right)=S\\left(\\frac12\\right)$。$x=\\frac12$ 是 $f$ 的跳跃间断点，由狄利克雷收敛定理，$S\\left(\\frac12\\right)=\\dfrac{f(\\frac12^-)+f(\\frac12^+)}{2}=\\dfrac{0+\\frac14}{2}=\\dfrac18$。",
    "keyPoints": [
     "正弦级数与奇延拓",
     "狄利克雷收敛定理",
     "周期性"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "zhongguohaoqingnian-dev/kaoyan-math-review 写作 $-1/8$（其推导中把 $-7/2$ 化到了错误位置），lx-ruc/kaoyanshuxue 答案图为 $\\frac18$；按周期 2 自行推导 $S(-7/2)=S(1/2)=1/8$，采用 $\\frac18$。"
   },
   {
    "id": "m1-2025-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·方向导数",
    "type": "blank",
    "question": "已知函数 $u(x,y,z)=xy^2z^3$，向量 $\\boldsymbol n=(2,2,-1)$，则 $\\left.\\dfrac{\\partial u}{\\partial\\boldsymbol n}\\right|_{(1,1,1)}=$ ________",
    "correctAnswer": "$1$",
    "explanation": "$\\nabla u=(y^2z^3,\\ 2xyz^3,\\ 3xy^2z^2)$，在 $(1,1,1)$ 处为 $(1,2,3)$。$\\boldsymbol n$ 的单位向量为 $\\frac13(2,2,-1)$，方向导数 $=\\frac13(2+4-3)=1$。",
    "keyPoints": [
     "梯度",
     "方向导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "blank",
    "question": "已知有向曲线 $L$ 是沿抛物线 $y=1-x^2$ 从点 $(1,0)$ 到点 $(-1,0)$ 的一段，则曲线积分 $\\int_L(y+\\cos x)\\mathrm{d}x+(2x+\\cos y)\\mathrm{d}y=$ ________",
    "correctAnswer": "$\\dfrac43-2\\sin1$",
    "explanation": "直接参数化：$y=1-x^2,\\ \\mathrm{d}y=-2x\\,\\mathrm{d}x$，$x$ 从 1 到 $-1$。也可补线段 $\\overline{(-1,0)(1,0)}$ 用格林公式：$Q_x-P_y=2-1=1$，所围区域（逆时针）面积为 $\\int_{-1}^1(1-x^2)\\mathrm{d}x=\\frac43$；补线上 $y=0$，$\\int_{-1}^{1}(0+\\cos x)\\mathrm{d}x=2\\sin1$。所以原积分 $=\\frac43-2\\sin1$（sympy 直接参数化验算一致）。",
    "keyPoints": [
     "格林公式",
     "补线法"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组·同解问题",
    "type": "blank",
    "question": "设矩阵 $A=\\begin{pmatrix}4&2&-3\\\\a&3&-4\\\\b&5&-7\\end{pmatrix}$，若方程组 $A^2x=0$ 与 $Ax=0$ 不同解，则 $a-b=$ ________",
    "correctAnswer": "$-4$",
    "explanation": "$Ax=0$ 的解都是 $A^2x=0$ 的解，两者不同解当且仅当 $r(A^2)<r(A)$。若 $A$ 可逆则二者都只有零解，故必须 $|A|=0$。计算 $|A|=b-a-4$，得 $a-b=-4$。进一步，特征多项式为 $\\lambda^3+(a-5)\\lambda$，要 $r(A^2)<r(A)=2$ 需 0 为二重特征值，得 $a=5,b=9$，确实满足 $a-b=-4$（sympy 验算 $r(A)=2,\\ r(A^2)=1$）。",
    "keyPoints": [
     "齐次方程组同解",
     "矩阵的秩",
     "行列式"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2025-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率·独立性与条件概率",
    "type": "blank",
    "question": "设 $A,B$ 为两个随机事件，且 $A$ 与 $B$ 相互独立，已知 $P(A)=2P(B)$，$P(A\\cup B)=\\dfrac58$，则在事件 $A,B$ 至少有一个发生的条件下，$A,B$ 中恰有一个发生的概率为 ________",
    "correctAnswer": "$\\dfrac45$",
    "explanation": "设 $P(B)=p$，则 $P(A\\cup B)=2p+p-2p^2=\\frac58$，即 $16p^2-24p+5=0$，取 $p=\\frac14$（另一根 $\\frac54$ 舍去）。于是 $P(A)=\\frac12,\\ P(AB)=\\frac18$，恰有一个发生的概率为 $P(A\\cup B)-P(AB)=\\frac58-\\frac18=\\frac12$，所求条件概率 $=\\dfrac{1/2}{5/8}=\\dfrac45$。",
    "keyPoints": [
     "事件独立",
     "加法公式",
     "条件概率"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2025-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·有理函数积分",
    "type": "analysis",
    "question": "计算 $\\displaystyle\\int_0^1\\frac{1}{(x+1)(x^2-2x+2)}\\,\\mathrm{d}x$．",
    "correctAnswer": "$\\dfrac{3\\ln2}{10}+\\dfrac{\\pi}{10}$",
    "explanation": "把被积函数拆成部分分式，再分别积对数型与反正切型两部分。",
    "steps": [
     "设 $\\dfrac{1}{(x+1)(x^2-2x+2)}=\\dfrac{A}{x+1}+\\dfrac{Bx+C}{x^2-2x+2}$。令 $x=-1$ 得 $A=\\frac15$；比较 $x^2$ 系数 $0=A+B$ 得 $B=-\\frac15$；比较常数项 $1=2A+C$ 得 $C=\\frac35$。",
     "于是被积函数 $=\\dfrac15\\left[\\dfrac{1}{x+1}-\\dfrac{x-1}{(x-1)^2+1}+\\dfrac{2}{(x-1)^2+1}\\right]$。",
     "$\\int_0^1\\dfrac{\\mathrm dx}{x+1}=\\ln2$；$\\int_0^1\\dfrac{x-1}{(x-1)^2+1}\\mathrm dx=\\frac12\\ln\\big((x-1)^2+1\\big)\\Big|_0^1=-\\frac12\\ln2$；$\\int_0^1\\dfrac{2\\,\\mathrm dx}{(x-1)^2+1}=2\\arctan(x-1)\\Big|_0^1=\\dfrac{\\pi}{2}$。",
     "原式 $=\\dfrac15\\left(\\ln2+\\dfrac12\\ln2+\\dfrac\\pi2\\right)=\\dfrac{3\\ln2}{10}+\\dfrac{\\pi}{10}$（sympy 验算一致）。"
    ],
    "keyPoints": [
     "部分分式分解",
     "有理函数积分",
     "反正切积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·复合函数偏导与微分方程",
    "type": "analysis",
    "question": "已知函数 $f(u)$ 在区间 $(0,+\\infty)$ 内具有 2 阶导数，记 $g(x,y)=f\\left(\\dfrac xy\\right)$，若 $g(x,y)$ 满足\n$$x^2\\frac{\\partial^2g}{\\partial x^2}+xy\\frac{\\partial^2g}{\\partial x\\partial y}+y^2\\frac{\\partial^2g}{\\partial y^2}=1,$$\n且 $g(x,x)=1$，$\\left.\\dfrac{\\partial g}{\\partial x}\\right|_{(x,x)}=\\dfrac2x$，求 $f(u)$．",
    "correctAnswer": "$f(u)=\\dfrac12\\ln^2u+2\\ln u+1$",
    "explanation": "用链式法则把偏微分方程化成关于 $u=\\frac xy$ 的欧拉方程 $u^2f''+uf'=1$，再用 $u=\\mathrm e^s$ 化为常系数方程，由初值定常数。",
    "steps": [
     "记 $u=\\frac xy$。$g_x=\\frac1yf'$，$g_{xx}=\\frac1{y^2}f''$，$g_{xy}=-\\frac1{y^2}f'-\\frac{x}{y^3}f''$，$g_y=-\\frac{x}{y^2}f'$，$g_{yy}=\\frac{2x}{y^3}f'+\\frac{x^2}{y^4}f''$。",
     "代入：$u^2f''+(-uf'-u^2f'')+(2uf'+u^2f'')=u^2f''(u)+uf'(u)=1$。",
     "令 $u=\\mathrm e^s$，则 $u f'=\\frac{\\mathrm df}{\\mathrm ds}$，$u^2f''+uf'=\\frac{\\mathrm d^2f}{\\mathrm ds^2}$，方程变为 $\\frac{\\mathrm d^2f}{\\mathrm ds^2}=1$，故 $f=\\frac12s^2+C_1s+C_2=\\frac12\\ln^2u+C_1\\ln u+C_2$。",
     "由 $g(x,x)=f(1)=1$ 得 $C_2=1$；由 $g_x(x,x)=\\frac1xf'(1)=\\frac2x$ 得 $f'(1)=C_1=2$。",
     "所以 $f(u)=\\dfrac12\\ln^2u+2\\ln u+1$（代回原方程验算成立）。"
    ],
    "keyPoints": [
     "多元复合函数求二阶偏导",
     "欧拉方程",
     "变量代换 $u=\\mathrm e^s$"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·中值定理与证明",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在区间 $(a,b)$ 内可导．证明：导函数 $f'(x)$ 在 $(a,b)$ 内严格单调增加的充分必要条件是：对 $(a,b)$ 内任意的 $x_1,x_2,x_3$，当 $x_1<x_2<x_3$ 时，$\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}<\\dfrac{f(x_3)-f(x_2)}{x_3-x_2}$．",
    "correctAnswer": "证明见步骤（必要性用拉格朗日中值定理；充分性利用割线斜率的单调性与导数定义）",
    "explanation": "记割线斜率 $k(s,t)=\\dfrac{f(t)-f(s)}{t-s}$。必要性直接用两次拉格朗日中值定理；充分性先证明 $k(x_1,x_2)<k(x_1,x_3)<k(x_2,x_3)$，再通过取极限把导数夹在严格递增的斜率链两端。",
    "steps": [
     "必要性：设 $f'$ 严格单调增加，$x_1<x_2<x_3$。由拉格朗日中值定理，存在 $\\xi_1\\in(x_1,x_2)$、$\\xi_2\\in(x_2,x_3)$，使 $k(x_1,x_2)=f'(\\xi_1)$、$k(x_2,x_3)=f'(\\xi_2)$。因 $\\xi_1<\\xi_2$，得 $k(x_1,x_2)<k(x_2,x_3)$。",
     "充分性准备：由 $k(x_1,x_3)=\\dfrac{(x_2-x_1)k(x_1,x_2)+(x_3-x_2)k(x_2,x_3)}{x_3-x_1}$ 知 $k(x_1,x_3)$ 是 $k(x_1,x_2)$ 与 $k(x_2,x_3)$ 的加权平均，结合条件得 $k(x_1,x_2)<k(x_1,x_3)<k(x_2,x_3)$。所以固定左端点 $s$ 时 $k(s,t)$ 关于 $t$ 严格增；固定右端点 $t$ 时 $k(s,t)$ 关于 $s$ 严格增。",
     "任取 $a<s<t<b$，再取 $s<u<v<t$。由于 $k(s,x)$ 在 $x>s$ 上递增，$f'(s)=\\lim\\limits_{x\\to s^+}k(s,x)\\le k(s,u)$；同理 $k(x,t)$ 在 $x<t$ 上递增，$f'(t)=\\lim\\limits_{x\\to t^-}k(x,t)\\ge k(v,t)$。",
     "由条件，$k(s,u)<k(u,v)<k(v,t)$。于是 $f'(s)\\le k(s,u)<k(u,v)<k(v,t)\\le f'(t)$，即 $f'(s)<f'(t)$，$f'$ 在 $(a,b)$ 内严格单调增加。证毕。"
    ],
    "keyPoints": [
     "拉格朗日中值定理",
     "割线斜率单调性",
     "导数定义",
     "凸函数刻画"
    ],
    "difficulty": "困难",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分（高斯公式）",
    "type": "analysis",
    "question": "设 $\\Sigma$ 是由直线 $\\begin{cases}x=0\\\\y=0\\end{cases}$ 绕直线 $\\begin{cases}x=t\\\\y=t\\\\z=t\\end{cases}$（$t$ 为参数）旋转一周得到的曲面，$\\Sigma_1$ 是 $\\Sigma$ 介于平面 $x+y+z=0$ 与平面 $x+y+z=1$ 之间部分的外侧，计算曲面积分 $I=\\displaystyle\\iint_{\\Sigma_1}x\\,\\mathrm dy\\mathrm dz+(y+1)\\,\\mathrm dz\\mathrm dx+(z+2)\\,\\mathrm dx\\mathrm dy$．",
    "correctAnswer": "$I=-\\dfrac{2\\sqrt3}{3}\\pi$",
    "explanation": "$z$ 轴绕过原点的直线 $x=y=z$ 旋转得到顶点在原点的圆锥面 $xy+yz+zx=0$。补上平面 $x+y+z=1$ 上的圆盘使之封闭，用高斯公式算圆锥体，再减去圆盘上的通量。",
    "steps": [
     "旋转轴方向 $\\boldsymbol\\tau=\\frac1{\\sqrt3}(1,1,1)$，$z$ 轴方向 $(0,0,1)$ 与它的夹角 $\\theta$ 满足 $\\cos\\theta=\\frac1{\\sqrt3}$，两直线交于原点，故 $\\Sigma$ 为以原点为顶点、半顶角 $\\theta$ 的圆锥面：$(x+y+z)^2=x^2+y^2+z^2$，即 $xy+yz+zx=0$。",
     "$\\Sigma_1$ 是顶点到平面 $x+y+z=1$ 的那一段锥面。圆锥高 $h=\\frac1{\\sqrt3}$，$\\tan\\theta=\\sqrt2$，底面半径 $r=h\\tan\\theta=\\sqrt{\\frac23}$，体积 $V=\\frac13\\pi r^2h=\\frac{2\\pi}{9\\sqrt3}$。",
     "补底面 $\\Sigma_2$：$x+y+z=1$ 上的圆盘，取上侧（法向 $\\frac1{\\sqrt3}(1,1,1)$）。$\\Sigma_1+\\Sigma_2$ 为封闭外侧，$\\operatorname{div}=1+1+1=3$，由高斯公式 $\\oiint=3V=\\frac{2\\pi}{3\\sqrt3}=\\frac{2\\sqrt3}{9}\\pi$。",
     "在 $\\Sigma_2$ 上 $\\boldsymbol F\\cdot\\boldsymbol n=\\frac{x+y+1+z+2}{\\sqrt3}=\\frac{4}{\\sqrt3}$，面积 $\\pi r^2=\\frac{2\\pi}3$，故 $\\iint_{\\Sigma_2}=\\frac{8\\pi}{3\\sqrt3}=\\frac{8\\sqrt3}{9}\\pi$。",
     "$I=\\frac{2\\sqrt3}{9}\\pi-\\frac{8\\sqrt3}{9}\\pi=-\\dfrac{2\\sqrt3}{3}\\pi$。"
    ],
    "keyPoints": [
     "旋转曲面方程",
     "高斯公式",
     "补面法",
     "圆锥体积"
    ],
    "difficulty": "困难",
    "tags": [
     "2025真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2025-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "特征值与特征向量·线性方程组",
    "type": "analysis",
    "question": "设矩阵 $A=\\begin{pmatrix}0&-1&2\\\\-1&0&2\\\\-1&-1&a\\end{pmatrix}$，已知 $1$ 是 $A$ 的特征多项式的重根．\n\n（Ⅰ）求 $a$ 的值；\n\n（Ⅱ）求所有满足 $A\\alpha=\\alpha+\\beta$，$A^2\\alpha=\\alpha+2\\beta$ 的非零列向量 $\\alpha,\\beta$．",
    "correctAnswer": "（Ⅰ）$a=3$；（Ⅱ）$\\alpha=c_1(2,0,1)^{\\mathrm T}+c_2(0,2,1)^{\\mathrm T}+(-k,0,0)^{\\mathrm T}$，$\\beta=k(1,1,1)^{\\mathrm T}$，$c_1,c_2$ 任意，$k\\ne0$",
    "explanation": "特征多项式可分解出因子 $(\\lambda-1)$，令剩余二次因子在 $\\lambda=1$ 处为零求 $a$。第二问令 $B=A-E$，条件化为 $B\\alpha=\\beta$、$B\\beta=0$，而此时 $B$ 秩 1 且 $B^2=O$。",
    "steps": [
     "$|\\lambda E-A|=(\\lambda-1)\\big[\\lambda^2+(1-a)\\lambda+4-a\\big]$。1 为重根需 $1+(1-a)+4-a=0$，得 $a=3$，此时二次因子为 $(\\lambda-1)^2$，1 是三重根。",
     "令 $B=A-E=\\begin{pmatrix}-1&-1&2\\\\-1&-1&2\\\\-1&-1&2\\end{pmatrix}=\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}(-1,-1,2)$，由于 $(-1,-1,2)(1,1,1)^{\\mathrm T}=0$，有 $B^2=O$。",
     "$A\\alpha=\\alpha+\\beta\\iff\\beta=B\\alpha$。$A^2\\alpha=A(\\alpha+\\beta)=\\alpha+\\beta+A\\beta$，与 $\\alpha+2\\beta$ 比较得 $A\\beta=\\beta$，即 $B\\beta=0$；而 $B\\beta=B^2\\alpha=0$ 自动成立。故条件等价于 $\\beta=B\\alpha\\neq0$。",
     "$B\\alpha=(-x_1-x_2+2x_3)(1,1,1)^{\\mathrm T}$。$B\\alpha=0$ 的基础解系为 $(2,0,1)^{\\mathrm T},(0,2,1)^{\\mathrm T}$；$(-k,0,0)^{\\mathrm T}$ 使 $B\\alpha=k(1,1,1)^{\\mathrm T}$。",
     "所以 $\\alpha=c_1(2,0,1)^{\\mathrm T}+c_2(0,2,1)^{\\mathrm T}+(-k,0,0)^{\\mathrm T}$，$\\beta=k(1,1,1)^{\\mathrm T}$，其中 $c_1,c_2$ 为任意常数，$k\\ne0$（此时 $\\alpha$ 也必非零）。"
    ],
    "keyPoints": [
     "特征多项式",
     "重根条件",
     "幂零矩阵",
     "非齐次方程组通解"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2025-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·泊松分布与二项分布复合",
    "type": "analysis",
    "question": "投保人的损失事件发生时，保险公司的赔付额 $Y$ 与投保人的损失额 $X$ 的关系为 $Y=\\begin{cases}0,&X\\leqslant100,\\\\X-100,&X>100.\\end{cases}$ 设定损事件发生时，投保人的损失额 $X$ 的概率密度为 $f(x)=\\begin{cases}\\dfrac{2\\times100^2}{(100+x)^3},&x>0,\\\\0,&x\\leqslant0.\\end{cases}$\n\n（Ⅰ）求 $P\\{Y>0\\}$ 及 $EY$．\n\n（Ⅱ）这种损失事件在一年内发生的次数记为 $N$，保险公司在一年内就这种损失事件产生的理赔次数记为 $M$，假设 $N$ 服从参数为 8 的泊松分布，在 $N=n\\ (n\\geqslant1)$ 的条件下，$M$ 服从二项分布 $B(n,p)$，其中 $p=P\\{Y>0\\}$，求 $M$ 的概率分布．",
    "correctAnswer": "（Ⅰ）$P\\{Y>0\\}=\\dfrac14$，$EY=50$；（Ⅱ）$M$ 服从参数为 2 的泊松分布，$P\\{M=k\\}=\\dfrac{2^k}{k!}\\mathrm e^{-2}$，$k=0,1,2,\\cdots$",
    "explanation": "第一问直接对密度积分；第二问用全概率公式，泊松分布经二项“稀疏”后仍是泊松分布，参数变为 $8p=2$。",
    "steps": [
     "$P\\{Y>0\\}=P\\{X>100\\}=\\int_{100}^{+\\infty}\\dfrac{2\\times100^2}{(100+x)^3}\\mathrm dx=\\dfrac{100^2}{(100+x)^2}\\Big|_{+\\infty}^{100}=\\dfrac{100^2}{200^2}=\\dfrac14$。",
     "$EY=\\int_{100}^{+\\infty}(x-100)\\dfrac{2\\times100^2}{(100+x)^3}\\mathrm dx$，令 $s=100+x$：$=2\\times100^2\\int_{200}^{+\\infty}\\left(\\dfrac1{s^2}-\\dfrac{200}{s^3}\\right)\\mathrm ds=2\\times100^2\\left(\\dfrac1{200}-\\dfrac{100}{200^2}\\right)=50$。",
     "$N=0$ 时 $M=0$。对 $k\\ge0$，由全概率公式 $P\\{M=k\\}=\\sum\\limits_{n=k}^{\\infty}\\dfrac{8^n\\mathrm e^{-8}}{n!}\\binom nk p^k(1-p)^{n-k}$（$k=0$ 时含 $n=0$ 项 $\\mathrm e^{-8}$）。",
     "$=\\dfrac{(8p)^k\\mathrm e^{-8}}{k!}\\sum\\limits_{n=k}^{\\infty}\\dfrac{[8(1-p)]^{n-k}}{(n-k)!}=\\dfrac{(8p)^k}{k!}\\mathrm e^{-8}\\mathrm e^{8(1-p)}=\\dfrac{(8p)^k}{k!}\\mathrm e^{-8p}$。",
     "代入 $p=\\frac14$：$P\\{M=k\\}=\\dfrac{2^k}{k!}\\mathrm e^{-2}$，$k=0,1,2,\\cdots$，即 $M\\sim P(2)$。"
    ],
    "keyPoints": [
     "连续型随机变量函数的期望",
     "全概率公式",
     "泊松分布的稀疏性"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2024",
  "year": 2024,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2024 全国统考",
  "title": "2024 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2024 年数一全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/TsekaLuk/Kaoyan-Math1-Papers（papers/2024考研数学一真题.md、papers/2024年数学(一)真题及参考答案.md、papers/2024考研数学一真题+答案.md）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_by_topic/数学一/…/2024_Qxx.png 原卷逐题截图；kaoyan_math_images/数学一/answers.json 选择题答案）",
   "https://csgraduates.com/study_methods/math/math1/2024/（题面 + 正确答案 + 解析）"
  ],
  "questions": [
   {
    "id": "m1-2024-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·变限积分",
    "type": "choice",
    "question": "已知函数 $f(x)=\\displaystyle\\int_0^x\\mathrm e^{\\cos t}\\mathrm dt$，$g(x)=\\displaystyle\\int_0^{\\sin x}\\mathrm e^{t^2}\\mathrm dt$，则（　）",
    "options": [
     "A. $f(x)$ 为奇函数，$g(x)$ 为偶函数",
     "B. $f(x)$ 为偶函数，$g(x)$ 为奇函数",
     "C. $f(x)$ 与 $g(x)$ 均为奇函数",
     "D. $f(x)$ 与 $g(x)$ 均为周期函数"
    ],
    "correctAnswer": "C",
    "explanation": "$\\mathrm e^{\\cos t}$ 是偶函数，所以其从 0 开始的变上限积分 $f(x)$ 是奇函数。$h(u)=\\int_0^u\\mathrm e^{t^2}\\mathrm dt$ 是奇函数，$\\sin x$ 是奇函数，复合 $g(x)=h(\\sin x)$ 仍为奇函数，选 C。D 不对：$g$ 是周期函数（周期 $2\\pi$），但 $f(x+2\\pi)-f(x)=\\int_0^{2\\pi}\\mathrm e^{\\cos t}\\mathrm dt>0$，$f$ 不是周期函数。",
    "keyPoints": [
     "变限积分的奇偶性",
     "周期性"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "D 选项文字：csgraduates、lx-ruc 原卷截图与 TsekaLuk《2024考研数学一真题》均为“均为周期函数”，TsekaLuk《真题及参考答案》作“均为偶函数”；采用多数（原卷截图）。"
   },
   {
    "id": "m1-2024-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分",
    "type": "choice",
    "question": "设 $P=P(x,y,z),\\ Q=Q(x,y,z)$ 均为连续函数，$\\Sigma$ 为曲面 $z=\\sqrt{1-x^2-y^2}\\ (x\\geqslant0,y\\geqslant0)$ 的上侧，则 $\\displaystyle\\iint_\\Sigma P\\,\\mathrm dy\\mathrm dz+Q\\,\\mathrm dz\\mathrm dx=$（　）",
    "options": [
     "A. $\\displaystyle\\iint_\\Sigma\\left(\\frac xzP+\\frac yzQ\\right)\\mathrm dx\\mathrm dy$",
     "B. $\\displaystyle\\iint_\\Sigma\\left(-\\frac xzP+\\frac yzQ\\right)\\mathrm dx\\mathrm dy$",
     "C. $\\displaystyle\\iint_\\Sigma\\left(\\frac xzP-\\frac yzQ\\right)\\mathrm dx\\mathrm dy$",
     "D. $\\displaystyle\\iint_\\Sigma\\left(-\\frac xzP-\\frac yzQ\\right)\\mathrm dx\\mathrm dy$"
    ],
    "correctAnswer": "A",
    "explanation": "曲面方程为 $z = \\sqrt{1 - x^2 - y^2}$，在第一象限投影区域 $D: x \\ge 0, y \\ge 0, x^2 + y^2 \\le 1$。\n曲面上侧法向量朝上，偏导数分别为 $\\frac{\\partial z}{\\partial x} = -\\frac{x}{z}$，$\\frac{\\partial z}{\\partial y} = -\\frac{y}{z}$。\n由第二类曲面积分转化为对坐标面二重积分的投影公式：\n$$\\iint_\\Sigma P\\,\\mathrm{d}y\\mathrm{d}z + Q\\,\\mathrm{d}z\\mathrm{d}x = \\iint_D \\left( -P\\frac{\\partial z}{\\partial x} - Q\\frac{\\partial z}{\\partial y} \\right) \\mathrm{d}x\\mathrm{d}y = \\iint_D \\left( \\frac{x}{z}P + \\frac{y}{z}Q \\right) \\mathrm{d}x\\mathrm{d}y$$\n故正确答案选 A。",
    "steps": [
     "写出曲面上侧法向量投影转换法则",
     "计算偏导数 $\\partial z/\\partial x = -x/z$ 与 $\\partial z/\\partial y = -y/z$",
     "代入二重积分转换关系式注意负号抵消得正确表达式"
    ],
    "keyPoints": [
     "第二类曲面积分计算",
     "曲面法向量投影公式"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数的和函数及幂级数展开式",
    "type": "choice",
    "question": "已知幂级数 $\\sum\\limits_{n=0}^{\\infty}a_nx^n$ 的和函数为 $\\ln(2+x)$，则 $\\sum\\limits_{n=0}^{\\infty}na_{2n}=$（　）",
    "options": [
     "A. $-\\dfrac16$",
     "B. $-\\dfrac13$",
     "C. $\\dfrac16$",
     "D. $\\dfrac13$"
    ],
    "correctAnswer": "A",
    "explanation": "$\\ln(2+x)=\\ln2+\\ln\\left(1+\\frac x2\\right)=\\ln2+\\sum_{k\\ge1}\\frac{(-1)^{k-1}}{k}\\frac{x^k}{2^k}$，所以 $a_{2n}=-\\frac{1}{2n\\cdot4^n}\\ (n\\ge1)$，$na_{2n}=-\\frac12\\cdot\\frac1{4^n}$。$\\sum_{n=0}^\\infty na_{2n}=-\\frac12\\sum_{n\\ge1}\\frac1{4^n}=-\\frac12\\cdot\\frac13=-\\frac16$，选 A。",
    "keyPoints": [
     "幂级数展开",
     "数项级数求和"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的概念",
    "type": "choice",
    "question": "设函数 $f(x)$ 在区间 $(-1, 1)$ 内有定义，且 $\\lim_{x \\to 0} f(x) = 0$，则（ ）",
    "options": [
     "A. 当 $\\lim_{x \\to 0} \\frac{f(x)}{x} = m$ 时，$f'(0) = m$",
     "B. 当 $f'(0) = m$ 时，$\\lim_{x \\to 0} \\frac{f(x)}{x} = m$",
     "C. 当 $\\lim_{x \\to 0} f'(x) = m$ 时，$f'(0) = m$",
     "D. 当 $f'(0) = m$ 时，$\\lim_{x \\to 0} f'(x) = m$"
    ],
    "correctAnswer": "B",
    "explanation": "题干仅给出 $\\lim_{x \\to 0} f(x) = 0$，并未保证 $f(0) = 0$。\n- 对于 A 选项：若令 $f(x) = x\\;(x \\neq 0)$ 且 $f(0) = 1$，则 $\\lim_{x \\to 0} \\frac{f(x)}{x} = 1$，但 $f(x)$ 在 $0$ 处不连续，导数 $f'(0)$ 不存在，故 A 错；\n- 对于 B 选项：由已知 $f'(0) = m$ 存在，可知 $f(x)$ 在 $x = 0$ 处必然连续，从而 $f(0) = \\lim_{x \\to 0} f(x) = 0$。根据导数定义：$f'(0) = \\lim_{x \\to 0} \\frac{f(x) - f(0)}{x - 0} = \\lim_{x \\to 0} \\frac{f(x)}{x} = m$，故 B 必然成立！\n答案选 B。",
    "steps": [
     "辨析可导性对连续性与函数值的充要要求",
     "若 $f'(0)$ 存在，则必有 $f(0) = \\lim_{x \\to 0} f(x) = 0$",
     "代入导数定义式证明 $\\lim_{x \\to 0} f(x)/x = f'(0) = m$"
    ],
    "keyPoints": [
     "导数定义形式",
     "可导与连续的关系"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组",
    "type": "choice",
    "question": "在空间直角坐标系 $O\\text{-}xyz$ 中，三张平面 $\\pi_i:a_ix+b_iy+c_iz=d_i\\ (i=1,2,3)$ 的位置关系如图所示. 记 $\\boldsymbol\\alpha_i=(a_i,b_i,c_i)$，$\\boldsymbol\\beta_i=(a_i,b_i,c_i,d_i)$，若 $r\\begin{pmatrix}\\boldsymbol\\alpha_1\\\\ \\boldsymbol\\alpha_2\\\\ \\boldsymbol\\alpha_3\\end{pmatrix}=m$，$r\\begin{pmatrix}\\boldsymbol\\beta_1\\\\ \\boldsymbol\\beta_2\\\\ \\boldsymbol\\beta_3\\end{pmatrix}=n$，则（　）\n\n【图】三张互不重合的平面像翻开的书页一样，都经过同一条直线（三平面交于一条公共直线），彼此两两相交且交线就是这条公共直线。",
    "options": [
     "A. $m=1,\\ n=2$",
     "B. $m=n=2$",
     "C. $m=2,\\ n=3$",
     "D. $m=n=3$"
    ],
    "correctAnswer": "B",
    "explanation": "三张平面有公共直线，说明方程组 $a_ix+b_iy+c_iz=d_i$ 有解且解集是一条直线，自由未知量个数 $3-r=1$，故系数矩阵秩 $m=2$，有解则增广矩阵秩 $n=m=2$，选 B。（若三平面两两相交于三条平行直线，才是 $m=2,n=3$。）",
    "keyPoints": [
     "线性方程组解的几何意义",
     "矩阵的秩"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "线性代数"
    ],
    "hasFigure": true
   },
   {
    "id": "m1-2024-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量组的线性相关性",
    "type": "choice",
    "question": "设向量 $\\boldsymbol\\alpha_1=\\begin{pmatrix}a\\\\1\\\\-1\\\\1\\end{pmatrix},\\boldsymbol\\alpha_2=\\begin{pmatrix}1\\\\1\\\\b\\\\a\\end{pmatrix},\\boldsymbol\\alpha_3=\\begin{pmatrix}1\\\\a\\\\-1\\\\1\\end{pmatrix}$，若 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 线性相关，且其中任意两个向量均线性无关，则（　）",
    "options": [
     "A. $a=1,\\ b\\neq-1$",
     "B. $a=1,\\ b=-1$",
     "C. $a\\neq-2,\\ b=2$",
     "D. $a=-2,\\ b=2$"
    ],
    "correctAnswer": "D",
    "explanation": "$a=1$ 时 $\\boldsymbol\\alpha_1=\\boldsymbol\\alpha_3=(1,1,-1,1)^{\\mathrm T}$，两者线性相关，排除 A、B。三个向量线性相关，设 $\\boldsymbol\\alpha_2=x\\boldsymbol\\alpha_1+y\\boldsymbol\\alpha_3$：由第 1、2、4 个分量 $ax+y=1,\\ x+ay=1,\\ x+y=a$，前两式相减得 $(a-1)(x-y)=0$，$a\\ne1$ 时 $x=y=\\frac{a}{2}$，代入 $x+ay=1$ 得 $\\frac{a(1+a)}{2}=1$，$a=1$（舍）或 $a=-2$；此时 $x=y=-1$，第 3 分量 $b=-x-y=2$。验证 $a=-2,b=2$ 时三向量秩为 2 且两两不成比例，选 D。",
    "keyPoints": [
     "向量组线性相关性",
     "矩阵的秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2024-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的特征值与特征向量·特征值与特征向量",
    "type": "choice",
    "question": "设 $\\boldsymbol A$ 是秩为 2 的 3 阶矩阵，$\\boldsymbol\\alpha$ 是满足 $\\boldsymbol A\\boldsymbol\\alpha=\\boldsymbol 0$ 的非零向量. 若对满足 $\\boldsymbol\\beta^{\\mathrm T}\\boldsymbol\\alpha=0$ 的 3 维列向量 $\\boldsymbol\\beta$，均有 $\\boldsymbol A\\boldsymbol\\beta=\\boldsymbol\\beta$，则（　）",
    "options": [
     "A. $\\boldsymbol A^3$ 的迹为 2",
     "B. $\\boldsymbol A^3$ 的迹为 5",
     "C. $\\boldsymbol A^2$ 的迹为 8",
     "D. $\\boldsymbol A^2$ 的迹为 9"
    ],
    "correctAnswer": "A",
    "explanation": "$\\boldsymbol\\alpha$ 是属于特征值 0 的特征向量；与 $\\boldsymbol\\alpha$ 正交的向量构成 2 维子空间，其中非零向量都是属于特征值 1 的特征向量。于是 $\\boldsymbol A$ 有 3 个线性无关的特征向量，特征值为 $0,1,1$，$\\boldsymbol A^k$ 的特征值为 $0,1,1$，迹恒为 2。故 $\\boldsymbol A^3$ 的迹为 2，选 A。",
    "keyPoints": [
     "特征值与特征向量",
     "矩阵的迹"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "线性代数"
    ],
    "answerNote": "C、D 选项文字：lx-ruc 原卷截图与 csgraduates 为“A² 的迹为 8 / 9”，TsekaLuk 两个 2024 文本为“A⁵ 的迹为 7 / 9”；采用原卷截图版本。不影响答案 A。"
   },
   {
    "id": "m1-2024-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "choice",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立，且 $X$ 服从正态分布 $N(0,2)$，$Y$ 服从正态分布 $N(-2,2)$. 若 $P\\{2X+Y<a\\}=P\\{X>Y\\}$，则 $a=$（　）",
    "options": [
     "A. $-2 - \\sqrt{10}$",
     "B. $-2 + \\sqrt{10}$",
     "C. $-2 - \\sqrt{6}$",
     "D. $-2 + \\sqrt{6}$"
    ],
    "correctAnswer": "B",
    "explanation": "设 $Z_1 = 2X + Y$，由于 $X, Y$ 独立正态，故 $Z_1$ 服从正态分布：\n$E(Z_1) = 2(0) + (-2) = -2, D(Z_1) = 4(2) + 2 = 10$，即 $Z_1 \\sim N(-2, 10)$；\n设 $Z_2 = X - Y$，同理：$E(Z_2) = 0 - (-2) = 2, D(Z_2) = 2 + 2 = 4$，即 $Z_2 \\sim N(2, 4)$。\n$P\\{X > Y\\} = P\\{Z_2 > 0\\} = 1 - \\Phi\\left(\\frac{0 - 2}{\\sqrt{4}}\\right) = 1 - \\Phi(-1) = \\Phi(1)$。\n根据题设 $P\\{Z_1 < a\\} = \\Phi\\left(\\frac{a - (-2)}{\\sqrt{10}}\\right) = \\Phi(1)$。\n令 $\\frac{a + 2}{\\sqrt{10}} = 1 \\implies a = -2 + \\sqrt{10}$。答案选 B。",
    "steps": [
     "计算线性组合 $2X+Y$ 的期望与方差",
     "计算差值 $X-Y$ 的分布与标准化概率 $\\Phi(1)$",
     "建立标准化等式解出常数 $a = -2 + \\sqrt{10}$"
    ],
    "keyPoints": [
     "正态分布线性组合性质",
     "正态标准化概率计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2024-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·协方差与相关系数",
    "type": "choice",
    "question": "设随机变量 $X$ 的概率密度为 $f(x)=\\begin{cases}2(1-x),&0<x<1,\\\\0,&\\text{其他},\\end{cases}$ 在 $X=x\\ (0<x<1)$ 的条件下，随机变量 $Y$ 服从区间 $(x,1)$ 上的均匀分布，则 $\\operatorname{Cov}(X,Y)=$（　）",
    "options": [
     "A. $-\\dfrac1{36}$",
     "B. $-\\dfrac1{72}$",
     "C. $\\dfrac1{72}$",
     "D. $\\dfrac1{36}$"
    ],
    "correctAnswer": "D",
    "explanation": "$E(Y\\mid X)=\\frac{1+X}{2}$，所以 $E(Y)=\\frac{1+E(X)}2$，$E(XY)=E[XE(Y\\mid X)]=\\frac{E(X)+E(X^2)}2$，于是 $\\operatorname{Cov}(X,Y)=\\frac{E(X^2)-[E(X)]^2}{2}=\\frac{D(X)}2$。$E(X)=\\int_0^12x(1-x)\\mathrm dx=\\frac13$，$E(X^2)=\\frac16$，$D(X)=\\frac1{18}$，故 $\\operatorname{Cov}(X,Y)=\\frac1{36}$，选 D。",
    "keyPoints": [
     "条件期望",
     "协方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2024-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量及其分布·二维随机变量及其分布",
    "type": "choice",
    "question": "设随机变量 $X,Y$ 相互独立，且均服从参数为 $\\lambda$ 的指数分布，令 $Z=|X-Y|$，则下列随机变量与 $Z$ 同分布的是（　）",
    "options": [
     "A. $X+Y$",
     "B. $\\dfrac{X+Y}{2}$",
     "C. $2X$",
     "D. $X$"
    ],
    "correctAnswer": "D",
    "explanation": "对 $z>0$，$P\\{Z>z\\}=P\\{X-Y>z\\}+P\\{Y-X>z\\}=2\\int_0^{+\\infty}\\lambda\\mathrm e^{-\\lambda y}\\cdot\\mathrm e^{-\\lambda(y+z)}\\mathrm dy=2\\mathrm e^{-\\lambda z}\\cdot\\frac12=\\mathrm e^{-\\lambda z}$，所以 $Z$ 服从参数为 $\\lambda$ 的指数分布，与 $X$ 同分布，选 D。（$X+Y$ 服从伽马分布，$\\frac{X+Y}2$、$2X$ 的期望分别为 $\\frac1\\lambda$、$\\frac2\\lambda$ 但分布不同于指数分布 $E(\\lambda)$。）",
    "keyPoints": [
     "二维连续型随机变量函数的分布",
     "指数分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2024-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·确定极限中的参数",
    "type": "blank",
    "question": "若 $\\displaystyle\\lim_{x\\to0}\\frac{(1+ax^2)^{\\sin x}-1}{x^3}=6$，则 $a=$ ______.",
    "correctAnswer": "6",
    "explanation": "当 $x \\to 0$ 时，分子为指数形式，等价无穷小展开：\n$$(1 + ax^2)^{\\sin x} - 1 = e^{\\sin x \\ln(1 + ax^2)} - 1 \\sim \\sin x \\ln(1 + ax^2) \\sim x (ax^2) = ax^3$$\n代入极限：$\\lim_{x \\to 0} \\frac{ax^3}{x^3} = a = 6$。故填 6。",
    "steps": [
     "利用等价无穷小 $e^u - 1 \\sim u$",
     "展开内层 $\\sin x \\ln(1+ax^2) \\sim ax^3$",
     "与分母同除求解常数 $a = 6$"
    ],
    "keyPoints": [
     "幂指函数极限化简",
     "等价无穷小替换"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·偏导数的概念与计算",
    "type": "blank",
    "question": "设函数 $z=f(u,v)$ 具有 2 阶连续偏导数，且 $\\mathrm df\\big|_{(1,1)}=3\\,\\mathrm du+4\\,\\mathrm dv$. 若 $y=f(\\cos x,1+x^2)$，则 $\\left.\\dfrac{\\mathrm d^2y}{\\mathrm dx^2}\\right|_{x=0}=$ ______.",
    "correctAnswer": "5",
    "explanation": "由全微分条件得一阶偏导数 $f'_u(1, 1) = 3, f'_v(1, 1) = 4$。\n复合函数一阶导数：$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = f'_u \\cdot (-\\sin x) + f'_v \\cdot (2x)$。\n求二阶导数并代入 $x = 0$：\n$$\\left.\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{x=0} = -f'_u(1, 1) \\cos 0 + 2 f'_v(1, 1) = -3(1) + 2(4) = 5$$。故填 5。",
    "steps": [
     "由全微分确定 $f'_u(1,1)=3, f'_v(1,1)=4$",
     "对复合函数链式求导两次",
     "利用 $x=0$ 处 $\\sin 0 = 0, \\cos 0 = 1$ 计算得出数值 5"
    ],
    "keyPoints": [
     "多元复合函数高阶求导",
     "全微分与偏导数关系"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·傅里叶级数",
    "type": "blank",
    "question": "设函数 $f(x)=x+1$，若 $f(x)=\\dfrac{a_0}{2}+\\sum\\limits_{n=1}^{\\infty}a_n\\cos nx,\\ x\\in[0,\\pi]$，则 $\\lim\\limits_{n\\to\\infty}n^2\\sin a_{2n-1}=$ ______.",
    "correctAnswer": "$-\\dfrac1\\pi$",
    "explanation": "$a_n=\\frac2\\pi\\int_0^\\pi(x+1)\\cos nx\\,\\mathrm dx=\\frac{2}{\\pi}\\cdot\\frac{(-1)^n-1}{n^2}$，所以 $a_{2n-1}=-\\frac{4}{\\pi(2n-1)^2}\\to0$。$n^2\\sin a_{2n-1}\\sim n^2a_{2n-1}=-\\frac{4n^2}{\\pi(2n-1)^2}\\to-\\frac1\\pi$。",
    "keyPoints": [
     "傅里叶余弦级数",
     "等价无穷小"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·其他方程",
    "type": "blank",
    "question": "微分方程 $y'=\\dfrac{1}{(x+y)^2}$ 满足条件 $y(1)=0$ 的解为 ______.",
    "correctAnswer": "$x = \\tan(y + \\frac{\\pi}{4}) - y$",
    "explanation": "令变量代换 $u = x + y$，则 $\\frac{\\mathrm{d}u}{\\mathrm{d}x} = 1 + y' = 1 + \\frac{1}{u^2} = \\frac{u^2 + 1}{u^2}$。\n分离变量：$\\frac{u^2}{u^2 + 1}\\,\\mathrm{d}u = \\mathrm{d}x \\implies \\left(1 - \\frac{1}{u^2 + 1}\\right)\\mathrm{d}u = \\mathrm{d}x$。\n积分得：$u - \\arctan u = x + C \\implies x + y - \\arctan(x + y) = x + C \\implies y - \\arctan(x + y) = C$。\n代入初值 $x = 1, y = 0$ 得 $0 - \\arctan 1 = C \\implies C = -\\frac{\\pi}{4}$。\n因此 $\\arctan(x + y) = y + \\frac{\\pi}{4} \\implies x + y = \\tan(y + \\frac{\\pi}{4}) \\implies x = \\tan(y + \\frac{\\pi}{4}) - y$。",
    "steps": [
     "令换元 $u = x + y$ 化为可分离变量微分方程",
     "积分得通解 $y - \\arctan(x+y) = C$",
     "代入初值 $y(1)=0$ 确定积分常数 $C = -\\pi/4$"
    ],
    "keyPoints": [
     "微分方程换元法",
     "分离变量微分方程求解"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "blank",
    "question": "设实矩阵 $\\boldsymbol A=\\begin{pmatrix}a+1&a\\\\a&a\\end{pmatrix}$，若对任意实向量 $\\boldsymbol\\alpha=\\begin{pmatrix}x_1\\\\x_2\\end{pmatrix},\\boldsymbol\\beta=\\begin{pmatrix}y_1\\\\y_2\\end{pmatrix}$，$(\\boldsymbol\\alpha^{\\mathrm T}\\boldsymbol A\\boldsymbol\\beta)^2\\leqslant\\boldsymbol\\alpha^{\\mathrm T}\\boldsymbol A\\boldsymbol\\alpha\\cdot\\boldsymbol\\beta^{\\mathrm T}\\boldsymbol A\\boldsymbol\\beta$ 都成立，则 $a$ 的取值范围是 ______.",
    "correctAnswer": "$a \\geqslant 0$",
    "explanation": "柯西-施瓦茨不等式成立的充要条件是矩阵 $\\boldsymbol{A}$ 为半正定矩阵。\n由一阶顺序主子式 $a + 1 > 0$（当 $a \\ge 0$ 时成立）；\n二阶行列式 $\\det(\\boldsymbol{A}) = (a+1)a - a^2 = a \\geqslant 0$。\n因此 $a \\geqslant 0$。故填 $a \\geqslant 0$。",
    "steps": [
     "将不等式等价转化为内积空间半正定性条件",
     "计算顺序主子式求非负条件",
     "解不等式得出 $a \\ge 0$"
    ],
    "keyPoints": [
     "柯西不等式矩阵形式",
     "正半定二次型判定"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2024-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "blank",
    "question": "设随机试验每次成功的概率为 $p$，现进行 3 次独立重复试验，在至少成功 1 次的条件下，3 次试验全部成功的概率为 $\\dfrac{4}{13}$，则 $p=$ ______.",
    "correctAnswer": "$\\frac{2}{3}$",
    "explanation": "三次独立试验中，至少成功一次的概率为 $1 - (1 - p)^3$；全部成功的概率为 $p^3$。\n条件概率公式：\n$$P(\\text{全成功} \\mid \\text{至少一次}) = \\frac{p^3}{1 - (1 - p)^3} = \\frac{4}{13}$$\n整理方程：$13 p^3 = 4 [1 - (1 - 3p + 3p^2 - p^3)] = 4(3p - 3p^2 + p^3) = 12p - 12p^2 + 4p^3$。\n移项：$9p^3 + 12p^2 - 12p = 0$。\n因 $p > 0$，两边同除以 $3p$ 得：$3p^2 + 4p - 4 = 0$。\n因式分解：$(3p - 2)(p + 2) = 0$。\n因 $0 < p < 1$，舍去负根，解得 $p = \\frac{2}{3}$。故填 $\\frac{2}{3}$。",
    "steps": [
     "应用伯努利试验公式写出全成功与至少一次概率",
     "列出条件概率方程 $p^3 / [1 - (1-p)^3] = 4/13$",
     "因式分解一元二次方程求解有效概率 $p = 2/3$"
    ],
    "keyPoints": [
     "伯努利独立重复试验",
     "条件概率公式应用"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2024-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·重积分的计算",
    "type": "analysis",
    "question": "已知平面区域 $D=\\{(x,y)\\mid\\sqrt{1-y^2}\\leqslant x\\leqslant1,\\ -1\\leqslant y\\leqslant1\\}$，计算 $\\displaystyle\\iint_D\\frac{x}{\\sqrt{x^2+y^2}}\\mathrm dx\\mathrm dy$.",
    "correctAnswer": "$\\sqrt2-2+\\ln(1+\\sqrt2)$",
    "explanation": "$D$ 是正方形 $[0,1]\\times[-1,1]$ 去掉右半单位圆盘后剩下的部分，关于 $x$ 轴对称，被积函数关于 $y$ 为偶函数，只需算上半部分 $D_1$ 再乘 2。极坐标下被积函数为 $\\cos\\theta$。$0\\le\\theta\\le\\frac\\pi4$ 时 $1\\le r\\le\\sec\\theta$；$\\frac\\pi4\\le\\theta\\le\\frac\\pi2$ 时 $1\\le r\\le\\csc\\theta$。$\\iint_{D_1}=\\int_0^{\\pi/4}\\cos\\theta\\cdot\\frac{\\sec^2\\theta-1}{2}\\mathrm d\\theta+\\int_{\\pi/4}^{\\pi/2}\\cos\\theta\\cdot\\frac{\\csc^2\\theta-1}{2}\\mathrm d\\theta$。第一项 $=\\frac12[\\ln(\\sec\\theta+\\tan\\theta)-\\sin\\theta]_0^{\\pi/4}=\\frac12\\left[\\ln(1+\\sqrt2)-\\frac{\\sqrt2}2\\right]$；第二项 $=\\frac12\\left[-\\frac1{\\sin\\theta}-\\sin\\theta\\right]_{\\pi/4}^{\\pi/2}=\\frac12\\left(-2+\\frac{3\\sqrt2}{2}\\right)$。相加乘 2 得 $\\ln(1+\\sqrt2)+\\sqrt2-2$（数值约 0.2956，sympy 验算一致）。",
    "steps": [
     "利用对称性：原式 $=2\\iint_{D_1}$，$D_1=D\\cap\\{y\\ge0\\}$。",
     "极坐标：被积函数 $=\\cos\\theta$，$\\mathrm dx\\mathrm dy=r\\,\\mathrm dr\\mathrm d\\theta$；$\\theta\\in[0,\\frac\\pi4]$ 时 $r\\in[1,\\sec\\theta]$，$\\theta\\in[\\frac\\pi4,\\frac\\pi2]$ 时 $r\\in[1,\\csc\\theta]$。",
     "$\\int_0^{\\pi/4}\\frac{\\cos\\theta(\\sec^2\\theta-1)}{2}\\mathrm d\\theta=\\frac12\\left[\\ln(1+\\sqrt2)-\\frac{\\sqrt2}{2}\\right]$。",
     "$\\int_{\\pi/4}^{\\pi/2}\\frac{\\cos\\theta(\\csc^2\\theta-1)}{2}\\mathrm d\\theta=\\frac12\\left(\\frac{3\\sqrt2}{2}-2\\right)$。",
     "原式 $=\\ln(1+\\sqrt2)-\\frac{\\sqrt2}{2}+\\frac{3\\sqrt2}{2}-2=\\sqrt2-2+\\ln(1+\\sqrt2)$。"
    ],
    "keyPoints": [
     "二重积分",
     "极坐标",
     "对称性"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数的极值问题",
    "type": "analysis",
    "question": "设 $f(x,y)=x^3+y^3-(x+y)^2+3$，曲面 $z=f(x,y)$ 在点 $(1,1,1)$ 处的切平面为 $T$，$T$ 与三个坐标平面所围有界区域在 $xOy$ 面上的投影为 $D$.\n\n（1）求 $T$ 的方程；\n（2）求 $f(x,y)$ 在 $D$ 上的最大值和最小值.",
    "correctAnswer": "(1) $x+y+z=3$；(2) 最大值 $21$，最小值 $\\dfrac{17}{27}$",
    "explanation": "(1) $f_x=3x^2-2(x+y)$，$f_y=3y^2-2(x+y)$，在 $(1,1)$ 处均为 $-1$，切平面 $z-1=-(x-1)-(y-1)$，即 $x+y+z=3$。(2) $T$ 与坐标面围成四面体，$D=\\{x\\ge0,y\\ge0,x+y\\le3\\}$。内部驻点：$3x^2=3y^2=2(x+y)$，在 $D$ 内部得 $x=y=\\frac43$，$f=\\frac{17}{27}$。边界 $y=0$：$g(x)=x^3-x^2+3$，$g'=0$ 得 $x=\\frac23$，$g=\\frac{77}{27}$，端点 $g(0)=3,g(3)=21$；$x=0$ 同理；边界 $x+y=3$：$f=x^3+(3-x)^3-6=9x^2-27x+21$，在 $x=\\frac32$ 取 $\\frac34$，端点 21。比较得最大值 21（在 $(3,0),(0,3)$），最小值 $\\frac{17}{27}$（在 $(\\frac43,\\frac43)$）。",
    "steps": [
     "$f_x(1,1)=f_y(1,1)=-1$，切平面 $x+y+z=3$。",
     "$T$ 交坐标轴于 $(3,0,0),(0,3,0),(0,0,3)$，$D:x\\ge0,y\\ge0,x+y\\le3$。",
     "内部驻点：$3x^2-2(x+y)=0=3y^2-2(x+y)$ ⇒ $x=y=\\frac43$，$f\\left(\\frac43,\\frac43\\right)=\\frac{17}{27}$。",
     "边界 $y=0$（及对称的 $x=0$）：$x^3-x^2+3$ 在 $[0,3]$ 上的值 $3,\\frac{77}{27},21$；边界 $x+y=3$：$9x^2-27x+21$，最小 $\\frac34$，最大 21。",
     "比较：最大值 $21$，最小值 $\\frac{17}{27}$。"
    ],
    "keyPoints": [
     "切平面",
     "闭区域上的最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·泰勒公式",
    "type": "analysis",
    "question": "设函数 $f(x)$ 具有 2 阶导数，且 $f'(0)=f'(1)$，$|f''(x)|\\leqslant1$. 证明：\n\n（1）当 $x\\in(0,1)$ 时，$|f(x)-f(0)(1-x)-f(1)x|\\leqslant\\dfrac{x(1-x)}{2}$；\n（2）$\\left|\\displaystyle\\int_0^1f(x)\\,\\mathrm dx-\\dfrac{f(0)+f(1)}{2}\\right|\\leqslant\\dfrac1{12}$.",
    "correctAnswer": "证明见解析",
    "explanation": "(1) 记 $L(x)=f(0)(1-x)+f(1)x$。令 $F(x)=f(x)-L(x)-\\frac{x(1-x)}{2}$，则 $F(0)=F(1)=0$，$F''(x)=f''(x)+1\\ge0$，$F$ 是凹函数（下凸），在 $[0,1]$ 上不超过端点连线，即 $F(x)\\le0$。再令 $G(x)=f(x)-L(x)+\\frac{x(1-x)}2$，$G(0)=G(1)=0$，$G''=f''-1\\le0$，$G$ 上凸，$G(x)\\ge0$。合起来得 $|f(x)-L(x)|\\le\\frac{x(1-x)}2$。\n\n(2) $\\int_0^1L(x)\\mathrm dx=\\frac{f(0)+f(1)}2$，$\\int_0^1\\frac{x(1-x)}{2}\\mathrm dx=\\frac1{12}$。对 (1) 的不等式两边积分：$\\left|\\int_0^1f\\,\\mathrm dx-\\frac{f(0)+f(1)}2\\right|\\le\\int_0^1|f-L|\\,\\mathrm dx\\le\\frac1{12}$。（条件 $f'(0)=f'(1)$ 在本证法中未用到。）",
    "steps": [
     "记 $L(x)=f(0)(1-x)+f(1)x$（连接两端点的直线）。",
     "令 $F(x)=f(x)-L(x)-\\frac{x(1-x)}2$：$F(0)=F(1)=0$，$F''=f''+1\\ge0$，故 $F$ 下凸，$F(x)\\le0$。",
     "令 $G(x)=f(x)-L(x)+\\frac{x(1-x)}2$：$G(0)=G(1)=0$，$G''=f''-1\\le0$，故 $G$ 上凸，$G(x)\\ge0$。",
     "得 $-\\frac{x(1-x)}{2}\\le f(x)-L(x)\\le\\frac{x(1-x)}{2}$，即 (1)。",
     "在 $[0,1]$ 上积分：$\\int_0^1L\\,\\mathrm dx=\\frac{f(0)+f(1)}2$，$\\int_0^1\\frac{x(1-x)}2\\mathrm dx=\\frac1{12}$，得 (2)。"
    ],
    "keyPoints": [
     "凹凸性",
     "辅助函数",
     "定积分不等式"
    ],
    "difficulty": "困难",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "题设条件：TsekaLuk 文本 OCR 为 “f′(0)=f′(0)”，csgraduates 与 lx-ruc 原卷截图为 f′(0)=f′(1)，采用后者。"
   },
   {
    "id": "m1-2024-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "analysis",
    "question": "已知有向曲线 $L$ 为球面 $x^2+y^2+z^2=2x$ 与平面 $2x-z-1=0$ 的交线，从 $z$ 轴正向往 $z$ 轴负向看去为逆时针方向，计算曲线积分 $\\displaystyle\\oint_L(6xyz-yz^2)\\,\\mathrm dx+2x^2z\\,\\mathrm dy+xyz\\,\\mathrm dz$.",
    "correctAnswer": "$\\dfrac{4\\sqrt5\\pi}{25}$（即 $\\dfrac{4\\pi}{5\\sqrt5}$）",
    "explanation": "取 $\\Sigma$ 为平面 $z=2x-1$ 上被 $L$ 围成的部分，取上侧（与 $L$ 方向符合右手法则）。旋度 $\\operatorname{rot}\\boldsymbol F=(xz-2x^2,\\ 6xy-3yz,\\ z^2-2xz)$。在 $z=2x-1$ 上，$\\mathrm dy\\mathrm dz=-z_x\\,\\mathrm dx\\mathrm dy=-2\\,\\mathrm dx\\mathrm dy$，$\\mathrm dz\\mathrm dx=-z_y\\,\\mathrm dx\\mathrm dy=0$，于是 $I=\\iint_D[-2(xz-2x^2)+z^2-2xz]\\mathrm dx\\mathrm dy=\\iint_D(2x-z)^2\\mathrm dx\\mathrm dy=\\iint_D1\\,\\mathrm dx\\mathrm dy$。投影区域 $D$：把 $z=2x-1$ 代入球面得 $5x^2-6x+1+y^2=0$，即 $\\frac{(x-3/5)^2}{(2/5)^2}+\\frac{y^2}{(2/\\sqrt5)^2}\\le1$，面积 $\\pi\\cdot\\frac25\\cdot\\frac2{\\sqrt5}=\\frac{4\\pi}{5\\sqrt5}=\\frac{4\\sqrt5\\pi}{25}$。",
    "steps": [
     "由斯托克斯公式，取 $\\Sigma$：$z=2x-1$ 被 $L$ 所围部分，上侧。",
     "$\\operatorname{rot}\\boldsymbol F=(R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y)=(xz-2x^2,\\ 6xy-3yz,\\ z^2-2xz)$。",
     "化为对 $xOy$ 面投影：$\\mathrm dy\\mathrm dz=-2\\mathrm dx\\mathrm dy$，$\\mathrm dz\\mathrm dx=0$，被积式 $=4x^2-4xz+z^2=(2x-z)^2=1$。",
     "投影 $D$：$5\\left(x-\\frac35\\right)^2+y^2\\le\\frac45$，半轴 $\\frac25,\\frac{2}{\\sqrt5}$。",
     "$I=|D|=\\frac{4\\pi}{5\\sqrt5}=\\frac{4\\sqrt5\\pi}{25}$。"
    ],
    "keyPoints": [
     "斯托克斯公式",
     "曲面积分投影",
     "椭圆面积"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2024-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的特征值与特征向量·矩阵的相似与相似对角化",
    "type": "analysis",
    "question": "已知数列 $\\{x_n\\},\\{y_n\\},\\{z_n\\}$ 满足 $x_0=-1,y_0=0,z_0=2$，且 $\\begin{cases}x_n=-2x_{n-1}+2z_{n-1},\\\\ y_n=-2y_{n-1}-2z_{n-1},\\\\ z_n=-6x_{n-1}-3y_{n-1}+3z_{n-1},\\end{cases}$ 记 $\\boldsymbol\\alpha_n=\\begin{pmatrix}x_n\\\\y_n\\\\z_n\\end{pmatrix}$，写出满足 $\\boldsymbol\\alpha_n=\\boldsymbol A\\boldsymbol\\alpha_{n-1}$ 的矩阵 $\\boldsymbol A$，并求 $\\boldsymbol A^n$ 及 $x_n,y_n,z_n\\ (n=1,2,\\cdots)$.",
    "correctAnswer": "$\\boldsymbol A=\\begin{pmatrix}-2&0&2\\\\0&-2&-2\\\\-6&-3&3\\end{pmatrix}$，$\\boldsymbol A^n=\\begin{pmatrix}-4+(-1)^{n+1}2^n&-2+(-1)^{n+1}2^n&2\\\\4+(-1)^n2^{n+1}&2+(-1)^n2^{n+1}&-2\\\\-6&-3&3\\end{pmatrix}$，$x_n=8+(-2)^n,\\ y_n=-8+(-2)^{n+1},\\ z_n=12$",
    "explanation": "$|\\lambda\\boldsymbol E-\\boldsymbol A|=\\lambda(\\lambda-1)(\\lambda+2)$，特征值 $0,1,-2$。特征向量：$\\lambda=0$：$(1,-1,1)^{\\mathrm T}$；$\\lambda=1$：$(2,-2,3)^{\\mathrm T}$；$\\lambda=-2$：$(-1,2,0)^{\\mathrm T}$。令 $\\boldsymbol P$ 以它们为列，$\\boldsymbol A^n=\\boldsymbol P\\operatorname{diag}(0,1,(-2)^n)\\boldsymbol P^{-1}$，算得答案中的矩阵（$n\\ge1$）。$\\boldsymbol\\alpha_n=\\boldsymbol A^n\\boldsymbol\\alpha_0$，$\\boldsymbol\\alpha_0=(-1,0,2)^{\\mathrm T}$，得 $x_n=8+(-2)^n,y_n=-8+(-2)^{n+1},z_n=12$（sympy 对 $n=1,2,3,4$ 逐项验证）。",
    "steps": [
     "由递推式直接读出 $\\boldsymbol A=\\begin{pmatrix}-2&0&2\\\\0&-2&-2\\\\-6&-3&3\\end{pmatrix}$。",
     "特征多项式 $\\lambda(\\lambda-1)(\\lambda+2)$，特征值 $0,1,-2$，对应特征向量 $(1,-1,1)^{\\mathrm T},(2,-2,3)^{\\mathrm T},(-1,2,0)^{\\mathrm T}$。",
     "$\\boldsymbol P=\\begin{pmatrix}1&2&-1\\\\-1&-2&2\\\\1&3&0\\end{pmatrix}$，$\\boldsymbol A^n=\\boldsymbol P\\operatorname{diag}(0,1,(-2)^n)\\boldsymbol P^{-1}$，展开得 $\\boldsymbol A^n$。",
     "$\\boldsymbol\\alpha_n=\\boldsymbol A^n\\boldsymbol\\alpha_0$，得 $x_n=8+(-2)^n$，$y_n=-8+(-2)^{n+1}$，$z_n=12$。"
    ],
    "keyPoints": [
     "矩阵相似对角化",
     "矩阵的幂",
     "线性递推"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2024-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·估计量的无偏性",
    "type": "analysis",
    "question": "设总体 $X$ 服从 $[0,\\theta]$ 上的均匀分布，其中 $\\theta\\in(0,+\\infty)$ 为未知参数，$X_1,X_2,\\cdots,X_n$ 是来自总体 $X$ 的简单随机样本，记 $X_{(n)}=\\max\\{X_1,X_2,\\cdots,X_n\\}$，$T_c=cX_{(n)}$.\n\n（1）求 $c$，使得 $T_c$ 是 $\\theta$ 的无偏估计；\n（2）记 $h(c)=E(T_c-\\theta)^2$，求 $c$ 使得 $h(c)$ 最小.",
    "correctAnswer": "(1) $c = \\frac{n+1}{n}$；(2) $c = \\frac{n+2}{n+1}$",
    "explanation": "1. 【次序统计量概率密度】：\n总体分布函数为 $F(x) = \\frac{x}{\\theta}\\;(0 < x < \\theta)$，故最大次序统计量分布函数为 $F_n(x) = [F(x)]^n = \\frac{x^n}{\\theta^n}$。\n其概率密度为 $f_n(x) = \\frac{n x^{n-1}}{\\theta^n}\\;(0 < x < \\theta)$。\n2. 【计算数学期望与方差】：\n$$E(X_{(n)}) = \\int_0^\\theta x \\frac{n x^{n-1}}{\\theta^n}\\,\\mathrm{d}x = \\frac{n}{n+1}\\theta$$\n$$E(X_{(n)}^2) = \\int_0^\\theta x^2 \\frac{n x^{n-1}}{\\theta^n}\\,\\mathrm{d}x = \\frac{n}{n+2}\\theta^2$$\n由无偏性要求 $E(T_c) = c E(X_{(n)}) = c \\frac{n}{n+1}\\theta = \\theta$，解得 $c = \\frac{n+1}{n}$。\n3. 【均方误差极小化】：\n$$h(c) = E(c^2 X_{(n)}^2 - 2c\\theta X_{(n)} + \\theta^2) = c^2 \\frac{n}{n+2}\\theta^2 - 2c \\frac{n}{n+1}\\theta^2 + \\theta^2$$\n由于 $h(c)$ 为关于 $c$ 的开口向上的二次函数，对 $c$ 求导令导数为 0：\n$$h'(c) = 2c \\frac{n}{n+2}\\theta^2 - 2\\frac{n}{n+1}\\theta^2 = 0 \\implies c = \\frac{n+2}{n+1}$$\n故当 $c = \\frac{n+2}{n+1}$ 时，均方误差达到最小值。",
    "steps": [
     "求最大次序统计量 $X_{(n)}$ 的概率密度函数",
     "积分计算一阶与二阶原点矩 $E(X_{(n)})$ 与 $E(X_{(n)}^2)$",
     "由无偏性条件求得 $c = (n+1)/n$",
     "展开均方误差二次函数求对称轴极值点 $c = (n+2)/(n+1)$"
    ],
    "keyPoints": [
     "最大次序统计量分布",
     "无偏估计与均方误差准则"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2023",
  "year": 2023,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2023 全国统考",
  "title": "2023 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2023 年数一全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/TsekaLuk/Kaoyan-Math1-Papers（papers/2023年考研数学(一)真题.md、solutions/2023年解析/2023年解析.md）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_by_topic/数学一/…/2023_Qxx.png 原卷逐题截图；kaoyan_math_images/数学一/answers.json 选择题答案）",
   "https://csgraduates.com/study_methods/math/math1/2023/（题面 + 正确答案 + 解析）"
  ],
  "questions": [
   {
    "id": "m1-2023-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·曲线的凹凸性、拐点及渐近线",
    "type": "choice",
    "question": "曲线 $y=x\\ln\\left(\\mathrm e+\\dfrac{1}{x-1}\\right)$ 的斜渐近线方程为（　）",
    "options": [
     "A. $y=x+\\mathrm e$",
     "B. $y=x+\\dfrac1{\\mathrm e}$",
     "C. $y=x$",
     "D. $y=x-\\dfrac1{\\mathrm e}$"
    ],
    "correctAnswer": "B",
    "explanation": "设斜渐近线方程为 $y = ax + b$。\n1. 求斜率 $a$：\n$$a = \\lim_{x \\to \\infty} \\frac{y}{x} = \\lim_{x \\to \\infty} \\ln\\left(e + \\frac{1}{x-1}\\right) = \\ln e = 1$$\n2. 求截距 $b$：\n$$\\begin{aligned} b &= \\lim_{x \\to \\infty} (y - ax) = \\lim_{x \\to \\infty} \\left[ x \\ln\\left(e + \\frac{1}{x-1}\\right) - x \\right] = \\lim_{x \\to \\infty} x \\left[ \\ln\\left(e + \\frac{1}{x-1}\\right) - \\ln e \\right] \\\\ &= \\lim_{x \\to \\infty} x \\ln\\left(1 + \\frac{1}{e(x-1)}\\right) \\sim \\lim_{x \\to \\infty} x \\cdot \\frac{1}{e(x-1)} = \\frac{1}{e} \\end{aligned}$$\n故斜渐近线方程为 $y = x + \\frac{1}{e}$。答案选 B。",
    "steps": [
     "利用斜渐近线斜率公式计算 $a = \\lim_{x \\to \\infty} y/x = 1$",
     "利用截距公式计算 $b = \\lim_{x \\to \\infty} (y - x)$",
     "利用对数差性质化为 $\\ln(1 + u) \\sim u$ 等价无穷小",
     "求得截距 $b = 1/e$ 并得出渐近线方程 $y = x + 1/e$"
    ],
    "keyPoints": [
     "曲线斜渐近线公式",
     "等价无穷小替换化简"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·常系数齐次线性微分方程",
    "type": "choice",
    "question": "若微分方程 $y''+ay'+by=0$ 的解在 $(-\\infty,+\\infty)$ 上有界，则（　）",
    "options": [
     "A. $a < 0, b > 0$",
     "B. $a > 0, b > 0$",
     "C. $a = 0, b > 0$",
     "D. $a = 0, b < 0$"
    ],
    "correctAnswer": "C",
    "explanation": "特征方程为 $r^2 + ar + b = 0$。\n1. 若特征根有非零实部 $\\alpha \\neq 0$，则通解包含项 $e^{\\alpha x}$，无论 $\\alpha > 0$ 还是 $\\alpha < 0$，在实轴 $(-\\infty, +\\infty)$ 两端必有一侧发散至无穷大，不可能在全实轴有界；\n2. 若特征根为纯虚数 $r = \\pm i\\omega\\;(\\omega > 0)$，则要求判别式 $\\Delta = a^2 - 4b < 0$ 且实部 $-a/2 = 0 \\implies a = 0$。代入得 $b > 0$；\n此时通解为 $y = C_1 \\cos(\\sqrt{b}x) + C_2 \\sin(\\sqrt{b}x)$，正余弦函数在 $(-\\infty, +\\infty)$ 上恒有界。\n故充要条件为 $a = 0, b > 0$。答案选 C。",
    "steps": [
     "写出二阶常系数齐次微分方程特征方程 $r^2 + ar + b = 0$",
     "分析实部非零时指数项 $e^{\\alpha x}$ 在无穷远处的发散性",
     "判定特征根必须为一对互为共轭的纯虚数",
     "由纯虚数条件解得 $a = 0$ 且 $b > 0$"
    ],
    "keyPoints": [
     "二阶微分方程通解结构",
     "函数在全实轴的有界性判定"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的概念",
    "type": "choice",
    "question": "设函数 $y=f(x)$ 由 $\\begin{cases}x=2t+|t|,\\\\ y=|t|\\sin t\\end{cases}$ 确定，则（　）",
    "options": [
     "A. $f(x)$ 连续，$f'(0)$ 不存在",
     "B. $f'(0)$ 存在，$f'(x)$ 在 $x = 0$ 处不连续",
     "C. $f'(x)$ 连续，$f''(0)$ 不存在",
     "D. $f''(0)$ 存在，$f'(x)$ 在 $x = 0$ 处不连续"
    ],
    "correctAnswer": "C",
    "explanation": "分段讨论参数 $t$：\n- 当 $t > 0$ 时：$x = 3t, y = t\\sin t \\implies y = \\frac{x}{3}\\sin\\frac{x}{3}$；\n- 当 $t < 0$ 时：$x = t, y = -t\\sin t \\implies y = -x\\sin x$；\n1. 求一阶导数：\n   - 当 $x > 0$ 时：$f'(x) = \\frac{1}{3}\\sin\\frac{x}{3} + \\frac{x}{9}\\cos\\frac{x}{3}$，当 $x \\to 0^+$ 时极限为 0；\n   - 当 $x < 0$ 时：$f'(x) = -\\sin x - x\\cos x$，当 $x \\to 0^-$ 时极限为 0；\n   由左右导数定义可知 $f'(0) = 0$，且 $\\lim_{x \\to 0} f'(x) = 0 = f'(0)$，故 $f'(x)$ 在 $x = 0$ 处连续；\n2. 求二阶导数：\n   - 右二阶导数：$f''_+(0) = \\lim_{x \\to 0^+} \\frac{f'(x) - 0}{x} = \\frac{1}{9} + \\frac{1}{9} = \\frac{2}{9}$；\n   - 左二阶导数：$f''_-(0) = \\lim_{x \\to 0^-} \\frac{f'(x) - 0}{x} = -1 - 1 = -2$；\n   左右二阶导数不相等，故 $f''(0)$ 不存在。答案选 C。",
    "steps": [
     "按 $t > 0$ 与 $t < 0$ 拆分显式函数表达式",
     "求左右一阶导数并证明一阶导数在 $x=0$ 处连续",
     "由导数定义计算左右二阶导数 $f''_+(0) = 2/9, f''_-(0) = -2$",
     "由左右二阶导不相等得出二阶导不存在"
    ],
    "keyPoints": [
     "绝对值分段函数求导",
     "高阶导数存在性定义"
    ],
    "difficulty": "困难",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·常数项级数敛散性的判定",
    "type": "choice",
    "question": "已知 $a_n<b_n\\ (n=1,2,\\cdots)$，若级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 与 $\\sum\\limits_{n=1}^{\\infty}b_n$ 均收敛，则“$\\sum\\limits_{n=1}^{\\infty}a_n$ 绝对收敛”是“$\\sum\\limits_{n=1}^{\\infty}b_n$ 绝对收敛”的（　）",
    "options": [
     "A. 充分必要条件",
     "B. 充分不必要条件",
     "C. 必要不充分条件",
     "D. 既不充分也不必要条件"
    ],
    "correctAnswer": "A",
    "explanation": "令 $c_n=b_n-a_n>0$，由两级数都收敛知正项级数 $\\sum c_n$ 收敛，因而绝对收敛。若 $\\sum a_n$ 绝对收敛，则 $|b_n|\\le|a_n|+c_n$，$\\sum b_n$ 绝对收敛；反之若 $\\sum b_n$ 绝对收敛，则 $|a_n|\\le|b_n|+c_n$，$\\sum a_n$ 绝对收敛。二者互为充要条件，选 A。",
    "keyPoints": [
     "绝对收敛",
     "正项级数",
     "级数的线性运算"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "choice",
    "question": "已知 $n$ 阶矩阵 $\\boldsymbol A,\\boldsymbol B,\\boldsymbol C$ 满足 $\\boldsymbol A\\boldsymbol B\\boldsymbol C=\\boldsymbol O$，$\\boldsymbol E$ 为 $n$ 阶单位矩阵，记矩阵 $\\begin{pmatrix}\\boldsymbol O&\\boldsymbol A\\\\ \\boldsymbol B\\boldsymbol C&\\boldsymbol E\\end{pmatrix}$，$\\begin{pmatrix}\\boldsymbol A\\boldsymbol B&\\boldsymbol C\\\\ \\boldsymbol O&\\boldsymbol E\\end{pmatrix}$，$\\begin{pmatrix}\\boldsymbol E&\\boldsymbol A\\boldsymbol B\\\\ \\boldsymbol A\\boldsymbol B&\\boldsymbol O\\end{pmatrix}$ 的秩分别为 $r_1,r_2,r_3$，则（　）",
    "options": [
     "A. $r_1\\leqslant r_2\\leqslant r_3$",
     "B. $r_1\\leqslant r_3\\leqslant r_2$",
     "C. $r_3\\leqslant r_1\\leqslant r_2$",
     "D. $r_2\\leqslant r_1\\leqslant r_3$"
    ],
    "correctAnswer": "B",
    "explanation": "分块初等变换不改变秩。$r_1$：第一块行减去 $\\boldsymbol A$ 乘第二块行，得 $\\begin{pmatrix}-\\boldsymbol A\\boldsymbol B\\boldsymbol C&\\boldsymbol O\\\\ \\boldsymbol B\\boldsymbol C&\\boldsymbol E\\end{pmatrix}=\\begin{pmatrix}\\boldsymbol O&\\boldsymbol O\\\\ \\boldsymbol B\\boldsymbol C&\\boldsymbol E\\end{pmatrix}$，再消去 $\\boldsymbol B\\boldsymbol C$，$r_1=n$。$r_2$：用 $\\boldsymbol E$ 消去 $\\boldsymbol C$，$r_2=r(\\boldsymbol A\\boldsymbol B)+n$。$r_3$：用 $\\boldsymbol E$ 消去右上与左下，得 $\\begin{pmatrix}\\boldsymbol E&\\boldsymbol O\\\\ \\boldsymbol O&-(\\boldsymbol A\\boldsymbol B)^2\\end{pmatrix}$，$r_3=n+r((\\boldsymbol A\\boldsymbol B)^2)$。因为 $r((\\boldsymbol A\\boldsymbol B)^2)\\le r(\\boldsymbol A\\boldsymbol B)$，所以 $r_1\\le r_3\\le r_2$，选 B。",
    "keyPoints": [
     "分块矩阵初等变换",
     "矩阵的秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2023-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的特征值与特征向量·矩阵的相似与相似对角化",
    "type": "choice",
    "question": "下列矩阵中不能相似于对角矩阵的是（　）",
    "options": [
     "A. $\\begin{pmatrix}1&1&a\\\\0&2&2\\\\0&0&3\\end{pmatrix}$",
     "B. $\\begin{pmatrix}1&1&a\\\\1&2&0\\\\a&0&3\\end{pmatrix}$",
     "C. $\\begin{pmatrix}1&1&a\\\\0&2&0\\\\0&0&2\\end{pmatrix}$",
     "D. $\\begin{pmatrix}1&1&a\\\\0&2&2\\\\0&0&2\\end{pmatrix}$"
    ],
    "correctAnswer": "D",
    "explanation": "- 选项 A：上三角矩阵，特征值为 $1, 2, 3$，三个特征值互异，必可相似对角化；\n- 选项 B：实对称矩阵，必能正交相似对角化；\n- 选项 C：特征值为 $1, 2, 2$。对于二重特征值 $\\lambda = 2$：$2E - C = \\begin{pmatrix} 1 & -1 & -a \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$，秩为 1，几何重数 $3 - 1 = 2$ 等于代数重数，可对角化；\n- 选项 D：特征值为 $1, 2, 2$。对于二重特征值 $\\lambda = 2$：$2E - D = \\begin{pmatrix} 1 & -1 & -a \\\\ 0 & 0 & -2 \\\\ 0 & 0 & 0 \\end{pmatrix}$，前两行显然线性无关，秩为 2。几何重数 $3 - 2 = 1 < 2$，线性无关特征向量不足，不可对角化！\n故正确答案选 D。",
    "steps": [
     "分析各选项特征值，排除互异根 (A) 与实对称 (B)",
     "对二重特征值 $\\lambda=2$ 计算矩阵 $2E - A$ 的秩",
     "发现选项 D 的秩为 2，几何重数仅为 1 小于代数重数 2",
     "确定选项 D 不能相似于对角矩阵"
    ],
    "keyPoints": [
     "矩阵可对角化充要条件",
     "代数重数与几何重数"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2023-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量组之间的线性表示",
    "type": "choice",
    "question": "已知向量 $\\boldsymbol\\alpha_1=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix},\\boldsymbol\\alpha_2=\\begin{pmatrix}2\\\\1\\\\1\\end{pmatrix},\\boldsymbol\\beta_1=\\begin{pmatrix}2\\\\5\\\\9\\end{pmatrix},\\boldsymbol\\beta_2=\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$. 若 $\\boldsymbol\\gamma$ 既可由 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 线性表示，也可由 $\\boldsymbol\\beta_1,\\boldsymbol\\beta_2$ 线性表示，则 $\\boldsymbol\\gamma=$（　）",
    "options": [
     "A. $k\\begin{pmatrix}3\\\\3\\\\4\\end{pmatrix},\\ k\\in\\mathbf R$",
     "B. $k\\begin{pmatrix}3\\\\5\\\\10\\end{pmatrix},\\ k\\in\\mathbf R$",
     "C. $k\\begin{pmatrix}-1\\\\1\\\\2\\end{pmatrix},\\ k\\in\\mathbf R$",
     "D. $k\\begin{pmatrix}1\\\\5\\\\8\\end{pmatrix},\\ k\\in\\mathbf R$"
    ],
    "correctAnswer": "D",
    "explanation": "设 $\\boldsymbol\\gamma=x_1\\boldsymbol\\alpha_1+x_2\\boldsymbol\\alpha_2=y_1\\boldsymbol\\beta_1+y_2\\boldsymbol\\beta_2$，即 $(\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,-\\boldsymbol\\beta_1,-\\boldsymbol\\beta_2)(x_1,x_2,y_1,y_2)^{\\mathrm T}=\\boldsymbol 0$。对系数矩阵 $\\begin{pmatrix}1&2&-2&-1\\\\2&1&-5&0\\\\3&1&-9&-1\\end{pmatrix}$ 行化简得 $\\begin{pmatrix}1&0&0&3\\\\0&1&0&-1\\\\0&0&1&1\\end{pmatrix}$，通解 $(x_1,x_2,y_1,y_2)=c(-3,1,-1,1)$。于是 $\\boldsymbol\\gamma=-c\\boldsymbol\\beta_1+c\\boldsymbol\\beta_2=-c(1,5,8)^{\\mathrm T}$，即 $\\boldsymbol\\gamma=k(1,5,8)^{\\mathrm T}$，选 D。",
    "keyPoints": [
     "向量组的线性表示",
     "齐次线性方程组"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2023-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·数学期望与方差",
    "type": "choice",
    "question": "设随机变量 $X$ 服从参数为 1 的泊松分布，则 $E(|X-EX|)=$（　）",
    "options": [
     "A. $\\frac{1}{e}$",
     "B. $\\frac{1}{2}$",
     "C. $\\frac{2}{e}$",
     "D. 1"
    ],
    "correctAnswer": "C",
    "explanation": "因 $X \\sim P(1)$，故分布律为 $P\\{X = k\\} = \\frac{1}{k! e}\\;(k = 0, 1, 2, \\dots)$，数学期望 $E(X) = 1$。\n由绝对值期望定义：\n$$\\begin{aligned} E(|X - 1|) &= \\sum_{k=0}^\\infty |k - 1| P\\{X = k\\} = |0 - 1| P\\{X = 0\\} + \\sum_{k=1}^\\infty (k - 1) P\\{X = k\\} \\\\ &= \\frac{1}{e} + \\sum_{k=1}^\\infty k P\\{X = k\\} - \\sum_{k=1}^\\infty P\\{X = k\\} = \\frac{1}{e} + E(X) - [1 - P\\{X = 0\\}] \\\\ &= \\frac{1}{e} + 1 - \\left(1 - \\frac{1}{e}\\right) = \\frac{2}{e} \\end{aligned}$$\n故正确答案选 C。",
    "steps": [
     "由泊松分布得期望 $E(X) = 1$ 与概率密度 $P(X=k) = 1/(k!e)$",
     "拆分绝对值和式为 $k=0$ 与 $k \\ge 1$ 两个部分",
     "利用全概率与期望性质快速化简求和项",
     "相加求得精确期望值 $2/e$"
    ],
    "keyPoints": [
     "泊松分布性质",
     "离散随机变量函数期望"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2023-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "数理统计的基本概念",
    "type": "choice",
    "question": "设 $X_1,X_2,\\cdots,X_n$ 为来自总体 $N(\\mu_1,\\sigma^2)$ 的简单随机样本，$Y_1,Y_2,\\cdots,Y_m$ 为来自总体 $N(\\mu_2,2\\sigma^2)$ 的简单随机样本，且两样本相互独立. 记 $\\overline X=\\frac1n\\sum_{i=1}^nX_i$，$\\overline Y=\\frac1m\\sum_{i=1}^mY_i$，$S_1^2=\\frac1{n-1}\\sum_{i=1}^n(X_i-\\overline X)^2$，$S_2^2=\\frac1{m-1}\\sum_{i=1}^m(Y_i-\\overline Y)^2$，则（　）",
    "options": [
     "A. $\\dfrac{S_1^2}{S_2^2}\\sim F(n,m)$",
     "B. $\\dfrac{S_1^2}{S_2^2}\\sim F(n-1,m-1)$",
     "C. $\\dfrac{2S_1^2}{S_2^2}\\sim F(n,m)$",
     "D. $\\dfrac{2S_1^2}{S_2^2}\\sim F(n-1,m-1)$"
    ],
    "correctAnswer": "D",
    "explanation": "$\\frac{(n-1)S_1^2}{\\sigma^2}\\sim\\chi^2(n-1)$，$\\frac{(m-1)S_2^2}{2\\sigma^2}\\sim\\chi^2(m-1)$，且相互独立。按 F 分布定义 $\\frac{S_1^2/\\sigma^2}{S_2^2/(2\\sigma^2)}=\\frac{2S_1^2}{S_2^2}\\sim F(n-1,m-1)$，选 D。",
    "keyPoints": [
     "F 分布",
     "样本方差的分布"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数一",
     "概率论与数理统计"
    ],
    "answerNote": "题干中两总体均值：TsekaLuk 版为 μ₁、μ₂，csgraduates 版均为 μ；不影响答案，按 TsekaLuk 与 lx-ruc 截图录入。"
   },
   {
    "id": "m1-2023-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·估计量的无偏性",
    "type": "choice",
    "question": "设 $X_1,X_2$ 为来自总体 $N(\\mu,\\sigma^2)$ 的简单随机样本，其中 $\\sigma\\ (\\sigma>0)$ 是未知参数. 若 $\\hat\\sigma=a|X_1-X_2|$ 为 $\\sigma$ 的无偏估计，则 $a=$（　）",
    "options": [
     "A. $\\dfrac{\\sqrt\\pi}{2}$",
     "B. $\\dfrac{\\sqrt{2\\pi}}{2}$",
     "C. $\\sqrt\\pi$",
     "D. $\\sqrt{2\\pi}$"
    ],
    "correctAnswer": "A",
    "explanation": "设 $Y = X_1 - X_2$。因 $X_1, X_2$ 独立同服从 $N(\\mu, \\sigma^2)$，故 $Y \\sim N(0, 2\\sigma^2)$。\n令标准正态变量 $U = \\frac{Y}{\\sqrt{2}\\sigma} \\sim N(0, 1)$。\n$$E(|Y|) = E(\\sqrt{2}\\sigma |U|) = \\sqrt{2}\\sigma E(|U|)$$\n由于标准正态变量绝对值的期望：$E(|U|) = 2 \\int_0^\\infty u \\frac{1}{\\sqrt{2\\pi}} e^{-u^2/2}\\,\\mathrm{d}u = \\sqrt{\\frac{2}{\\pi}}$。\n因此：$E(|X_1 - X_2|) = \\sqrt{2}\\sigma \\cdot \\sqrt{\\frac{2}{\\pi}} = \\frac{2}{\\sqrt{\\pi}}\\sigma$。\n根据无偏性要求：$E(\\hat{\\sigma}) = a E(|X_1 - X_2|) = a \\cdot \\frac{2}{\\sqrt{\\pi}}\\sigma = \\sigma \\implies a = \\frac{\\sqrt{\\pi}}{2}$。\n故正确答案选 A。",
    "steps": [
     "分析两正态样本差 $Y = X_1 - X_2 \\sim N(0, 2\\sigma^2)$",
     "标准化计算 $E(|Y|) = \\sqrt{2}\\sigma E(|U|)$",
     "积分计算标准正态绝对值期望 $E(|U|) = \\sqrt{2/\\pi}$",
     "由无偏性等式解得常数 $a = \\sqrt{\\pi}/2$"
    ],
    "keyPoints": [
     "无偏估计量定义",
     "正态样本差的分布及绝对值期望"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2023-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·确定极限中的参数",
    "type": "blank",
    "question": "当 $x\\to0$ 时，函数 $f(x)=ax+bx^2+\\ln(1+x)$ 与 $g(x)=\\mathrm e^{x^2}-\\cos x$ 是等价无穷小，则 $ab=$ ______.",
    "correctAnswer": "$-2$",
    "explanation": "$g(x)=\\left(1+x^2\\right)-\\left(1-\\frac{x^2}2\\right)+o(x^2)=\\frac32x^2+o(x^2)$；$f(x)=(a+1)x+\\left(b-\\frac12\\right)x^2+o(x^2)$。等价要求 $a+1=0$，$b-\\frac12=\\frac32$，即 $a=-1,b=2$，$ab=-2$。",
    "keyPoints": [
     "等价无穷小",
     "泰勒公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数微分学的几何应用",
    "type": "blank",
    "question": "曲面 $z = x + 2y + \\ln(1 + x^2 + y^2)$ 在点 $(0, 0, 0)$ 处的切平面方程为 ______。",
    "correctAnswer": "$x + 2y - z = 0$",
    "explanation": "偏导数：\n$$\\frac{\\partial z}{\\partial x} = 1 + \\frac{2x}{1 + x^2 + y^2} \\implies \\left.\\frac{\\partial z}{\\partial x}\\right|_{(0,0)} = 1$$\n$$\\frac{\\partial z}{\\partial y} = 2 + \\frac{2y}{1 + x^2 + y^2} \\implies \\left.\\frac{\\partial z}{\\partial y}\\right|_{(0,0)} = 2$$\n点 $(0, 0, 0)$ 处的切平面方程为：\n$$z - 0 = 1(x - 0) + 2(y - 0) \\implies x + 2y - z = 0$$",
    "steps": [
     "求对 $x$ 和 $y$ 的偏导数",
     "代入原点坐标 $(0,0)$ 得到偏导数值 $1$ 和 $2$",
     "代入切平面方程公式写出 $x + 2y - z = 0$"
    ],
    "keyPoints": [
     "曲面切平面方程",
     "多元函数偏导数计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·傅里叶级数",
    "type": "blank",
    "question": "设 $f(x)$ 是周期为 2 的周期函数，且 $f(x) = 1 - x\\;(x \\in [0, 1])$。若 $f(x) = \\frac{a_0}{2} + \\sum_{n=1}^\\infty a_n \\cos n\\pi x$，则 $\\sum_{n=1}^\\infty a_{2n} = $ ______。",
    "correctAnswer": "0",
    "explanation": "由狄利克雷收敛定理，代入特殊点 $x = 0$：$f(0) = \\frac{a_0}{2} + \\sum_{n=1}^\\infty a_n = 1$。\n代入 $x = 1$：$f(1) = \\frac{a_0}{2} + \\sum_{n=1}^\\infty (-1)^n a_n = 0$。\n两式相加：$a_0 + 2\\sum_{n=1}^\\infty a_{2n} = 1$。\n计算直流分量 $a_0 = 2 \\int_0^1 (1-x)\\,\\mathrm{d}x = 1$。\n代入得 $1 + 2\\sum_{n=1}^\\infty a_{2n} = 1 \\implies \\sum_{n=1}^\\infty a_{2n} = 0$。故填 0。",
    "steps": [
     "利用傅里叶级数点收敛性质代入 $x=0$ 与 $x=1$",
     "两式相加提取偶数项系数和式",
     "积分计算常数项 $a_0 = 1$ 解得偶项和为 0"
    ],
    "keyPoints": [
     "傅里叶余弦级数收敛定理",
     "特殊点求系数级数和"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的计算",
    "type": "blank",
    "question": "设连续函数 $f(x)$ 满足：$f(x+2)-f(x)=x$，$\\displaystyle\\int_0^2f(x)\\,\\mathrm dx=0$，则 $\\displaystyle\\int_1^3f(x)\\,\\mathrm dx=$ ______.",
    "correctAnswer": "$\\dfrac12$",
    "explanation": "$\\int_1^3f\\,\\mathrm dx=\\int_1^2f\\,\\mathrm dx+\\int_2^3f\\,\\mathrm dx$，后者令 $x=t+2$ 得 $\\int_0^1f(t+2)\\mathrm dt=\\int_0^1[f(t)+t]\\mathrm dt$。合起来 $=\\int_0^2f\\,\\mathrm dx+\\int_0^1t\\,\\mathrm dt=0+\\frac12=\\frac12$。",
    "keyPoints": [
     "定积分换元",
     "函数方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量内积与向量正交",
    "type": "blank",
    "question": "已知向量 $\\boldsymbol\\alpha_1=\\begin{pmatrix}1\\\\0\\\\1\\\\1\\end{pmatrix},\\boldsymbol\\alpha_2=\\begin{pmatrix}-1\\\\-1\\\\0\\\\1\\end{pmatrix},\\boldsymbol\\alpha_3=\\begin{pmatrix}0\\\\1\\\\-1\\\\1\\end{pmatrix},\\boldsymbol\\beta=\\begin{pmatrix}1\\\\1\\\\1\\\\-1\\end{pmatrix}$，$\\boldsymbol\\gamma=k_1\\boldsymbol\\alpha_1+k_2\\boldsymbol\\alpha_2+k_3\\boldsymbol\\alpha_3$. 若 $\\boldsymbol\\gamma^{\\mathrm T}\\boldsymbol\\alpha_i=\\boldsymbol\\beta^{\\mathrm T}\\boldsymbol\\alpha_i\\ (i=1,2,3)$，则 $k_1^2+k_2^2+k_3^2=$ ______.",
    "correctAnswer": "$\\dfrac{11}{9}$",
    "explanation": "$\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 两两正交，且 $\\|\\boldsymbol\\alpha_i\\|^2=3$。于是 $\\boldsymbol\\gamma^{\\mathrm T}\\boldsymbol\\alpha_i=3k_i=\\boldsymbol\\beta^{\\mathrm T}\\boldsymbol\\alpha_i$。算得 $\\boldsymbol\\beta^{\\mathrm T}\\boldsymbol\\alpha_1=1,\\boldsymbol\\beta^{\\mathrm T}\\boldsymbol\\alpha_2=-3,\\boldsymbol\\beta^{\\mathrm T}\\boldsymbol\\alpha_3=-1$，所以 $k_1=\\frac13,k_2=-1,k_3=-\\frac13$，平方和 $\\frac19+1+\\frac19=\\frac{11}9$。",
    "keyPoints": [
     "向量内积",
     "正交向量组"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2023-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "blank",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立，且 $X\\sim B\\left(1,\\dfrac13\\right)$，$Y\\sim B\\left(2,\\dfrac12\\right)$，则 $P\\{X=Y\\}=$ ______.",
    "correctAnswer": "$\\dfrac13$",
    "explanation": "$X$ 只取 0、1。$P\\{X=Y\\}=P\\{X=0\\}P\\{Y=0\\}+P\\{X=1\\}P\\{Y=1\\}=\\frac23\\cdot\\frac14+\\frac13\\cdot\\frac12=\\frac13$。",
    "keyPoints": [
     "二项分布",
     "独立性"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2023-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·微分方程的应用",
    "type": "analysis",
    "question": "设曲线 $y=y(x)\\ (x>0)$ 经过点 $(1,2)$，该曲线上任一点 $P(x,y)$ 到 $y$ 轴的距离等于该点处的切线在 $y$ 轴上的截距.\n\n（1）求 $y(x)$；\n（2）求函数 $f(x)=\\displaystyle\\int_1^xy(t)\\,\\mathrm dt$ 在 $(0,+\\infty)$ 上的最大值.",
    "correctAnswer": "(1) $y(x)=x(2-\\ln x)$；(2) 最大值 $f(\\mathrm e^2)=\\dfrac{\\mathrm e^4-5}{4}$",
    "explanation": "切线 $Y-y=y'(X-x)$ 在 $y$ 轴上的截距为 $y-xy'$，由题意 $y-xy'=x$，即 $y'-\\frac yx=-1$，解得 $y=x(C-\\ln x)$，由 $y(1)=2$ 得 $C=2$。$f'(x)=y(x)=x(2-\\ln x)$，在 $(0,\\mathrm e^2)$ 上为正、$(\\mathrm e^2,+\\infty)$ 上为负，故 $x=\\mathrm e^2$ 为最大值点，$f(\\mathrm e^2)=\\int_1^{\\mathrm e^2}t(2-\\ln t)\\mathrm dt=\\left[t^2-\\frac{t^2}{2}\\ln t+\\frac{t^2}4\\right]_1^{\\mathrm e^2}=\\frac{\\mathrm e^4}{4}-\\frac54$。",
    "steps": [
     "切线在 $y$ 轴上截距为 $y-xy'$，由题设 $y-xy'=x$，即 $y'-\\frac1xy=-1$。",
     "通解 $y=x\\left(C-\\int\\frac1x\\mathrm dx\\right)=x(C-\\ln x)$，由 $y(1)=2$ 得 $y=x(2-\\ln x)$。",
     "$f'(x)=x(2-\\ln x)$，唯一驻点 $x=\\mathrm e^2$，左正右负，为最大值点。",
     "$f(\\mathrm e^2)=\\int_1^{\\mathrm e^2}(2t-t\\ln t)\\mathrm dt=\\left[\\frac{5t^2}{4}-\\frac{t^2\\ln t}{2}\\right]_1^{\\mathrm e^2}=\\frac{\\mathrm e^4}4-\\frac54$（sympy 验算一致）。"
    ],
    "keyPoints": [
     "一阶线性微分方程",
     "导数的几何意义",
     "函数最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数的极值问题",
    "type": "analysis",
    "question": "求函数 $f(x,y)=(y-x^2)(y-x^3)$ 的极值.",
    "correctAnswer": "极小值 $f\\left(\\dfrac23,\\dfrac{10}{27}\\right)=-\\dfrac{4}{729}$；$(0,0)$、$(1,1)$ 不是极值点",
    "explanation": "$f=y^2-(x^2+x^3)y+x^5$。$f_y=2y-x^2-x^3=0$，$f_x=-(2x+3x^2)y+5x^4=0$。由第一式 $y=\\frac{x^2+x^3}{2}$，代入第二式得 $-\\frac12x^3(x-1)(3x-2)=0$，驻点 $(0,0),(1,1),\\left(\\frac23,\\frac{10}{27}\\right)$。$f_{xx}=-(2+6x)y+20x^3$，$f_{xy}=-2x-3x^2$，$f_{yy}=2$。在 $(1,1)$：$A=12,B=-5,C=2$，$AC-B^2=-1<0$，非极值。在 $\\left(\\frac23,\\frac{10}{27}\\right)$：$A=\\frac{100}{27},B=-\\frac83,C=2$，$AC-B^2=\\frac8{27}>0$，$A>0$，极小值 $-\\frac4{729}$。在 $(0,0)$ 判别式为 0：沿 $y=x^2+kx^3$（$x\\to0$）有 $f=kx^3\\cdot(x^2-x^3+kx^3)$ 的主项 $kx^5$，可正可负，故不是极值点。",
    "steps": [
     "$f_x=-(2x+3x^2)y+5x^4$，$f_y=2y-x^2-x^3$，联立得驻点 $(0,0)$、$(1,1)$、$\\left(\\frac23,\\frac{10}{27}\\right)$。",
     "$A=f_{xx}=-(2+6x)y+20x^3$，$B=f_{xy}=-2x-3x^2$，$C=f_{yy}=2$。",
     "$(1,1)$：$AC-B^2=24-25<0$，不是极值点。",
     "$\\left(\\frac23,\\frac{10}{27}\\right)$：$A=\\frac{100}{27}$，$B=-\\frac83$，$AC-B^2=\\frac{8}{27}>0$，取极小值 $f=\\left(\\frac{10}{27}-\\frac{12}{27}\\right)\\left(\\frac{10}{27}-\\frac{8}{27}\\right)=-\\frac{4}{729}$。",
     "$(0,0)$：$AC-B^2=0$ 失效；沿曲线 $y=x^2+kx^3$ 有 $f\\approx kx^5$，在原点任意邻域内可正可负，而 $f(0,0)=0$，故非极值点。"
    ],
    "keyPoints": [
     "二元函数极值",
     "判别式失效时的处理"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分",
    "type": "analysis",
    "question": "设空间有界区域 $\\Omega$ 由柱面 $x^2 + y^2 = 1$ 与平面 $z = 0$ 和 $x + z = 1$ 围成，$\\Sigma$ 为 $\\Omega$ 的边界曲面的外侧。计算曲面积分：\n$$I = \\iint_\\Sigma 2xz\\,\\mathrm{d}y\\mathrm{d}z + xz\\cos y\\,\\mathrm{d}z\\mathrm{d}x + 3yz\\sin x\\,\\mathrm{d}x\\mathrm{d}y$$",
    "correctAnswer": "$\\frac{5\\pi}{4}$",
    "explanation": "由于 $\\Sigma$ 是封闭立体区域 $\\Omega$ 的外表面，满足高斯公式条件。\n由高斯散度定理：\n$$I = \\iiint_\\Omega \\left( \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z} \\right) \\mathrm{d}v$$\n计算散度：\n$$\\frac{\\partial P}{\\partial x} = 2z, \\quad \\frac{\\partial Q}{\\partial y} = -xz\\sin y, \\quad \\frac{\\partial R}{\\partial z} = 3y\\sin x$$\n对称性化简：由于区域 $\\Omega$ 在 $y$ 方向对称，奇函数项积分恒为 0，即：\n$$\\iiint_\\Omega (-xz\\sin y)\\,\\mathrm{d}v = 0, \\quad \\iiint_\\Omega 3y\\sin x\\,\\mathrm{d}v = 0$$\n故原积分化简为：\n$$I = \\iiint_\\Omega 2z\\,\\mathrm{d}v = 2 \\iint_{x^2+y^2 \\le 1} \\mathrm{d}x\\mathrm{d}y \\int_0^{1-x} z\\,\\mathrm{d}z = \\iint_{x^2+y^2 \\le 1} (1 - x)^2\\,\\mathrm{d}x\\mathrm{d}y$$\n极坐标积分：\n$$I = \\int_0^{2\\pi} \\mathrm{d}\\theta \\int_0^1 (1 - 2r\\cos\\theta + r^2\\cos^2\\theta) r\\,\\mathrm{d}r = \\pi + \\frac{\\pi}{4} = \\frac{5\\pi}{4}$$。",
    "steps": [
     "验证封闭曲面外侧满足高斯公式条件",
     "求向量场三个分量的散度",
     "利用空间区域对称性判定奇函数项三重积分为 0",
     "化为柱面极坐标二重积分求出结果 $5\\pi/4$"
    ],
    "keyPoints": [
     "高斯散度公式",
     "曲面积分与三重积分转化",
     "对称性化简"
    ],
    "difficulty": "困难",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·泰勒公式",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在 $[-a,a]$ 上具有 2 阶连续导数. 证明：\n\n（1）若 $f(0)=0$，则存在 $\\xi\\in(-a,a)$，使得 $f''(\\xi)=\\dfrac1{a^2}[f(a)+f(-a)]$；\n（2）若 $f(x)$ 在 $(-a,a)$ 内取得极值，则存在 $\\eta\\in(-a,a)$，使得 $|f''(\\eta)|\\geqslant\\dfrac{1}{2a^2}|f(a)-f(-a)|$.",
    "correctAnswer": "证明见解析",
    "explanation": "(1) 在 $x=0$ 处泰勒展开：$f(\\pm a)=\\pm f'(0)a+\\frac12f''(\\xi_{1,2})a^2$。相加得 $f(a)+f(-a)=\\frac{a^2}{2}[f''(\\xi_1)+f''(\\xi_2)]$。$f''$ 连续，$\\frac{f''(\\xi_1)+f''(\\xi_2)}{2}$ 介于两值之间，由介值定理存在 $\\xi$ 使其等于 $f''(\\xi)$，即得结论。\n\n(2) 设极值点为 $x_0\\in(-a,a)$，则 $f'(x_0)=0$。在 $x_0$ 处展开：$f(a)=f(x_0)+\\frac12f''(\\eta_1)(a-x_0)^2$，$f(-a)=f(x_0)+\\frac12f''(\\eta_2)(a+x_0)^2$。相减并取 $|f''(\\eta)|=\\max\\{|f''(\\eta_1)|,|f''(\\eta_2)|\\}$：$|f(a)-f(-a)|\\le\\frac{|f''(\\eta)|}{2}\\left[(a-x_0)^2+(a+x_0)^2\\right]=|f''(\\eta)|(a^2+x_0^2)\\le2a^2|f''(\\eta)|$，即 $|f''(\\eta)|\\ge\\frac{1}{2a^2}|f(a)-f(-a)|$。",
    "steps": [
     "(1) $f(a)=f'(0)a+\\frac{a^2}{2}f''(\\xi_1)$，$f(-a)=-f'(0)a+\\frac{a^2}{2}f''(\\xi_2)$，$\\xi_1\\in(0,a),\\xi_2\\in(-a,0)$。",
     "相加：$\\frac{f(a)+f(-a)}{a^2}=\\frac{f''(\\xi_1)+f''(\\xi_2)}{2}$，由 $f''$ 连续及介值定理得 $\\xi\\in[\\xi_2,\\xi_1]\\subset(-a,a)$。",
     "(2) 设 $x_0$ 为极值点，费马引理 $f'(x_0)=0$；在 $x_0$ 处把 $f(a)$、$f(-a)$ 展开到二阶（拉格朗日余项）。",
     "相减：$|f(a)-f(-a)|\\le\\frac M2[(a-x_0)^2+(a+x_0)^2]=M(a^2+x_0^2)\\le2a^2M$，$M=\\max\\{|f''(\\eta_1)|,|f''(\\eta_2)|\\}$。",
     "取 $\\eta$ 为 $\\eta_1,\\eta_2$ 中使 $|f''|$ 较大者，得 $|f''(\\eta)|\\ge\\frac{|f(a)-f(-a)|}{2a^2}$。"
    ],
    "keyPoints": [
     "泰勒公式",
     "介值定理",
     "费马引理"
    ],
    "difficulty": "困难",
    "tags": [
     "2023真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2023-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "analysis",
    "question": "已知二次型 $f(x_1,x_2,x_3)=x_1^2+2x_2^2+2x_3^2+2x_1x_2-2x_1x_3$，$g(y_1,y_2,y_3)=y_1^2+y_2^2+y_3^2+2y_2y_3$.\n\n（1）求可逆变换 $\\boldsymbol x=\\boldsymbol P\\boldsymbol y$，将 $f(x_1,x_2,x_3)$ 化成 $g(y_1,y_2,y_3)$；\n（2）是否存在正交变换 $\\boldsymbol x=\\boldsymbol Q\\boldsymbol y$，将 $f(x_1,x_2,x_3)$ 化成 $g(y_1,y_2,y_3)$？",
    "correctAnswer": "(1) $\\boldsymbol P=\\begin{pmatrix}1&-1&1\\\\0&1&0\\\\0&0&1\\end{pmatrix}$（答案不唯一）；(2) 不存在",
    "explanation": "(1) 配方：$f=(x_1+x_2-x_3)^2+x_2^2+x_3^2+2x_2x_3$。令 $y_1=x_1+x_2-x_3,\\ y_2=x_2,\\ y_3=x_3$，则 $f=y_1^2+y_2^2+y_3^2+2y_2y_3=g$。反解 $x_1=y_1-y_2+y_3,x_2=y_2,x_3=y_3$，得 $\\boldsymbol P$，$|\\boldsymbol P|=1\\ne0$。\n\n(2) 正交变换下两矩阵相似、特征值相同。$f$ 的矩阵 $\\begin{pmatrix}1&1&-1\\\\1&2&0\\\\-1&0&2\\end{pmatrix}$ 的特征值为 $0,2,3$；$g$ 的矩阵 $\\begin{pmatrix}1&0&0\\\\0&1&1\\\\0&1&1\\end{pmatrix}$ 的特征值为 $0,1,2$。特征值不同，故不存在正交变换。",
    "steps": [
     "配方 $f=(x_1+x_2-x_3)^2+x_2^2+x_3^2+2x_2x_3$。",
     "令 $y_1=x_1+x_2-x_3,y_2=x_2,y_3=x_3$，则 $f=g$；即 $\\boldsymbol x=\\boldsymbol P\\boldsymbol y$，$\\boldsymbol P=\\begin{pmatrix}1&-1&1\\\\0&1&0\\\\0&0&1\\end{pmatrix}$ 可逆。",
     "若存在正交变换，则 $\\boldsymbol Q^{\\mathrm T}\\boldsymbol A\\boldsymbol Q=\\boldsymbol Q^{-1}\\boldsymbol A\\boldsymbol Q=\\boldsymbol B$，$\\boldsymbol A,\\boldsymbol B$ 相似。",
     "$|\\lambda\\boldsymbol E-\\boldsymbol A|=\\lambda(\\lambda-2)(\\lambda-3)$，$|\\lambda\\boldsymbol E-\\boldsymbol B|=\\lambda(\\lambda-1)(\\lambda-2)$，特征值不同，故不存在。"
    ],
    "keyPoints": [
     "配方法",
     "合同变换",
     "正交变换与特征值"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2023-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·协方差与相关系数",
    "type": "analysis",
    "question": "设二维随机变量 $(X,Y)$ 的概率密度为 $f(x,y)=\\begin{cases}\\dfrac2\\pi(x^2+y^2),&x^2+y^2\\leqslant1,\\\\0,&\\text{其他}.\\end{cases}$\n\n（1）求 $X$ 与 $Y$ 的协方差；\n（2）$X$ 与 $Y$ 是否相互独立？\n（3）求 $Z=X^2+Y^2$ 的概率密度.",
    "correctAnswer": "(1) $\\mathrm{Cov}(X,Y) = 0$；(2) 不独立；(3) $f_Z(z) = 2z\\;(0 \\le z \\le 1)$，其他为 0",
    "explanation": "1. 【求协方差】：\n区域为单位圆盘，关于 $x$ 轴和 $y$ 轴对称。由于被积函数为奇函数：\n$$E(X) = \\iint_D x f(x, y)\\,\\mathrm{d}x\\mathrm{d}y = 0, \\quad E(Y) = 0$$\n$$E(XY) = \\iint_D xy \\frac{2}{\\pi}(x^2 + y^2)\\,\\mathrm{d}x\\mathrm{d}y = 0$$\n故 $\\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0$。\n2. 【独立性判定】：\n求边缘密度：\n$$f_X(x) = \\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}} \\frac{2}{\\pi}(x^2 + y^2)\\,\\mathrm{d}y = \\frac{4}{\\pi} x^2\\sqrt{1-x^2} + \\frac{4}{3\\pi}(1-x^2)^{3/2}$$\n显见 $f(x, y) \\neq f_X(x) f_Y(y)$，因此 $X$ 与 $Y$ 不相互独立。\n3. 【求 $Z = X^2 + Y^2$ 的概率密度】：\n当 $z \\in [0, 1]$ 时，分布函数为：\n$$F_Z(z) = P\\{X^2 + Y^2 \\le z\\} = \\iint_{x^2+y^2 \\le z} \\frac{2}{\\pi}(x^2 + y^2)\\,\\mathrm{d}x\\mathrm{d}y$$\n极坐标变换：\n$$F_Z(z) = \\int_0^{2\\pi} \\mathrm{d}\\theta \\int_0^{\\sqrt{z}} \\frac{2}{\\pi} r^2 \\cdot r\\,\\mathrm{d}r = 2\\pi \\cdot \\frac{2}{\\pi} \\left[ \\frac{r^4}{4} \\right]_0^{\\sqrt{z}} = z^2$$\n对分布函数求导：$f_Z(z) = F'_Z(z) = 2z\\;(0 \\le z \\le 1)$，其余区间为 0。",
    "steps": [
     "利用积分区域对称性直接得出期望与协方差为 0",
     "求边缘密度说明联合密度不等于边缘密度乘积从而不独立",
     "利用极坐标计算分布函数 $F_Z(z) = z^2$",
     "求导得出概率密度 $f_Z(z) = 2z$"
    ],
    "keyPoints": [
     "对称性求期望与协方差",
     "二维随机变量独立性判定",
     "随机变量函数极坐标分布函数法"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2022",
  "year": 2022,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2022 全国统考",
  "title": "2022 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2022 年数一全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/TsekaLuk/Kaoyan-Math1-Papers（papers/2022年考研数学(一)真题.md、solutions/2022年解析/2022年解析.md）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_by_topic/数学一/…/2022_Qxx.png 原卷逐题截图；kaoyan_math_images/数学一/answers.json 选择题答案）",
   "https://csgraduates.com/study_methods/math/math1/2022/（题面 + 正确答案 + 解析）"
  ],
  "questions": [
   {
    "id": "m1-2022-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的概念",
    "type": "choice",
    "question": "设 $\\displaystyle\\lim_{x\\to1}\\frac{f(x)}{\\ln x}=1$，则（　）",
    "options": [
     "A. $f(1)=0$",
     "B. $\\lim\\limits_{x\\to1}f(x)=0$",
     "C. $f'(1)=1$",
     "D. $\\lim\\limits_{x\\to1}f'(x)=1$"
    ],
    "correctAnswer": "B",
    "explanation": "$\\lim_{x\\to1}f(x)=\\lim_{x\\to1}\\frac{f(x)}{\\ln x}\\cdot\\ln x=1\\times0=0$，B 正确。条件只涉及 $x\\to1$ 时的极限，不涉及 $f(1)$ 的值，也不保证 $f$ 在 $x=1$ 连续或可导：例如 $f(x)=x-1\\ (x\\ne1)$、$f(1)=1$ 满足条件，但 $f(1)\\ne0$，$f'(1)$ 不存在，A、C 不成立；再如 $f(x)=x-1+2(x-1)^2\\sin\\frac1{x-1}$，满足条件但 $\\lim_{x\\to1}f'(x)$ 不存在，D 不成立。",
    "keyPoints": [
     "极限的四则运算",
     "极限与连续、可导的关系"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·偏导数的概念与计算",
    "type": "choice",
    "question": "设函数 $f(u)$ 可导，$z=xyf\\left(\\dfrac yx\\right)$. 若 $x\\dfrac{\\partial z}{\\partial x}+y\\dfrac{\\partial z}{\\partial y}=y^2(\\ln y-\\ln x)$，则（　）",
    "options": [
     "A. $f(1)=\\dfrac12,\\ f'(1)=0$",
     "B. $f(1)=0,\\ f'(1)=\\dfrac12$",
     "C. $f(1)=\\dfrac12,\\ f'(1)=1$",
     "D. $f(1)=0,\\ f'(1)=1$"
    ],
    "correctAnswer": "B",
    "explanation": "$z_x=yf(u)-\\frac{y^2}{x}f'(u)$，$z_y=xf(u)+yf'(u)$（$u=\\frac yx$），于是 $xz_x+yz_y=2xyf(u)$。由已知 $2xyf\\left(\\frac yx\\right)=y^2\\ln\\frac yx$，即 $f(u)=\\frac12u\\ln u$，所以 $f(1)=0$，$f'(u)=\\frac12(\\ln u+1)$，$f'(1)=\\frac12$，选 B。",
    "keyPoints": [
     "多元复合函数求导",
     "齐次函数"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·数列敛散性的判定",
    "type": "choice",
    "question": "设数列 $\\{x_n\\}$ 满足 $-\\dfrac{\\pi}{2}\\leqslant x_n\\leqslant\\dfrac{\\pi}{2}$，则（　）",
    "options": [
     "A. 若 $\\lim\\limits_{n\\to\\infty}\\cos(\\sin x_n)$ 存在，则 $\\lim\\limits_{n\\to\\infty}x_n$ 存在",
     "B. 若 $\\lim\\limits_{n\\to\\infty}\\sin(\\cos x_n)$ 存在，则 $\\lim\\limits_{n\\to\\infty}x_n$ 存在",
     "C. 若 $\\lim\\limits_{n\\to\\infty}\\cos(\\sin x_n)$ 存在，则 $\\lim\\limits_{n\\to\\infty}\\sin x_n$ 存在，但 $\\lim\\limits_{n\\to\\infty}x_n$ 不一定存在",
     "D. 若 $\\lim\\limits_{n\\to\\infty}\\sin(\\cos x_n)$ 存在，则 $\\lim\\limits_{n\\to\\infty}\\cos x_n$ 存在，但 $\\lim\\limits_{n\\to\\infty}x_n$ 不一定存在"
    ],
    "correctAnswer": "D",
    "explanation": "$x_n\\in[-\\frac\\pi2,\\frac\\pi2]$ 时 $\\cos x_n\\in[0,1]$，而 $\\sin t$ 在 $[0,1]$ 上严格单调、有连续反函数 $\\arcsin$，所以若 $\\sin(\\cos x_n)\\to a$，则 $\\cos x_n=\\arcsin(\\sin(\\cos x_n))\\to\\arcsin a$，$\\lim\\cos x_n$ 存在。但 $x_n=(-1)^n\\frac\\pi4$ 时 $\\cos x_n$ 恒为 $\\frac{\\sqrt2}2$，而 $x_n$ 不收敛，故 D 正确、B 错误。同一反例中 $\\cos(\\sin x_n)$ 恒为 $\\cos\\frac{\\sqrt2}{2}$，但 $\\sin x_n=\\pm\\frac{\\sqrt2}2$ 交替，$\\lim\\sin x_n$ 不存在，A、C 都错。",
    "keyPoints": [
     "数列极限",
     "复合函数与反函数的连续性"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的概念、性质及几何意义",
    "type": "choice",
    "question": "若 $I_1=\\displaystyle\\int_0^1\\frac{x}{2(1+\\cos x)}\\mathrm dx$，$I_2=\\displaystyle\\int_0^1\\frac{\\ln(1+x)}{1+\\cos x}\\mathrm dx$，$I_3=\\displaystyle\\int_0^1\\frac{2x}{1+\\sin x}\\mathrm dx$，则（　）",
    "options": [
     "A. $I_1<I_2<I_3$",
     "B. $I_2<I_1<I_3$",
     "C. $I_1<I_3<I_2$",
     "D. $I_3<I_2<I_1$"
    ],
    "correctAnswer": "A",
    "explanation": "在 $(0,1)$ 上：令 $\\varphi(x)=\\ln(1+x)-\\frac x2$，$\\varphi(0)=0$，$\\varphi'(x)=\\frac1{1+x}-\\frac12>0$，故 $\\ln(1+x)>\\frac x2$，得 $I_2>I_1$。又 $\\ln(1+x)<x$ 且 $1+\\cos x>1$，所以 $\\frac{\\ln(1+x)}{1+\\cos x}<x$；而 $1+\\sin x<2$，所以 $\\frac{2x}{1+\\sin x}>x$，得 $I_3>I_2$。故 $I_1<I_2<I_3$（数值约 0.143、0.219、0.634），选 A。",
    "keyPoints": [
     "定积分比较大小",
     "不等式证明"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的特征值与特征向量·矩阵的相似与相似对角化",
    "type": "choice",
    "question": "下列 4 个条件中，3 阶矩阵 $\\boldsymbol A$ 可相似对角化的一个充分但不必要条件是（　）",
    "options": [
     "A. $\\boldsymbol A$ 有 3 个互不相等的特征值",
     "B. $\\boldsymbol A$ 有 3 个线性无关的特征向量",
     "C. $\\boldsymbol A$ 有 3 个两两线性无关的特征向量",
     "D. $\\boldsymbol A$ 的属于不同特征值的特征向量相互正交"
    ],
    "correctAnswer": "A",
    "explanation": "3 个互异特征值保证有 3 个线性无关特征向量，从而可对角化；反之单位矩阵可对角化但特征值相同，所以 A 是充分不必要条件。B 是充分必要条件。C 不充分：如 $\\boldsymbol A=\\begin{pmatrix}0&0&1\\\\0&0&0\\\\0&0&0\\end{pmatrix}$ 有两两线性无关的特征向量 $\\boldsymbol e_1,\\boldsymbol e_2,\\boldsymbol e_1+\\boldsymbol e_2$，但不可对角化。D 也不充分（同一例子只有一个特征值，条件空成立）。选 A。",
    "keyPoints": [
     "相似对角化的条件",
     "充分条件与必要条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2022-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组",
    "type": "choice",
    "question": "设 $\\boldsymbol A,\\boldsymbol B$ 为 $n$ 阶矩阵，$\\boldsymbol E$ 为单位矩阵. 若方程组 $\\boldsymbol A\\boldsymbol x=\\boldsymbol 0$ 与 $\\boldsymbol B\\boldsymbol x=\\boldsymbol 0$ 同解，则（　）",
    "options": [
     "A. 方程组 $\\begin{pmatrix}\\boldsymbol A&\\boldsymbol O\\\\ \\boldsymbol E&\\boldsymbol B\\end{pmatrix}\\boldsymbol y=\\boldsymbol 0$ 只有零解",
     "B. 方程组 $\\begin{pmatrix}\\boldsymbol E&\\boldsymbol A\\\\ \\boldsymbol O&\\boldsymbol A\\boldsymbol B\\end{pmatrix}\\boldsymbol y=\\boldsymbol 0$ 只有零解",
     "C. 方程组 $\\begin{pmatrix}\\boldsymbol A&\\boldsymbol B\\\\ \\boldsymbol O&\\boldsymbol B\\end{pmatrix}\\boldsymbol y=\\boldsymbol 0$ 与 $\\begin{pmatrix}\\boldsymbol B&\\boldsymbol A\\\\ \\boldsymbol O&\\boldsymbol A\\end{pmatrix}\\boldsymbol y=\\boldsymbol 0$ 同解",
     "D. 方程组 $\\begin{pmatrix}\\boldsymbol A\\boldsymbol B&\\boldsymbol B\\\\ \\boldsymbol O&\\boldsymbol A\\end{pmatrix}\\boldsymbol y=\\boldsymbol 0$ 与 $\\begin{pmatrix}\\boldsymbol B\\boldsymbol A&\\boldsymbol A\\\\ \\boldsymbol O&\\boldsymbol B\\end{pmatrix}\\boldsymbol y=\\boldsymbol 0$ 同解"
    ],
    "correctAnswer": "C",
    "explanation": "记 $\\boldsymbol y=\\binom{\\boldsymbol y_1}{\\boldsymbol y_2}$。C 中第一个方程组用第二块行减去它对第一块行的影响（左乘 $\\begin{pmatrix}\\boldsymbol E&-\\boldsymbol E\\\\ \\boldsymbol O&\\boldsymbol E\\end{pmatrix}$）化为 $\\boldsymbol A\\boldsymbol y_1=\\boldsymbol 0,\\ \\boldsymbol B\\boldsymbol y_2=\\boldsymbol 0$；第二个化为 $\\boldsymbol B\\boldsymbol y_1=\\boldsymbol 0,\\ \\boldsymbol A\\boldsymbol y_2=\\boldsymbol 0$。因 $\\boldsymbol A\\boldsymbol x=\\boldsymbol 0$ 与 $\\boldsymbol B\\boldsymbol x=\\boldsymbol 0$ 同解，两组解集相同，C 正确。A、B 中若 $\\boldsymbol A=\\boldsymbol B=\\boldsymbol O$ 则系数矩阵不满秩，有非零解；D 中 $\\boldsymbol A\\boldsymbol B\\boldsymbol y_1+\\boldsymbol B\\boldsymbol y_2=\\boldsymbol 0$ 与 $\\boldsymbol B\\boldsymbol A\\boldsymbol y_1+\\boldsymbol A\\boldsymbol y_2=\\boldsymbol 0$ 一般不能化成同样的约束（$\\boldsymbol A\\boldsymbol B$ 与 $\\boldsymbol B\\boldsymbol A$ 的零空间可以不同），不一定同解。",
    "keyPoints": [
     "齐次方程组同解",
     "分块矩阵初等变换"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2022-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量组之间的线性表示",
    "type": "choice",
    "question": "设 $\\boldsymbol\\alpha_1=(\\lambda,1,1)^{\\mathrm T},\\boldsymbol\\alpha_2=(1,\\lambda,1)^{\\mathrm T},\\boldsymbol\\alpha_3=(1,1,\\lambda)^{\\mathrm T},\\boldsymbol\\alpha_4=(1,\\lambda,\\lambda^2)^{\\mathrm T}$. 若 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 与 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_4$ 等价，则 $\\lambda$ 的取值范围是（　）",
    "options": [
     "A. $\\{0,1\\}$",
     "B. $\\{\\lambda\\mid\\lambda\\in\\mathbf R,\\lambda\\neq-2\\}$",
     "C. $\\{\\lambda\\mid\\lambda\\in\\mathbf R,\\lambda\\neq-1,\\lambda\\neq-2\\}$",
     "D. $\\{\\lambda\\mid\\lambda\\in\\mathbf R,\\lambda\\neq-1\\}$"
    ],
    "correctAnswer": "C",
    "explanation": "两向量组等价 $\\iff r(\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3)=r(\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_4)=r(\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3,\\boldsymbol\\alpha_4)$。$|\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3|=(\\lambda-1)^2(\\lambda+2)$，$|\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_4|=(\\lambda-1)^2(\\lambda+1)^2$。$\\lambda\\ne1,-1,-2$ 时两组都满秩 3，等价；$\\lambda=1$ 时四个向量都是 $(1,1,1)^{\\mathrm T}$，秩全为 1，等价；$\\lambda=-1$ 时秩分别为 3 和 2，不等价；$\\lambda=-2$ 时秩分别为 2 和 3，不等价。故 $\\lambda\\ne-1,-2$，选 C。",
    "keyPoints": [
     "向量组等价",
     "矩阵的秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2022-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·协方差与相关系数",
    "type": "choice",
    "question": "设随机变量 $X$ 服从区间 $(0,3)$ 上的均匀分布，随机变量 $Y$ 服从参数为 2 的泊松分布，且 $X$ 与 $Y$ 的协方差为 $-1$，则 $D(2X-Y+1)=$（　）",
    "options": [
     "A. 1",
     "B. 5",
     "C. 9",
     "D. 12"
    ],
    "correctAnswer": "C",
    "explanation": "$D(X)=\\frac{3^2}{12}=\\frac34$，$D(Y)=2$。$D(2X-Y+1)=4D(X)+D(Y)-4\\operatorname{Cov}(X,Y)=3+2+4=9$，选 C。",
    "keyPoints": [
     "方差的性质",
     "协方差",
     "常见分布的方差"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2022-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "大数定律和中心极限定理",
    "type": "choice",
    "question": "设随机变量 $X_1,X_2,\\cdots,X_n$ 独立同分布，且 $X_1$ 的 4 阶矩存在，$E(X_1^k)=\\mu_k\\ (k=1,2,3,4)$，则根据切比雪夫不等式，对任意 $\\varepsilon>0$，都有 $P\\left\\{\\left|\\dfrac1n\\sum\\limits_{i=1}^nX_i^2-\\mu_2\\right|\\geqslant\\varepsilon\\right\\}\\leqslant$（　）",
    "options": [
     "A. $\\dfrac{\\mu_4-\\mu_2^2}{n\\varepsilon^2}$",
     "B. $\\dfrac{\\mu_4-\\mu_2^2}{\\sqrt n\\varepsilon^2}$",
     "C. $\\dfrac{\\mu_2-\\mu_1^2}{n\\varepsilon^2}$",
     "D. $\\dfrac{\\mu_2-\\mu_1^2}{\\sqrt n\\varepsilon^2}$"
    ],
    "correctAnswer": "A",
    "explanation": "记 $Z=\\frac1n\\sum X_i^2$，则 $E(Z)=\\mu_2$，$D(Z)=\\frac1nD(X_1^2)=\\frac{\\mu_4-\\mu_2^2}{n}$。由切比雪夫不等式 $P\\{|Z-\\mu_2|\\ge\\varepsilon\\}\\le\\frac{D(Z)}{\\varepsilon^2}=\\frac{\\mu_4-\\mu_2^2}{n\\varepsilon^2}$，选 A。",
    "keyPoints": [
     "切比雪夫不等式",
     "矩"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2022-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·协方差与相关系数",
    "type": "choice",
    "question": "设随机变量 $X\\sim N(0,1)$，在 $X=x$ 的条件下，随机变量 $Y\\sim N(x,1)$，则 $X$ 与 $Y$ 的相关系数为（　）",
    "options": [
     "A. $\\dfrac14$",
     "B. $\\dfrac12$",
     "C. $\\dfrac{\\sqrt3}{3}$",
     "D. $\\dfrac{\\sqrt2}{2}$"
    ],
    "correctAnswer": "D",
    "explanation": "可写 $Y=X+W$，其中 $W\\sim N(0,1)$ 与 $X$ 独立（给定 $X=x$ 时 $Y\\sim N(x,1)$）。于是 $\\operatorname{Cov}(X,Y)=D(X)=1$，$D(Y)=1+1=2$，$\\rho=\\frac1{\\sqrt{1\\cdot2}}=\\frac{\\sqrt2}2$，选 D。也可用联合密度 $f(x,y)=\\frac1{2\\pi}\\mathrm e^{-\\frac{x^2}2-\\frac{(y-x)^2}2}$ 直接计算。",
    "keyPoints": [
     "条件分布",
     "相关系数"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2022-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·方向导数和梯度",
    "type": "blank",
    "question": "函数 $f(x,y)=x^2+2y^2$ 在点 $(0,1)$ 处的最大方向导数为 ______.",
    "correctAnswer": "$4$",
    "explanation": "最大方向导数等于梯度的模。$\\operatorname{grad}f=(2x,4y)$，在 $(0,1)$ 处为 $(0,4)$，模为 4。",
    "keyPoints": [
     "方向导数",
     "梯度"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的计算",
    "type": "blank",
    "question": "$\\displaystyle\\int_1^{\\mathrm e^2}\\frac{\\ln x}{\\sqrt x}\\mathrm dx=$ ______.",
    "correctAnswer": "$4$",
    "explanation": "$\\int\\frac{\\ln x}{\\sqrt x}\\mathrm dx=2\\sqrt x\\ln x-\\int\\frac{2}{\\sqrt x}\\mathrm dx=2\\sqrt x\\ln x-4\\sqrt x+C$。代入上下限：$(2\\mathrm e\\cdot2-4\\mathrm e)-(0-4)=4$。",
    "keyPoints": [
     "定积分分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数的极值问题",
    "type": "blank",
    "question": "当 $x\\geqslant0,\\ y\\geqslant0$ 时，$x^2+y^2\\leqslant k\\mathrm e^{x+y}$ 恒成立，则 $k$ 的取值范围是 ______.",
    "correctAnswer": "$\\left[\\dfrac{4}{\\mathrm e^2},+\\infty\\right)$",
    "explanation": "即 $k\\ge\\max_{x,y\\ge0}(x^2+y^2)\\mathrm e^{-(x+y)}$。固定 $s=x+y$，在 $x,y\\ge0$ 上 $x^2+y^2\\le s^2$（在坐标轴上取等），于是只需求 $g(s)=s^2\\mathrm e^{-s}\\ (s\\ge0)$ 的最大值：$g'(s)=s(2-s)\\mathrm e^{-s}$，最大值 $g(2)=4\\mathrm e^{-2}$。故 $k\\ge4\\mathrm e^{-2}$。",
    "keyPoints": [
     "多元函数最值",
     "不等式恒成立"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·求幂级数的收敛半径、收敛区间和收敛域",
    "type": "blank",
    "question": "已知级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n!}{n^n}\\mathrm e^{-nx}$ 的收敛域为 $(a,+\\infty)$，则 $a=$ ______.",
    "correctAnswer": "$-1$",
    "explanation": "比值法：$\\frac{u_{n+1}}{u_n}=\\frac{(n+1)!\\,n^n}{(n+1)^{n+1}n!}\\mathrm e^{-x}=\\left(\\frac{n}{n+1}\\right)^n\\mathrm e^{-x}\\to\\mathrm e^{-1-x}$。当 $\\mathrm e^{-1-x}<1$ 即 $x>-1$ 时收敛，$x<-1$ 时发散；$x=-1$ 时通项 $\\frac{n!\\mathrm e^n}{n^n}\\sim\\sqrt{2\\pi n}\\to\\infty$，发散。故收敛域 $(-1,+\\infty)$，$a=-1$。",
    "keyPoints": [
     "函数项级数收敛域",
     "比值判别法",
     "斯特林公式"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的运算与变换",
    "type": "blank",
    "question": "已知矩阵 $\\boldsymbol A$ 和 $\\boldsymbol E-\\boldsymbol A$ 可逆，其中 $\\boldsymbol E$ 为单位矩阵. 若矩阵 $\\boldsymbol B$ 满足 $\\left[\\boldsymbol E-(\\boldsymbol E-\\boldsymbol A)^{-1}\\right]\\boldsymbol B=\\boldsymbol A$，则 $\\boldsymbol B-\\boldsymbol A=$ ______.",
    "correctAnswer": "$-\\boldsymbol E$",
    "explanation": "$\\boldsymbol E-(\\boldsymbol E-\\boldsymbol A)^{-1}=(\\boldsymbol E-\\boldsymbol A)^{-1}[(\\boldsymbol E-\\boldsymbol A)-\\boldsymbol E]=-(\\boldsymbol E-\\boldsymbol A)^{-1}\\boldsymbol A$。于是 $-(\\boldsymbol E-\\boldsymbol A)^{-1}\\boldsymbol A\\boldsymbol B=\\boldsymbol A$，即 $\\boldsymbol A\\boldsymbol B=-(\\boldsymbol E-\\boldsymbol A)\\boldsymbol A$，左乘 $\\boldsymbol A^{-1}$ 得 $\\boldsymbol B=-\\boldsymbol A^{-1}(\\boldsymbol E-\\boldsymbol A)\\boldsymbol A=-(\\boldsymbol E-\\boldsymbol A)=\\boldsymbol A-\\boldsymbol E$，所以 $\\boldsymbol B-\\boldsymbol A=-\\boldsymbol E$。",
    "keyPoints": [
     "逆矩阵",
     "矩阵方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2022-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率",
    "type": "blank",
    "question": "设 $A,B,C$ 为随机事件，且 $A$ 与 $B$ 互不相容，$A$ 与 $C$ 互不相容，$B$ 与 $C$ 相互独立，$P(A)=P(B)=P(C)=\\dfrac13$，则 $P(B\\cup C\\mid A\\cup B\\cup C)=$ ______.",
    "correctAnswer": "$\\dfrac58$",
    "explanation": "$P(BC)=\\frac19$，$P(B\\cup C)=\\frac13+\\frac13-\\frac19=\\frac59$。$A$ 与 $B$、$C$ 都互斥，故 $P(AB)=P(AC)=P(ABC)=0$，$P(A\\cup B\\cup C)=\\frac13+\\frac59=\\frac89$。又 $B\\cup C\\subset A\\cup B\\cup C$，所求 $=\\frac{5/9}{8/9}=\\frac58$。",
    "keyPoints": [
     "条件概率",
     "加法公式",
     "事件独立与互斥"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2022-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·一阶非齐次线性微分方程",
    "type": "analysis",
    "question": "设函数 $y(x)$ 是微分方程 $y'+\\dfrac{1}{2\\sqrt x}y=2+\\sqrt x$ 的满足条件 $y(1)=3$ 的解，求曲线 $y=y(x)$ 的渐近线.",
    "correctAnswer": "$y(x)=2x+\\mathrm e^{1-\\sqrt x}$，曲线只有斜渐近线 $y=2x$",
    "explanation": "由公式 $y=\\mathrm e^{-\\sqrt x}\\left[\\int(2+\\sqrt x)\\mathrm e^{\\sqrt x}\\mathrm dx+C\\right]$。令 $u=\\sqrt x$，$\\int(2+u)\\mathrm e^{u}\\cdot2u\\,\\mathrm du=2u^2\\mathrm e^u+C_1=2x\\mathrm e^{\\sqrt x}+C_1$，故 $y=2x+C\\mathrm e^{-\\sqrt x}$，由 $y(1)=3$ 得 $C=\\mathrm e$，$y=2x+\\mathrm e^{1-\\sqrt x}$（定义域 $x\\ge0$）。函数在 $[0,+\\infty)$ 上连续，无铅直渐近线；$y\\to+\\infty$，无水平渐近线；$\\lim\\frac yx=2$，$\\lim(y-2x)=\\lim\\mathrm e^{1-\\sqrt x}=0$，斜渐近线 $y=2x$。",
    "steps": [
     "一阶线性方程：$P=\\frac1{2\\sqrt x}$，$\\mathrm e^{\\int P\\mathrm dx}=\\mathrm e^{\\sqrt x}$，$y=\\mathrm e^{-\\sqrt x}\\left[\\int(2+\\sqrt x)\\mathrm e^{\\sqrt x}\\mathrm dx+C\\right]$。",
     "换元 $u=\\sqrt x$：$\\int(2+u)\\mathrm e^u\\,2u\\,\\mathrm du=2u^2\\mathrm e^u$（$\\int 2u^2\\mathrm e^u$ 分部积分后与 $\\int4u\\mathrm e^u$ 抵消），故 $y=2x+C\\mathrm e^{-\\sqrt x}$。",
     "$y(1)=2+C\\mathrm e^{-1}=3\\Rightarrow C=\\mathrm e$，$y=2x+\\mathrm e^{1-\\sqrt x}$。",
     "$[0,+\\infty)$ 上连续无间断点 → 无铅直渐近线；$x\\to+\\infty$ 时 $y\\to+\\infty$ → 无水平渐近线。",
     "$k=\\lim\\frac{y}{x}=2$，$b=\\lim(y-2x)=0$，斜渐近线 $y=2x$。"
    ],
    "keyPoints": [
     "一阶线性微分方程",
     "渐近线"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·重积分的计算",
    "type": "analysis",
    "question": "已知平面区域 $D=\\{(x,y)\\mid y-2\\leqslant x\\leqslant\\sqrt{4-y^2},\\ 0\\leqslant y\\leqslant2\\}$，计算 $I=\\displaystyle\\iint_D\\frac{(x-y)^2}{x^2+y^2}\\mathrm dx\\mathrm dy$.",
    "correctAnswer": "$I=2\\pi-2$",
    "explanation": "$D$ 由直线 $y=x+2$、圆 $x^2+y^2=4$ 与 $x$ 轴围成（第一象限部分为四分之一圆盘，第二象限部分为直角三角形）。用极坐标，被积函数为 $(\\cos\\theta-\\sin\\theta)^2=1-\\sin2\\theta$。第一象限：$\\int_0^{\\pi/2}(1-\\sin2\\theta)\\mathrm d\\theta\\int_0^2r\\,\\mathrm dr=2\\left(\\frac\\pi2-1\\right)=\\pi-2$。第二象限：直线 $y=x+2$ 的极坐标方程 $r=\\frac{2}{\\sin\\theta-\\cos\\theta}$，$\\int_{\\pi/2}^{\\pi}(\\cos\\theta-\\sin\\theta)^2\\cdot\\frac12\\cdot\\frac{4}{(\\sin\\theta-\\cos\\theta)^2}\\mathrm d\\theta=\\int_{\\pi/2}^{\\pi}2\\,\\mathrm d\\theta=\\pi$。合计 $I=2\\pi-2$。",
    "steps": [
     "画出区域：$0\\le y\\le2$，左边界直线 $x=y-2$，右边界圆弧 $x=\\sqrt{4-y^2}$。",
     "极坐标下 $\\frac{(x-y)^2}{x^2+y^2}=(\\cos\\theta-\\sin\\theta)^2$，$\\mathrm dx\\mathrm dy=r\\,\\mathrm dr\\mathrm d\\theta$。",
     "$0\\le\\theta\\le\\frac\\pi2$：$0\\le r\\le2$，积分 $=2\\int_0^{\\pi/2}(1-\\sin2\\theta)\\mathrm d\\theta=\\pi-2$。",
     "$\\frac\\pi2\\le\\theta\\le\\pi$：$0\\le r\\le\\frac{2}{\\sin\\theta-\\cos\\theta}$，积分 $=\\int_{\\pi/2}^{\\pi}(\\cos\\theta-\\sin\\theta)^2\\frac{2}{(\\sin\\theta-\\cos\\theta)^2}\\mathrm d\\theta=\\pi$。",
     "$I=(\\pi-2)+\\pi=2\\pi-2$（sympy 验算一致）。"
    ],
    "keyPoints": [
     "二重积分",
     "极坐标"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "analysis",
    "question": "已知曲线 $L$ 是曲面 $\\Sigma:4x^2+y^2+z^2=1,\\ x\\geqslant0,y\\geqslant0,z\\geqslant0$ 的边界，曲面 $\\Sigma$ 方向朝上，曲线 $L$ 的方向和曲面 $\\Sigma$ 的方向符合右手法则，计算 $I=\\displaystyle\\oint_L(yz^2-\\cos z)\\,\\mathrm dx+2xz^2\\,\\mathrm dy+(2xyz+x\\sin z)\\,\\mathrm dz$.",
    "correctAnswer": "$I=0$",
    "explanation": "$L$ 由三段组成：$L_1$（$z=0$，从 $(\\frac12,0,0)$ 到 $(0,1,0)$），$L_2$（$x=0$，从 $(0,1,0)$ 到 $(0,0,1)$），$L_3$（$y=0$，从 $(0,0,1)$ 到 $(\\frac12,0,0)$）。在 $L_1$ 上 $z=0,\\mathrm dz=0$，被积式为 $-\\mathrm dx$，积分 $=-(0-\\frac12)=\\frac12$。在 $L_2$ 上 $x=0,\\mathrm dx=0$，被积式为 0。在 $L_3$ 上 $y=0,\\mathrm dy=0$，被积式为 $-\\cos z\\,\\mathrm dx+x\\sin z\\,\\mathrm dz=\\mathrm d(-x\\cos z)$，积分 $=(-x\\cos z)\\big|_{(0,0,1)}^{(\\frac12,0,0)}=-\\frac12$。故 $I=\\frac12+0-\\frac12=0$。（也可用斯托克斯公式化为 $\\iint_\\Sigma-2xz\\,\\mathrm dy\\mathrm dz+z^2\\mathrm dx\\mathrm dy$，再补三个坐标面用高斯公式，散度 $-2z+2z=0$，同样得 0。）",
    "steps": [
     "边界 $L$ 分为三段：$L_1\\subset\\{z=0\\}$ 从 $(\\frac12,0,0)$ 到 $(0,1,0)$；$L_2\\subset\\{x=0\\}$ 从 $(0,1,0)$ 到 $(0,0,1)$；$L_3\\subset\\{y=0\\}$ 从 $(0,0,1)$ 到 $(\\frac12,0,0)$（右手法则下从上往下看为逆时针）。",
     "$L_1$：$z=0$，积分 $=\\int_{1/2}^{0}(-1)\\mathrm dx=\\frac12$。",
     "$L_2$：$x=0$，三项均为 0。",
     "$L_3$：$y=0$，被积式 $=-\\cos z\\,\\mathrm dx+x\\sin z\\,\\mathrm dz=\\mathrm d(-x\\cos z)$，积分 $=-\\frac12$。",
     "$I=\\frac12+0-\\frac12=0$。"
    ],
    "keyPoints": [
     "空间曲线积分",
     "斯托克斯公式",
     "分段计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·曲线的凹凸性、拐点及渐近线",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 上有二阶连续导数，证明：$f''(x)\\geqslant0$ 的充分必要条件是对任意不同的实数 $a,b$，都有 $f\\left(\\dfrac{a+b}{2}\\right)\\leqslant\\dfrac1{b-a}\\displaystyle\\int_a^bf(x)\\,\\mathrm dx$ 成立.",
    "correctAnswer": "证明见解析",
    "explanation": "必要性：不妨 $a<b$，记 $c=\\frac{a+b}2$。泰勒公式 $f(x)=f(c)+f'(c)(x-c)+\\frac12f''(\\xi)(x-c)^2$，两边在 $[a,b]$ 上积分，一次项积分为 0，余项 $\\ge0$，所以 $\\int_a^bf(x)\\mathrm dx\\ge f(c)(b-a)$。\n\n充分性：反证，设某点 $f''(x_0)<0$，由 $f''$ 连续，存在区间 $[a,b]\\ni x_0$ 使 $f''<0$ 于 $[a,b]$。同样展开积分，余项 $\\frac12\\int_a^bf''(\\xi)(x-c)^2\\mathrm dx<0$（余项可写成积分形式 $\\int_c^x f''(t)(x-t)\\mathrm dt$，在 $[a,b]$ 上严格负），得 $f(c)>\\frac1{b-a}\\int_a^bf\\,\\mathrm dx$，与条件矛盾。故 $f''\\ge0$。（注意 $a>b$ 时不等式两边同时变号前后一致，所以只需讨论 $a<b$。）",
    "steps": [
     "不妨设 $a<b$（$a>b$ 时 $\\frac{1}{b-a}\\int_a^b=\\frac1{a-b}\\int_b^a$，形式相同），记 $c=\\frac{a+b}2$。",
     "必要性：$f(x)=f(c)+f'(c)(x-c)+\\int_c^x f''(t)(x-t)\\,\\mathrm dt$，积分得 $\\int_a^bf\\,\\mathrm dx=f(c)(b-a)+0+\\int_a^b\\left[\\int_c^xf''(t)(x-t)\\mathrm dt\\right]\\mathrm dx$。",
     "$f''\\ge0$ 时，无论 $x>c$ 还是 $x<c$，$\\int_c^xf''(t)(x-t)\\mathrm dt\\ge0$，故 $f(c)\\le\\frac1{b-a}\\int_a^bf\\,\\mathrm dx$。",
     "充分性（反证）：若 $f''(x_0)<0$，由连续性取 $[a,b]\\ni x_0$ 使其上 $f''<0$，则上面的余项积分 $<0$，得 $f(c)>\\frac1{b-a}\\int_a^bf\\,\\mathrm dx$，矛盾。",
     "所以 $f''(x)\\ge0$ 与该积分不等式等价。"
    ],
    "keyPoints": [
     "泰勒公式",
     "凹凸性",
     "反证法"
    ],
    "difficulty": "困难",
    "tags": [
     "2022真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2022-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "analysis",
    "question": "设二次型 $f(x_1,x_2,x_3)=\\sum\\limits_{i=1}^{3}\\sum\\limits_{j=1}^{3}ijx_ix_j$.\n\n（Ⅰ）写出 $f(x_1,x_2,x_3)$ 对应的矩阵；\n（Ⅱ）求正交变换 $\\boldsymbol x=\\boldsymbol Q\\boldsymbol y$ 将 $f(x_1,x_2,x_3)$ 化为标准形；\n（Ⅲ）求 $f(x_1,x_2,x_3)=0$ 的解.",
    "correctAnswer": "(Ⅰ) $\\boldsymbol A=\\begin{pmatrix}1&2&3\\\\2&4&6\\\\3&6&9\\end{pmatrix}$；(Ⅱ) $\\boldsymbol Q=\\begin{pmatrix}\\frac1{\\sqrt{14}}&-\\frac2{\\sqrt5}&-\\frac3{\\sqrt{70}}\\\\ \\frac2{\\sqrt{14}}&\\frac1{\\sqrt5}&-\\frac6{\\sqrt{70}}\\\\ \\frac3{\\sqrt{14}}&0&\\frac5{\\sqrt{70}}\\end{pmatrix}$，标准形 $14y_1^2$（$\\boldsymbol Q$ 不唯一）；(Ⅲ) $x_1+2x_2+3x_3=0$，即 $\\boldsymbol x=k_1(-2,1,0)^{\\mathrm T}+k_2(-3,0,1)^{\\mathrm T}$",
    "explanation": "(Ⅰ) $a_{ij}=ij$，即 $\\boldsymbol A=\\boldsymbol\\alpha\\boldsymbol\\alpha^{\\mathrm T}$，$\\boldsymbol\\alpha=(1,2,3)^{\\mathrm T}$。(Ⅱ) $\\boldsymbol A$ 秩为 1，特征值 $\\operatorname{tr}\\boldsymbol A=14,0,0$；属于 14 的特征向量 $\\boldsymbol\\alpha$，属于 0 的特征向量是 $x_1+2x_2+3x_3=0$ 的解，取正交的 $(-2,1,0)^{\\mathrm T}$ 和 $(-3,-6,5)^{\\mathrm T}$。单位化后排成 $\\boldsymbol Q$，$f=14y_1^2$。(Ⅲ) $f=(x_1+2x_2+3x_3)^2=0\\iff x_1+2x_2+3x_3=0$，通解 $k_1(-2,1,0)^{\\mathrm T}+k_2(-3,0,1)^{\\mathrm T}$。",
    "steps": [
     "$f$ 的矩阵 $\\boldsymbol A=(ij)_{3\\times3}=\\boldsymbol\\alpha\\boldsymbol\\alpha^{\\mathrm T}$，$\\boldsymbol\\alpha=(1,2,3)^{\\mathrm T}$，且 $f=(x_1+2x_2+3x_3)^2$。",
     "$r(\\boldsymbol A)=1$，特征值为 $14,0,0$；$\\lambda=14$ 的特征向量 $(1,2,3)^{\\mathrm T}$。",
     "$\\lambda=0$ 的特征向量满足 $x_1+2x_2+3x_3=0$，取正交的 $(-2,1,0)^{\\mathrm T},(-3,-6,5)^{\\mathrm T}$。",
     "单位化排成 $\\boldsymbol Q$，经 $\\boldsymbol x=\\boldsymbol Q\\boldsymbol y$ 得标准形 $14y_1^2$。",
     "$f=0\\iff x_1+2x_2+3x_3=0$，解为 $\\boldsymbol x=k_1(-2,1,0)^{\\mathrm T}+k_2(-3,0,1)^{\\mathrm T}$，$k_1,k_2$ 任意。"
    ],
    "keyPoints": [
     "二次型的矩阵",
     "正交变换化标准形",
     "秩一矩阵"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2022-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·矩估计和最大似然估计",
    "type": "analysis",
    "question": "设 $X_1,X_2,\\cdots,X_n$ 为来自均值为 $\\theta$ 的指数分布总体的简单随机样本，$Y_1,Y_2,\\cdots,Y_m$ 为来自均值为 $2\\theta$ 的指数分布总体的简单随机样本，且两样本相互独立，其中 $\\theta\\ (\\theta>0)$ 是未知参数. 利用样本 $X_1,\\cdots,X_n,Y_1,\\cdots,Y_m$，求 $\\theta$ 的最大似然估计量 $\\hat\\theta$，并求 $D(\\hat\\theta)$.",
    "correctAnswer": "$\\hat\\theta=\\dfrac{2\\sum_{i=1}^nX_i+\\sum_{j=1}^mY_j}{2(m+n)}$，$D(\\hat\\theta)=\\dfrac{\\theta^2}{m+n}$",
    "explanation": "$X$ 的密度 $\\frac1\\theta\\mathrm e^{-x/\\theta}$，$Y$ 的密度 $\\frac1{2\\theta}\\mathrm e^{-y/(2\\theta)}$。对数似然 $\\ln L=-n\\ln\\theta-\\frac1\\theta\\sum x_i-m\\ln(2\\theta)-\\frac1{2\\theta}\\sum y_j$。令 $\\frac{\\mathrm d\\ln L}{\\mathrm d\\theta}=-\\frac{m+n}{\\theta}+\\frac{1}{\\theta^2}\\left(\\sum x_i+\\frac12\\sum y_j\\right)=0$，得 $\\hat\\theta=\\frac{2\\sum X_i+\\sum Y_j}{2(m+n)}$。$D(X_i)=\\theta^2$，$D(Y_j)=4\\theta^2$，所以 $D(\\hat\\theta)=\\frac{4n\\theta^2+4m\\theta^2}{4(m+n)^2}=\\frac{\\theta^2}{m+n}$。",
    "steps": [
     "$f_X(x)=\\frac1\\theta\\mathrm e^{-x/\\theta}\\ (x>0)$，$f_Y(y)=\\frac{1}{2\\theta}\\mathrm e^{-y/(2\\theta)}\\ (y>0)$。",
     "似然函数 $L(\\theta)=\\theta^{-n}(2\\theta)^{-m}\\exp\\left\\{-\\frac1\\theta\\sum x_i-\\frac1{2\\theta}\\sum y_j\\right\\}$。",
     "$\\frac{\\mathrm d\\ln L}{\\mathrm d\\theta}=-\\frac{m+n}{\\theta}+\\frac{2\\sum x_i+\\sum y_j}{2\\theta^2}=0$，得 $\\hat\\theta=\\frac{2\\sum X_i+\\sum Y_j}{2(m+n)}$。",
     "由独立性 $D(\\hat\\theta)=\\frac{4\\sum D(X_i)+\\sum D(Y_j)}{4(m+n)^2}=\\frac{4n\\theta^2+4m\\theta^2}{4(m+n)^2}=\\frac{\\theta^2}{m+n}$。"
    ],
    "keyPoints": [
     "最大似然估计",
     "指数分布",
     "方差计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2021",
  "year": 2021,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2021 全国统考",
  "title": "2021 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2021 年数一全国统考真题整卷，共 22 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/TsekaLuk/Kaoyan-Math1-Papers（papers/2021年考研数学(一)真题.md、solutions/2021年解析/2021年解析.md）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_by_topic/数学一/…/2021_Qxx.png 原卷逐题截图；kaoyan_math_images/数学一/answers.json 选择题答案）",
   "https://csgraduates.com/study_methods/math/math1/2021/（题面 + 正确答案 + 解析）"
  ],
  "questions": [
   {
    "id": "m1-2021-01",
    "paperQuestionNumber": 1,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的概念",
    "type": "choice",
    "question": "函数 $f(x) = \\begin{cases} \\frac{e^x - 1}{x}, & x \\neq 0 \\\\ 1, & x = 0 \\end{cases}$ 在 $x = 0$ 处（ ）",
    "options": [
     "A. 连续且取得极大值",
     "B. 连续且取得极小值",
     "C. 可导且导数等于零",
     "D. 可导且导数不为零"
    ],
    "correctAnswer": "D",
    "explanation": "1. 导数定义计算：\n$$f'(0) = \\lim_{x \\to 0} \\frac{f(x) - f(0)}{x - 0} = \\lim_{x \\to 0} \\frac{\\frac{e^x - 1}{x} - 1}{x} = \\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$$\n2. 泰勒公式展开：$e^x = 1 + x + \\frac{1}{2}x^2 + o(x^2)$。\n$$f'(0) = \\lim_{x \\to 0} \\frac{\\frac{1}{2}x^2 + o(x^2)}{x^2} = \\frac{1}{2} \\neq 0$$\n因此函数在 $x = 0$ 处可导，且导数 $f'(0) = \\frac{1}{2} \\neq 0$。\n故正确答案选 D。",
    "steps": [
     "应用导数定义写出差商极限式",
     "利用指数函数泰勒展开式 $e^x = 1 + x + x^2/2 + o(x^2)$",
     "求得极限值 $f'(0) = 1/2$",
     "判定在 $x=0$ 处可导且导数非零"
    ],
    "keyPoints": [
     "导数定义",
     "泰勒展开求极限",
     "分段点可导性"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-02",
    "paperQuestionNumber": 2,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·全微分的概念与计算",
    "type": "choice",
    "question": "设函数 $f(x,y)$ 可微，且 $f(x+1,\\mathrm e^x)=x(x+1)^2$，$f(x,x^2)=2x^2\\ln x$，则 $\\mathrm df(1,1)=$（　）",
    "options": [
     "A. $\\mathrm{d}x + \\mathrm{d}y$",
     "B. $\\mathrm{d}x - \\mathrm{d}y$",
     "C. $\\mathrm{d}y$",
     "D. $-\\mathrm{d}y$"
    ],
    "correctAnswer": "C",
    "explanation": "设 $u = x+1, v = e^x$。当 $x = 0$ 时，$u = 1, v = 1$。\n对 $f(x+1, e^x) = x(x+1)^2$ 两边对 $x$ 求导：\n$$f'_u(x+1, e^x) \\cdot 1 + f'_v(x+1, e^x) \\cdot e^x = (x+1)^2 + 2x(x+1)$$\n代入 $x = 0$：$f'_u(1, 1) + f'_v(1, 1) = 1$ ①\n同理，对 $f(x, x^2) = 2x^2\\ln x$ 两边对 $x$ 求导：\n$$f'_u(x, x^2) \\cdot 1 + f'_v(x, x^2) \\cdot (2x) = 4x\\ln x + 2x$$\n代入 $x = 1$：$f'_u(1, 1) + 2 f'_v(1, 1) = 2$ ②\n联立 ①② 解得：$f'_u(1, 1) = 0, f'_v(1, 1) = 1$。\n故全微分 $\\mathrm{d}f(1, 1) = f'_u \\mathrm{d}x + f'_v \\mathrm{d}y = \\mathrm{d}y$。答案选 C。",
    "steps": [
     "对两式分别应用复合多元函数链式求导法则",
     "分别代入使自变量取 $(1,1)$ 的特征点 $x=0$ 与 $x=1$",
     "建立关于偏导数的二元一次线性方程组",
     "解出偏导数值并写出全微分 $\\mathrm{d}y$"
    ],
    "keyPoints": [
     "全微分定义",
     "多元复合函数链式求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-03",
    "paperQuestionNumber": 3,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·泰勒公式",
    "type": "choice",
    "question": "设函数 $f(x) = \\frac{\\sin x}{1 + x^2}$ 在 $x = 0$ 处的 3 次泰勒多项式为 $ax + bx^2 + cx^3$，则（ ）",
    "options": [
     "A. $a = 1, b = 0, c = -\\frac{7}{6}$",
     "B. $a = 1, b = 0, c = \\frac{7}{6}$",
     "C. $a = -1, b = -1, c = -\\frac{7}{6}$",
     "D. $a = -1, b = -1, c = \\frac{7}{6}$"
    ],
    "correctAnswer": "A",
    "explanation": "在 $x = 0$ 处展开：\n$$\\sin x = x - \\frac{x^3}{6} + o(x^3)$$\n$$\\frac{1}{1 + x^2} = 1 - x^2 + o(x^2)$$\n两式相乘展开：\n$$f(x) = \\left(x - \\frac{x^3}{6} + o(x^3)\\right)(1 - x^2 + o(x^2)) = x - x^3 - \\frac{x^3}{6} + o(x^3) = x - \\frac{7}{6}x^3 + o(x^3)$$\n对照系数：$a = 1, b = 0, c = -\\frac{7}{6}$。答案选 A。",
    "steps": [
     "分别写出正弦函数与几何级数的麦克劳林展开式",
     "按多项式乘法合并同类项至 $x^3$ 阶",
     "对照各阶系数得出 $a=1, b=0, c=-7/6$"
    ],
    "keyPoints": [
     "麦克劳林级数相乘",
     "泰勒多项式系数对应"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-04",
    "paperQuestionNumber": 4,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的概念、性质及几何意义",
    "type": "choice",
    "question": "设函数 $f(x)$ 在区间 $[0, 1]$ 上连续，则 $\\int_0^1 f(x)\\,\\mathrm{d}x = $（ ）",
    "options": [
     "A. $\\lim_{n \\to \\infty} \\sum_{k=1}^n f\\left(\\frac{2k-1}{2n}\\right)\\frac{1}{2n}$",
     "B. $\\lim_{n \\to \\infty} \\sum_{k=1}^n f\\left(\\frac{2k-1}{2n}\\right)\\frac{1}{n}$",
     "C. $\\lim_{n \\to \\infty} \\sum_{k=1}^{2n} f\\left(\\frac{k-1}{2n}\\right)\\frac{1}{n}$",
     "D. $\\lim_{n \\to \\infty} \\sum_{k=1}^{2n} f\\left(\\frac{k}{2n}\\right)\\frac{2}{n}$"
    ],
    "correctAnswer": "B",
    "explanation": "定积分黎曼和定义：将区间 $[0, 1]$ 等分为 $n$ 个子区间，每个区间长度为 $\\Delta x_k = \\frac{1}{n}$。\n在第 $k$ 个小区间 $\\left[\\frac{k-1}{n}, \\frac{k}{n}\\right]$ 内任取介值点 $\\xi_k$。\n取每个小区间的正中点 $\\xi_k = \\frac{\\frac{k-1}{n} + \\frac{k}{n}}{2} = \\frac{2k-1}{2n}$。\n根据定积分定义：\n$$\\int_0^1 f(x)\\,\\mathrm{d}x = \\lim_{n \\to \\infty} \\sum_{k=1}^n f(\\xi_k)\\Delta x_k = \\lim_{n \\to \\infty} \\sum_{k=1}^n f\\left(\\frac{2k-1}{2n}\\right)\\frac{1}{n}$$\n故正确答案选 B。",
    "steps": [
     "回顾定积分黎曼和极限定义式",
     "确定区间 $[0,1]$ 分割步长 $\\Delta x = 1/n$",
     "选定各区间中点作为介值点 $\\xi_k = (2k-1)/(2n)$",
     "比对选项确认 B 完全匹配"
    ],
    "keyPoints": [
     "定积分定义",
     "黎曼和中点法则"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-05",
    "paperQuestionNumber": 5,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "choice",
    "question": "设二次型 $f(x_1, x_2, x_3) = (x_1 + x_2)^2 + (x_2 + x_3)^2 - (x_3 - x_1)^2$ 的正惯性指数与负惯性指数依次为（ ）",
    "options": [
     "A. 2, 0",
     "B. 1, 1",
     "C. 2, 1",
     "D. 1, 2"
    ],
    "correctAnswer": "B",
    "explanation": "展开二次型：\n$$f = (x_1^2 + 2x_1 x_2 + x_2^2) + (x_2^2 + 2x_2 x_3 + x_3^2) - (x_3^2 - 2x_1 x_3 + x_1^2) = 2x_2^2 + 2x_1 x_2 + 2x_2 x_3 + 2x_1 x_3$$\n配方法：\n$$f = 2x_2^2 + 2x_2(x_1 + x_3) + 2x_1 x_3 = 2\\left(x_2 + \\frac{x_1 + x_3}{2}\\right)^2 - \\frac{(x_1 + x_3)^2}{2} + 2x_1 x_3$$\n$$= 2\\left(x_2 + \\frac{x_1 + x_3}{2}\\right)^2 - \\frac{x_1^2 + 2x_1 x_3 + x_3^2 - 4x_1 x_3}{2} = 2\\left(x_2 + \\frac{x_1 + x_3}{2}\\right)^2 - \\frac{(x_1 - x_3)^2}{2}$$\n此时二次型化为标准形：$2 y_1^2 - \\frac{1}{2}y_2^2 + 0 y_3^2$。\n正平方项系数个数为 1，负平方项系数个数为 1。\n故正惯性指数为 1，负惯性指数为 1。答案选 B。",
    "steps": [
     "展开平方项化简二次型代数式",
     "以 $x_2$ 为主元进行完全平方配方",
     "化为独立平方和差的标准形",
     "读取正负惯性指数依次为 1 和 1"
    ],
    "keyPoints": [
     "二次型配方法",
     "惯性指数与规范形"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2021-06",
    "paperQuestionNumber": 6,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量内积与向量正交",
    "type": "choice",
    "question": "已知 $\\boldsymbol\\alpha_1=\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix},\\boldsymbol\\alpha_2=\\begin{pmatrix}1\\\\2\\\\1\\end{pmatrix},\\boldsymbol\\alpha_3=\\begin{pmatrix}3\\\\1\\\\2\\end{pmatrix}$，$\\boldsymbol\\beta_1=\\boldsymbol\\alpha_1$，$\\boldsymbol\\beta_2=\\boldsymbol\\alpha_2-k\\boldsymbol\\beta_1$，$\\boldsymbol\\beta_3=\\boldsymbol\\alpha_3-l_1\\boldsymbol\\beta_1-l_2\\boldsymbol\\beta_2$，若 $\\boldsymbol\\beta_1,\\boldsymbol\\beta_2,\\boldsymbol\\beta_3$ 两两正交，则 $l_1,l_2$ 依次为（　）",
    "options": [
     "A. $\\frac{5}{2}, \\frac{1}{2}$",
     "B. $-\\frac{5}{2}, \\frac{1}{2}$",
     "C. $\\frac{5}{2}, -\\frac{1}{2}$",
     "D. $-\\frac{5}{2}, -\\frac{1}{2}$"
    ],
    "correctAnswer": "A",
    "explanation": "这是标准的施密特正交化（Gram-Schmidt）过程公式：\n$$\\beta_1 = \\alpha_1$$\n$$k = \\frac{(\\alpha_2, \\beta_1)}{(\\beta_1, \\beta_1)} = \\frac{1(1) + 2(0) + 1(1)}{1^2 + 0^2 + 1^2} = \\frac{2}{2} = 1 \\implies \\beta_2 = \\alpha_2 - \\beta_1 = (0, 2, 0)^{\\mathrm{T}}$$\n根据正交化投影公式：\n$$l_1 = \\frac{(\\alpha_3, \\beta_1)}{(\\beta_1, \\beta_1)} = \\frac{3(1) + 1(0) + 2(1)}{1^2 + 0^2 + 1^2} = \\frac{5}{2}$$\n$$l_2 = \\frac{(\\alpha_3, \\beta_2)}{(\\beta_2, \\beta_2)} = \\frac{3(0) + 1(2) + 2(0)}{0^2 + 2^2 + 0^2} = \\frac{2}{4} = \\frac{1}{2}$$\n故 $l_1 = \\frac{5}{2}, l_2 = \\frac{1}{2}$。答案选 A。",
    "steps": [
     "由正交条件明确施密特正交化投影系数公式",
     "计算 $\\beta_1$ 模长与内积求出中间向量 $\\beta_2 = (0, 2, 0)^{\\mathrm{T}}$",
     "计算 $l_1 = (\\alpha_3, \\beta_1) / \\|\\beta_1\\|^2 = 5/2$",
     "计算 $l_2 = (\\alpha_3, \\beta_2) / \\|\\beta_2\\|^2 = 1/2$"
    ],
    "keyPoints": [
     "施密特正交化法则",
     "向量内积与正交投影"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2021-07",
    "paperQuestionNumber": 7,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "choice",
    "question": "设 $\\boldsymbol A,\\boldsymbol B$ 为 $n$ 阶实矩阵，下列结论不成立的是（　）",
    "options": [
     "A. $r\\begin{pmatrix} A & O \\\\ O & A^{\\mathrm{T}}A \\end{pmatrix} = 2r(A)$",
     "B. $r\\begin{pmatrix} A & AB \\\\ O & A^{\\mathrm{T}} \\end{pmatrix} = 2r(A)$",
     "C. $r\\begin{pmatrix} A & BA \\\\ O & AA^{\\mathrm{T}} \\end{pmatrix} = 2r(A)$",
     "D. $r\\begin{pmatrix} A & O \\\\ BA & A^{\\mathrm{T}} \\end{pmatrix} = 2r(A)$"
    ],
    "correctAnswer": "C",
    "explanation": "因 $r(A^{\\mathrm{T}}A) = r(A)$ 且 $r(AA^{\\mathrm{T}}) = r(A)$。\n- A 选项：对角分块矩阵，秩等于对角块之和 $r(A) + r(A^{\\mathrm{T}}A) = 2r(A)$，成立；\n- B 选项：行初等变换 $c_2 - B c_1$ 消去 $AB$，化为对角分块，秩为 $2r(A)$，成立；\n- D 选项：行初等变换消去 $BA$，化为对角分块，秩为 $2r(A)$，成立；\n- C 选项：右上角为 $BA$，无法仅通过左侧列变换 $A$ 消去（需左乘乘子而不能列乘），秩一般不等于 $2r(A)$。\n故不成立的是 C。答案选 C。",
    "steps": [
     "利用实对称方阵性质 $r(A^{\\mathrm{T}}A) = r(AA^{\\mathrm{T}}) = r(A)$",
     "利用初等分块行列变换检验消去非对角项的可能性",
     "判定选项 C 中 $BA$ 无法被列消去，结论不恒成立"
    ],
    "keyPoints": [
     "分块矩阵的秩",
     "乘积矩阵秩的性质"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2021-08",
    "paperQuestionNumber": 8,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率",
    "type": "choice",
    "question": "设 $A,B$ 为随机事件，且 $0<P(B)<1$，下列命题中为假命题的是（　）",
    "options": [
     "A. 若 $P(A\\mid B)=P(A)$，则 $P(A\\mid\\overline B)=P(A)$",
     "B. 若 $P(A\\mid B)>P(A)$，则 $P(\\overline A\\mid\\overline B)>P(\\overline A)$",
     "C. 若 $P(A\\mid B)>P(A\\mid\\overline B)$，则 $P(A\\mid B)>P(A)$",
     "D. 若 $P(A\\mid A\\cup B)>P(\\overline A\\mid A\\cup B)$，则 $P(A)>P(B)$"
    ],
    "correctAnswer": "D",
    "explanation": "A：$P(A\\mid B)=P(A)$ 即 $A,B$ 独立，从而 $A,\\overline B$ 也独立，成立。B：$P(A\\mid B)>P(A)$ 等价于 $P(AB)>P(A)P(B)$，于是 $P(A\\overline B)=P(A)-P(AB)<P(A)P(\\overline B)$，即 $P(A\\mid\\overline B)<P(A)$，所以 $P(\\overline A\\mid\\overline B)>P(\\overline A)$，成立。C：$P(A)=P(B)P(A\\mid B)+P(\\overline B)P(A\\mid\\overline B)$ 是 $P(A\\mid B)$ 与 $P(A\\mid\\overline B)$ 的加权平均，严格介于两者之间，成立。D：条件等价于 $P(A)>P(\\overline AB)=P(B)-P(AB)$，推不出 $P(A)>P(B)$（例如 $A\\subset B$ 且 $P(A)=0.4,P(B)=0.6$ 时条件成立但结论不成立），故选 D。",
    "keyPoints": [
     "条件概率",
     "事件独立性",
     "全概率公式"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2021-09",
    "paperQuestionNumber": 9,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·估计量的无偏性",
    "type": "choice",
    "question": "设 $(X_1,Y_1),(X_2,Y_2),\\cdots,(X_n,Y_n)$ 为来自总体 $N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)$ 的简单随机样本，令 $\\theta=\\mu_1-\\mu_2$，$\\overline X=\\frac1n\\sum_{i=1}^nX_i$，$\\overline Y=\\frac1n\\sum_{i=1}^nY_i$，$\\hat\\theta=\\overline X-\\overline Y$，则（　）",
    "options": [
     "A. $\\hat\\theta$ 是 $\\theta$ 的无偏估计，$D(\\hat\\theta)=\\dfrac{\\sigma_1^2+\\sigma_2^2}{n}$",
     "B. $\\hat\\theta$ 不是 $\\theta$ 的无偏估计，$D(\\hat\\theta)=\\dfrac{\\sigma_1^2+\\sigma_2^2}{n}$",
     "C. $\\hat\\theta$ 是 $\\theta$ 的无偏估计，$D(\\hat\\theta)=\\dfrac{\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2}{n}$",
     "D. $\\hat\\theta$ 不是 $\\theta$ 的无偏估计，$D(\\hat\\theta)=\\dfrac{\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2}{n}$"
    ],
    "correctAnswer": "C",
    "explanation": "$E(\\hat\\theta)=E(\\overline X)-E(\\overline Y)=\\mu_1-\\mu_2=\\theta$，是无偏估计。各对 $(X_i,Y_i)$ 相互独立，$\\hat\\theta=\\frac1n\\sum_{i=1}^n(X_i-Y_i)$，而 $D(X_i-Y_i)=\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2$，故 $D(\\hat\\theta)=\\frac{\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2}{n}$，选 C。注意同一对内 $X_i,Y_i$ 相关，不能直接把两项方差相加。",
    "keyPoints": [
     "无偏估计",
     "二维正态分布",
     "方差的性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2021-10",
    "paperQuestionNumber": 10,
    "score": 5,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·假设检验",
    "type": "choice",
    "question": "设 $X_1,X_2,\\cdots,X_{16}$ 是来自总体 $N(\\mu,4)$ 的简单随机样本，考虑假设检验问题：$H_0:\\mu\\leqslant10$，$H_1:\\mu>10$，$\\Phi(x)$ 表示标准正态分布函数. 若该检验问题的拒绝域为 $W=\\{\\overline X\\geqslant11\\}$，其中 $\\overline X=\\frac1{16}\\sum_{i=1}^{16}X_i$，则 $\\mu=11.5$ 时，该检验犯第二类错误的概率为（　）",
    "options": [
     "A. $1-\\Phi(0.5)$",
     "B. $1-\\Phi(1)$",
     "C. $1-\\Phi(1.5)$",
     "D. $1-\\Phi(2)$"
    ],
    "correctAnswer": "B",
    "explanation": "第二类错误是“$H_0$ 不真却接受 $H_0$”。$\\mu=11.5$ 时 $\\overline X\\sim N\\left(11.5,\\frac4{16}\\right)$，标准差 $\\frac12$。犯第二类错误的概率 $\\beta=P\\{\\overline X<11\\}=\\Phi\\left(\\frac{11-11.5}{1/2}\\right)=\\Phi(-1)=1-\\Phi(1)$，选 B。",
    "keyPoints": [
     "假设检验",
     "第二类错误",
     "正态样本均值分布"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2021-11",
    "paperQuestionNumber": 11,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·反常积分的计算与敛散性",
    "type": "blank",
    "question": "$\\displaystyle\\int_0^{+\\infty}\\frac{\\mathrm dx}{x^2+2x+2}=$ ______.",
    "correctAnswer": "$\\dfrac{\\pi}{4}$",
    "explanation": "配方 $x^2+2x+2=(x+1)^2+1$，原式 $=\\arctan(x+1)\\big|_0^{+\\infty}=\\frac\\pi2-\\frac\\pi4=\\frac\\pi4$。",
    "keyPoints": [
     "反常积分",
     "配方",
     "反正切"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-12",
    "paperQuestionNumber": 12,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的计算",
    "type": "blank",
    "question": "设函数 $y=y(x)$ 由参数方程 $\\begin{cases}x=2\\mathrm e^t+t+1,\\\\ y=4(t-1)\\mathrm e^t+t^2\\end{cases}$ 确定，则 $\\left.\\dfrac{\\mathrm d^2y}{\\mathrm dx^2}\\right|_{t=0}=$ ______.",
    "correctAnswer": "$\\dfrac23$",
    "explanation": "$x'(t)=2\\mathrm e^t+1$，$y'(t)=4t\\mathrm e^t+2t=2t(2\\mathrm e^t+1)$，所以 $\\frac{\\mathrm dy}{\\mathrm dx}=2t$。$\\frac{\\mathrm d^2y}{\\mathrm dx^2}=\\frac{(2t)'}{x'(t)}=\\frac{2}{2\\mathrm e^t+1}$，代入 $t=0$ 得 $\\frac23$。",
    "keyPoints": [
     "参数方程求导",
     "二阶导数"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-13",
    "paperQuestionNumber": 13,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·其他方程",
    "type": "blank",
    "question": "欧拉方程 $x^2y''+xy'-4y=0$ 满足条件 $y(1)=1,\\ y'(1)=2$ 的解为 $y=$ ______.",
    "correctAnswer": "$x^2$",
    "explanation": "令 $x=\\mathrm e^t$，方程化为 $\\frac{\\mathrm d^2y}{\\mathrm dt^2}-4y=0$，通解 $y=C_1\\mathrm e^{2t}+C_2\\mathrm e^{-2t}=C_1x^2+C_2x^{-2}$。由 $y(1)=C_1+C_2=1$，$y'(1)=2C_1-2C_2=2$ 得 $C_1=1,C_2=0$，故 $y=x^2$。",
    "keyPoints": [
     "欧拉方程",
     "常系数线性微分方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-14",
    "paperQuestionNumber": 14,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分",
    "type": "blank",
    "question": "设 $\\Sigma$ 为空间区域 $\\{(x,y,z)\\mid x^2+4y^2\\leqslant4,\\ 0\\leqslant z\\leqslant2\\}$ 表面的外侧，则曲面积分 $\\displaystyle\\iint_\\Sigma x^2\\,\\mathrm dy\\mathrm dz+y^2\\,\\mathrm dz\\mathrm dx+z\\,\\mathrm dx\\mathrm dy=$ ______.",
    "correctAnswer": "$4\\pi$",
    "explanation": "由高斯公式，原式 $=\\iiint_\\Omega(2x+2y+1)\\,\\mathrm dv$。区域关于 $x=0$、$y=0$ 都对称，$2x,2y$ 的积分为 0，于是原式等于 $\\Omega$ 的体积：底面椭圆 $\\frac{x^2}{4}+y^2\\le1$ 面积 $2\\pi$，高 2，得 $4\\pi$。",
    "keyPoints": [
     "高斯公式",
     "对称性"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-15",
    "paperQuestionNumber": 15,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "行列式",
    "type": "blank",
    "question": "设 $\\boldsymbol A=(a_{ij})$ 为 3 阶矩阵，$A_{ij}$ 为元素 $a_{ij}$ 的代数余子式. 若 $\\boldsymbol A$ 的每行元素之和均为 2，且 $|\\boldsymbol A|=3$，则 $A_{11}+A_{21}+A_{31}=$ ______.",
    "correctAnswer": "$\\dfrac32$",
    "explanation": "每行元素之和为 2 说明 $\\boldsymbol A(1,1,1)^{\\mathrm T}=2(1,1,1)^{\\mathrm T}$。由 $\\boldsymbol A^*\\boldsymbol A=|\\boldsymbol A|\\boldsymbol E$ 得 $\\boldsymbol A^*(1,1,1)^{\\mathrm T}=\\frac{|\\boldsymbol A|}{2}(1,1,1)^{\\mathrm T}=\\frac32(1,1,1)^{\\mathrm T}$，即 $\\boldsymbol A^*$ 每行元素之和为 $\\frac32$。$\\boldsymbol A^*$ 的第一行为 $(A_{11},A_{21},A_{31})$，故所求为 $\\frac32$。",
    "keyPoints": [
     "伴随矩阵",
     "特征值与特征向量"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2021-16",
    "paperQuestionNumber": 16,
    "score": 5,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·协方差与相关系数",
    "type": "blank",
    "question": "甲、乙两个盒子中各装有 2 个红球和 2 个白球，先从甲盒中任取一球，观察颜色后放入乙盒中，再从乙盒中任取一球. 令 $X,Y$ 分别表示从甲盒和乙盒中取到的红球个数，则 $X$ 与 $Y$ 的相关系数为 ______.",
    "correctAnswer": "$\\dfrac15$",
    "explanation": "$X\\sim B\\left(1,\\frac12\\right)$。若 $X=1$，乙盒变为 3 红 2 白，$P\\{Y=1\\mid X=1\\}=\\frac35$；若 $X=0$，乙盒为 2 红 3 白，$P\\{Y=1\\mid X=0\\}=\\frac25$。于是 $P\\{Y=1\\}=\\frac12$，$E(XY)=P\\{X=1,Y=1\\}=\\frac3{10}$，$\\operatorname{Cov}(X,Y)=\\frac3{10}-\\frac14=\\frac1{20}$，$D(X)=D(Y)=\\frac14$，$\\rho=\\frac{1/20}{1/4}=\\frac15$。",
    "keyPoints": [
     "相关系数",
     "条件概率",
     "两点分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2021-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·函数极限的计算",
    "type": "analysis",
    "question": "求极限 $\\displaystyle\\lim_{x\\to0}\\left(\\frac{1+\\int_0^x\\mathrm e^{t^2}\\mathrm dt}{\\mathrm e^x-1}-\\frac1{\\sin x}\\right)$.",
    "correctAnswer": "$\\dfrac12$",
    "explanation": "通分：原式 $=\\lim\\frac{\\left(1+\\int_0^x\\mathrm e^{t^2}\\mathrm dt\\right)\\sin x-(\\mathrm e^x-1)}{(\\mathrm e^x-1)\\sin x}$，分母 $\\sim x^2$。分子展开到 $x^2$：$\\int_0^x\\mathrm e^{t^2}\\mathrm dt=x+o(x^2)$，$\\sin x=x+o(x^2)$，故 $\\left(1+x+o(x^2)\\right)\\left(x+o(x^2)\\right)=x+x^2+o(x^2)$；$\\mathrm e^x-1=x+\\frac{x^2}2+o(x^2)$。分子 $=\\frac{x^2}{2}+o(x^2)$，极限为 $\\frac12$。",
    "steps": [
     "通分化为 $\\lim\\limits_{x\\to0}\\dfrac{\\left(1+\\int_0^x\\mathrm e^{t^2}\\mathrm dt\\right)\\sin x-\\mathrm e^x+1}{(\\mathrm e^x-1)\\sin x}$，分母等价于 $x^2$。",
     "$\\int_0^x\\mathrm e^{t^2}\\mathrm dt=x+\\frac{x^3}{3}+o(x^3)$，取到二阶即 $x+o(x^2)$；$\\sin x=x+o(x^2)$。",
     "分子 $=(1+x)(x)-\\left(x+\\frac{x^2}{2}\\right)+o(x^2)=\\frac{x^2}{2}+o(x^2)$。",
     "故极限为 $\\frac12$（sympy 验算一致）。"
    ],
    "keyPoints": [
     "泰勒公式",
     "变限积分",
     "未定式极限"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-18",
    "paperQuestionNumber": 18,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数的和函数及幂级数展开式",
    "type": "analysis",
    "question": "设 $u_n(x)=\\mathrm e^{-nx}+\\dfrac{x^{n+1}}{n(n+1)}\\ (n=1,2,\\cdots)$，求级数 $\\sum\\limits_{n=1}^{\\infty}u_n(x)$ 的收敛域及和函数.",
    "correctAnswer": "收敛域 $(0,1]$；$S(x)=\\begin{cases}\\dfrac{1}{\\mathrm e^x-1}+(1-x)\\ln(1-x)+x,&0<x<1\\\\ \\dfrac{\\mathrm e}{\\mathrm e-1},&x=1\\end{cases}$",
    "explanation": "把级数拆成两部分。$\\sum\\mathrm e^{-nx}$ 是公比 $\\mathrm e^{-x}$ 的几何级数，$x>0$ 时收敛于 $\\frac{1}{\\mathrm e^x-1}$，$x\\le0$ 时发散；$\\sum\\frac{x^{n+1}}{n(n+1)}$ 收敛半径为 1，在 $x=\\pm1$ 处绝对收敛，收敛域 $[-1,1]$。两者都收敛时原级数收敛；若只有一个收敛则原级数发散，所以收敛域为 $(0,1]$。对 $|x|<1$，记 $T(x)=\\sum\\frac{x^{n+1}}{n(n+1)}$，则 $T''(x)=\\sum x^{n-1}=\\frac1{1-x}$，$T(0)=T'(0)=0$，积分两次得 $T(x)=(1-x)\\ln(1-x)+x$；$x=1$ 时 $T(1)=\\sum\\left(\\frac1n-\\frac1{n+1}\\right)=1$。",
    "steps": [
     "$\\sum_{n\\ge1}\\mathrm e^{-nx}$ 在 $x>0$ 时收敛，和为 $\\frac{\\mathrm e^{-x}}{1-\\mathrm e^{-x}}=\\frac1{\\mathrm e^x-1}$；$x\\le0$ 时发散。",
     "$\\sum\\frac{x^{n+1}}{n(n+1)}$ 的收敛半径 $R=1$，端点 $x=\\pm1$ 处 $\\left|\\frac{x^{n+1}}{n(n+1)}\\right|\\le\\frac1{n(n+1)}$ 收敛，收敛域 $[-1,1]$。",
     "原级数收敛域为两者交集 $(0,1]$。",
     "$0<x<1$ 时 $T''(x)=\\frac1{1-x}$，$T'(x)=-\\ln(1-x)$，$T(x)=(1-x)\\ln(1-x)+x$；$x=1$ 时 $T(1)=1$。",
     "故 $S(x)=\\frac1{\\mathrm e^x-1}+(1-x)\\ln(1-x)+x\\ (0<x<1)$，$S(1)=\\frac1{\\mathrm e-1}+1=\\frac{\\mathrm e}{\\mathrm e-1}$。"
    ],
    "keyPoints": [
     "函数项级数收敛域",
     "幂级数求和",
     "逐项积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-19",
    "paperQuestionNumber": 19,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数的极值问题",
    "type": "analysis",
    "question": "已知曲线 $C:\\begin{cases}x^2+2y^2-z=6,\\\\ 4x+2y+z=30,\\end{cases}$ 求 $C$ 上的点到 $xOy$ 坐标面距离的最大值.",
    "correctAnswer": "最大值为 $66$（在点 $(-8,-2,66)$ 处取得）",
    "explanation": "点到 $xOy$ 面的距离为 $|z|$。由两个约束消去 $z$ 也可以，这里用拉格朗日乘数法：令 $L=z^2+\\lambda(x^2+2y^2-z-6)+\\mu(4x+2y+z-30)$，或直接把 $z=x^2+2y^2-6$ 代入平面方程得约束 $x^2+2y^2+4x+2y=36$，再求 $z=30-4x-2y$ 的最值。对 $F=30-4x-2y+\\lambda(x^2+2y^2+4x+2y-36)$：$-4+\\lambda(2x+4)=0$，$-2+\\lambda(4y+2)=0$，得 $x+2=2(2y+1)$，即 $x=4y$，代入约束得 $18y^2+18y-36=0$，$y=1$ 或 $y=-2$，对应点 $(4,1,12)$ 与 $(-8,-2,66)$。约束曲线是有界闭曲线，$z$ 的最大值 66、最小值 12，均为正，所以距离最大值为 66。",
    "steps": [
     "距离 $d=|z|$；由第一式 $z=x^2+2y^2-6$，代入第二式得 $C$ 在 $xOy$ 面的投影 $x^2+2y^2+4x+2y=36$（椭圆），且 $z=30-4x-2y$。",
     "作 $F=30-4x-2y+\\lambda(x^2+2y^2+4x+2y-36)$，$F_x=-4+\\lambda(2x+4)=0$，$F_y=-2+\\lambda(4y+2)=0$，得 $x=4y$。",
     "代入约束：$18y^2+18y-36=0$，$y=1$ 或 $y=-2$，得点 $(4,1,12)$、$(-8,-2,66)$。",
     "$C$ 为有界闭曲线，$z$ 的最大、最小值为 $66,12$，均为正，故距离最大值为 $66$。"
    ],
    "keyPoints": [
     "条件极值",
     "拉格朗日乘数法"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-20",
    "paperQuestionNumber": 20,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "analysis",
    "question": "设 $D\\subset\\mathbf R^2$ 是有界单连通闭区域，$I(D)=\\iint_D(4-x^2-y^2)\\,\\mathrm dx\\mathrm dy$ 取得最大值的积分区域记为 $D_1$.\n\n（Ⅰ）求 $I(D_1)$ 的值；\n（Ⅱ）计算 $\\displaystyle\\oint_{\\partial D_1}\\frac{(x\\mathrm e^{x^2+4y^2}+y)\\,\\mathrm dx+(4y\\mathrm e^{x^2+4y^2}-x)\\,\\mathrm dy}{x^2+4y^2}$，其中 $\\partial D_1$ 是 $D_1$ 的正向边界.",
    "correctAnswer": "(Ⅰ) $D_1=\\{x^2+y^2\\le4\\}$，$I(D_1)=8\\pi$；(Ⅱ) $-\\pi$",
    "explanation": "(Ⅰ) 被积函数在 $x^2+y^2<4$ 内为正、在外部为负，所以把正的部分全部包含、负的部分全部排除时积分最大，$D_1=\\{(x,y)\\mid x^2+y^2\\le4\\}$，$I(D_1)=\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^2(4-r^2)r\\,\\mathrm dr=8\\pi$。\n\n(Ⅱ) 记 $s=x^2+4y^2$。被积式拆为 $\\frac{\\mathrm e^{s}}{s}(x\\,\\mathrm dx+4y\\,\\mathrm dy)=\\frac{\\mathrm e^s}{2s}\\mathrm ds$（是全微分，闭曲线上积分为 0）与 $\\frac{y\\,\\mathrm dx-x\\,\\mathrm dy}{x^2+4y^2}$。后者在原点外满足 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}=\\frac{x^2-4y^2}{(x^2+4y^2)^2}$，原点在 $D_1$ 内，换成小椭圆 $L_\\varepsilon:x^2+4y^2=\\varepsilon^2$（逆时针）：$\\oint_{L_\\varepsilon}\\frac{y\\,\\mathrm dx-x\\,\\mathrm dy}{\\varepsilon^2}=\\frac1{\\varepsilon^2}\\iint_{x^2+4y^2\\le\\varepsilon^2}(-2)\\,\\mathrm d\\sigma=\\frac{-2}{\\varepsilon^2}\\cdot\\frac{\\pi\\varepsilon^2}{2}=-\\pi$。",
    "steps": [
     "$4-x^2-y^2>0\\iff x^2+y^2<4$，故 $D_1$ 为圆盘 $x^2+y^2\\le4$，$I(D_1)=2\\pi\\int_0^2(4r-r^3)\\mathrm dr=8\\pi$。",
     "令 $s=x^2+4y^2$，积分拆为 $\\oint\\frac{\\mathrm e^s}{2s}\\mathrm ds=0$ 与 $\\oint\\frac{y\\,\\mathrm dx-x\\,\\mathrm dy}{x^2+4y^2}$。",
     "后一部分在去掉原点的区域内 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$，把 $\\partial D_1$ 换成小椭圆 $x^2+4y^2=\\varepsilon^2$（逆时针）。",
     "小椭圆上分母为常数，用格林公式：$\\frac1{\\varepsilon^2}\\iint(-1-1)\\mathrm d\\sigma=-\\frac{2}{\\varepsilon^2}\\cdot\\frac{\\pi\\varepsilon^2}2=-\\pi$。"
    ],
    "keyPoints": [
     "二重积分",
     "格林公式",
     "挖去奇点"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2021-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "analysis",
    "question": "已知 $\\boldsymbol A=\\begin{pmatrix}a&1&-1\\\\1&a&-1\\\\-1&-1&a\\end{pmatrix}$.\n\n（Ⅰ）求正交矩阵 $\\boldsymbol P$，使得 $\\boldsymbol P^{\\mathrm T}\\boldsymbol A\\boldsymbol P$ 为对角矩阵；\n（Ⅱ）求正定矩阵 $\\boldsymbol C$，使得 $\\boldsymbol C^2=(a+3)\\boldsymbol E-\\boldsymbol A$.",
    "correctAnswer": "(Ⅰ) $\\boldsymbol P=\\begin{pmatrix}-\\frac1{\\sqrt2}&\\frac1{\\sqrt6}&\\frac1{\\sqrt3}\\\\ \\frac1{\\sqrt2}&\\frac1{\\sqrt6}&\\frac1{\\sqrt3}\\\\0&\\frac2{\\sqrt6}&-\\frac1{\\sqrt3}\\end{pmatrix}$，$\\boldsymbol P^{\\mathrm T}\\boldsymbol A\\boldsymbol P=\\operatorname{diag}(a-1,a-1,a+2)$（$\\boldsymbol P$ 不唯一）；(Ⅱ) $\\boldsymbol C=\\dfrac13\\begin{pmatrix}5&-1&1\\\\-1&5&1\\\\1&1&5\\end{pmatrix}$",
    "explanation": "$|\\lambda\\boldsymbol E-\\boldsymbol A|=(\\lambda-a+1)^2(\\lambda-a-2)$，特征值 $a-1$（二重）、$a+2$。$\\lambda=a-1$：$(\\boldsymbol A-(a-1)\\boldsymbol E)\\boldsymbol x=\\boldsymbol 0$ 即 $x_1+x_2-x_3=0$，取正交的 $(-1,1,0)^{\\mathrm T},(1,1,2)^{\\mathrm T}$；$\\lambda=a+2$：$(1,1,-1)^{\\mathrm T}$。单位化得 $\\boldsymbol P$。\n\n(Ⅱ) $(a+3)\\boldsymbol E-\\boldsymbol A=\\boldsymbol P\\operatorname{diag}(4,4,1)\\boldsymbol P^{\\mathrm T}$，取 $\\boldsymbol C=\\boldsymbol P\\operatorname{diag}(2,2,1)\\boldsymbol P^{\\mathrm T}$，它对称且特征值 $2,2,1>0$，正定。计算：$\\boldsymbol C=2\\boldsymbol E-\\boldsymbol p_3\\boldsymbol p_3^{\\mathrm T}$，其中 $\\boldsymbol p_3=\\frac1{\\sqrt3}(1,1,-1)^{\\mathrm T}$，得 $\\boldsymbol C=\\frac13\\begin{pmatrix}5&-1&1\\\\-1&5&1\\\\1&1&5\\end{pmatrix}$（sympy 验证 $\\boldsymbol C^2=(a+3)\\boldsymbol E-\\boldsymbol A$）。",
    "steps": [
     "特征多项式 $(\\lambda-a+1)^2(\\lambda-a-2)$，特征值 $a-1,a-1,a+2$。",
     "$\\lambda=a-1$ 的特征子空间 $x_1+x_2-x_3=0$，取正交基 $(-1,1,0)^{\\mathrm T},(1,1,2)^{\\mathrm T}$；$\\lambda=a+2$ 的特征向量 $(1,1,-1)^{\\mathrm T}$。",
     "单位化排成 $\\boldsymbol P$，则 $\\boldsymbol P^{\\mathrm T}\\boldsymbol A\\boldsymbol P=\\operatorname{diag}(a-1,a-1,a+2)$。",
     "$(a+3)\\boldsymbol E-\\boldsymbol A$ 的特征值为 $4,4,1$，令 $\\boldsymbol C=\\boldsymbol P\\operatorname{diag}(2,2,1)\\boldsymbol P^{\\mathrm T}=2\\boldsymbol E-\\boldsymbol p_3\\boldsymbol p_3^{\\mathrm T}=\\frac13\\begin{pmatrix}5&-1&1\\\\-1&5&1\\\\1&1&5\\end{pmatrix}$。",
     "$\\boldsymbol C$ 对称、特征值全正，故正定，且 $\\boldsymbol C^2=(a+3)\\boldsymbol E-\\boldsymbol A$。"
    ],
    "keyPoints": [
     "实对称矩阵正交对角化",
     "施密特正交化",
     "正定矩阵"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2021-22",
    "paperQuestionNumber": 22,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·数学期望与方差",
    "type": "analysis",
    "question": "在区间 $(0,2)$ 上随机取一点，将该区间分成两段，较短一段的长度记为 $X$，较长一段的长度记为 $Y$，令 $Z=\\dfrac YX$.\n\n（Ⅰ）求 $X$ 的概率密度；\n（Ⅱ）求 $Z$ 的概率密度；\n（Ⅲ）求 $E\\left(\\dfrac XY\\right)$.",
    "correctAnswer": "(Ⅰ) $f_X(x)=\\begin{cases}1,&0<x<1\\\\0,&\\text{其他}\\end{cases}$；(Ⅱ) $f_Z(z)=\\begin{cases}\\dfrac{2}{(z+1)^2},&z>1\\\\0,&z\\le1\\end{cases}$；(Ⅲ) $E\\left(\\dfrac XY\\right)=2\\ln2-1$",
    "explanation": "设取点 $U\\sim U(0,2)$，$X=\\min\\{U,2-U\\}$，$Y=2-X$。(Ⅰ) $0<x<1$ 时 $P\\{X\\le x\\}=P\\{U\\le x\\}+P\\{U\\ge2-x\\}=x$，故 $X\\sim U(0,1)$。(Ⅱ) $Z=\\frac{2-X}{X}=\\frac2X-1>1$；$z>1$ 时 $F_Z(z)=P\\left\\{X\\ge\\frac2{z+1}\\right\\}=1-\\frac2{z+1}$，求导得 $f_Z(z)=\\frac2{(z+1)^2}$。(Ⅲ) $E\\left(\\frac XY\\right)=\\int_0^1\\frac{x}{2-x}\\mathrm dx=\\int_0^1\\left(\\frac{2}{2-x}-1\\right)\\mathrm dx=2\\ln2-1$。",
    "steps": [
     "设 $U\\sim U(0,2)$，$X=\\min\\{U,2-U\\}$；$0<x<1$ 时 $F_X(x)=P\\{U\\le x\\}+P\\{U\\ge2-x\\}=\\frac x2+\\frac x2=x$，所以 $X\\sim U(0,1)$。",
     "$Y=2-X$，$Z=\\frac{2-X}{X}$，值域 $(1,+\\infty)$。",
     "$z>1$ 时 $F_Z(z)=P\\left\\{\\frac2X-1\\le z\\right\\}=P\\left\\{X\\ge\\frac2{z+1}\\right\\}=1-\\frac2{z+1}$，$f_Z(z)=\\frac{2}{(z+1)^2}$；$z\\le1$ 时 $f_Z=0$。",
     "$E\\left(\\frac XY\\right)=\\int_0^1\\frac{x}{2-x}\\mathrm dx=[-x-2\\ln(2-x)]_0^1=2\\ln2-1$。"
    ],
    "keyPoints": [
     "随机变量函数的分布",
     "均匀分布",
     "数学期望"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2020",
  "year": 2020,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2020 全国统考",
  "title": "2020 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2020 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/TsekaLuk/Kaoyan-Math1-Papers（papers/2020年考研数学(一)真题.md、solutions/2020年解析/2020年解析.md）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_by_topic/数学一/…/2020_Qxx.png 原卷逐题截图；kaoyan_math_images/数学一/answers.json 选择题答案）",
   "https://csgraduates.com/study_methods/math/math1/2020/（题面 + 正确答案 + 解析）"
  ],
  "questions": [
   {
    "id": "m1-2020-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·无穷小量的比较",
    "type": "choice",
    "question": "当 $x\\to 0^{+}$ 时，下列无穷小量中最高阶的是（　）",
    "options": [
     "A. $\\int_{0}^{x} (\\mathrm{e}^{t^2} - 1) \\, \\mathrm{d}t$",
     "B. $\\int_{0}^{x}\\ln (1 + \\sqrt{t^3})\\mathrm{d}t$",
     "C. $\\int_{0}^{\\sin x}\\sin t^{2}\\mathrm{d}t$",
     "D. $\\int_{0}^{1 - \\cos x}\\sqrt{\\sin^3t}\\mathrm{d}t$"
    ],
    "correctAnswer": "D",
    "explanation": "【解】 当 $x \\to 0^{+}$ 时， $\\int_{0}^{x} (\\mathrm{e}^{t^2} - 1) \\, \\mathrm{d}t \\sim \\int_{0}^{x} t^2 \\, \\mathrm{d}t = \\frac{1}{3} x^3$ ；\n\n$$\n\\begin{array}{l} \\int_ {0} ^ {x} \\ln (1 + \\sqrt {t ^ {3}}) \\mathrm {d} t \\sim \\int_ {0} ^ {x} t ^ {\\frac {3}{2}} \\mathrm {d} t = \\frac {2}{5} x ^ {\\frac {5}{2}}; \\\\ \\int_ {0} ^ {\\sin x} \\sin t ^ {2} \\mathrm {d} t \\sim \\int_ {0} ^ {x} t ^ {2} \\mathrm {d} t = \\frac {1}{3} x ^ {3}; \\\\ \\int_ {0} ^ {1 - \\cos x} \\sqrt {\\sin^ {3} t} \\mathrm {d} t \\sim \\int_ {0} ^ {\\frac {1}{2} x ^ {2}} t ^ {\\frac {3}{2}} \\mathrm {d} t = \\frac {\\sqrt {2}}{2 0} x ^ {5}, \\\\ \\end{array}\n$$\n\n应选(D).\n\n方法点评：确定变积分限型无穷小的阶数时，通常有如下方法：\n\n（1）洛必达法则，如：\n\n【例1】设 $f(x)$ 连续，且 $f(0) = 0, f'(0) = 4$ ，且 $\\int_{0}^{x} t f(x - t) \\mathrm{d}t \\sim k x^n (x \\to 0)$ ，求 $k, n$ .\n\n【解】 $\\int_0^x tf(x - t)\\mathrm{d}t\\stackrel {x - t = u}{=}\\int_x^0 (x - u)f(u)(-\\mathrm{d}u) = x\\int_0^x f(u)\\mathrm{d}u - \\int_0^x uf(u)\\mathrm{d}u,$\n\n由 $\\lim_{x\\to 0}\\frac{\\int_0^xf(x - t)\\mathrm{d}t}{x^n} = \\lim_{x\\to 0}\\frac{x\\int_0^xf(u)\\mathrm{d}u - \\int_0^xf(u)\\mathrm{d}u}{x^n} = \\lim_{x\\to 0}\\frac{\\int_0^xf(u)\\mathrm{d}u}{nx^{n - 1}} = \\lim_{x\\to 0}\\frac{f(x) - f(0)}{n(n - 1)x^{n - 2}}$\n\n得 $n - 2 = 1$ ，即 $n = 3$\n\n由 $\\lim_{x\\to 0}\\frac{\\int_{0}^{x}tf(x - t)\\mathrm{d}t}{x^3} = \\frac{1}{6}\\lim_{x\\to 0}\\frac{f(x) - f(0)}{x} = \\frac{1}{6} f'(0) = \\frac{2}{3}$ 得\n\n$$\n\\int_ {0} ^ {x} t f (x - t) \\mathrm {d} t \\sim {\\frac {2}{3}} x ^ {3}, \\text {故} k = {\\frac {2}{3}}, n = 3.\n$$\n\n（2）等价无穷小，即积分限及表达式用其等价无穷小代替，如：\n\n【例2】设 $\\alpha = \\int_{0}^{e^x -1}\\frac{\\sin t^2}{t}\\mathrm{d}t\\sim ax^b (x\\to 0)$ ，求 $a,b$\n\n【解】 由 $\\alpha = \\int_{0}^{\\mathrm{e}^{x^2} - 1}\\frac{\\sin t^2}{t}\\mathrm{d}t\\sim \\int_{0}^{x^2}\\frac{t^2}{t}\\mathrm{d}t = \\int_{0}^{x^2}t\\mathrm{d}t = \\frac{1}{2} x^4$ 得\n\n$$\na = \\frac {1}{2}, b = 4.\n$$",
    "keyPoints": [
     "函数、极限、连续",
     "无穷小量的比较"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的概念",
    "type": "choice",
    "question": "设函数 $f(x)$ 在区间 $(-1, 1)$ 内有定义，且 $\\lim_{x \\to 0} f(x) = 0$ ，则（ ）.",
    "options": [
     "A. 当 $\\lim_{x\\to 0}\\frac{f(x)}{\\sqrt{|x|}} = 0$ 时， $f(x)$ 在 $x = 0$ 处可导",
     "B. 当 $\\lim_{x\\to 0}\\frac{f(x)}{x^2} = 0$ 时， $f(x)$ 在 $x = 0$ 处可导",
     "C. 当 $f(x)$ 在 $x = 0$ 处可导时， $\\lim_{x\\to 0}\\frac{f(x)}{\\sqrt{|x|}} = 0$",
     "D. 当 $f(x)$ 在 $x = 0$ 处可导时， $\\lim_{x\\to 0}\\frac{f(x)}{x^2} = 0$"
    ],
    "correctAnswer": "C",
    "explanation": "方法一\n\n若 $f(x)$ 在 $x = 0$ 处可导，则 $f(x)$ 在 $x = 0$ 处连续，由 $\\lim_{x\\to 0}f(x) = 0$ 得 $f(0) = 0$\n\n因为 $\\lim_{x\\to 0}\\frac{f(x) - f(0)}{x - 0} = \\lim_{x\\to 0}\\frac{f(x)}{x}$ 存在，所以 $f(x)$ 为 $x$ 的同阶或高阶无穷小，故\n\n$\\lim_{x \\to 0} \\frac{f(x)}{\\sqrt{|x|}} = 0$ ，应选（C）.\n\n方法二\n\n取 $f(x) = |x|$ ，显然 $\\lim_{x\\to 0}\\frac{f(x)}{\\sqrt{|x|}} = 0$ ，但 $f(x)$ 在 $x = 0$ 处不可导，（A）不对；\n\n取 $f(x) = \\begin{cases} 2, & x = 0, \\\\ x^2, & x \\neq 0, \\end{cases}$ 显然 $f(x)$ 在 $(-1,1)$ 内有定义且 $\\lim_{x \\to 0} f(x) = 0$ ，显然 $\\lim_{x \\to 0} \\frac{f(x)}{x^2} = 0$ ，但 $f(x)$ 在 $x = 0$ 处不连续，从而 $f(x)$ 在 $x = 0$ 处不可导，(B) 不对；\n\n取 $f(x) = 2x$ ，显然 $f(x)$ 在 $x = 0$ 处可导，但 $\\lim_{x\\to 0}\\frac{f(x)}{x^2}$ 不存在，（D）不对，应选(C).",
    "keyPoints": [
     "一元函数微分学",
     "导数与微分的概念"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·全微分的概念与计算",
    "type": "choice",
    "question": "设函数 $f(x,y)$ 在点 $(0,0)$ 处可微，$f(0,0)=0$，$\\boldsymbol n=\\left.\\left(\\dfrac{\\partial f}{\\partial x},\\dfrac{\\partial f}{\\partial y},-1\\right)\\right|_{(0,0)}$，非零向量 $\\boldsymbol\\alpha$ 与 $\\boldsymbol n$ 垂直，则（　）",
    "options": [
     "A. $\\lim_{(x,y)\\to (0,0)}\\frac{|n\\cdot(x,y,f(x,y))|}{\\sqrt{x^2 + y^2}}$ 存在",
     "B. $\\lim_{(x,y)\\to (0,0)}\\frac{|n\\times(x,y,f(x,y))|}{\\sqrt{x^2 + y^2}}$ 存在",
     "C. $\\lim_{(x,y)\\to (0,0)}\\frac{|\\pmb{\\alpha}\\cdot(x,y,f(x,y))|}{\\sqrt{x^2 + y^2}}$ 存在",
     "D. $\\lim_{(x,y)\\to (0,0)}\\frac{|\\pmb{\\alpha}\\times(x,y,f(x,y))|}{\\sqrt{x^2 + y^2}}$ 存在"
    ],
    "correctAnswer": "A",
    "explanation": "【解】 因为 $f(x,y)$ 在 $(0,0)$ 处可微，\n\n所以 $\\Delta z = f(x,y) - f(0,0) = f(x,y) = \\frac{\\partial f}{\\partial x} x + \\frac{\\partial f}{\\partial y} y + o(\\sqrt{x^2 + y^2})$\n\n于是 $\\frac{\\partial f}{\\partial x}x + \\frac{\\partial f}{\\partial y}y - f(x,y) = o(\\sqrt{x^2 + y^2})$ ，即 $\\pmb{n} \\cdot (x,y,f(x,y)) = o(\\sqrt{x^2 + y^2})$\n\n故 $\\lim_{(x,y)\\to (0,0)}\\frac{|n\\bullet(x,y,f(x,y))|}{\\sqrt{x^2 + y^2}}$ 存在，应选(A).",
    "keyPoints": [
     "多元函数微分学",
     "全微分的概念与计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·求幂级数的收敛半径、收敛区间和收敛域",
    "type": "choice",
    "question": "设 $R$ 为幂级数 $\\sum_{n = 1}^{\\infty}a_nx^n$ 的收敛半径， $r$ 是实数，则（ ）.",
    "options": [
     "A. 当 $\\sum_{n = 1}^{\\infty}a_{2n}r^{2n}$ 发散时， $|r|\\geqslant R$",
     "B. 当 $\\sum_{n=1}^{\\infty} a_{2n} r^{2n}$ 收敛时, $|r| \\leqslant R$",
     "C. 当 $|r| \\geqslant R$ 时, $\\sum_{n=1}^{\\infty} a_{2n} r^{2n}$ 发散",
     "D. 当 $|r| \\leqslant R$ 时, $\\sum_{n=1}^{\\infty} a_{2n} r^{2n}$ 收敛"
    ],
    "correctAnswer": "A",
    "explanation": "【解】因为幂级数 $\\sum_{n=1}^{\\infty} a_n x^n$ 的收敛半径为 $R$ , 所以当 $|x| < R$ 时, 级数绝对收敛, 进而, 级数 $\\sum_{n=1}^{\\infty} a_{2n} r^{2n}$ 收敛, 所以, 当 $\\sum_{n=1}^{\\infty} a_{2n} r^{2n}$ 发散时, $|r| \\geqslant R$ , 应选(A).",
    "keyPoints": [
     "无穷级数",
     "求幂级数的收敛半径、收敛区间和收敛域"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的运算与变换",
    "type": "choice",
    "question": "若矩阵 $\\mathbf{A}$ 经过初等列变换化成 $\\pmb{B}$ ，则（ ）.",
    "options": [
     "A. 存在矩阵 $\\pmb{P}$ ，使得 $PA = B$",
     "B. 存在矩阵 $\\pmb{P}$ ，使得 $BP = A$",
     "C. 存在矩阵 $\\pmb{P}$ ，使得 $PB = A$",
     "D. 方程组 $AX = 0$ 与 $BX = 0$ 同解"
    ],
    "correctAnswer": "B",
    "explanation": "【解】矩阵 $\\mathbf{A}$ 经过初等列变换得到 $\\pmb{B}$ ，故存在初等矩阵 $P_{i}(i = 1,2\\dots ,t)$ 使\n\n$$\n\\boldsymbol {A} \\boldsymbol {P} _ {1} \\boldsymbol {P} _ {2} \\dots \\boldsymbol {P} _ {t} = \\boldsymbol {B},\n$$\n\n因 $P_{i}$ 均可逆，故有 $\\mathbf{A} = \\mathbf{B}_{t}^{-1}\\dots \\mathbf{P}_{2}^{-1}\\mathbf{P}_{1}^{-1}$ ，记 $\\pmb {P} = \\pmb {P}_t^{-1}\\dots \\pmb {P}_2^{-1}\\pmb {P}_1^{-1}$ ，故应选(B).\n\n方法点评：矩阵进行一次初等行变换或一次初等列变换等价于矩阵的左边乘以一个初等矩阵或右边乘以一个初等矩阵；矩阵进行若干次初等行变换等价于矩阵左乘可逆矩阵，矩阵进行若干次初等列变换等价于矩阵右乘可逆矩阵，故有如下结论：\n\n（1）设 $A, B$ 为同型矩阵，则 $A$ 经过有限次初等行变换化为 $B$ 等价于存在可逆矩阵 $M$ ，使得 $B = MA$ ；  \n（2）设 $A, B$ 为同型矩阵，则 $A$ 经过有限次初等列变换化为 $B$ 等价于存在可逆矩阵 $N$ ，使得 $B = AN$ ；  \n（3）设 $A, B$ 为同型矩阵，则 $A$ 经过有限次初等变换化为 $B$ 等价于存在可逆矩阵 $P, Q$ ，使得 $B = P A Q$ .",
    "keyPoints": [
     "矩阵",
     "矩阵的运算与变换"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2020-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量组之间的线性表示",
    "type": "choice",
    "question": "已知直线 $L_{1}:\\frac{x - a_{2}}{a_{1}} = \\frac{y - b_{2}}{b_{1}} = \\frac{z - c_{2}}{c_{1}}$ 与直线 $L_{2}:\\frac{x - a_{3}}{a_{2}} = \\frac{y - b_{3}}{b_{2}} = \\frac{z - c_{3}}{c_{2}}$ 相交于一点，记向量 $\\pmb{\\alpha}_{i} = \\begin{pmatrix} a_{i}\\\\ b_{i}\\\\ c_{i} \\end{pmatrix} ,i = 1,2,3$ ，则（ ）.",
    "options": [
     "A. $\\pmb{\\alpha}_{1}$ 可由 $\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}$ 线性表示",
     "B. $\\pmb{\\alpha}_{2}$ 可由 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{3}$ 线性表示",
     "C. $\\alpha_{3}$ 可由 $\\alpha_{1}, \\alpha_{2}$ 线性表示",
     "D. $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$ 线性无关"
    ],
    "correctAnswer": "C",
    "explanation": "把两直线写成参数式：$L_1$ 上的点为 $\\boldsymbol\\alpha_2+t\\boldsymbol\\alpha_1$（过点 $(a_2,b_2,c_2)$、方向 $\\boldsymbol\\alpha_1$），$L_2$ 上的点为 $\\boldsymbol\\alpha_3+s\\boldsymbol\\alpha_2$。两直线相交，存在 $t,s$ 使 $\\boldsymbol\\alpha_2+t\\boldsymbol\\alpha_1=\\boldsymbol\\alpha_3+s\\boldsymbol\\alpha_2$，即 $\\boldsymbol\\alpha_3=t\\boldsymbol\\alpha_1+(1-s)\\boldsymbol\\alpha_2$，所以 $\\boldsymbol\\alpha_3$ 可由 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 线性表示，选 C。（A、B 不一定成立；又因为 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 是两直线的方向向量且两直线相交而不重合，$\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 不共线。）",
    "keyPoints": [
     "向量",
     "向量组之间的线性表示"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2020-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率",
    "type": "choice",
    "question": "设 $A, B, C$ 为三个随机事件，且 $P(A) = P(B) = P(C) = \\frac{1}{4}, P(AB) = 0,$ $P(AC) = P(BC) = \\frac{1}{12}$ ，则 $A, B, C$ 中恰有一个事件发生的概率为（ ）.",
    "options": [
     "A. $\\frac{3}{4}$",
     "B. $\\frac{2}{3}$",
     "C. $\\frac{1}{2}$",
     "D. $\\frac{5}{12}$"
    ],
    "correctAnswer": "D",
    "explanation": "【解】 $P(A\\overline{B}\\overline{C}) = P(A\\cdot \\overline{B + C}) = P(A) - P(AB + AC)$\n\n$$\n= P (A) - P (A B) - P (A C) + P (A B C) = \\frac {1}{4} - \\frac {1}{1 2} = \\frac {1}{6},\n$$\n\n$$\n\\begin{array}{l} P (\\bar {A} B \\bar {C}) = P (B \\cdot \\bar {A + C}) = P (B) - P (A B + B C) \\\\ = P (B) - P (A B) - P (B C) + P (A B C) = \\frac {1}{4} - \\frac {1}{1 2} = \\frac {1}{6}, \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} P (\\bar {A} \\bar {B} C) = P (C \\cdot \\bar {A + B}) = P (C) - P (A C + B C) \\\\ = P (C) - P (A C) - P (B C) + P (A B C) = \\frac {1}{4} - \\frac {2}{1 2} = \\frac {1}{1 2}, \\\\ \\end{array}\n$$\n\n故所求概率为 $P(A\\overline{B}\\overline{C}) + P(\\overline{A} BC) + P(\\overline{ABC}) = \\frac{1}{6} +\\frac{1}{6} +\\frac{1}{12} = \\frac{5}{12}$ ，应选(D).",
    "keyPoints": [
     "随机事件和概率"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2020-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "大数定律和中心极限定理",
    "type": "choice",
    "question": "设 $X_{1}, X_{2}, \\dots, X_{100}$ 为来自总体 $X$ 的简单随机样本，其中 $P\\{X = 0\\} = P\\{X = 1\\} = \\frac{1}{2}, \\Phi(x)$ 表示标准正态分布函数，利用中心极限定理可得 $P\\{\\sum_{i=1}^{100} X_{i} \\leqslant 55\\}$ 的近似值为（ ）.",
    "options": [
     "A. $1-\\Phi(1)$",
     "B. $\\Phi(1)$",
     "C. $1-\\Phi(0.2)$",
     "D. $\\Phi(0.2)$"
    ],
    "correctAnswer": "B",
    "explanation": "【解】 $E(X) = \\frac{1}{2}, E(X^2) = \\frac{1}{2}$ ，则 $D(X) = E(X^2) - [E(X)]^2 = \\frac{1}{4}$ .\n\n由中心极限定理得 $\\sum_{i = 1}^{100}X_{i}$ 近似服从 $N(50,25)$\n\n从而 $\\frac{\\sum_{i=1}^{100} X_i - 50}{5}$ 近似服从 $N(0,1)$ ，故\n\n$$\nP \\left\\{\\sum_ {i = 1} ^ {1 0 0} X _ {i} \\leqslant 5 5 \\right\\} = P \\left\\{\\frac {\\sum_ {i = 1} ^ {1 0 0} X _ {i} - 5 0}{5} \\leqslant 1 \\right\\} \\approx \\Phi (1), \\text {应 选 (B)}.\n$$\n\n# 二、填空题",
    "keyPoints": [
     "大数定律和中心极限定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2020-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·函数极限的计算",
    "type": "blank",
    "question": "$\\lim_{x\\to 0}\\left[\\frac{1}{\\mathrm{e}^x - 1} -\\frac{1}{\\ln(1 + x)}\\right] = \\underline{\\quad}$",
    "correctAnswer": "-1",
    "explanation": "【解】 $\\lim_{x\\to 0}\\left[\\frac{1}{\\mathrm{e}^x - 1} -\\frac{1}{\\ln(1 + x)}\\right] = \\lim_{x\\to 0}\\frac{\\ln(1 + x) - \\mathrm{e}^x + 1}{x^2}$\n\n$$\n\\begin{array}{l} = \\lim  _ {x \\rightarrow 0} \\frac {\\frac {1}{1 + x} - e ^ {x}}{2 x} = \\frac {1}{2} \\lim  _ {x \\rightarrow 0} \\frac {1}{1 + x} \\cdot \\frac {1 - (x + 1) e ^ {x}}{x} = \\frac {1}{2} \\lim  _ {x \\rightarrow 0} \\frac {1 - (x + 1) e ^ {x}}{x} \\\\ = - \\frac {1}{2} \\lim  _ {x \\rightarrow 0} (x + 2) e ^ {x} = - 1. \\\\ \\end{array}\n$$",
    "keyPoints": [
     "函数、极限、连续",
     "函数极限的计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的计算",
    "type": "blank",
    "question": "设 $\\begin{cases}x=\\sqrt{t^2+1},\\\\ y=\\ln\\left(t+\\sqrt{t^2+1}\\right),\\end{cases}$ 则 $\\left.\\dfrac{\\mathrm d^2y}{\\mathrm dx^2}\\right|_{t=1}=$ ______.",
    "correctAnswer": "$-\\sqrt{2}$",
    "explanation": "【解】 $\\frac{\\mathrm{dy}}{\\mathrm{dx}} = \\frac{\\frac{1}{\\sqrt{t^2 + 1}}}{\\frac{t}{\\sqrt{t^2 + 1}}} = \\frac{1}{t},$\n\n$$\n\\frac {\\mathrm {d} ^ {2} y}{\\mathrm {d} x ^ {2}} = \\frac {\\mathrm {d} \\left(\\frac {1}{t}\\right) / \\mathrm {d} t}{\\mathrm {d} x / \\mathrm {d} t} = \\frac {- \\frac {1}{t ^ {2}}}{\\frac {t}{\\sqrt {t ^ {2} + 1}}} = - \\frac {\\sqrt {t ^ {2} + 1}}{t ^ {3}},\n$$\n\n故 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\bigg|_{t = 1} = -\\sqrt{2}.$",
    "keyPoints": [
     "一元函数微分学",
     "导数与微分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·常系数齐次线性微分方程",
    "type": "blank",
    "question": "设函数 $f(x)$ 满足 $f^{\\prime \\prime}(x) + af^{\\prime}(x) + f(x) = 0(a > 0)$ ，且 $f(0) = m, f^{\\prime}(0) = n$ ，则 $\\int_0^{+\\infty}f(x)\\mathrm{d}x = \\underline{\\quad}$",
    "correctAnswer": "$n + am$",
    "explanation": "【解】由 $f^{\\prime \\prime}(x) + af^{\\prime}(x) + f(x) = 0$ 得特征方程为\n\n$$\n\\lambda^ {2} + a \\lambda + 1 = 0,\n$$\n\n因为 $\\lambda_1 + \\lambda_2 = -a < 0, \\lambda_1\\lambda_2 = 1 > 0$ ，所以 $\\lambda_1 < 0, \\lambda_2 < 0$\n\n于是 $f(x) = C_{1}\\mathrm{e}^{\\lambda_{1}x} + C_{2}\\mathrm{e}^{\\lambda_{2}x},f^{\\prime}(x) = C_{1}\\lambda_{1}\\mathrm{e}^{\\lambda_{1}x} + C_{2}\\lambda_{2}\\mathrm{e}^{\\lambda_{2}x},$\n\n显然 $\\lim_{x\\to +\\infty}f(x) = \\lim_{x\\to +\\infty}f'(x) = 0,$\n\n故 $\\int_0^{+\\infty}f(x)\\mathrm{d}x = -\\int_0^{+\\infty}\\left[f^{\\prime \\prime}(x) + af^{\\prime}(x)\\right]\\mathrm{d}x = -f^{\\prime}(x)\\mid_{0}^{+\\infty} - af(x)\\mid_{0}^{+\\infty} = n + am.$",
    "keyPoints": [
     "常微分方程",
     "常系数齐次线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·偏导数的概念与计算",
    "type": "blank",
    "question": "设函数 $f(x,y) = \\int_0^{xy}\\mathrm{e}^{xt^2}\\mathrm{d}t$ ，则 $\\frac{\\partial^2f}{\\partial x\\partial y}\\bigg|_{(1,1)} = \\underline{\\quad}$",
    "correctAnswer": "4e",
    "explanation": "【解】 $f(x,y) = \\int_{0}^{xy}\\mathrm{e}^{xt^2}\\mathrm{d}t = \\frac{1}{\\sqrt{x}}\\int_{0}^{xy}\\mathrm{e}^{(\\sqrt{x} t)^2}\\mathrm{d}(\\sqrt{x} t) = \\frac{1}{\\sqrt{x}}\\int_{0}^{x^{\\frac{3}{2} y}}\\mathrm{e}^{t^2}\\mathrm{d}t,$\n\n$$\n\\frac {\\partial f}{\\partial x} = \\frac {3}{2} y \\mathrm {e} ^ {x ^ {3} y ^ {2}} - \\frac {\\int_ {0} ^ {x ^ {\\frac {3}{2}} y} \\mathrm {e} ^ {t ^ {2}} \\mathrm {d} t}{2 x ^ {\\frac {3}{2}}}, \\quad \\frac {\\partial^ {2} f}{\\partial x \\partial y} = \\frac {3}{2} \\mathrm {e} ^ {x ^ {3} y ^ {2}} + 3 x ^ {3} y ^ {2} \\mathrm {e} ^ {x ^ {3} y ^ {2}} - \\frac {1}{2} \\mathrm {e} ^ {x ^ {3} y ^ {2}},\n$$\n\n故 $\\left.\\frac{\\partial^2f}{\\partial x\\partial y}\\right|_{(1,1)} = 4\\mathrm{e}.$",
    "keyPoints": [
     "多元函数微分学",
     "偏导数的概念与计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "行列式",
    "type": "blank",
    "question": "行列式 $\\left| \\begin{array}{cccc}a & 0 & -1 & 1\\\\ 0 & a & 1 & -1\\\\ -1 & 1 & a & 0\\\\ 1 & -1 & 0 & a \\end{array} \\right| = \\underline{\\quad}$",
    "correctAnswer": "$a^4 - 4a^2$",
    "explanation": "【解】 $\\left| \\begin{array}{cccc}a & 0 & -1 & 1\\\\ 0 & a & 1 & -1\\\\ -1 & 1 & a & 0\\\\ 1 & -1 & 0 & a \\end{array} \\right| = -\\left| \\begin{array}{cccc}1 & 0 & -1 & a\\\\ -1 & a & 1 & 0\\\\ 0 & 1 & a & -1\\\\ a & -1 & 0 & 1 \\end{array} \\right| = -\\left| \\begin{array}{cccc}1 & 0 & -1 & a\\\\ 0 & a & 0 & a\\\\ 0 & 1 & a & -1\\\\ 0 & -1 & a & 1 - a^2 \\end{array} \\right|$\n\n$$\n\\begin{array}{l} = - \\left| \\begin{array}{c c c} a & 0 & a \\\\ 1 & a & - 1 \\\\ - 1 & a & 1 - a ^ {2} \\end{array} \\right| = - a \\left| \\begin{array}{c c c} 1 & 0 & 1 \\\\ 1 & a & - 1 \\\\ - 1 & a & 1 - a ^ {2} \\end{array} \\right| \\\\ = - a \\left| \\begin{array}{c c c} 1 & 0 & 1 \\\\ 0 & a & - 2 \\\\ 0 & a & 2 - a ^ {2} \\end{array} \\right| = - 4 a ^ {2} + a ^ {4}. \\\\ \\end{array}\n$$",
    "keyPoints": [
     "行列式"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2020-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·协方差与相关系数",
    "type": "blank",
    "question": "设 $X$ 服从区间 $\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$ 上的均匀分布，$Y=\\sin X$，则 $\\operatorname{Cov}(X,Y)=$ ______.",
    "correctAnswer": "$\\frac{2}{\\pi}$ ",
    "explanation": "【解】 $X$ 的概率密度为\n\n$$\nf (x) = \\left\\{ \\begin{array}{l l} \\frac {1}{\\pi}, & - \\frac {\\pi}{2} <   x <   \\frac {\\pi}{2}, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n$$\nE (X) = 0,\n$$\n\n$$\n\\begin{array}{l} E (X Y) = E (X \\sin X) = \\frac {1}{\\pi} \\int_ {- \\frac {\\pi}{2}} ^ {\\frac {\\pi}{2}} x \\sin x d x = - \\frac {2}{\\pi} \\int_ {0} ^ {\\frac {\\pi}{2}} x d (\\cos x) \\\\ = - \\frac {2}{\\pi} \\left(x \\cos x \\left| _ {0} ^ {\\frac {\\pi}{2}} - \\int_ {0} ^ {\\frac {\\pi}{2}} \\cos x d x \\right.\\right) = \\frac {2}{\\pi}, \\\\ \\end{array}\n$$\n\n故 $\\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = E(XY) = \\frac{2}{\\pi}$ .\n\n# 三、解答题",
    "keyPoints": [
     "随机变量的数字特征",
     "协方差与相关系数"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2020-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数的极值问题",
    "type": "analysis",
    "question": "求函数 $f(x,y) = x^{3} + 8y^{3} - xy$ 的极值.",
    "correctAnswer": "极小值 $f\\left(\\dfrac16,\\dfrac1{12}\\right)=-\\dfrac1{216}$（$(0,0)$ 不是极值点）",
    "explanation": "【解】 由 $\\left\\{ \\begin{array}{l}3x^{2} - y = 0,\\\\ 24y^{2} - x = 0 \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l}x = 0,\\\\ y = 0, \\end{array} \\right.$ $\\left\\{ \\begin{array}{l}x = \\frac{1}{6},\\\\ y = \\frac{1}{12}; \\end{array} \\right.$\n\n$$\n\\frac {\\partial^ {2} f}{\\partial x ^ {2}} = 6 x, \\quad \\frac {\\partial^ {2} f}{\\partial x \\partial y} = - 1, \\quad \\frac {\\partial^ {2} f}{\\partial y ^ {2}} = 4 8 y,\n$$\n\n当 $(x,y) = (0,0)$ 时， $A = 0,B = -1,C = 0$\n\n因为 $AC - B^2 < 0$ ，所以点 $(0,0)$ 不是函数 $f(x,y)$ 的极值点；\n\n当 $(x,y) = \\left(\\frac{1}{6},\\frac{1}{12}\\right)$ 时， $A = 1,B = -1,C = 4$\n\n因为 $AC - B^2 = 3 > 0$ 且 $A > 0$ ，所以点 $\\left(\\frac{1}{6},\\frac{1}{12}\\right)$ 为函数 $f(x,y)$ 的极小值点，极小值为\n\n$$\nf \\left(\\frac {1}{6}, \\frac {1}{1 2}\\right) = \\frac {1}{6 ^ {3}} + 8 \\times \\frac {1}{1 2 ^ {3}} - \\frac {1}{6} \\times \\frac {1}{1 2} = - \\frac {1}{2 1 6}.\n$$",
    "steps": [
     "由 $f_x=3x^2-y=0,\\ f_y=24y^2-x=0$ 得驻点 $(0,0)$ 与 $\\left(\\frac16,\\frac1{12}\\right)$。",
     "$A=f_{xx}=6x,\\ B=f_{xy}=-1,\\ C=f_{yy}=48y$。",
     "在 $(0,0)$：$AC-B^2=-1<0$，不是极值点。",
     "在 $\\left(\\frac16,\\frac1{12}\\right)$：$A=1,C=4$，$AC-B^2=3>0$ 且 $A>0$，取极小值 $f=\\frac1{216}+\\frac{8}{1728}-\\frac1{72}=-\\frac1{216}$。"
    ],
    "keyPoints": [
     "多元函数微分学",
     "多元函数的极值问题"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "analysis",
    "question": "计算曲线积分 $I = \\int_{L} \\frac{4x - y}{4x^2 + y^2} \\mathrm{d}x + \\frac{x + y}{4x^2 + y^2} \\mathrm{d}y$ ，其中 $L$ 是 $x^2 + y^2 = 2$ ，方向为逆时针方向。",
    "correctAnswer": "$I=\\pi$",
    "explanation": "【解】 $P(x,y) = \\frac{4x - y}{4x^2 + y^2},\\quad Q(x,y) = \\frac{x + y}{4x^2 + y^2},$\n\n$$\n\\begin{array}{l} \\frac {\\partial Q}{\\partial x} = \\frac {- 4 x ^ {2} + y ^ {2} - 8 x y}{(4 x ^ {2} + y ^ {2}) ^ {2}}, \\quad \\frac {\\partial P}{\\partial y} = \\frac {- 4 x ^ {2} + y ^ {2} - 8 x y}{(4 x ^ {2} + y ^ {2}) ^ {2}}, \\\\ \\frac {\\partial Q}{\\partial x} = \\frac {\\partial P}{\\partial y} ((x, y) \\neq (0, 0)). \\\\ \\end{array}\n$$\n\n取 $L_{0}:4x^{2} + y^{2} = r^{2}(r > 0,L_{0}$ 在 $L$ 内，逆时针)，且设 $L$ 与 $L_0^-$ 所围成的区域为 $D_{1},L_{0}$ 围成的区域为 $D_{2}$ ，\n\n由 $\\oint_{L + L_0^-}P\\mathrm{d}x + Q\\mathrm{d}y = \\iint_{D_1}0\\mathrm{d}x\\mathrm{d}y = 0$ 得\n\n$$\n\\begin{array}{l} I = \\int_ {L} \\frac {4 x - y}{4 x ^ {2} + y ^ {2}} d x + \\frac {x + y}{4 x ^ {2} + y ^ {2}} d y = \\oint_ {L _ {0}} \\frac {4 x - y}{4 x ^ {2} + y ^ {2}} d x + \\frac {x + y}{4 x ^ {2} + y ^ {2}} d y \\\\ = \\frac {1}{r ^ {2}} \\oint_ {L _ {0}} (4 x - y) d x + (x + y) d y = \\frac {2}{r ^ {2}} \\iint_ {D _ {2}} d x d y = \\frac {2}{r ^ {2}} \\times \\pi \\times r \\times \\frac {r}{2} = \\pi . \\\\ \\end{array}\n$$",
    "steps": [
     "$P=\\frac{4x-y}{4x^2+y^2},Q=\\frac{x+y}{4x^2+y^2}$，直接计算得 $(x,y)\\neq(0,0)$ 时 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}=\\frac{y^2-4x^2-8xy}{(4x^2+y^2)^2}$。",
     "原点是奇点，取 $L$ 内部的小椭圆 $L_0:4x^2+y^2=r^2$（逆时针），由格林公式 $I=\\oint_{L_0}P\\mathrm dx+Q\\mathrm dy$。",
     "在 $L_0$ 上分母为常数 $r^2$：$I=\\frac1{r^2}\\oint_{L_0}(4x-y)\\mathrm dx+(x+y)\\mathrm dy=\\frac1{r^2}\\iint_{4x^2+y^2\\le r^2}2\\,\\mathrm dx\\mathrm dy=\\frac{2}{r^2}\\cdot\\pi\\cdot\\frac r2\\cdot r=\\pi$。"
    ],
    "keyPoints": [
     "多元函数积分学",
     "第二类曲线积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数的和函数及幂级数展开式",
    "type": "analysis",
    "question": "设数列 $\\{a_{n}\\}$ 满足： $a_1 = 1,(n + 1)a_{n + 1} = \\left(n + \\frac{1}{2}\\right)a_n$ ，证明：当 $|x| < 1$ 时，幂级数 $\\sum_{n = 1}^{\\infty}a_{n}x^{n}$ 收敛，并求其和函数.",
    "correctAnswer": "收敛半径 $R=1$，和函数 $S(x)=\\dfrac{2}{\\sqrt{1-x}}-2,\\ |x|<1$",
    "explanation": "【解】由 $(n + 1)a_{n + 1} = \\left(n + \\frac{1}{2}\\right)a_n$ 得 $\\frac{a_{n + 1}}{a_n} = \\frac{n + \\frac{1}{2}}{n + 1},$\n\n从而 $\\lim_{n\\to \\infty}\\frac{a_{n + 1}}{a_n} = 1$ ，即幂级数 $\\sum_{n = 1}^{\\infty}a_{n}x^{n}$ 的收敛半径为 $R = 1$\n\n故当 $|x| < 1$ 时，幂级数 $\\sum_{n=1}^{\\infty} a_n x^n$ 收敛.\n\n令 $S(x) = \\sum_{n=1}^{\\infty} a_n x^n$ ，则\n\n$$\n\\begin{array}{l} S ^ {\\prime} (x) = 1 + \\sum_ {n = 1} ^ {\\infty} (n + 1) a _ {n + 1} x ^ {n} = 1 + \\sum_ {n = 1} ^ {\\infty} \\left(n + \\frac {1}{2}\\right) a _ {n} x ^ {n} \\\\ = 1 + x \\sum_ {n = 1} ^ {\\infty} n a _ {n} x ^ {n - 1} + \\frac {1}{2} \\sum_ {n = 1} ^ {\\infty} a _ {n} x ^ {n} = 1 + x S ^ {\\prime} (x) + \\frac {1}{2} S (x), \\\\ \\end{array}\n$$\n\n即 $S^{\\prime}(x) - \\frac{1}{2(1 - x)} S(x) = \\frac{1}{1 - x}$ ，解得\n\n$$\nS (x) = (- 2 \\sqrt {1 - x} + C) \\frac {1}{\\sqrt {1 - x}} = \\frac {C}{\\sqrt {1 - x}} - 2,\n$$\n\n由 $S(0) = 0$ 得 $C = 2$ ，故 $S(x) = \\frac{2}{\\sqrt{1 - x}} - 2.$",
    "steps": [
     "$\\frac{a_{n+1}}{a_n}=\\frac{n+\\frac12}{n+1}\\to1$，收敛半径 $R=1$，故 $|x|<1$ 时幂级数收敛。",
     "设 $S(x)=\\sum a_nx^n$，则 $S'(x)=1+\\sum_{n\\ge1}(n+1)a_{n+1}x^n=1+\\sum_{n\\ge1}\\left(n+\\frac12\\right)a_nx^n=1+xS'(x)+\\frac12S(x)$。",
     "即 $S'-\\frac{1}{2(1-x)}S=\\frac1{1-x}$，解得 $S(x)=\\frac{C}{\\sqrt{1-x}}-2$。",
     "由 $S(0)=0$ 得 $C=2$，$S(x)=\\frac2{\\sqrt{1-x}}-2$。"
    ],
    "keyPoints": [
     "无穷级数",
     "幂级数的和函数及幂级数展开式"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分",
    "type": "analysis",
    "question": "设 $\\Sigma$ 为曲面 $z = \\sqrt{x^2 + y^2}$ （ $1 \\leqslant x^2 + y^2 \\leqslant 4$ ）的下侧， $f(x)$ 是连续函数，计算\n\n$$\nI = \\iint_ {\\Sigma} [ x f (x y) + 2 x - y ] d y d z + [ y f (x y) + 2 y + x ] d z d x + [ z f (x y) + z ] d x d y.\n$$",
    "correctAnswer": "$I=\\dfrac{14\\pi}{3}$",
    "explanation": "【解】因为 $\\Sigma$ 的法向量为 $(x, y, -z)$ ，所以\n\n$$\n\\begin{array}{l} I = \\iint_ {\\Sigma} \\frac {1}{\\sqrt {2 (x ^ {2} + y ^ {2})}} \\left[ \\left(x ^ {2} + y ^ {2} - z ^ {2}\\right) f (x y) + 2 x ^ {2} + 2 y ^ {2} - z ^ {2} \\right] d S \\\\ = \\frac {\\sqrt {2}}{2} \\iint_ {\\Sigma} \\sqrt {x ^ {2} + y ^ {2}} d S. \\\\ \\end{array}\n$$\n\n记 $D = \\{(x,y)\\mid 1\\leqslant x^2 +y^2\\leqslant 4\\}$ ，又\n\n$$\n\\sqrt {\\left(\\frac {\\partial z}{\\partial x}\\right) ^ {2} + \\left(\\frac {\\partial z}{\\partial y}\\right) ^ {2} + 1} = \\sqrt {\\left(\\frac {x}{\\sqrt {x ^ {2} + y ^ {2}}}\\right) ^ {2} + \\left(\\frac {y}{\\sqrt {x ^ {2} + y ^ {2}}}\\right) ^ {2} + 1} = \\sqrt {2}.\n$$\n\n故\n\n$$\n\\begin{array}{l} I = \\iint_ {D} \\sqrt {x ^ {2} + y ^ {2}} d x d y \\\\ = \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {1} ^ {2} r ^ {2} \\mathrm {d} r \\\\ = \\frac {1 4}{3} \\pi . \\\\ \\end{array}\n$$",
    "steps": [
     "下侧法向量取 $(x,y,-z)$（单位化除以 $\\sqrt{2}z$，$z=\\sqrt{x^2+y^2}$），用合一投影把三项化成对面积的积分。",
     "被积式中含 $f(xy)$ 的部分为 $(x^2+y^2-z^2)f(xy)=0$，剩余 $2x^2+2y^2-z^2=z^2$，故 $I=\\iint_\\Sigma\\frac{z^2}{\\sqrt2 z}\\mathrm dS=\\frac{\\sqrt2}{2}\\iint_\\Sigma\\sqrt{x^2+y^2}\\,\\mathrm dS$。",
     "锥面上 $\\mathrm dS=\\sqrt2\\,\\mathrm dx\\mathrm dy$，$D:1\\le x^2+y^2\\le4$，$I=\\iint_D\\sqrt{x^2+y^2}\\,\\mathrm dx\\mathrm dy=\\int_0^{2\\pi}\\mathrm d\\theta\\int_1^2r^2\\mathrm dr=\\frac{14\\pi}3$。"
    ],
    "keyPoints": [
     "多元函数积分学",
     "第二类曲面积分"
    ],
    "difficulty": "困难",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·微分中值定理",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在区间 $[0,2]$ 上具有连续导数， $f(0) = f(2) = 0, M = \\max_{x\\in [0,2]}\\{|f(x)|\\}$ ，证明：\n\n（I）存在 $\\xi \\in (0,2)$ ，使得 $|f'(\\xi)| \\geqslant M$ ；  \n（Ⅱ）若对任意的 $x\\in (0,2),|f'(x)|\\leqslant M$ ，则 $M = 0$",
    "correctAnswer": "证明见解析",
    "explanation": "【证明】（I）令 $M = \\max_{x\\in [0,2]}\\left|f(x)\\right| = \\left|f(c)\\right|$ ，其中 $c\\in [0,2]$\n\n由拉格朗日中值定理，存在 $\\xi_1\\in (0,c),\\xi_2\\in (c,2)$ ，使得\n\n$$\n\\begin{array}{l} f (c) - f (0) = f ^ {\\prime} \\left(\\xi_ {1}\\right) c, \\\\ f (2) - f (c) = f ^ {\\prime} (\\xi_ {2}) (2 - c), \\\\ \\end{array}\n$$\n\n则 $\\left|f^{\\prime}(\\xi_{1})\\right|c = M,\\left|f^{\\prime}(\\xi_{2})\\right|(2 - c) = M,$\n\n当 $c\\in (0,1]$ 时，由 $\\left|f^{\\prime}(\\xi_{1})\\right|c = M$ 得 $\\left|f^{\\prime}(\\xi_1)\\right|\\geqslant M$ ，取 $\\xi = \\xi_{1}$\n\n当 $c \\in [1,2)$ 时， $2 - c \\in (0,1]$ ，由 $\\left|f'(\\xi_2)\\right|(2 - c) = M$ 得 $\\left|f'(\\xi_2)\\right| \\geqslant M$ ，取 $\\xi = \\xi_2$ 则存在 $\\xi \\in (0,2)$ ，使 $\\left|f'(\\xi)\\right| \\geqslant M$ .\n\n（Ⅱ）（反证法）不妨设 $M > 0$ ，则 $c\\in (0,2)$ ，当 $c\\neq 1$ 时，由拉格朗日中值定理，存在 $\\xi_1\\in (0,c),\\xi_2\\in (c,2)$ ，使得\n\n$$\n\\begin{array}{l} f (c) = f (c) - f (0) = f ^ {\\prime} (\\xi_ {1}) c \\text {, 其 中} 0 <   \\xi_ {1} <   c \\\\ - f (c) = f (2) - f (c) = f ^ {\\prime} \\left(\\xi_ {2}\\right) (2 - c), \\text {其 中} c <   \\xi_ {2} <   2, \\\\ \\end{array}\n$$\n\n则 $M = |f(c)| = |f'(\\xi_1)|c\\leqslant Mc,M = |f(c)| = |f'(\\xi_2)|(2 - c)\\leqslant M(2 - c)$ 皆成立，\n\n若 $0 < c < 1$ ，显然 $M = |f(c)| = |f'(\\xi_1)|c \\leqslant Mc$ 不对；\n\n若 $1 < c < 2$ ，显然 $M = |f(c)| = |f'(\\xi_2)|(2 - c) \\leqslant M(2 - c)$ 不对，\n\n即上述式子至少有一个不成立，矛盾，故 $M = 0$\n\n当 $c = 1$ 时，此时 $\\mid f(1)\\mid = M$ ，易知 $f^{\\prime}(1) = 0$\n\n若 $f(1) = M$ ，设 $G(x) = f(x) - Mx,0\\leqslant x\\leqslant 1,G^{\\prime}(x) = f^{\\prime}(x) - M\\leqslant 0,$\n\n从而 $G(x)$ 单调递减又 $G(0) = G(1) = 0$ ，从而 $G(x) = 0$ ，即 $f(x) = Mx, 0 \\leqslant x \\leqslant 1.$\n\n因此， $f^{\\prime}(1) = M$ ，从而 $M = 0$ ；同理，当 $f(1) = -M$ 时， $M = 0$ 综上， $M = 0$",
    "steps": [
     "取 $c\\in[0,2]$ 使 $|f(c)|=M$；若 $M=0$ 结论显然，设 $M>0$，则 $c\\in(0,2)$。",
     "(Ⅰ) 拉格朗日中值定理：$f(c)=f'(\\xi_1)c$，$-f(c)=f'(\\xi_2)(2-c)$。若 $c\\le1$ 取 $\\xi=\\xi_1$，得 $|f'(\\xi)|=M/c\\ge M$；若 $c\\ge1$ 取 $\\xi=\\xi_2$，同理 $|f'(\\xi)|\\ge M$。",
     "(Ⅱ) 设 $M>0$。若 $c\\ne1$，由上式总有某个 $|f'(\\xi_i)|>M$，与 $|f'|\\le M$ 矛盾；故 $c=1$。",
     "$c=1$ 时不妨设 $f(1)=M$。令 $g(x)=Mx-f(x)$，则 $g(0)=g(1)=0$ 且 $g'=M-f'\\ge0$，$g$ 单调不减故 $g\\equiv0$，即 $[0,1]$ 上 $f'(x)=M$；同理令 $h(x)=M(2-x)-f(x)$ 得 $[1,2]$ 上 $f'(x)=-M$。这与 $f'$ 在 $x=1$ 处连续矛盾，故 $M=0$。"
    ],
    "keyPoints": [
     "一元函数微分学",
     "微分中值定理"
    ],
    "difficulty": "困难",
    "tags": [
     "2020真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2020-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "analysis",
    "question": "设二次型 $f(x_{1},x_{2}) = x_{1}^{2} - 4x_{1}x_{2} + 4x_{2}^{2}$ 经正交变换 $\\begin{pmatrix}x_1\\\\ x_2\\end{pmatrix}=\\mathbf{Q}\\begin{pmatrix}y_1\\\\ y_2\\end{pmatrix}$ 化为二次型 $g(y_{1},y_{2}) = ay_{1}^{2} + 4y_{1}y_{2} + by_{2}^{2}$ ，其中 $a\\geqslant b$\n\n（I）求 $a, b$ 的值；  \n（Ⅱ）求正交矩阵 $Q$",
    "correctAnswer": "(Ⅰ) $a=4,b=1$；(Ⅱ) $\\boldsymbol Q=\\dfrac15\\begin{pmatrix}4&-3\\\\-3&-4\\end{pmatrix}$（答案不唯一）",
    "explanation": "(Ⅰ) $f=\\boldsymbol x^{\\mathrm T}\\boldsymbol A\\boldsymbol x$，$\\boldsymbol A=\\begin{pmatrix}1&-2\\\\-2&4\\end{pmatrix}$；$g=\\boldsymbol y^{\\mathrm T}\\boldsymbol B\\boldsymbol y$，$\\boldsymbol B=\\begin{pmatrix}a&2\\\\2&b\\end{pmatrix}$。正交变换下 $\\boldsymbol B=\\boldsymbol Q^{\\mathrm T}\\boldsymbol A\\boldsymbol Q$ 与 $\\boldsymbol A$ 相似，故 $a+b=\\operatorname{tr}\\boldsymbol A=5$，$ab-4=|\\boldsymbol A|=0$，结合 $a\\ge b$ 得 $a=4,b=1$。\n\n(Ⅱ) $\\boldsymbol A$ 的特征值为 $0,5$：属于 $0$ 的单位特征向量 $\\frac1{\\sqrt5}(2,1)^{\\mathrm T}$，属于 $5$ 的 $\\frac1{\\sqrt5}(-1,2)^{\\mathrm T}$，令 $\\boldsymbol Q_1=\\frac1{\\sqrt5}\\begin{pmatrix}2&-1\\\\1&2\\end{pmatrix}$，则 $\\boldsymbol Q_1^{\\mathrm T}\\boldsymbol A\\boldsymbol Q_1=\\operatorname{diag}(0,5)$。$\\boldsymbol B=\\begin{pmatrix}4&2\\\\2&1\\end{pmatrix}$ 的特征值也是 $0,5$：属于 $0$ 的 $\\frac1{\\sqrt5}(1,-2)^{\\mathrm T}$，属于 $5$ 的 $\\frac1{\\sqrt5}(2,1)^{\\mathrm T}$，令 $\\boldsymbol Q_2=\\frac1{\\sqrt5}\\begin{pmatrix}1&2\\\\-2&1\\end{pmatrix}$，则 $\\boldsymbol Q_2^{\\mathrm T}\\boldsymbol B\\boldsymbol Q_2=\\operatorname{diag}(0,5)$。于是 $\\boldsymbol B=\\boldsymbol Q_2\\boldsymbol Q_1^{\\mathrm T}\\boldsymbol A\\boldsymbol Q_1\\boldsymbol Q_2^{\\mathrm T}$，取 $\\boldsymbol Q=\\boldsymbol Q_1\\boldsymbol Q_2^{\\mathrm T}=\\frac15\\begin{pmatrix}4&-3\\\\-3&-4\\end{pmatrix}$，它是正交矩阵且 $\\boldsymbol Q^{\\mathrm T}\\boldsymbol A\\boldsymbol Q=\\boldsymbol B$（已用 sympy 验算）。",
    "steps": [
     "写出 $\\boldsymbol A=\\begin{pmatrix}1&-2\\\\-2&4\\end{pmatrix},\\ \\boldsymbol B=\\begin{pmatrix}a&2\\\\2&b\\end{pmatrix}$，二者相似。",
     "由迹与行列式：$a+b=5,\\ ab=4$，又 $a\\ge b$，得 $a=4,b=1$。",
     "分别把 $\\boldsymbol A,\\boldsymbol B$ 正交对角化为 $\\operatorname{diag}(0,5)$：$\\boldsymbol Q_1^{\\mathrm T}\\boldsymbol A\\boldsymbol Q_1=\\boldsymbol Q_2^{\\mathrm T}\\boldsymbol B\\boldsymbol Q_2$。",
     "取 $\\boldsymbol Q=\\boldsymbol Q_1\\boldsymbol Q_2^{\\mathrm T}=\\frac15\\begin{pmatrix}4&-3\\\\-3&-4\\end{pmatrix}$。"
    ],
    "keyPoints": [
     "二次型"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2020-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的特征值与特征向量·矩阵的相似与相似对角化",
    "type": "analysis",
    "question": "设 $A$ 为2阶矩阵， $P = (\\alpha ,A\\alpha)$ ，其中 $\\pmb{\\alpha}$ 是非零向量且不是 $A$ 的特征向量\n\n（I）证明 $P$ 为可逆矩阵；  \n（Ⅱ）若 $A^2\\alpha + A\\alpha - 6\\alpha = 0$ ，求 $P^{-1}AP$ ，并判断 $A$ 是否相似于对角矩阵.",
    "correctAnswer": "(Ⅰ) 证明见解析；(Ⅱ) $\\boldsymbol P^{-1}\\boldsymbol A\\boldsymbol P=\\begin{pmatrix}0&6\\\\1&-1\\end{pmatrix}$，$\\boldsymbol A$ 相似于对角矩阵",
    "explanation": "【解】（I）方法一\n\n（反证法）设 $P$ 不可逆，则 $\\alpha, A\\alpha$ 线性相关，即 $\\alpha, A\\alpha$ 成比例，\n\n于是 $\\alpha = kA\\alpha$ 或 $A\\alpha = l\\alpha$\n\n因为 $\\alpha$ 不是 $A$ 的特征向量，所以 $A\\alpha = l\\alpha$ 不可能；\n\n若 $\\alpha = kA\\alpha$ ，因为 $\\pmb{\\alpha}$ 为非零向量，所以 $k\\neq 0$ ，于是 $A\\alpha = \\frac{1}{k}\\alpha$ ，矛盾，\n\n故 $\\alpha, A\\alpha$ 线性无关，即 $P$ 可逆\n\n方法二\n\n（反证法）设 $P$ 不可逆，即 $\\alpha, A\\alpha$ 线性相关，则存在不全为零的常数 $k_{1}, k_{2}$ ，使得\n\n$$\nk _ {1} \\boldsymbol {\\alpha} + k _ {2} \\boldsymbol {A} \\boldsymbol {\\alpha} = \\mathbf {0},\n$$\n\n显然 $k_{2} \\neq 0$ ，因为若 $k_{2} = 0$ ，则 $k_{1}\\pmb{\\alpha} = \\mathbf{0}$ ，由 $\\pmb{\\alpha} \\neq \\mathbf{0}$ 得 $k_{1} = 0$ ，矛盾，故 $k_{2} \\neq 0$\n\n由 $k_{1}\\pmb {\\alpha} + k_{2}\\pmb {A}\\pmb {\\alpha} = \\pmb{0}$ 得 $A\\pmb {\\alpha} = -\\frac{k_1}{k_2}\\pmb {\\alpha}$ ，矛盾，故 $\\pmb{P}$ 可逆.\n\n（Ⅱ）由 $\\mathbf{A}\\mathbf{P} = \\mathbf{A}(\\pmb{\\alpha},\\mathbf{A}\\pmb{\\alpha}) = (\\mathbf{A}\\pmb{\\alpha},\\mathbf{A}^2\\pmb{\\alpha}) = (\\mathbf{A}\\pmb{\\alpha},6\\pmb{\\alpha} - \\mathbf{A}\\pmb{\\alpha}) = \\mathbf{P}\\left( \\begin{array}{cc}0 & 6\\\\ 1 & -1 \\end{array} \\right)$ 得\n\n$$\n\\boldsymbol {P} ^ {- 1} \\boldsymbol {A} \\boldsymbol {P} = \\left( \\begin{array}{c c} 0 & 6 \\\\ 1 & - 1 \\end{array} \\right).\n$$\n\n设 $\\mathbf{B} = \\begin{pmatrix} 0 & 6 \\\\ 1 & -1 \\end{pmatrix}$ , 则 $\\mathbf{A} \\sim \\mathbf{B}$ .\n\n由 $|\\lambda \\pmb {E} - \\pmb {B}| = \\left| \\begin{array}{cc}\\lambda & -6\\\\ -1 & 1 + \\lambda \\end{array} \\right| = (\\lambda +3)(\\lambda -2) = 0.$\n\n得 $\\lambda_{1} = -3, \\lambda_{2} = 2$ ，因为 $\\lambda_{1} \\neq \\lambda_{2}$ ，所以 $\\pmb{B}$ 可以相似对角化，则 $\\mathbf{A}$ 也可以相似对角化.",
    "steps": [
     "(Ⅰ) 若 $\\boldsymbol P$ 不可逆，则 $\\boldsymbol\\alpha,\\boldsymbol A\\boldsymbol\\alpha$ 线性相关；因 $\\boldsymbol\\alpha\\ne\\boldsymbol0$，得 $\\boldsymbol A\\boldsymbol\\alpha=k\\boldsymbol\\alpha$，与 $\\boldsymbol\\alpha$ 不是特征向量矛盾。",
     "(Ⅱ) $\\boldsymbol A\\boldsymbol P=(\\boldsymbol A\\boldsymbol\\alpha,\\boldsymbol A^2\\boldsymbol\\alpha)=(\\boldsymbol A\\boldsymbol\\alpha,6\\boldsymbol\\alpha-\\boldsymbol A\\boldsymbol\\alpha)=\\boldsymbol P\\begin{pmatrix}0&6\\\\1&-1\\end{pmatrix}$。",
     "故 $\\boldsymbol P^{-1}\\boldsymbol A\\boldsymbol P=\\boldsymbol B=\\begin{pmatrix}0&6\\\\1&-1\\end{pmatrix}$，$|\\lambda\\boldsymbol E-\\boldsymbol B|=(\\lambda+3)(\\lambda-2)$。",
     "$\\boldsymbol B$（从而 $\\boldsymbol A$）有两个不同特征值 $2,-3$，可相似对角化。"
    ],
    "keyPoints": [
     "矩阵的特征值与特征向量",
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "困难",
    "tags": [
     "2020真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2020-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量及其分布·二维随机变量及其分布",
    "type": "analysis",
    "question": "设随机变量 $X_{1},X_{2},X_{3}$ 相互独立，其中 $X_{1}$ 与 $X_{2}$ 均服从标准正态分布，$X_{3}$ 的概率分布为 $P\\{X_{3}=0\\}=P\\{X_{3}=1\\}=\\frac{1}{2}$，$Y=X_{3}X_{1}+(1-X_{3})X_{2}$.\n\n（Ⅰ）求二维随机变量 $(X_{1},Y)$ 的分布函数，结果用标准正态分布函数 $\\Phi(x)$ 表示；\n（Ⅱ）证明随机变量 $Y$ 服从标准正态分布.",
    "correctAnswer": "(Ⅰ) $F(x,y)=\\begin{cases}\\frac12\\Phi(x)\\Phi(y)+\\frac12\\Phi(x),&x<y\\\\ \\frac12\\Phi(x)\\Phi(y)+\\frac12\\Phi(y),&x\\ge y\\end{cases}$；(Ⅱ) $F_Y(y)=\\Phi(y)$，$Y\\sim N(0,1)$",
    "explanation": "【解】（I）二维随机变量 $(X_{1}, Y)$ 的分布函数为\n\n$$\n\\begin{array}{l} F (x, y) = P \\left\\{X _ {1} \\leqslant x, Y \\leqslant y \\right\\} \\\\ = \\frac {1}{2} P \\left\\{X _ {1} \\leqslant x, Y \\leqslant y \\mid X _ {3} = 0 \\right\\} + \\frac {1}{2} P \\left\\{X _ {1} \\leqslant x, Y \\leqslant y \\mid X _ {3} = 1 \\right\\} \\\\ = \\frac {1}{2} P \\left\\{X _ {1} \\leqslant x, X _ {2} \\leqslant y \\right\\} + \\frac {1}{2} P \\left\\{X _ {1} \\leqslant x, X _ {1} \\leqslant y \\right\\} \\\\ = \\frac {1}{2} P \\left\\{X _ {1} \\leqslant x \\right\\} P \\left\\{X _ {2} \\leqslant y \\right\\} + \\frac {1}{2} P \\left\\{X _ {1} \\leqslant x, X _ {1} \\leqslant y \\right\\}, \\\\ \\end{array}\n$$\n\n当 $x < y$ 时，\n\n$$\nF (x, y) = \\frac {1}{2} \\Phi (x) \\Phi (y) + \\frac {1}{2} \\Phi (x);\n$$\n\n当 $x \\geqslant y$ 时，同理可得\n\n$$\nF (x, y) = \\frac {1}{2} \\Phi (x) \\Phi (y) + \\frac {1}{2} \\Phi (y),\n$$\n\n即 $F(x,y) = \\left\\{ \\begin{array}{ll} \\frac{1}{2}\\Phi (x)\\Phi (y) + \\frac{1}{2}\\Phi (x), & x < y,\\\\  \\frac{1}{2}\\Phi (x)\\Phi (y) + \\frac{1}{2}\\Phi (y), & x\\geqslant y. \\end{array} \\right.$\n\n（Ⅱ）Y的分布函数为\n\n$$\n\\begin{array}{l} F _ {Y} (y) = P \\left\\{Y \\leqslant y \\right\\} = \\frac {1}{2} P \\left\\{Y \\leqslant y \\mid X _ {3} = 0 \\right\\} + \\frac {1}{2} P \\left\\{Y \\leqslant y \\mid X _ {3} = 1 \\right\\} \\\\ = \\frac {1}{2} P \\left\\{X _ {2} \\leqslant y \\right\\} + \\frac {1}{2} P \\left\\{X _ {1} \\leqslant y \\right\\} = \\frac {1}{2} \\Phi (y) + \\frac {1}{2} \\Phi (y) = \\Phi (y), \\\\ \\end{array}\n$$\n\n则 $Y\\sim N(0,1)$",
    "steps": [
     "对 $X_3$ 用全概率公式：$F(x,y)=\\frac12P\\{X_1\\le x,X_2\\le y\\}+\\frac12P\\{X_1\\le x,X_1\\le y\\}$。",
     "由独立性第一项为 $\\Phi(x)\\Phi(y)$；第二项为 $\\Phi(\\min\\{x,y\\})$。",
     "分 $x<y$、$x\\ge y$ 写出 $F(x,y)$。",
     "(Ⅱ) $F_Y(y)=\\frac12P\\{X_2\\le y\\}+\\frac12P\\{X_1\\le y\\}=\\Phi(y)$，故 $Y\\sim N(0,1)$。"
    ],
    "keyPoints": [
     "多维随机变量及其分布",
     "二维随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2020-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·矩估计和最大似然估计",
    "type": "analysis",
    "question": "设某元件的使用寿命 $T$ 的分布函数为\n\n$$\nF (t) = \\left\\{ \\begin{array}{l l} 1 - \\mathrm {e} ^ {- \\left(\\frac {t}{\\theta}\\right) ^ {m}}, t \\geqslant 0, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n其中 $\\theta ,m$ 为参数且大于零\n\n（I）求概率 $P\\{T > t\\}$ 与 $P\\{T > s + t \\mid T > s\\}$ ，其中 $s > 0, t > 0$ ；  \n（Ⅱ）任取 $n$ 个这种元件做寿命试验，测得它们的寿命分别为 $t_1, t_2, \\dots, t_n$ ，若 $m$ 已知，求 $\\theta$ 的最大似然估计值 $\\hat{\\theta}$",
    "correctAnswer": "(Ⅰ) $P\\{T>t\\}=\\mathrm e^{-(t/\\theta)^m}$，$P\\{T>s+t\\mid T>s\\}=\\mathrm e^{\\frac{s^m-(s+t)^m}{\\theta^m}}$；(Ⅱ) $\\hat\\theta=\\left(\\dfrac1n\\sum\\limits_{i=1}^nt_i^m\\right)^{1/m}$",
    "explanation": "【解】（I） $P\\{T > t\\} = 1 - P\\{T \\leqslant t\\} = 1 - F(t) = \\mathrm{e}^{-\\left(\\frac{t}{\\theta}\\right)^m}$ ;\n\n$$\n\\begin{array}{l} P \\{T > s + t \\mid T > s \\} = \\frac {P \\{T > s , T > s + t \\}}{P \\{T > s \\}} = \\frac {P \\{T > s + t \\}}{P \\{T > s \\}} \\\\ = \\frac {1 - P \\{T \\leqslant s + t \\}}{1 - P \\{T \\leqslant s \\}} = \\frac {\\mathrm {e} ^ {- \\left(\\frac {s + t}{\\theta}\\right) ^ {m}}}{\\mathrm {e} ^ {- \\left(\\frac {s}{\\theta}\\right) ^ {m}}} = \\mathrm {e} ^ {\\left(\\frac {s}{\\theta}\\right) ^ {m} - \\left(\\frac {s + t}{\\theta}\\right) ^ {m}}. \\\\ \\end{array}\n$$\n\n（Ⅱ） $T$ 的概率密度为\n\n$L(\\theta) = f(t_{1})f(t_{2})\\dots f(t_{n}) = m^{n}\\theta^{-mn}(t_{1}t_{2}\\dots t_{n})^{m - 1}\\mathrm{e}^{-\\theta^{-m}\\sum_{i = 1}^{n}t_{i}^{m}}$ ，其中 $t_1 > 0,t_2 > 0,\\dots ,t_n > 0$\n\n$$\n\\ln L (\\theta) = n \\ln m - m n \\ln \\theta + (m - 1) \\sum_ {i = 1} ^ {n} \\ln t _ {i} - \\theta^ {- m} \\sum_ {i = 1} ^ {n} t _ {i} ^ {m},\n$$\n\n令 $\\frac{\\mathrm{d}}{\\mathrm{d}\\theta}\\ln L(\\theta) = -\\frac{mn}{\\theta} +m\\theta^{-(m + 1)}\\sum_{i = 1}^{n}t_i^m = 0$ 得\n\n故 $\\theta$ 的最大似然估计值为 $\\hat{\\theta} = \\sqrt[m]{\\frac{1}{n}\\sum_{i=1}^{n}t_i^m}$ .\n\n$$\n\\begin{array}{l} F _ {Y} (y) = P \\left\\{Y \\leqslant y \\right\\} = \\frac {1}{2} P \\left\\{Y \\leqslant y \\mid X _ {3} = 0 \\right\\} + \\frac {1}{2} P \\left\\{Y \\leqslant y \\mid X _ {3} = 1 \\right\\} \\\\ = \\frac {1}{2} P \\left\\{X _ {2} \\leqslant y \\right\\} + \\frac {1}{2} P \\left\\{X _ {1} \\leqslant y \\right\\} = \\frac {1}{2} \\Phi (y) + \\frac {1}{2} \\Phi (y) = \\Phi (y), \\\\ P \\{T > s + t \\mid T > s \\} = \\frac {P \\{T > s , T > s + t \\}}{P \\{T > s \\}} = \\frac {P \\{T > s + t \\}}{P \\{T > s \\}} \\\\ = \\frac {1 - P \\{T \\leqslant s + t \\}}{1 - P \\{T \\leqslant s \\}} = \\frac {\\mathrm {e} ^ {- \\left(\\frac {s + t}{\\theta}\\right) ^ {m}}}{\\mathrm {e} ^ {- \\left(\\frac {s}{\\theta}\\right) ^ {m}}} = \\mathrm {e} ^ {\\left(\\frac {s}{\\theta}\\right) ^ {m} - \\left(\\frac {s + t}{\\theta}\\right) ^ {m}}. \\\\ f (t) = F ^ {\\prime} (t) = \\left\\{ \\begin{array}{l l} \\frac {m t ^ {m - 1}}{\\theta^ {m}} \\mathrm {e} ^ {- \\left(\\frac {t}{\\theta}\\right) ^ {m}}, t > 0, \\\\ 0, & \\text {其 他}. \\end{array} \\right. \\\\ \\hat {\\theta} ^ {m} = \\frac {1}{n} \\sum_ {i = 1} ^ {n} t _ {i} ^ {m}, \\\\ \\end{array}\n$$",
    "steps": [
     "$P\\{T>t\\}=1-F(t)=\\mathrm e^{-(t/\\theta)^m}$。",
     "$P\\{T>s+t\\mid T>s\\}=\\frac{P\\{T>s+t\\}}{P\\{T>s\\}}=\\mathrm e^{-\\frac{(s+t)^m-s^m}{\\theta^m}}$。",
     "密度 $f(t)=\\frac{m t^{m-1}}{\\theta^m}\\mathrm e^{-(t/\\theta)^m}\\ (t>0)$，对数似然 $\\ln L=n\\ln m+(m-1)\\sum\\ln t_i-nm\\ln\\theta-\\theta^{-m}\\sum t_i^m$。",
     "$\\frac{\\mathrm d\\ln L}{\\mathrm d\\theta}=-\\frac{nm}{\\theta}+\\frac{m}{\\theta^{m+1}}\\sum t_i^m=0$，得 $\\hat\\theta=\\left(\\frac1n\\sum t_i^m\\right)^{1/m}$。"
    ],
    "keyPoints": [
     "参数估计与假设检验",
     "矩估计和最大似然估计"
    ],
    "difficulty": "困难",
    "tags": [
     "2020真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2019",
  "year": 2019,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2019 全国统考",
  "title": "2019 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2019 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/TsekaLuk/Kaoyan-Math1-Papers（papers/2019年考研数学(一)真题.md、solutions/2019年解析/2019年解析.md）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_by_topic/数学一/…/2019_Qxx.png 原卷逐题截图；kaoyan_math_images/数学一/answers.json 选择题答案）",
   "https://csgraduates.com/study_methods/math/math1/2019/（题面 + 正确答案 + 解析）"
  ],
  "questions": [
   {
    "id": "m1-2019-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·确定极限中的参数",
    "type": "choice",
    "question": "当 $x \\to 0$ 时, 若 $x - \\tan x$ 与 $x^k$ 是同阶无穷小, 则 $k = (\\quad)$",
    "options": [
     "A. 1.",
     "B. 2.",
     "C. 3.",
     "D. 4."
    ],
    "correctAnswer": "C",
    "explanation": "【解】 方法一\n\n由 $\\lim_{x\\to 0}\\frac{x - \\tan x}{x^3} = \\lim_{x\\to 0}\\frac{1 - \\sec^2x}{3x^2} = -\\frac{1}{3}$ 得\n\n$x - \\tan x\\sim -\\frac{1}{3} x^3$ ，故 $x - \\tan x$ 为3阶无穷小，即 $k = 3$ ，应选(C).\n\n方法二\n\n由 $\\tan x = x + \\frac{1}{3} x^3 + o(x^3)$ 得 $x - \\tan x \\sim -\\frac{1}{3} x^3 (x \\to 0)$ ,\n\n故 $k = 3$ ，应选（C）.",
    "keyPoints": [
     "函数、极限、连续",
     "确定极限中的参数"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·函数的单调性、极值与最值",
    "type": "choice",
    "question": "设函数 $f(x)=\\begin{cases} x|x|, & x\\leqslant 0,\\\\ x\\ln x, & x>0,\\end{cases}$ 则 $x=0$ 是 $f(x)$ 的（　）",
    "options": [
     "A. 可导点, 极值点.",
     "B. 不可导点, 极值点.",
     "C. 可导点, 非极值点.",
     "D. 不可导点, 非极值点."
    ],
    "correctAnswer": "B",
    "explanation": "【解】 由 $\\lim_{x\\to 0^{-}}\\frac{f(x) - f(0)}{x - 0} = \\lim_{x\\to 0^{-}}|x| = 0$ 得 $f_{-}^{\\prime}(0) = 0$\n\n由 $\\lim_{x\\to 0^{+}}\\frac{f(x) - f(0)}{x - 0} = \\lim_{x\\to 0^{+}}\\ln x = -\\infty$ 得 $f_{+}^{\\prime}(0)$ 不存在，\n\n故 $x = 0$ 为 $f(x)$ 的不可导点；\n\n当 $x < 0$ 时， $f(x) < 0 = f(0)$ ，当 $0 < x < 1, f(x) < 0 = f(0)$\n\n故 $x = 0$ 为 $f(x)$ 的极大值点，应选（B）.",
    "keyPoints": [
     "一元函数微分学",
     "函数的单调性、极值与最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·常数项级数敛散性的判定",
    "type": "choice",
    "question": "设 $\\{u_{n}\\}$ 是单调增加的有界数列, 则下列级数中收敛的是 ( )",
    "options": [
     "A. $\\sum_{n=1}^{\\infty} \\frac{u_n}{n}$",
     "B. $\\sum_{n=1}^{\\infty}(-1)^{n}\\frac{1}{u_{n}}$",
     "C. $\\sum_{n=1}^{\\infty}\\left(1-\\frac{u_{n}}{u_{n+1}}\\right)$",
     "D. $\\sum_{n=1}^{\\infty}\\left(u_{n+1}^{2}-u_{n}^{2}\\right)$"
    ],
    "correctAnswer": "D",
    "explanation": "【解】 因为 $\\{u_{n}\\}$ 单调增加有界，所以 $\\{u_{n}\\}$ 极限存在.\n\n设 $\\lim_{n\\to \\infty}u_n = A$ ，因为 $\\sum_{k = 1}^{n}(u_{k + 1}^2 -u_k^2) = u_{n + 1}^2 -u_1^2.$\n\n所以 $\\lim_{n\\to \\infty}\\sum_{k = 1}^{n}(u_{k + 1}^2 -u_k^2) = \\lim_{n\\to \\infty}(u_{n + 1}^2 -u_1^2) = A^2 -u_1^2$ ，应选(D).",
    "keyPoints": [
     "无穷级数",
     "常数项级数敛散性的判定"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "choice",
    "question": "设函数 $Q(x, y) = \\frac{x}{y^2}$ . 如果对上半平面 $(y > 0)$ 内的任意有向光滑封闭曲线 $C$ 都有 $\\oint_{C} P(x, y) \\mathrm{d}x + Q(x, y) \\mathrm{d}y = 0$ , 那么函数 $P(x, y)$ 可取为（）",
    "options": [
     "A. $y - \\frac{x^2}{y^3}$",
     "B. $\\frac{1}{y} -\\frac{x^2}{y^3}$",
     "C. $\\frac{1}{x} - \\frac{1}{y}$",
     "D. $x - \\frac{1}{y}$"
    ],
    "correctAnswer": "D",
    "explanation": "【解】因为曲线积分与路径无关，所以 $\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x} = \\frac{1}{y^2}$ ，且 $P(x, y), Q(x, y)$ 在上半平面内连续可偏导，所以可取 $P(x, y) = x - \\frac{1}{y}$ ，应选(D).",
    "keyPoints": [
     "多元函数积分学",
     "第二类曲线积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "choice",
    "question": "设 $A$ 是 3 阶实对称矩阵, $E$ 是 3 阶单位矩阵. 若 $A^2 + A = 2E$ , 且 $|A| = 4$ , 则二次型 $\\boldsymbol{x}^{\\mathrm{T}} \\boldsymbol{A} \\boldsymbol{x}$ 的规范形为 ( )",
    "options": [
     "A. $y_1^2 + y_2^2 + y_3^2$",
     "B. $y_1^2 + y_2^2 - y_3^2$",
     "C. $y_1^2 - y_2^2 - y_3^2$",
     "D. $-y_{1}^{2} - y_{2}^{2} - y_{3}^{2}$"
    ],
    "correctAnswer": "C",
    "explanation": "【解】 令 $AX = \\lambda X(X\\neq 0)$\n\n由 $A^2 + A = 2E$ 得 $(A^2 + A - 2E)X = (\\lambda^2 + \\lambda - 2)X = 0$ ,\n\n从而有 $\\lambda^2 +\\lambda -2 = 0$ ，即 $\\lambda = -2$ 或 $\\lambda = 1$\n\n因为 $|\\mathbf{A}| = 4$ ，所以 $\\lambda_1 = 1, \\lambda_2 = \\lambda_3 = -2$\n\n故二次型 $\\mathbf{X}^{\\mathrm{T}}\\mathbf{A}\\mathbf{X}$ 的规范形为 $y_{1}^{2} - y_{2}^{2} - y_{3}^{2}$ ，应选(C).",
    "keyPoints": [
     "二次型"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2019-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组",
    "type": "choice",
    "question": "如图所示，有 3 张平面两两相交，交线相互平行，它们的方程 $a_{i1}x+a_{i2}y+a_{i3}z=d_i\\ (i=1,2,3)$ 组成的线性方程组的系数矩阵和增广矩阵分别记为 $\\boldsymbol A,\\overline{\\boldsymbol A}$，则（　）\n\n【图】三张平面像“三棱柱的三个侧面”一样两两相交：每两张平面交出一条直线，共得到三条互相平行且互不重合的交线，三张平面没有公共交点。",
    "options": [
     "A. $r(\\boldsymbol A)=2,\\ r(\\overline{\\boldsymbol A})=3$",
     "B. $r(\\boldsymbol A)=2,\\ r(\\overline{\\boldsymbol A})=2$",
     "C. $r(\\boldsymbol A)=1,\\ r(\\overline{\\boldsymbol A})=2$",
     "D. $r(\\boldsymbol A)=1,\\ r(\\overline{\\boldsymbol A})=1$"
    ],
    "correctAnswer": "A",
    "explanation": "【解】 $\\mathbf{A} = \\begin{pmatrix} a_{11} & a_{12} & a_{13}\\\\ a_{21} & a_{22} & a_{23}\\\\ a_{31} & a_{32} & a_{33} \\end{pmatrix}$ ， $\\overline{\\mathbf{A}} = \\begin{pmatrix} a_{11} & a_{12} & a_{13} & d_1\\\\ a_{21} & a_{22} & a_{23} & d_2\\\\ a_{31} & a_{32} & a_{33} & d_3 \\end{pmatrix}$\n\n因为任两个平面不平行，所以 $r(\\mathbf{A})\\geqslant 2$\n\n又因为三个平面没有公共的交点，所以 $r(\\mathbf{A}) < r(\\overline{\\mathbf{A}})$\n\n再由 $r(\\overline{\\mathbf{A}})\\leqslant 3$ 得 $r(\\mathbf{A}) = 2,r(\\overline{\\mathbf{A}}) = 3$ ，应选（A）.",
    "keyPoints": [
     "线性方程组"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "线性代数"
    ],
    "hasFigure": true
   },
   {
    "id": "m1-2019-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率",
    "type": "choice",
    "question": "设 $A, B$ 为随机事件, 则 $P(A) = P(B)$ 的充分必要条件是( )",
    "options": [
     "A. $P(A\\cup B)=P(A)+P(B)$",
     "B. $P(AB)=P(A)P(B)$",
     "C. $P(A\\overline{B})=P(B\\overline{A})$",
     "D. $P(AB)=P(\\overline{A}\\,\\overline{B})$"
    ],
    "correctAnswer": "C",
    "explanation": "【解】由减法公式得 $P(A\\overline{B}) = P(A) - P(AB)$ ， $P(B\\overline{A}) = P(B) - P(AB)$ ，\n\n则 $P(A) = P(B)$ 的充分必要条件是 $P(A) - P(AB) = P(B) - P(AB)$\n\n即 $P(A\\overline{B}) = P(B\\overline{A})$ ，应选(C).",
    "keyPoints": [
     "随机事件和概率"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2019-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "choice",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立，且都服从正态分布 $N(\\mu,\\sigma^2)$，则 $P\\{|X-Y|<1\\}$（　）",
    "options": [
     "A. 与 $\\mu$ 无关, 而与 $\\sigma^2$ 有关.",
     "B. 与 $\\mu$ 有关, 而与 $\\sigma^2$ 无关.",
     "C. 与 $\\mu, \\sigma^{2}$ 都有关.",
     "D. 与 $\\mu, \\sigma^2$ 都无关."
    ],
    "correctAnswer": "A",
    "explanation": "【解】因为 $X \\sim N(\\mu, \\sigma^2), Y \\sim N(\\mu, \\sigma^2)$ 且 $X, Y$ 相互独立，\n\n所以 $X - Y\\sim N(0,2\\sigma^2)$ ，或 $\\frac{X - Y}{\\sqrt{2}\\sigma}\\sim N(0,1)$\n\n故 $P\\{|X - Y| < 1\\} = P\\left\\{-\\frac{1}{\\sqrt{2}\\sigma} < \\frac{X - Y}{\\sqrt{2}\\sigma} < \\frac{1}{\\sqrt{2}\\sigma}\\right\\} = 2\\Phi \\left(\\frac{1}{\\sqrt{2}\\sigma}\\right) - 1,$\n\n即 $P\\{|X - Y| < 1\\}$ 与 $\\mu$ 无关，与 $\\sigma^2$ 有关，应选(A).\n\n# 二、填空题",
    "keyPoints": [
     "随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2019-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·偏导数的概念与计算",
    "type": "blank",
    "question": "设函数 $f(u)$ 可导， $z = f(\\sin y - \\sin x) + xy$ ，则 $\\frac{1}{\\cos x} \\cdot \\frac{\\partial z}{\\partial x} + \\frac{1}{\\cos y} \\cdot \\frac{\\partial z}{\\partial y} =$ ______.",
    "correctAnswer": "$\\frac{y}{\\cos x} + \\frac{x}{\\cos y}$ ",
    "explanation": "【解】 由 $\\frac{\\partial z}{\\partial x} = -\\cos x \\cdot f'(\\sin y - \\sin x) + y$\n\n$$\n\\frac {\\partial z}{\\partial y} = \\cos y \\cdot f ^ {\\prime} (\\sin y - \\sin x) + x,\n$$\n\n得 $\\frac{1}{\\cos x} \\cdot \\frac{\\partial z}{\\partial x} + \\frac{1}{\\cos y} \\cdot \\frac{\\partial z}{\\partial y} = \\frac{y}{\\cos x} + \\frac{x}{\\cos y}$ .",
    "keyPoints": [
     "多元函数微分学",
     "偏导数的概念与计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·可分离变量的微分方程与齐次方程",
    "type": "blank",
    "question": "微分方程 $2yy'-y^2-2=0$ 满足条件 $y(0)=1$ 的特解 $y=$ ______.",
    "correctAnswer": "$\\sqrt{3\\mathrm{e}^x - 2}$",
    "explanation": "【解】方法一 由 $2yy' - y^2 - 2 = 0$ 得 $\\frac{2y\\mathrm{d}y}{y^2 + 2} = \\mathrm{d}x$\n\n积分得 $\\ln (y^2 + 2) = x + C$\n\n再由 $y(0) = 1$ 得 $C = \\ln 3$ ，即 $\\ln (y^2 +2) = \\ln (3\\mathrm{e}^x)$\n\n从而 $y^{2} + 2 = 3\\mathrm{e}^{x}$ ，故 $y = \\sqrt{3\\mathrm{e}^x - 2}$\n\n方法二 令 $y^{2} = u$ ，则原方程化为 $\\frac{\\mathrm{d}u}{\\mathrm{d}x} - u = 2$\n\n解得 $u = \\left(\\int 2\\mathrm{e}^{\\int -\\mathrm{d}x}\\mathrm{d}x + C\\right)\\mathrm{e}^{-\\int -\\mathrm{d}x} = (-2\\mathrm{e}^{-x} + C)\\mathrm{e}^{x},$\n\n即 $y^{2} = (-2\\mathrm{e}^{-x} + C)\\mathrm{e}^{x} = Ce^{x} - 2$\n\n由 $y(0) = 1$ 得 $C = 3$ ，故 $y = \\sqrt{3\\mathrm{e}^x - 2}$",
    "keyPoints": [
     "常微分方程",
     "可分离变量的微分方程与齐次方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数的和函数及幂级数展开式",
    "type": "blank",
    "question": "幂级数 $\\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n)!} x^n$ 在 $(0, +\\infty)$ 内的和函数 $S(x) =$ ______ .",
    "correctAnswer": "$\\cos \\sqrt{x}$",
    "explanation": "【解】 $S(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n)!} x^n = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n)!} (\\sqrt{x})^{2n} = \\cos \\sqrt{x}$ .",
    "keyPoints": [
     "无穷级数",
     "幂级数的和函数及幂级数展开式"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分",
    "type": "blank",
    "question": "设 $\\Sigma$ 为曲面 $x^{2}+y^{2}+4z^{2}=4\\ (z\\geqslant 0)$ 的上侧，则 $\\iint_{\\Sigma}\\sqrt{4-x^{2}-4z^{2}}\\,\\mathrm{d}x\\mathrm{d}y=$ ______.",
    "correctAnswer": "$\\frac{32}{3}$ ",
    "explanation": "【解】 $\\iint_{\\Sigma} \\sqrt{4 - x^2 - 4z^2} \\, \\mathrm{d}x \\, \\mathrm{d}y = \\iint_{\\Sigma} \\sqrt{y^2} \\, \\mathrm{d}x \\, \\mathrm{d}y = \\iint_{\\Sigma} |y| \\, \\mathrm{d}x \\, \\mathrm{d}y,$\n\n令 $D_{xy} = \\{(x,y)\\mid x^2 +y^2\\leqslant 4\\}$ ，则\n\n$$\n\\begin{array}{l} \\iint_ {\\Sigma} \\sqrt {4 - x ^ {2} - 4 z ^ {2}} d x d y = \\iint_ {\\Sigma} | y | d x d y = \\iint_ {D _ {x y}} | y | d x d y \\\\ = 4 \\int_ {0} ^ {\\frac {\\pi}{2}} d \\theta \\int_ {0} ^ {2} r ^ {2} \\sin \\theta d r = 4 \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin \\theta d \\theta \\int_ {0} ^ {2} r ^ {2} d r = \\frac {3 2}{3}. \\\\ \\end{array}\n$$",
    "keyPoints": [
     "多元函数积分学",
     "第二类曲面积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组",
    "type": "blank",
    "question": "设 $\\boldsymbol A=(\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3)$ 为 3 阶矩阵. 若 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 线性无关，且 $\\boldsymbol\\alpha_3=-\\boldsymbol\\alpha_1+2\\boldsymbol\\alpha_2$，则线性方程组 $\\boldsymbol A\\boldsymbol x=\\boldsymbol 0$ 的通解为 ______.",
    "correctAnswer": "$\\boldsymbol x=k(1,-2,1)^{\\mathrm T}$，$k$ 为任意常数",
    "explanation": "因为 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 线性无关且 $\\boldsymbol\\alpha_3=-\\boldsymbol\\alpha_1+2\\boldsymbol\\alpha_2$，所以 $r(\\boldsymbol A)=2$，$\\boldsymbol A\\boldsymbol x=\\boldsymbol 0$ 的基础解系只含 $3-2=1$ 个向量。由 $\\boldsymbol\\alpha_1-2\\boldsymbol\\alpha_2+\\boldsymbol\\alpha_3=\\boldsymbol 0$ 知 $\\boldsymbol A(1,-2,1)^{\\mathrm T}=\\boldsymbol 0$，故通解为 $\\boldsymbol x=k(1,-2,1)^{\\mathrm T}$（$k$ 为任意常数）。",
    "keyPoints": [
     "线性方程组"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2019-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·数学期望与方差",
    "type": "blank",
    "question": "设随机变量 $X$ 的概率密度为 $f(x)=\\begin{cases}\\dfrac{x}{2}, & 0<x<2,\\\\ 0, & \\text{其他},\\end{cases}$ $F(x)$ 为 $X$ 的分布函数，$E(X)$ 为 $X$ 的数学期望，则 $P\\{F(X)>E(X)-1\\}=$ ______.",
    "correctAnswer": "$\\frac{2}{3}$ ",
    "explanation": "【解】 $E(X) = \\int_0^2 x\\cdot \\frac{x}{2}\\mathrm{d}x = \\frac{4}{3},$\n\n$$\nF (x) = \\int_ {- \\infty} ^ {x} f (x) \\mathrm {d} x,\n$$\n\n当 $x < 0$ 时， $F(x) = 0$\n\n当 $0 \\leqslant x < 2$ 时， $F(x) = \\int_{0}^{x} \\frac{x}{2} \\, \\mathrm{d}x = \\frac{x^2}{4}$\n\n当 $x \\geqslant 2$ 时， $F(x) = 1$ ，即\n\n$$\nF (x) = \\left\\{ \\begin{array}{l l} 0, & x <   0, \\\\ \\frac {x ^ {2}}{4}, & 0 \\leqslant x <   2, \\\\ 1, & x \\geqslant 2, \\end{array} \\right.\n$$\n\n故 $P\\{F(X) > E(X) - 1\\} = P\\left\\{F(X) > \\frac{1}{3}\\right\\} = 1 - P\\left\\{F(X)\\leqslant \\frac{1}{3}\\right\\}$\n\n$$\n\\begin{array}{l} = 1 - P \\left\\{\\frac {X ^ {2}}{4} \\leqslant \\frac {1}{3} \\right\\} = 1 - P \\left\\{X \\leqslant \\frac {2}{\\sqrt {3}} \\right\\} \\\\ = 1 - \\int_ {0} ^ {\\frac {2}{\\sqrt {3}}} \\frac {x}{2} d x = 1 - \\left. \\frac {x ^ {2}}{4} \\right| _ {0} ^ {\\frac {2}{\\sqrt {3}}} = \\frac {2}{3}. \\\\ \\end{array}\n$$\n\n# 三、解答题",
    "keyPoints": [
     "随机变量的数字特征",
     "数学期望与方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2019-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·一阶非齐次线性微分方程",
    "type": "analysis",
    "question": "设函数 $y(x)$ 是微分方程 $y' + xy = e^{-\\frac{x^2}{2}}$ 满足条件 $y(0) = 0$ 的特解.\n\n(I) 求 $y(x)$ ;   \n（Ⅱ）求曲线 $y = y(x)$ 的凹凸区间及拐点",
    "correctAnswer": "(Ⅰ) $y=x\\mathrm e^{-\\frac{x^2}{2}}$；(Ⅱ) 凹区间 $(-\\sqrt3,0),(\\sqrt3,+\\infty)$，凸区间 $(-\\infty,-\\sqrt3),(0,\\sqrt3)$；拐点 $(-\\sqrt3,-\\sqrt3\\mathrm e^{-\\frac32}),(0,0),(\\sqrt3,\\sqrt3\\mathrm e^{-\\frac32})$",
    "explanation": "【解】 $(\\mathrm{I})y^{\\prime} + xy = \\mathrm{e}^{-\\frac{x^{2}}{2}}$ 的通解为\n\n$$\ny = \\left(\\int \\mathrm {e} ^ {- \\frac {x ^ {2}}{2}} \\cdot \\mathrm {e} ^ {\\int x \\mathrm {d} x} \\mathrm {d} x + C\\right) \\mathrm {e} ^ {- \\int x \\mathrm {d} x} = (x + C) \\mathrm {e} ^ {- \\frac {x ^ {2}}{2}},\n$$\n\n由 $y(0) = 0$ 得 $C = 0$ ，故 $y = x\\mathrm{e}^{-\\frac{x^2}{2}}$\n\n$$\n\\left(\\text {I I}\\right) y ^ {\\prime} = \\left(1 - x ^ {2}\\right) \\mathrm {e} ^ {- \\frac {x ^ {2}}{2}}, y ^ {\\prime \\prime} = \\left(x ^ {3} - 3 x\\right) \\mathrm {e} ^ {- \\frac {x ^ {2}}{2}} = x \\left(x + \\sqrt {3}\\right) \\left(x - \\sqrt {3}\\right) \\mathrm {e} ^ {- \\frac {x ^ {2}}{2}},\n$$\n\n令 $y^{\\prime \\prime} = 0$ 得 $x = -\\sqrt{3}, x = 0, x = \\sqrt{3}$\n\n当 $x \\in (-\\infty, -\\sqrt{3})$ 时， $y'' < 0$ ；当 $x \\in (-\\sqrt{3}, 0)$ 时， $y'' > 0$ ；当 $x \\in (0, \\sqrt{3})$ 时， $y'' < 0$ ；当 $x \\in (\\sqrt{3}, +\\infty)$ 时， $y'' > 0$\n\n故 $y = x\\mathrm{e}^{-\\frac{x^2}{2}}$ 的凸区间为 $(-\\infty , - \\sqrt{3})$ 及 $(0,\\sqrt{3})$ ；凹区间为 $(- \\sqrt{3},0)$ 及 $(\\sqrt{3}, + \\infty)$ 曲线 $y = x\\mathrm{e}^{-\\frac{x^2}{2}}$ 的拐点为 $(- \\sqrt{3}, - \\sqrt{3}\\mathrm{e}^{-\\frac{3}{2}}),(0,0)$ 及 $(\\sqrt{3},\\sqrt{3}\\mathrm{e}^{-\\frac{3}{2}})$",
    "steps": [
     "一阶线性方程通解 $y=\\mathrm e^{-\\int x\\mathrm dx}\\left(\\int \\mathrm e^{-\\frac{x^2}{2}}\\mathrm e^{\\int x\\mathrm dx}\\mathrm dx+C\\right)=(x+C)\\mathrm e^{-\\frac{x^2}{2}}$，由 $y(0)=0$ 得 $C=0$。",
     "$y'=(1-x^2)\\mathrm e^{-\\frac{x^2}{2}}$，$y''=x(x^2-3)\\mathrm e^{-\\frac{x^2}{2}}$，令 $y''=0$ 得 $x=0,\\pm\\sqrt3$。",
     "列表判号：$(-\\infty,-\\sqrt3)$ 上 $y''<0$，$(-\\sqrt3,0)$ 上 $y''>0$，$(0,\\sqrt3)$ 上 $y''<0$，$(\\sqrt3,+\\infty)$ 上 $y''>0$。",
     "故凹区间 $(-\\sqrt3,0),(\\sqrt3,+\\infty)$，凸区间 $(-\\infty,-\\sqrt3),(0,\\sqrt3)$，三个变号点均为拐点。"
    ],
    "keyPoints": [
     "常微分方程",
     "一阶非齐次线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·方向导数和梯度",
    "type": "analysis",
    "question": "设 $a, b$ 为实数，函数 $z = 2 + ax^2 + by^2$ 在点(3,4)处的方向导数中，沿方向 $\\boldsymbol{l} = -3\\boldsymbol{i} - 4\\boldsymbol{j}$ 的方向导数最大，最大值为10.\n\n(I) 求 $a, b$ ;   \n（Ⅱ）求曲面 $z = 2 + ax^2 + by^2 (z \\geqslant 0)$ 的面积.",
    "correctAnswer": "(Ⅰ) $a=b=-1$；(Ⅱ) 面积 $S=\\dfrac{13\\pi}{3}$",
    "explanation": "【解】（I）grad $z = \\{2ax, 2by\\}$ ，grad $z|_{(3,4)} = \\{6a, 8b\\}$\n\n因为梯度的方向即为方向导数最大的方向，\n\n所以有 $\\frac{6a}{-3} = \\frac{8b}{-4}$ 即 $a = b$\n\n再由 $\\sqrt{36a^2 + 64b^2} = 10$ 得 $a = b = -1$ .\n\n（Ⅱ）曲面 $\\Sigma: z = 2 - x^2 - y^2, (x, y) \\in D_{xy}$ ，其中 $D_{xy} = \\{(x, y) | x^2 + y^2 \\leqslant 2\\}$ ，则曲面 $\\Sigma$ 的面积为\n\n$$\n\\begin{array}{l} S = \\iint_ {D _ {x y}} \\sqrt {1 + z _ {x} ^ {\\prime 2} + z _ {y} ^ {\\prime 2}} d x d y = \\iint_ {D _ {x y}} \\sqrt {1 + 4 x ^ {2} + 4 y ^ {2}} d x d y \\\\ = 2 \\pi \\int_ {0} ^ {\\sqrt {2}} r \\sqrt {1 + 4 r ^ {2}} d r = \\frac {\\pi}{4} \\int_ {0} ^ {\\sqrt {2}} (1 + 4 r ^ {2}) ^ {\\frac {1}{2}} d (1 + 4 r ^ {2}) \\\\ = \\frac {\\pi}{4} \\times \\frac {2}{3} (1 + 4 r ^ {2}) ^ {\\frac {3}{2}} \\Big | _ {0} ^ {\\sqrt {2}} = \\frac {\\pi}{6} (2 7 - 1) = \\frac {1 3}{3} \\pi . \\\\ \\end{array}\n$$",
    "steps": [
     "$\\operatorname{grad}z|_{(3,4)}=(6a,8b)$；方向导数最大的方向就是梯度方向，故 $(6a,8b)$ 与 $(-3,-4)$ 同向，且 $|\\operatorname{grad}z|=10$。",
     "设 $(6a,8b)=k(-3,-4),k>0$，得 $a=b=-\\frac k2$，再由 $\\sqrt{36a^2+64b^2}=10|a|=10$ 得 $a=b=-1$。",
     "曲面 $z=2-x^2-y^2\\ (z\\ge0)$ 在 $xOy$ 面投影 $D:x^2+y^2\\le2$，$\\mathrm dS=\\sqrt{1+4x^2+4y^2}\\,\\mathrm dx\\mathrm dy$。",
     "$S=\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{\\sqrt2}\\sqrt{1+4r^2}\\,r\\,\\mathrm dr=2\\pi\\cdot\\frac1{12}(1+4r^2)^{3/2}\\Big|_0^{\\sqrt2}=\\frac{13\\pi}{3}$。"
    ],
    "keyPoints": [
     "多元函数微分学",
     "方向导数和梯度"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的应用",
    "type": "analysis",
    "question": "求曲线 $y = \\mathrm{e}^{-x}\\sin x (x \\geqslant 0)$ 与 $x$ 轴之间图形的面积.",
    "correctAnswer": "面积 $S=\\dfrac12+\\dfrac{1}{\\mathrm e^{\\pi}-1}=\\dfrac{\\mathrm e^{\\pi}+1}{2(\\mathrm e^{\\pi}-1)}$",
    "explanation": "【解】 所求的面积为\n\n$$\n\\begin{array}{l} A = \\int_ {0} ^ {+ \\infty} \\mathrm {e} ^ {- x} | \\sin x | \\mathrm {d} x \\\\ = \\lim  _ {n \\rightarrow \\infty} \\sum_ {k = 0} ^ {n} (- 1) ^ {k} \\int_ {k \\pi} ^ {(k + 1) \\pi} \\mathrm {e} ^ {- x} \\sin x \\mathrm {d} x \\\\ = \\lim  _ {n \\rightarrow \\infty} \\sum_ {k = 0} ^ {n} (- 1) ^ {k} \\left[ - \\frac {1}{2} e ^ {- x} (\\sin x + \\cos x) \\right] \\Bigg | _ {k \\pi} ^ {(k + 1) \\pi} \\\\ = \\frac {1}{2} \\lim  _ {n \\rightarrow \\infty} \\sum_ {k = 0} ^ {n} (- 1) ^ {k + 1} \\left[ e ^ {- (k + 1) \\pi} (- 1) ^ {k + 1} - e ^ {- k \\pi} (- 1) ^ {k} \\right] \\\\ = \\frac {1}{2} \\lim  _ {n \\rightarrow \\infty} \\sum_ {k = 0} ^ {n} \\left[ e ^ {- (k + 1) \\pi} + e ^ {- k \\pi} \\right] = \\frac {1}{2} \\lim  _ {n \\rightarrow \\infty} \\left[ 1 + 2 \\sum_ {k = 1} ^ {n} e ^ {- k \\pi} + e ^ {- (n + 1) \\pi} \\right] \\\\ = \\frac {1}{2} \\left(1 + 2 \\sum_ {k = 1} ^ {\\infty} \\mathrm {e} ^ {- k \\pi}\\right) = \\frac {1}{2} \\left(1 + \\frac {2 \\mathrm {e} ^ {- \\pi}}{1 - \\mathrm {e} ^ {- \\pi}}\\right) = \\frac {1}{2} \\left(1 + \\frac {2}{\\mathrm {e} ^ {\\pi} - 1}\\right) = \\frac {1}{2} + \\frac {1}{\\mathrm {e} ^ {\\pi} - 1}. \\\\ \\end{array}\n$$",
    "steps": [
     "所求面积 $S=\\int_0^{+\\infty}\\mathrm e^{-x}|\\sin x|\\,\\mathrm dx=\\sum_{k=0}^{\\infty}(-1)^k\\int_{k\\pi}^{(k+1)\\pi}\\mathrm e^{-x}\\sin x\\,\\mathrm dx$。",
     "原函数 $\\int\\mathrm e^{-x}\\sin x\\,\\mathrm dx=-\\frac12\\mathrm e^{-x}(\\sin x+\\cos x)+C$，得 $(-1)^k\\int_{k\\pi}^{(k+1)\\pi}\\mathrm e^{-x}\\sin x\\,\\mathrm dx=\\frac12\\left(\\mathrm e^{-k\\pi}+\\mathrm e^{-(k+1)\\pi}\\right)$。",
     "求和：$S=\\frac12\\left(1+2\\sum_{k=1}^{\\infty}\\mathrm e^{-k\\pi}\\right)=\\frac12+\\frac1{\\mathrm e^{\\pi}-1}$。"
    ],
    "keyPoints": [
     "一元函数积分学",
     "定积分的应用"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·数列敛散性的判定",
    "type": "analysis",
    "question": "设 $a_{n} = \\int_{0}^{1}x^{n}\\sqrt{1 - x^{2}}\\mathrm{d}x(n = 0,1,2,\\dots)$\n\n(I) 证明数列 $\\{a_{n}\\}$ 单调递减, 且 $a_{n} = \\frac{n - 1}{n + 2} a_{n - 2}(n = 2,3,\\dots)$ ;  \n（Ⅱ）求 $\\lim_{n\\to \\infty}\\frac{a_n}{a_{n - 1}}.$",
    "correctAnswer": "(Ⅰ) 证明见解析；(Ⅱ) $\\lim\\limits_{n\\to\\infty}\\dfrac{a_n}{a_{n-1}}=1$",
    "explanation": "（I）【证明】因为当 $0 \\leqslant x \\leqslant 1$ 时， $x^{n+1} \\sqrt{1 - x^2} \\leqslant x^n \\sqrt{1 - x^2}$ ，\n\n所以 $\\int_0^1 x^{n + 1}\\sqrt{1 - x^2}\\mathrm{d}x <   \\int_0^1 x^n\\sqrt{1 - x^2}\\mathrm{d}x$ ，即 $a_{n + 1} <   a_n$ ，故 $\\{a_{n}\\}$ 单调递减.\n\n$$\n\\begin{array}{l} a _ {n} \\stackrel {x = \\sin t} {=} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {n} t \\cdot \\cos^ {2} t d t = \\int_ {0} ^ {\\frac {\\pi}{2}} (\\sin^ {n} t - \\sin^ {n + 2} t) d t \\\\ = \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {n} t \\mathrm {d} t - \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {n + 2} t \\mathrm {d} t = I _ {n} - \\frac {n + 1}{n + 2} I _ {n} = \\frac {1}{n + 2} I _ {n}, \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} a _ {n - 2} \\stackrel {x = \\sin t} {=} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {n - 2} t \\cdot \\cos^ {2} t d t = \\int_ {0} ^ {\\frac {\\pi}{2}} (\\sin^ {n - 2} t - \\sin^ {n} t) d t \\\\ = \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {n - 2} t \\mathrm {d} t - \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {n} t \\mathrm {d} t = I _ {n - 2} - I _ {n}, \\\\ \\end{array}\n$$\n\n因为 $I_{n} = \\frac{n - 1}{n} I_{n - 2}$ ，所以 $I_{n - 2} = \\frac{n}{n - 1} I_n$\n\n于是 $a_{n - 2} = \\frac{n}{n - 1} I_n - I_n = \\frac{1}{n - 1} I_n$ ，故 $a_{n} = \\frac{n - 1}{n + 2} a_{n - 2}(n = 2,3,\\dots)$\n\n（Ⅱ）【解】因为 $\\{a_{n}\\}$ 单调递减，所以 $a_{n} = \\frac{n - 1}{n + 2} a_{n - 2} > \\frac{n - 1}{n + 2} a_{n - 1}$\n\n从而有 $\\frac{n - 1}{n + 2} < \\frac{a_n}{a_{n - 1}} < 1$ ，由夹逼定理得 $\\lim_{n\\to \\infty}\\frac{a_n}{a_{n - 1}} = 1.$",
    "steps": [
     "单调性：$0\\le x\\le1$ 时 $x^{n+1}\\sqrt{1-x^2}\\le x^n\\sqrt{1-x^2}$ 且不恒等，故 $a_{n+1}<a_n$。",
     "递推：分部积分 $a_n=\\int_0^1x^{n-1}\\cdot x\\sqrt{1-x^2}\\,\\mathrm dx=\\frac{n-1}{3}\\int_0^1x^{n-2}(1-x^2)^{3/2}\\mathrm dx=\\frac{n-1}{3}(a_{n-2}-a_n)$，整理得 $a_n=\\frac{n-1}{n+2}a_{n-2}$。",
     "由单调性 $a_n<a_{n-1}<a_{n-2}$，得 $\\frac{n-1}{n+2}=\\frac{a_n}{a_{n-2}}<\\frac{a_n}{a_{n-1}}<1$。",
     "令 $n\\to\\infty$，由夹逼准则 $\\lim\\frac{a_n}{a_{n-1}}=1$。"
    ],
    "keyPoints": [
     "函数、极限、连续",
     "数列敛散性的判定"
    ],
    "difficulty": "困难",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·重积分的应用",
    "type": "analysis",
    "question": "设 $\\Omega$ 是由锥面 $x^{2} + (y - z)^{2} = (1 - z)^{2}(0\\leqslant z\\leqslant 1)$ 与平面 $z = 0$ 围成的锥体，求 $\\varOmega$ 的形心坐标.",
    "correctAnswer": "形心坐标 $\\left(0,\\dfrac14,\\dfrac14\\right)$",
    "explanation": "【解】 设 $\\Omega$ 的形心坐标为 $(\\overline{x},\\overline{y},\\overline{z})$\n\n由对称性得 $\\overline{x} = 0$ ，且 $\\overline{y} = \\frac{\\iiint_{\\Omega} y \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z}{\\iiint_{\\Omega} \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z}, \\overline{z} = \\frac{\\iiint_{\\Omega} z \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z}{\\iiint_{\\Omega} \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z}$\n\n$$\n\\iiint_ {\\Omega} \\mathrm {d} x \\mathrm {d} y \\mathrm {d} z = \\int_ {0} ^ {1} \\mathrm {d} z \\iint_ {x ^ {2} + (y - z) ^ {2} \\leqslant (1 - z) ^ {2}} \\mathrm {d} x \\mathrm {d} y = \\pi \\int_ {0} ^ {1} (1 - z) ^ {2} \\mathrm {d} z = \\frac {\\pi}{3} (z - 1) ^ {3} \\Big | _ {0} ^ {1} = \\frac {\\pi}{3};\n$$\n\n$$\n\\iiint_ {\\Omega} y \\mathrm {d} x \\mathrm {d} y \\mathrm {d} z = \\int_ {0} ^ {1} \\mathrm {d} z \\iint_ {x ^ {2} + (y - z) ^ {2} \\leqslant (1 - z) ^ {2}} y \\mathrm {d} x \\mathrm {d} y,\n$$\n\n$$\n\\begin{array}{l} \\text {由} \\iint_ {x ^ {2} + (y - z) ^ {2} \\leqslant (1 - z) ^ {2}} y \\mathrm {d} x \\mathrm {d} y \\xlongequal {y - z = u} \\iint_ {x ^ {2} + u ^ {2} \\leqslant (1 - z) ^ {2}} (u + z) \\mathrm {d} x \\mathrm {d} u \\\\ = \\iint_ {x ^ {2} + u ^ {2} \\leqslant (1 - z) ^ {2}} z \\mathrm {d} x \\mathrm {d} u = \\pi z (1 - z) ^ {2} \\text {得} \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} \\iiint_ {\\Omega} y \\mathrm {d} x \\mathrm {d} y \\mathrm {d} z = \\pi \\int_ {0} ^ {1} z (1 - z) ^ {2} \\mathrm {d} z = \\frac {\\pi}{1 2}; \\\\ \\iiint_ {\\Omega} z \\mathrm {d} x \\mathrm {d} y \\mathrm {d} z = \\int_ {0} ^ {1} z \\mathrm {d} z \\iint_ {x ^ {2} + (y - z) ^ {2} \\leqslant (1 - z) ^ {2}} \\mathrm {d} x \\mathrm {d} y = \\pi \\int_ {0} ^ {1} z (1 - z) ^ {2} \\mathrm {d} z = \\frac {\\pi}{1 2}, \\\\ \\end{array}\n$$\n\n故 $\\Omega$ 的形心坐标为 $\\left(0, \\frac{1}{4}, \\frac{1}{4}\\right)$ .",
    "steps": [
     "用平面 $z$ 截锥体得圆盘 $D_z:x^2+(y-z)^2\\le(1-z)^2$，圆心 $(0,z)$，半径 $1-z$，面积 $\\pi(1-z)^2$。",
     "体积 $V=\\int_0^1\\pi(1-z)^2\\mathrm dz=\\frac\\pi3$；$\\Omega$ 关于 $yOz$ 面对称，故 $\\bar x=0$。",
     "$\\iiint_\\Omega y\\,\\mathrm dv=\\int_0^1 z\\cdot\\pi(1-z)^2\\mathrm dz=\\frac{\\pi}{12}$（截面上 $y$ 的平均值为圆心纵坐标 $z$），$\\iiint_\\Omega z\\,\\mathrm dv=\\int_0^1z\\pi(1-z)^2\\mathrm dz=\\frac\\pi{12}$。",
     "$\\bar y=\\bar z=\\frac{\\pi/12}{\\pi/3}=\\frac14$。"
    ],
    "keyPoints": [
     "多元函数积分学",
     "重积分的应用"
    ],
    "difficulty": "困难",
    "tags": [
     "2019真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2019-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量内积与向量正交",
    "type": "analysis",
    "question": "设向量组 $\\pmb{\\alpha}_{1} = (1,2,1)^{\\mathrm{T}},\\pmb{\\alpha}_{2} = (1,3,2)^{\\mathrm{T}},\\pmb{\\alpha}_{3} = (1,a,3)^{\\mathrm{T}}$ 为 $\\mathbf{R}^3$ 的一个基， $\\pmb {\\beta} = (1,1,1)^{\\mathrm{T}}$ 在这个基下的坐标为 $(b,c,1)^{\\mathrm{T}}$\n\n(I) 求 $a, b, c$ ;   \n（Ⅱ）证明 $\\alpha_{2},\\alpha_{3},\\beta$ 为 $\\mathbf{R}^3$ 的一个基，并求 $\\alpha_{2},\\alpha_{3},\\beta$ 到 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 的过渡矩阵",
    "correctAnswer": "(Ⅰ) $a=3,b=2,c=-2$；(Ⅱ) 过渡矩阵 $\\boldsymbol Q=\\begin{pmatrix}1&1&0\\\\-\\frac12&0&1\\\\ \\frac12&0&0\\end{pmatrix}$",
    "explanation": "（I）【解】由题意得 $b\\pmb{\\alpha}_{1} + c\\pmb{\\alpha}_{2} + \\pmb{\\alpha}_{3} = \\pmb{\\beta}$ ，即 $\\begin{cases} b + c + 1 = 1, \\\\ 2b + 3c + a = 1, \\\\ b + 2c + 3 = 1, \\end{cases}$\n\n解得 $a = 3, b = 2, c = -2$ .\n\n（Ⅱ）【证明】因为 $|\\pmb{\\alpha}_2, \\pmb{\\alpha}_3, \\pmb{\\beta}| = \\begin{vmatrix} 1 & 1 & 1 \\\\ 3 & 3 & 1 \\\\ 2 & 3 & 1 \\end{vmatrix} = \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & 0 & -2 \\\\ 0 & 1 & -1 \\end{vmatrix} = 2 \\neq 0$ ，所以 $\\pmb{\\alpha}_2, \\pmb{\\alpha}_3, \\pmb{\\beta}$ 线性无关，故 $\\pmb{\\alpha}_2, \\pmb{\\alpha}_3, \\pmb{\\beta}$ 为 $\\mathbf{R}^3$ 的一个基.\n\n设由 $\\alpha_{2},\\alpha_{3},\\beta$ 到 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 的过渡矩阵为 $Q$ ，即 $(\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}) = (\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3},\\pmb{\\beta})Q$\n\n于是 $Q = (\\pmb{\\alpha}_2, \\pmb{\\alpha}_3, \\pmb{\\beta})^{-1}(\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3)$\n\n由 $\\begin{pmatrix} 1 & 1 & 1 & 1 & 0 & 0 \\\\ 3 & 3 & 1 & 0 & 1 & 0 \\\\ 2 & 3 & 1 & 0 & 0 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 0 & -2 & -3 & 1 & 0 \\\\ 0 & 1 & -1 & -2 & 0 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & -2 & 0 & 1 \\\\ 0 & 0 & 1 & \\frac{3}{2} & -\\frac{1}{2} & 0 \\end{pmatrix}$\n\n$\\rightarrow \\left[ \\begin{array}{lll}1 & 1 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right]\\rightarrow \\left[ \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right]$\n\n$(\\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{3}, \\pmb{\\beta})^{-1} = \\begin{bmatrix} 0 & 1 & -1 \\\\ -\\frac{1}{2} & -\\frac{1}{2} & 1 \\\\ \\frac{3}{2} & -\\frac{1}{2} & 0 \\end{bmatrix}$ , 则\n\n$$\n\\boldsymbol {Q} = \\left[ \\begin{array}{c c c} 0 & 1 & - 1 \\\\ - \\frac {1}{2} & - \\frac {1}{2} & 1 \\\\ \\frac {3}{2} & - \\frac {1}{2} & 0 \\end{array} \\right] \\left( \\begin{array}{c c c} 1 & 1 & 1 \\\\ 2 & 3 & 3 \\\\ 1 & 2 & 3 \\end{array} \\right) = \\left[ \\begin{array}{c c c} 1 & 1 & 0 \\\\ - \\frac {1}{2} & 0 & 1 \\\\ \\frac {1}{2} & 0 & 0 \\end{array} \\right].\n$$",
    "steps": [
     "由 $b\\boldsymbol\\alpha_1+c\\boldsymbol\\alpha_2+\\boldsymbol\\alpha_3=\\boldsymbol\\beta$ 得 $b+c+1=1,\\ 2b+3c+a=1,\\ b+2c+3=1$，解得 $a=3,b=2,c=-2$。",
     "$|\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3,\\boldsymbol\\beta|=\\begin{vmatrix}1&1&1\\\\3&3&1\\\\2&3&1\\end{vmatrix}=2\\neq0$，故 $\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3,\\boldsymbol\\beta$ 线性无关，是 $\\mathbf R^3$ 的一个基。",
     "设 $(\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3)=(\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3,\\boldsymbol\\beta)\\boldsymbol Q$，则 $\\boldsymbol Q=(\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3,\\boldsymbol\\beta)^{-1}(\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3)$。",
     "初等行变换求得 $\\boldsymbol Q=\\begin{pmatrix}1&1&0\\\\-\\frac12&0&1\\\\ \\frac12&0&0\\end{pmatrix}$（可验算 $\\boldsymbol\\alpha_1=\\boldsymbol\\alpha_2-\\frac12\\boldsymbol\\alpha_3+\\frac12\\boldsymbol\\beta$）。"
    ],
    "keyPoints": [
     "向量",
     "向量内积与向量正交"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2019-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的特征值与特征向量·矩阵的相似与相似对角化",
    "type": "analysis",
    "question": "已知矩阵 $\\mathbf{A} = \\begin{pmatrix} -2 & -2 & 1 \\\\ 2 & x & -2 \\\\ 0 & 0 & -2 \\end{pmatrix}$ 与 $\\mathbf{B} = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & y \\end{pmatrix}$ 相似.\n\n(I) 求 $x, y$ ;   \n（Ⅱ）求可逆矩阵 $\\pmb{P}$ 使得 $P^{-1}AP = B$",
    "correctAnswer": "(Ⅰ) $x=3,y=-2$；(Ⅱ) $\\boldsymbol P=\\begin{pmatrix}-1&-1&-1\\\\2&1&2\\\\0&0&4\\end{pmatrix}$（答案不唯一）",
    "explanation": "【解】（I）因为 $A \\sim B$ ，所以 $\\operatorname{tr} A = \\operatorname{tr} B$ ，即 $x - 4 = y + 1$ ，或 $y = x - 5$\n\n再由 $|\\mathbf{A}| = |\\mathbf{B}|$ 得 $-2(-2x + 4) = -2y$ ，即 $y = -2x + 4$\n\n解得 $x = 3, y = -2$\n\n$$\n(\\text {I I}) \\mathbf {A} = \\left( \\begin{array}{c c c} - 2 & - 2 & 1 \\\\ 2 & 3 & - 2 \\\\ 0 & 0 & - 2 \\end{array} \\right), \\mathbf {B} = \\left( \\begin{array}{c c c} 2 & 1 & 0 \\\\ 0 & - 1 & 0 \\\\ 0 & 0 & - 2 \\end{array} \\right),\n$$\n\n显然矩阵 $\\mathbf{A},\\mathbf{B}$ 的特征值为 $\\lambda_1 = -2,\\lambda_2 = -1,\\lambda_3 = 2$\n\n由 $2\\pmb {E} + \\pmb {A}\\rightarrow \\left( \\begin{array}{ccc}0 & -2 & 1\\\\ 2 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left[ \\begin{array}{ccc}1 & 0 & \\frac{1}{4}\\\\ 0 & 1 & -\\frac{1}{2}\\\\ 0 & 0 & 0 \\end{array} \\right]$ 得 $\\mathbf{A}$ 的属于特征值 $\\lambda_{1} = -2$ 的特征向量为\n\n$$\n\\boldsymbol {\\alpha} _ {1} = \\left( \\begin{array}{c} - 1 \\\\ 2 \\\\ 4 \\end{array} \\right);\n$$\n\n由 $\\pmb {E} + \\pmb {A}\\rightarrow \\left( \\begin{array}{lll}1 & 2 & -1\\\\ 0 & 0 & 1\\\\ 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{lll}1 & 2 & 0\\\\ 0 & 0 & 1\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得 $\\mathbf{A}$ 的属于特征值 $\\lambda_{2} = -1$ 的特征向量为\n\n$$\n\\boldsymbol {\\alpha} _ {2} = \\left( \\begin{array}{c} - 2 \\\\ 1 \\\\ 0 \\end{array} \\right);\n$$\n\n由 $2E - A\\to \\left( \\begin{array}{ccc}2 & 1 & -2\\\\ 0 & 0 & 1\\\\ 0 & 0 & 0 \\end{array} \\right)\\to \\left[ \\begin{array}{ccc}1 & \\frac{1}{2} & 0\\\\ 0 & 0 & 1\\\\ 0 & 0 & 0 \\end{array} \\right]$ 得 $\\mathbf{A}$ 的属于特征值 $\\lambda_3 = 2$ 的特征向量为\n\n$$\n\\boldsymbol {\\alpha} _ {3} = \\left( \\begin{array}{c} - 1 \\\\ 2 \\\\ 0 \\end{array} \\right),\n$$\n\n令 $\\pmb{P}_{1} = \\left( \\begin{array}{ccc} - 1 & -2 & -1\\\\ 2 & 1 & 2\\\\ 4 & 0 & 0 \\end{array} \\right)$ 则 $\\pmb {P}_1^{-1}\\pmb {A}\\pmb {P}_1 = \\left( \\begin{array}{ccc} - 2 & 0 & 0\\\\ 0 & -1 & 0\\\\ 0 & 0 & 2 \\end{array} \\right);$\n\n由 $2\\pmb {E} + \\pmb {B} = \\left( \\begin{array}{lll}4 & 1 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得 $\\pmb{B}$ 的属于特征值 $\\lambda_{1} = -2$ 的特征向量为 $\\pmb {\\beta}_1 = \\begin{pmatrix} 0\\\\ 0\\\\ 1 \\end{pmatrix}$\n\n由 $\\pmb {E} + \\pmb {B} = \\left( \\begin{array}{lll}3 & 1 & 0\\\\ 0 & 0 & 0\\\\ 0 & 0 & -1 \\end{array} \\right)\\rightarrow \\left[ \\begin{array}{ccc}1 & \\frac{1}{3} & 0\\\\ 0 & 0 & 1\\\\ 0 & 0 & 0 \\end{array} \\right]$ 得 $\\pmb{B}$ 的属于特征值 $\\lambda_{2} = -1$ 的特征向量为\n\n$$\n\\boldsymbol {\\beta} _ {2} = \\left( \\begin{array}{c} - 1 \\\\ 3 \\\\ 0 \\end{array} \\right);\n$$\n\n由 $2\\pmb {E} - \\pmb {B} = \\left( \\begin{array}{rrr}0 & -1 & 0\\\\ 0 & 3 & 0\\\\ 0 & 0 & 4 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}0 & 1 & 0\\\\ 0 & 0 & 1\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得 $\\pmb{B}$ 的属于特征值 $\\lambda_{2} = 2$ 的特征向量为 $\\pmb {\\beta}_3 = \\left( \\begin{array}{l}1\\\\ 0\\\\ 0 \\end{array} \\right),$\n\n令 $\\pmb{P}_{2} = \\begin{pmatrix} 0 & -1 & 1\\\\ 0 & 3 & 0\\\\ 1 & 0 & 0 \\end{pmatrix}$ 则 $\\pmb {P}_2^{-1}\\pmb {B}\\pmb {P}_2 = \\left( \\begin{array}{rrr} - 2 & 0 & 0\\\\ 0 & -1 & 0\\\\ 0 & 0 & 2 \\end{array} \\right)$\n\n由 $P_{1}^{-1}AP_{1} = P_{2}^{-1}BP_{2}$ 得 $(P_{1}P_{2}^{-1})^{-1}A(P_{1}P_{2}^{-1}) = B$\n\n故 $\\pmb {P} = \\pmb {P}_1\\pmb{P}_2^{-1} = \\left( \\begin{array}{rrr} - 1 & -1 & -1\\\\ 2 & 1 & 2\\\\ 0 & 0 & 4 \\end{array} \\right).$",
    "steps": [
     "相似矩阵迹、行列式相等：$x-4=1+y$，$-2(4-2x)=-2y$，解得 $x=3,y=-2$。",
     "$\\boldsymbol A,\\boldsymbol B$ 的特征值均为 $2,-1,-2$（互异），都可对角化为 $\\boldsymbol\\Lambda=\\operatorname{diag}(-2,-1,2)$。",
     "求 $\\boldsymbol A$ 的特征向量：$\\lambda=-2:(-1,2,4)^{\\mathrm T}$，$\\lambda=-1:(-2,1,0)^{\\mathrm T}$，$\\lambda=2:(-1,2,0)^{\\mathrm T}$，组成 $\\boldsymbol P_1$；求 $\\boldsymbol B$ 的特征向量：$(0,0,1)^{\\mathrm T},(-1,3,0)^{\\mathrm T},(1,0,0)^{\\mathrm T}$，组成 $\\boldsymbol P_2$。",
     "由 $\\boldsymbol P_1^{-1}\\boldsymbol A\\boldsymbol P_1=\\boldsymbol P_2^{-1}\\boldsymbol B\\boldsymbol P_2$ 得 $\\boldsymbol P=\\boldsymbol P_1\\boldsymbol P_2^{-1}=\\begin{pmatrix}-1&-1&-1\\\\2&1&2\\\\0&0&4\\end{pmatrix}$，满足 $\\boldsymbol P^{-1}\\boldsymbol A\\boldsymbol P=\\boldsymbol B$。"
    ],
    "keyPoints": [
     "矩阵的特征值与特征向量",
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "困难",
    "tags": [
     "2019真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2019-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量及其分布·二维随机变量及其分布",
    "type": "analysis",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立， $X$ 服从参数为1的指数分布， $Y$ 的概率分布为 $P\\{Y = -1\\} = p$ ， $P\\{Y = 1\\} = 1 - p (0 < p < 1)$ 。令 $Z = XY$ 。\n\n（I）求 $Z$ 的概率密度；  \n(II) $p$ 为何值时, $X$ 与 $Z$ 不相关;  \n(III) $X$ 与 $Z$ 是否相互独立？",
    "correctAnswer": "(Ⅰ) $f_Z(z)=\\begin{cases}p\\mathrm e^{z},&z<0\\\\(1-p)\\mathrm e^{-z},&z\\ge0\\end{cases}$；(Ⅱ) $p=\\dfrac12$；(Ⅲ) 不相互独立",
    "explanation": "【解】（I）因为 $X \\sim E(1)$ ，所以 $X$ 的分布函数为 $F(x) = \\begin{cases} 1 - \\mathrm{e}^{-x}, & x \\geqslant 0, \\\\ 0, & x < 0. \\end{cases}$\n\n$$\n\\begin{array}{l} F _ {Z} (z) = P \\{X Y \\leqslant z \\} = P \\{Y = - 1 \\} P \\{X Y \\leqslant z \\mid Y = - 1 \\} + P \\{Y = 1 \\} P \\{X Y \\leqslant z \\mid Y = 1 \\} \\\\ = p P \\{- X \\leqslant z \\} + (1 - p) P \\{X \\leqslant z \\} = p P \\{X \\geqslant - z \\} + (1 - p) P \\{X \\leqslant z \\} \\\\ = p [ 1 - P \\{X \\leqslant - z \\} ] + (1 - p) P \\{X \\leqslant z \\} = p [ 1 - F (- z) ] + (1 - p) F (z), \\\\ \\end{array}\n$$\n\n当 $z < 0$ 时， $F_{Z}(z) = p\\mathrm{e}^{z}$\n\n当 $z \\geqslant 0$ 时， $F_{Z}(z) = p + (1 - p)(1 - \\mathrm{e}^{-z})$\n\n故 $f_{Z}(z) = \\left\\{ \\begin{array}{ll} p \\mathrm{e}^{z}, & z < 0, \\\\ (1 - p) \\mathrm{e}^{-z}, & z \\geqslant 0. \\end{array} \\right.$\n\n$$\n\\begin{array}{l} (\\mathrm {I I}) \\operatorname {C o v} (X, Z) = \\operatorname {C o v} (X, X Y) = E \\left(X ^ {2} Y\\right) - E (X) \\cdot E (X Y) \\\\ = E \\left(X ^ {2}\\right) E (Y) - \\left[ E (X) \\right] ^ {2} E (Y) = D (X) \\cdot E (Y), \\\\ \\end{array}\n$$\n\n因为 $X \\sim E(1)$ ，所以 $E(X) = 1, D(X) = 1$\n\n又因为 $Y\\sim \\left( \\begin{array}{cc} - 1 & 1\\\\ p & 1 - p \\end{array} \\right)$ ，所以 $E(Y) = (-1)p + (1 - p) = 1 - 2p$\n\n$X$ 与 $Z$ 不相关的充分必要条件是 $\\operatorname{Cov}(X,Z) = 0$\n\n故当 $p = \\frac{1}{2}$ 时， $X$ 与 $Z$ 不相关.\n\n（Ⅲ）设 $F(x,y)$ 为 $(X,Z)$ 的联合分布函数，\n\n$$\n\\begin{array}{l} F (1, 1) = P \\{X \\leqslant 1, Z \\leqslant 1 \\} = P \\{X \\leqslant 1, X Y \\leqslant 1 \\} \\\\ = P \\{Y = - 1 \\} P \\{X \\leqslant 1, X Y \\leqslant 1 \\mid Y = - 1 \\} + P \\{Y = 1 \\} P \\{X \\leqslant 1, X Y \\leqslant 1 \\mid Y = 1 \\} \\\\ = \\frac {1}{2} P \\{X \\leqslant 1, - X \\leqslant 1 \\} + \\frac {1}{2} P \\{X \\leqslant 1 \\} = \\frac {1}{2} P \\{- 1 \\leqslant X \\leqslant 1 \\} + \\frac {1}{2} P \\{X \\leqslant 1 \\} \\\\ = P \\{X \\leqslant 1 \\} = F (1) = 1 - \\frac {1}{\\mathrm {e}}, \\\\ \\end{array}\n$$\n\n$$\nF _ {X} (1) = P \\{X \\leqslant 1 \\} = 1 - \\frac {1}{\\mathrm {e}},\n$$\n\n$$\n\\begin{array}{l} F _ {Z} (1) = P \\{X Y \\leqslant 1 \\} = P \\{Y = - 1 \\} P \\{X Y \\leqslant 1 \\mid Y = - 1 \\} + P \\{Y = 1 \\} P \\{X Y \\leqslant 1 \\mid Y = 1 \\} \\\\ = \\frac {1}{2} P \\{- X \\leqslant 1 \\} + \\frac {1}{2} P \\{X \\leqslant 1 \\} = \\frac {1}{2} P \\{X \\geqslant - 1 \\} + \\frac {1}{2} P \\{X \\leqslant 1 \\} \\\\ = \\frac {1}{2} + \\frac {1}{2} \\left(1 - \\frac {1}{\\mathrm {e}}\\right) = 1 - \\frac {1}{2 \\mathrm {e}}, \\\\ \\end{array}\n$$\n\n因为 $F(1,1)\\neq F_{X}(1)\\cdot F_{Z}(1)$ ，所以 $X$ 与 $Z$ 不相互独立.",
    "steps": [
     "全概率公式：$F_Z(z)=pP\\{-X\\le z\\}+(1-p)P\\{X\\le z\\}$；$z<0$ 时 $F_Z=p\\mathrm e^{z}$，$z\\ge0$ 时 $F_Z=p+(1-p)(1-\\mathrm e^{-z})$，求导得 $f_Z$。",
     "$\\operatorname{Cov}(X,Z)=E(X^2)E(Y)-[E(X)]^2E(Y)=D(X)E(Y)=1-2p$，令其为 0 得 $p=\\frac12$。",
     "取 $p=\\frac12$ 判断独立性（$p\\ne\\frac12$ 时已相关，必不独立）：$P\\{X\\le1,Z\\le1\\}=P\\{X\\le1\\}=1-\\mathrm e^{-1}$，而 $P\\{X\\le1\\}P\\{Z\\le1\\}=(1-\\mathrm e^{-1})(1-\\frac1{2\\mathrm e})$，二者不等。",
     "故 $X$ 与 $Z$ 不相互独立。"
    ],
    "keyPoints": [
     "多维随机变量及其分布",
     "二维随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2019-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·矩估计和最大似然估计",
    "type": "analysis",
    "question": "设总体 $X$ 的概率密度为\n\n$$\nf (x; \\sigma^ {2}) = \\left\\{ \\begin{array}{l l} \\frac {A}{\\sigma} \\mathrm {e} ^ {- \\frac {(x - \\mu) ^ {2}}{2 \\sigma^ {2}}}, & x \\geqslant \\mu , \\\\ 0, & x <   \\mu , \\end{array} \\right.\n$$\n\n其中 $\\mu$ 是已知参数， $\\sigma > 0$ 是未知参数， $A$ 是常数. $X_{1}, X_{2}, \\dots, X_{n}$ 是来自总体 $X$ 的简单随机样本.\n\n(I) 求 $A$ ;   \n（Ⅱ）求 $\\sigma^2$ 的最大似然估计量",
    "correctAnswer": "(Ⅰ) $A=\\sqrt{\\dfrac{2}{\\pi}}$；(Ⅱ) $\\hat{\\sigma}^2=\\dfrac1n\\sum\\limits_{i=1}^n(X_i-\\mu)^2$",
    "explanation": "【解】（I）由归一性得\n\n$$\n\\begin{array}{l} 1 = \\int_ {\\mu} ^ {+ \\infty} \\frac {A}{\\sigma} e ^ {- \\frac {(x - \\mu) ^ {2}}{2 \\sigma^ {2}}} d x = A \\int_ {\\mu} ^ {+ \\infty} e ^ {- \\frac {1}{2} (\\frac {x - \\mu}{\\sigma}) ^ {2}} d \\left(\\frac {x - \\mu}{\\sigma}\\right) = A \\int_ {0} ^ {+ \\infty} e ^ {- \\frac {x ^ {2}}{2}} d x \\\\ = \\sqrt {2 \\pi} A \\int_ {0} ^ {+ \\infty} \\frac {1}{\\sqrt {2 \\pi}} e ^ {- \\frac {x ^ {2}}{2}} d x = \\frac {\\sqrt {2 \\pi}}{2} A \\int_ {- \\infty} ^ {+ \\infty} \\frac {1}{\\sqrt {2 \\pi}} e ^ {- \\frac {x ^ {2}}{2}} d x = \\frac {\\sqrt {2 \\pi}}{2} A, \\\\ \\end{array}\n$$\n\n解得 $A = \\sqrt{\\frac{2}{\\pi}}$\n\n$\\left(\\mathrm{II}\\right)L\\left(\\sigma^{2}\\right) = \\frac{A^{n}}{\\left(\\sigma^{2}\\right)^{\\frac{n}{2}}}\\mathrm{e}^{-\\frac{1}{2\\sigma^{2}}\\sum_{i = 1}^{n}(x_{i} - \\mu)^{2}},$\n\n$$\n\\ln L (\\sigma^ {2}) = n \\ln A - \\frac {n}{2} \\ln \\sigma^ {2} - \\frac {1}{2 \\sigma^ {2}} \\sum_ {i = 1} ^ {n} (x _ {i} - \\mu) ^ {2},\n$$\n\n由 $\\frac{\\mathrm{d}}{\\mathrm{d}\\sigma^2}\\ln L(\\sigma^2) = -\\frac{n}{2} \\cdot \\frac{1}{\\sigma^2} + \\frac{1}{2\\sigma^4}\\sum_{i=1}^{n}(x_i - \\mu)^2 = 0$ 得\n\n$\\sigma^2$ 的最大似然估计值为 $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum_{i = 1}^{n}(x_i - \\mu)^2,$\n\n故 $\\sigma^2$ 的最大似然估计量为 $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum_{i = 1}^{n}(X_i - \\mu)^2.$",
    "steps": [
     "归一性：$1=\\int_\\mu^{+\\infty}\\frac A\\sigma\\mathrm e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}\\mathrm dx=A\\int_0^{+\\infty}\\mathrm e^{-\\frac{t^2}{2}}\\mathrm dt=A\\sqrt{\\frac\\pi2}$，得 $A=\\sqrt{2/\\pi}$。",
     "似然函数（$x_i\\ge\\mu$）：$L(\\sigma^2)=A^n(\\sigma^2)^{-\\frac n2}\\exp\\left\\{-\\frac1{2\\sigma^2}\\sum(x_i-\\mu)^2\\right\\}$。",
     "$\\frac{\\mathrm d\\ln L}{\\mathrm d\\sigma^2}=-\\frac{n}{2\\sigma^2}+\\frac{1}{2\\sigma^4}\\sum(x_i-\\mu)^2=0$，得 $\\hat\\sigma^2=\\frac1n\\sum(X_i-\\mu)^2$。"
    ],
    "keyPoints": [
     "参数估计与假设检验",
     "矩估计和最大似然估计"
    ],
    "difficulty": "困难",
    "tags": [
     "2019真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2018",
  "year": 2018,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2018 全国统考",
  "title": "2018 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2018 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2018年考研数学(一)真题.md（题面 Markdown）",
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/solutions/2018年解析/2018年解析.md（解析，旧数据即由此转换）",
   "https://csgraduates.com/study_methods/math/math1/2018/（逐题题面、答案与知识点标签）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_images/数学一/2018/Qxx_*.png 原卷逐题截图与 answers/Qxx_*_answer.png 答案截图；kaoyan_math_images/数学一/answers.json 选择题答案）"
  ],
  "questions": [
   {
    "id": "m1-2018-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的概念",
    "type": "choice",
    "question": "下列函数中, 在 $x = 0$ 处不可导的是( )",
    "options": [
     "A. $f(x) = |x| \\sin |x|$",
     "B. $f(x) = |x| \\sin \\sqrt{|x|}$",
     "C. $f(x) = \\cos |x|$",
     "D. $f(x) = \\cos{\\sqrt{|x|}}$"
    ],
    "correctAnswer": "D",
    "explanation": "方法一 对 $f(x) = \\cos \\sqrt{|x|}$\n\n$\\lim_{x \\to 0} \\frac{f(x) - f(0)}{x} = \\lim_{x \\to 0} \\frac{\\cos \\sqrt{|x|} - 1}{x} = -\\frac{1}{2} \\lim_{x \\to 0} \\frac{|x|}{x}$ 不存在，即 $f(x) = \\cos \\sqrt{|x|}$ 在 $x = 0$ 处不可导，应选(D).\n\n方法二\n\n当 $f(x) = |x|\\sin |x|$ 时， $f(x) - f(0) \\sim x^2, f(x)$ 在 $x = 0$ 处可导且导数为0，不选(A)；当 $f(x) = |x|\\sin \\sqrt{|x|}$ 时， $f(x) - f(0) \\sim |x|^{\\frac{3}{2}}, f(x)$ 在 $x = 0$ 处可导且导数为0，不选(B)；\n\n当 $f(x) = \\cos |x|$ 时， $f(x) - f(0) \\sim -\\frac{1}{2} x^2$ ， $f(x)$ 在 $x = 0$ 处可导且导数为 0，不选 (C)，应选 (D).",
    "keyPoints": [
     "导数与微分的概念"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数微分学的几何应用",
    "type": "choice",
    "question": "过点 $(1,0,0), (0,1,0)$ , 且与曲面 $z = x^2 + y^2$ 相切的平面为( )",
    "options": [
     "A. $z = 0$ 与 $x + y - z = 1$",
     "B. $z = 0$ 与 $2x + 2y - z = 2$",
     "C. $x = y$ 与 $x + y - z = 1$",
     "D. $x = y$ 与 $2x + 2y - z = 2$"
    ],
    "correctAnswer": "B",
    "explanation": "设切点为 $(x_0, y_0, z_0)$ ，则\n\n$$\n\\left\\{ \\begin{array}{l} z _ {0} = x _ {0} ^ {2} + y _ {0} ^ {2}, \\\\ (2 x _ {0}, 2 y _ {0}, - 1) \\cdot (1, - 1, 0) = 0, \\\\ (2 x _ {0}, 2 y _ {0}, - 1) \\cdot (x _ {0} - 1, y _ {0}, z _ {0}) = 0, \\end{array} \\right.\n$$\n\n解之得 $\\begin{cases} x_0 = 0, \\\\ y_0 = 0, \\\\ z_0 = 0, \\end{cases}$ 或 $\\begin{cases} x_0 = 1, \\\\ y_0 = 1, \\\\ z_0 = 2, \\end{cases}$\n\n故所求切平面为 $z = 0$ 或 $2x + 2y - z = 2$ . 应选(B).",
    "keyPoints": [
     "多元函数微分学的几何应用"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数的和函数及幂级数展开式",
    "type": "choice",
    "question": "$\\sum_{n=0}^{\\infty}(-1)^{n}\\frac{2n+3}{(2n+1)!}=$",
    "options": [
     "A. $\\sin 1 + \\cos 1$",
     "B. $2\\sin 1 + \\cos 1$",
     "C. $2 \\sin 1 + 2 \\cos 1$",
     "D. $2 \\sin 1 + 3 \\cos 1$"
    ],
    "correctAnswer": "B",
    "explanation": "$\\sum_{n = 0}^{\\infty}(-1)^{n}\\frac{2n + 3}{(2n + 1)!} = \\sum_{n = 0}^{\\infty}(-1)^{n}\\frac{1}{(2n)!} +2\\sum_{n = 0}^{\\infty}(-1)^{n}\\frac{1}{(2n + 1)!}$\n\n$$\n= \\cos 1 + 2 \\sin 1,\n$$\n\n应选（B）.",
    "keyPoints": [
     "幂级数的和函数及幂级数展开式"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的计算",
    "type": "choice",
    "question": "设 $M = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\frac{(1 + x)^2}{1 + x^2} \\mathrm{d}x, N = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\frac{1 + x}{\\mathrm{e}^x} \\mathrm{d}x, K = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} (1 + \\sqrt{\\cos x}) \\mathrm{d}x$ , 则( )",
    "options": [
     "A. $M > N > K$",
     "B. $M > K > N$",
     "C. $K > M > N$",
     "D. $K > N > M$"
    ],
    "correctAnswer": "C",
    "explanation": "$M = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\frac{(1 + x)^{2}}{1 + x^{2}}\\mathrm{d}x = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\left(1 + \\frac{2x}{1 + x^{2}}\\right)\\mathrm{d}x = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\mathrm{d}x = \\pi ,$\n\n当 $-\\frac{\\pi}{2} \\leqslant x \\leqslant \\frac{\\pi}{2}$ 时, $1 + \\sqrt{\\cos x} > 1 > \\frac{1 + x}{\\mathrm{e}^x}$ ,\n\n$\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}(1 + \\sqrt{\\cos x})\\mathrm{d}x > \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}1\\mathrm{d}x > \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\frac{1 + x}{\\mathrm{e}^x}\\mathrm{d}x$ ，即 $K > M > N.$ 应选(C).",
    "keyPoints": [
     "定积分的计算",
     "定积分的概念、性质及几何意义"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的相似与相似对角化",
    "type": "choice",
    "question": "下列矩阵中, 与矩阵 $\\left( \\begin{array}{lll}1 & 1 & 0\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right)$ 相似的为( )",
    "options": [
     "A. $\\left( \\begin{array}{rrr}1 & 1 & -1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right)$",
     "B. $\\left( \\begin{array}{rrr}1 & 0 & -1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right)$",
     "C. $\\left( \\begin{array}{rrr}1 & 1 & -1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$",
     "D. $\\left( \\begin{array}{rrr}1 & 0 & -1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$"
    ],
    "correctAnswer": "A",
    "explanation": "方法一\n\n令 $\\pmb {M} = \\left( \\begin{array}{lll}1 & 1 & 0\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right),\\pmb {A} = \\left( \\begin{array}{lll}1 & 1 & -1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right),\\pmb {B} = \\left( \\begin{array}{lll}1 & 0 & -1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right),$\n\n$$\n\\boldsymbol {C} = \\left( \\begin{array}{c c c} 1 & 1 & - 1 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right), \\boldsymbol {D} = \\left( \\begin{array}{c c c} 1 & 0 & - 1 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right),\n$$\n\n显然矩阵 $A, B, C, D$ 的特征值都是 $\\lambda_{1} = \\lambda_{2} = \\lambda_{3} = 1$\n\n$$\n\\begin{array}{l} \\boldsymbol {E} - \\boldsymbol {M} = \\left( \\begin{array}{c c c} 0 & - 1 & 0 \\\\ 0 & 0 & - 1 \\\\ 0 & 0 & 0 \\end{array} \\right), \\boldsymbol {E} - \\boldsymbol {A} = \\left( \\begin{array}{c c c} 0 & - 1 & 1 \\\\ 0 & 0 & - 1 \\\\ 0 & 0 & 0 \\end{array} \\right), \\boldsymbol {E} - \\boldsymbol {B} = \\left( \\begin{array}{c c c} 0 & 0 & 1 \\\\ 0 & 0 & - 1 \\\\ 0 & 0 & 0 \\end{array} \\right), \\\\ \\boldsymbol {E} - \\boldsymbol {C} = \\left( \\begin{array}{c c c} 0 & - 1 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{array} \\right), \\boldsymbol {E} - \\boldsymbol {D} = \\left( \\begin{array}{c c c} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{array} \\right), \\\\ \\end{array}\n$$\n\n因为 $r(\\pmb {E} - \\pmb {M}) = r(\\pmb {E} - \\pmb {A}) = 2$ ，所以应选（A）.\n\n方法二\n\n取 $\\pmb {P} = \\left( \\begin{array}{lll}1 & -1 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$ ，则 $P^{-1} = \\left( \\begin{array}{lll}1 & 1 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right),$\n\n因为 $P^{-1}\\left( \\begin{array}{lll}1 & 1 & -1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right)P = \\left( \\begin{array}{lll}1 & 1 & 0\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right)$ ，所以 $\\left( \\begin{array}{lll}1 & 1 & 0\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right)$ 与 $\\left( \\begin{array}{lll}1 & 1 & -1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right)$ 相似，应选（A）.",
    "keyPoints": [
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2018-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "choice",
    "question": "设 $A, B$ 为 $n$ 阶矩阵, 记 $r(X)$ 为矩阵 $X$ 的秩, $(X, Y)$ 表示分块矩阵, 则( )",
    "options": [
     "A. $r(\\mathbf{A}, \\mathbf{AB}) = r(\\mathbf{A})$",
     "B. $r(\\mathbf{A}, \\mathbf{B}\\mathbf{A}) = r(\\mathbf{A})$",
     "C. $r(\\mathbf{A}, \\mathbf{B}) = \\max \\{r(\\mathbf{A}), r(\\mathbf{B})\\}$",
     "D. $r(\\mathbf{A},\\mathbf{B}) = r(\\mathbf{A}^{\\mathrm{T}},\\mathbf{B}^{\\mathrm{T}})$"
    ],
    "correctAnswer": "A",
    "explanation": "$(A,AB) = A(E,B)$\n\n显然 $r(\\mathbf{A},\\mathbf{AB}) = r[\\mathbf{A}(\\mathbf{E},\\mathbf{B})]\\leqslant r(\\mathbf{A}),$\n\n又 $r(A, AB) \\geqslant r(A)$ ,\n\n于是 $r(\\mathbf{A},\\mathbf{AB}) = r(\\mathbf{A})$ ，应选（A）.",
    "keyPoints": [
     "矩阵的秩"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2018-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "choice",
    "question": "设随机变量 $X$ 的概率密度 $f(x)$ 满足 $f(1 + x) = f(1 - x)$ , 且 $\\int_0^2 f(x) \\, \\mathrm{d}x = 0.6$ , 则 $P\\{X < 0\\} =$ ( )",
    "options": [
     "A. 0.2",
     "B. 0.3",
     "C. 0.4",
     "D. 0.5"
    ],
    "correctAnswer": "A",
    "explanation": "$\\int_0^1 f(x)\\mathrm{d}x = \\int_1^2 f(x)\\mathrm{d}x = \\frac{1}{2}\\int_0^2 f(x)\\mathrm{d}x = 0.3,$\n\n$P(X < 0) = \\int_{-\\infty}^{0} f(x) \\, \\mathrm{d}x = \\int_{-\\infty}^{1} f(x) \\, \\mathrm{d}x - \\int_{0}^{1} f(x) \\, \\mathrm{d}x = 0.5 - 0.3 = 0.2$ ，应选(A).",
    "keyPoints": [
     "随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2018-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·假设检验",
    "type": "choice",
    "question": "设总体 $X$ 服从正态分布 $N(\\mu, \\sigma^2)$ . $X_1, X_2, \\dots, X_n$ 是来自总体 $X$ 的简单随机样本, 据此样本检验假设: $H_0: \\mu = \\mu_0, H_1: \\mu \\neq \\mu_0$ , 则( )",
    "options": [
     "A. 如果在检验水平 $\\alpha = 0.05$ 下拒绝 $H_{0}$ , 那么 $\\alpha = 0.01$ 下必拒绝 $H_{0}$",
     "B. 如果在检验水平 $\\alpha = 0.05$ 下拒绝 $H_{0}$ , 那么 $\\alpha = 0.01$ 下必接受 $H_{0}$",
     "C. 如果在检验水平 $\\alpha = 0.05$ 下接受 $H_{0}$ , 那么 $\\alpha = 0.01$ 下必拒绝 $H_{0}$",
     "D. 如果在检验水平 $\\alpha = 0.05$ 下接受 $H_{0}$ , 那么 $\\alpha = 0.01$ 下必接受 $H_{0}$"
    ],
    "correctAnswer": "D",
    "explanation": "若 $\\sigma^2$ 已知，则假设 $H_0$ 的接受域： $|u| < u_{\\frac{\\alpha}{2}}$ ，其中 $u_{\\frac{\\alpha}{2}}$ 为正态分布的 $\\frac{\\alpha}{2}$ （上）分位数。若 $\\sigma^2$ 未知，则假设 $H_0$ 的接受域： $|t| < t_{\\frac{\\alpha}{2}}(n - 1)$ ，其中 $t_{\\frac{\\alpha}{2}}(n - 1)$ 为自由度是 $n - 1$ 的 $t$ 分布的 $\\frac{\\alpha}{2}$ （上）分位数。显然检验水平 $\\alpha$ 变小，接受域都变大。应选(D)。",
    "keyPoints": [
     "假设检验"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2018-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·函数极限的计算",
    "type": "blank",
    "question": "若 $\\lim_{x \\to 0} \\left( \\frac{1 - \\tan x}{1 + \\tan x} \\right)^{\\frac{1}{\\sin kx}} = e$ ，则 $k = \\_$",
    "correctAnswer": "-2",
    "explanation": "因为 $\\lim_{x\\to 0}\\frac{1}{\\sin kx}\\cdot \\left(\\frac{1 - \\tan x}{1 + \\tan x} -1\\right) = \\lim_{x\\to 0}\\frac{1}{\\sin kx}\\cdot \\frac{-2\\tan x}{1 + \\tan x} = \\lim_{x\\to 0}\\frac{1}{kx}\\cdot \\frac{-2x}{1 + \\tan x} = -\\frac{2}{k},$\n\n故 $\\lim_{x\\to 0}\\left(\\frac{1 - \\tan x}{1 + \\tan x}\\right)^{\\frac{1}{\\sin kx}} = \\mathrm{e}^{-\\frac{2}{k}} = \\mathrm{e}$ 即 $k = -2$",
    "keyPoints": [
     "函数极限的计算",
     "确定极限中的参数"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·变限积分",
    "type": "blank",
    "question": "设函数 $f(x)$ 具有 2 阶连续导数. 若曲线 $y = f(x)$ 过点 $(0,0)$ 且与曲线 $y = 2^x$ 在点 $(1,2)$ 处相切, 则 $\\int_{0}^{1} x f''(x) \\mathrm{d}x =$ ________.",
    "correctAnswer": "$2(\\ln 2 - 1)$",
    "explanation": "$f^{\\prime}(1) = (2^{x})^{\\prime}\\big|_{x = 1} = 2\\ln 2,$\n\n$$\n\\begin{array}{l} \\int_ {0} ^ {1} x f ^ {\\prime \\prime} (x) d x = \\int_ {0} ^ {1} x d f ^ {\\prime} (x) = x f ^ {\\prime} (x) \\left| _ {0} ^ {1} - \\int_ {0} ^ {1} f ^ {\\prime} (x) d x = f ^ {\\prime} (1) - f (1) + f (0) \\right. \\\\ = 2 \\ln 2 - 2 = 2 (\\ln 2 - 1). \\\\ \\end{array}\n$$",
    "keyPoints": [
     "变限积分",
     "导数的几何意义"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·旋度的定义",
    "type": "blank",
    "question": "设 $F(x, y, z) = xy \\mathbf{i} - yz \\mathbf{j} + zx \\mathbf{k}$ , 则 $\\operatorname{rot} F(1, 1, 0) =$ ______.",
    "correctAnswer": "$\\boldsymbol{i}-\\boldsymbol{k}$",
    "explanation": "rot $\\pmb {F}(1,1,0) = \\left| \\begin{array}{ccc}\\pmb {i} & \\pmb {j} & \\pmb {k}\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ xy & -yz & zx \\end{array} \\right|_{(1,1,0)} = (y\\pmb {i} - z\\pmb {j} - x\\pmb {k})\\bigg|_{(1,1,0)} = \\pmb {i} - \\pmb {k}.$",
    "keyPoints": [
     "旋度的定义"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第一类曲线积分",
    "type": "blank",
    "question": "设 $L$ 为球面 $x^{2} + y^{2} + z^{2} = 1$ 与平面 $x + y + z = 0$ 的交线, 则 $\\oint_{L} xy \\, \\mathrm{d}s =$ ______.",
    "correctAnswer": "$-\\frac{\\pi}{3}$",
    "explanation": "$\\oint_{L}xy\\mathrm{d}s = \\frac{1}{3}\\oint_{L}(xy + yz + xz)\\mathrm{d}s = \\frac{1}{6}\\oint_{L}[(x + y + z)^{2} - (x^{2} + y^{2} + z^{2})]\\mathrm{d}s$\n\n$$\n= - \\frac {1}{6} \\oint_ {L} d s = - \\frac {\\pi}{3}.\n$$",
    "keyPoints": [
     "第一类曲线积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的特征值与特征向量",
    "type": "blank",
    "question": "设 2 阶矩阵 $\\mathbf{A}$ 有两个不同特征值, $\\alpha_{1}, \\alpha_{2}$ 是 $\\mathbf{A}$ 的线性无关的特征向量, 且满足 $A^{2}(\\alpha_{1} + \\alpha_{2}) = \\alpha_{1} + \\alpha_{2}$ , 则 $|\\mathbf{A}| =$ ______.",
    "correctAnswer": "-1",
    "explanation": "$\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2}$ 是 $\\mathbf{A}$ 的线性无关的特征向量，则 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2}$ 是 $A^2$ 的线性无关的特征向量.\n\n由 $A^2 (\\alpha_1 + \\alpha_2) = \\alpha_1 + \\alpha_2$ ，得 $\\alpha_{1} + \\alpha_{2}$ 也为 $A^2$ 的特征向量，因此 $A^2$ 有二重特征值 $\\lambda = 1$ 因为 $\\mathbf{A}$ 有两个不同的特征值，所以 $\\mathbf{A}$ 的特征值为 $\\lambda_{1} = -1,\\lambda_{2} = 1$ ，于是 $|\\textbf{A}| = -1$",
    "keyPoints": [
     "矩阵的特征值与特征向量",
     "特征值与特征向量"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2018-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率",
    "type": "blank",
    "question": "设随机事件 $A$ 与 $B$ 相互独立, $A$ 与 $C$ 相互独立, $BC = \\varnothing$ . 若 $P(A) = P(B) = \\frac{1}{2}, P(AC \\mid AB \\cup C) = \\frac{1}{4}$ , 则 $P(C) = \\_$ .",
    "correctAnswer": "$\\frac{1}{4}$",
    "explanation": "由 $BC = \\varnothing$ ，得 $P(BC) = 0$ ，因为 $ABC\\subset BC$ ，所以 $P(ABC) = 0$\n\n$$\n\\begin{array}{l} P (A C \\mid A B \\cup C) = \\frac {P [ A C (A B \\cup C) ]}{P (A B \\cup C)} = \\frac {P [ (A B C) \\cup (A C) ]}{P (A B \\cup C)} = \\frac {P (A C)}{P (A B \\cup C)} \\\\ = \\frac {P (A) P (C)}{P (A) P (B) + P (C) - P (A B C)} = \\frac {\\frac {1}{2} P (C)}{\\frac {1}{2} \\times \\frac {1}{2} + P (C) - 0} = \\frac {1}{4}, \\\\ \\end{array}\n$$\n\n解得 $P(C) = \\frac{1}{4}$ .",
    "keyPoints": [
     "随机事件和概率"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2018-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·不定积分的计算",
    "type": "analysis",
    "question": "求不定积分 $\\int \\mathrm{e}^{2x}\\arctan{\\sqrt{\\mathrm{e}^x - 1}}\\mathrm{d}x.$",
    "correctAnswer": "$\\dfrac12\\mathrm e^{2x}\\arctan\\sqrt{\\mathrm e^x-1}-\\dfrac16(\\mathrm e^x-1)^{\\frac32}-\\dfrac12\\sqrt{\\mathrm e^x-1}+C$",
    "explanation": "$\\int \\mathrm{e}^{2x}\\arctan \\sqrt{\\mathrm{e}^x - 1}\\mathrm{d}x$\n\n$$\n\\begin{array}{l} = \\frac {1}{2} \\int \\arctan \\sqrt {\\mathrm {e} ^ {x} - 1} \\mathrm {d e} ^ {2 x} = \\frac {1}{2} \\mathrm {e} ^ {2 x} \\arctan \\sqrt {\\mathrm {e} ^ {x} - 1} - \\frac {1}{2} \\int \\mathrm {e} ^ {2 x} \\operatorname {d a r c t a n} \\sqrt {\\mathrm {e} ^ {x} - 1} \\\\ = \\frac {1}{2} \\mathrm {e} ^ {2 x} \\arctan \\sqrt {\\mathrm {e} ^ {x} - 1} - \\frac {1}{4} \\int \\frac {\\mathrm {e} ^ {2 x}}{\\sqrt {\\mathrm {e} ^ {x} - 1}} \\mathrm {d} x = \\frac {1}{2} \\mathrm {e} ^ {2 x} \\arctan \\sqrt {\\mathrm {e} ^ {x} - 1} - \\frac {1}{2} \\int \\mathrm {e} ^ {x} \\mathrm {d} \\sqrt {\\mathrm {e} ^ {x} - 1} \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} = \\frac {1}{2} e ^ {2 x} \\arctan \\sqrt {e ^ {x} - 1} - \\frac {1}{2} (e ^ {x} \\sqrt {e ^ {x} - 1} - \\int \\sqrt {e ^ {x} - 1} d e ^ {x}) \\\\ = \\frac {1}{2} e ^ {2 x} \\arctan \\sqrt {e ^ {x} - 1} - \\frac {1}{2} \\left[ e ^ {x} \\sqrt {e ^ {x} - 1} - \\frac {2}{3} (e ^ {x} - 1) ^ {\\frac {3}{2}} \\right] + C \\\\ = \\frac {1}{2} e ^ {2 x} \\arctan \\sqrt {e ^ {x} - 1} - \\frac {1}{6} (e ^ {x} + 2) \\sqrt {e ^ {x} - 1} + C. \\\\ \\end{array}\n$$",
    "steps": [
     "分部积分：原式 $=\\frac12\\mathrm e^{2x}\\arctan\\sqrt{\\mathrm e^x-1}-\\frac12\\int\\mathrm e^{2x}\\cdot\\frac{1}{\\mathrm e^x}\\cdot\\frac{\\mathrm e^x}{2\\sqrt{\\mathrm e^x-1}}\\mathrm dx=\\frac12\\mathrm e^{2x}\\arctan\\sqrt{\\mathrm e^x-1}-\\frac14\\int\\frac{\\mathrm e^{2x}}{\\sqrt{\\mathrm e^x-1}}\\mathrm dx$。",
     "令 $t=\\sqrt{\\mathrm e^x-1}$，$\\mathrm e^x=t^2+1$，$\\mathrm dx=\\frac{2t}{t^2+1}\\mathrm dt$：$\\int\\frac{\\mathrm e^{2x}}{\\sqrt{\\mathrm e^x-1}}\\mathrm dx=2\\int(t^2+1)\\mathrm dt=\\frac23t^3+2t$。",
     "故原式 $=\\frac12\\mathrm e^{2x}\\arctan t-\\frac16t^3-\\frac12t+C$（对结果求导用 sympy 验算）。"
    ],
    "keyPoints": [
     "不定积分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·函数的单调性、极值与最值",
    "type": "analysis",
    "question": "将长为 $2 \\mathrm{~m}$ 的铁丝分成三段, 依次围成圆、正方形与正三角形. 三个图形的面积之和是否存在最小值? 若存在, 求出最小值.",
    "correctAnswer": "存在最小值，最小值为 $\\dfrac{1}{\\pi+4+3\\sqrt3}$",
    "explanation": "设铁丝分成的三段长分别是 $x, y, z$ ，则 $x + y + z = 2$ ，且依次围成的圆、正方形与正三角形三个图形的面积之和为\n\n$$\nf (x, y, z) = \\pi \\left(\\frac {x}{2 \\pi}\\right) ^ {2} + \\left(\\frac {y}{4}\\right) ^ {2} + \\frac {\\sqrt {3}}{4} \\left(\\frac {z}{3}\\right) ^ {2} = \\frac {x ^ {2}}{4 \\pi} + \\frac {y ^ {2}}{1 6} + \\frac {\\sqrt {3}}{3 6} z ^ {2},\n$$\n\n构造拉格朗日函数： $L(x,y,z,\\lambda) = \\frac{x^2}{4\\pi} +\\frac{y^2}{16} +\\frac{\\sqrt{3}}{36} z^2 +\\lambda (x + y + z - 2)$\n\n令 $\\begin{cases} L_{x}^{\\prime} = \\frac{x}{2\\pi} + \\lambda = 0, \\\\ L_{y}^{\\prime} = \\frac{y}{8} + \\lambda = 0, \\\\ L_{z}^{\\prime} = \\frac{\\sqrt{3}}{18} z + \\lambda = 0, \\\\ L_{\\lambda}^{\\prime} = x + y + z - 2 = 0, \\end{cases}$ 得 $\\left\\{ \\begin{array}{l} x_0 = \\frac{2\\pi}{\\pi + 4 + 3\\sqrt{3}}, \\\\ y_0 = \\frac{8}{\\pi + 4 + 3\\sqrt{3}}, \\\\ z_0 = \\frac{6\\sqrt{3}}{\\pi + 4 + 3\\sqrt{3}}, \\end{array} \\right.$ 此时 $f(x_0, y_0, z_0) = \\frac{1}{\\pi + 4 + 3\\sqrt{3}}$\n\n又当 $x + y + z = 2,xyz = 0$ 时， $f(x,y,z)$ 的最小值为 $f\\left(0,\\frac{8}{4 + 3\\sqrt{3}},\\frac{6\\sqrt{3}}{4 + 3\\sqrt{3}}\\right) = \\frac{1}{4 + 3\\sqrt{3}}.$ 所以三个图形的面积之和存在最小值，最小值为 $f(x_0,y_0,z_0) = \\frac{1}{\\pi + 4 + 3\\sqrt{3}}.$",
    "steps": [
     "设圆、正方形、正三角形的周长为 $x,y,z$，$x+y+z=2$，面积和 $S=\\frac{x^2}{4\\pi}+\\frac{y^2}{16}+\\frac{\\sqrt3z^2}{36}$。",
     "拉格朗日乘数法：$\\frac{x}{2\\pi}=\\frac y8=\\frac{\\sqrt3z}{18}=\\lambda$，即 $x=2\\pi\\lambda,\\ y=8\\lambda,\\ z=6\\sqrt3\\lambda$，代入约束得 $\\lambda=\\frac{1}{\\pi+4+3\\sqrt3}$。",
     "此时 $S=\\frac\\lambda2(x+y+z)=\\lambda=\\frac{1}{\\pi+4+3\\sqrt3}$。",
     "$S$ 为正定二次型，在闭集 $\\{x,y,z\\ge0,x+y+z=2\\}$ 上连续必有最小值；与某段为 0 的边界情形比较，内部驻点值更小，故最小值为 $\\frac{1}{\\pi+4+3\\sqrt3}$（sympy 求解验算）。"
    ],
    "keyPoints": [
     "函数的单调性、极值与最值",
     "多元函数的极值问题"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分",
    "type": "analysis",
    "question": "设 $\\Sigma$ 是曲面 $x = \\sqrt{1 - 3y^2 - 3z^2}$ 的前侧，计算曲面积分 $I = \\iint_{\\Sigma} x \\, \\mathrm{d}y \\, \\mathrm{d}z + (y^3 + 2) \\, \\mathrm{d}z \\, \\mathrm{d}x + z^3 \\, \\mathrm{d}x \\, \\mathrm{d}y.$",
    "correctAnswer": "$I=\\dfrac{14\\pi}{45}$",
    "explanation": "补曲面 $\\Sigma_{1}:\\left\\{ \\begin{array}{l}x = 0,\\\\ 3y^{2} + 3z^{2} = 1, \\end{array} \\right.$ 取后侧， $\\Omega$ 为 $\\Sigma$ 与 $\\Sigma_{1}$ 所围成的立体.利用高斯公式可得\n\n$$\n\\begin{array}{l} I = \\iint_ {\\Sigma + \\Sigma_ {1}} x \\mathrm {d} y \\mathrm {d} z + (y ^ {3} + 2) \\mathrm {d} z \\mathrm {d} x + z ^ {3} \\mathrm {d} x \\mathrm {d} y - \\iint_ {\\Sigma_ {1}} x \\mathrm {d} y \\mathrm {d} z + (y ^ {3} + 2) \\mathrm {d} z \\mathrm {d} x + z ^ {3} \\mathrm {d} x \\mathrm {d} y \\\\ = \\iiint_ {\\Omega} (1 + 3 y ^ {2} + 3 z ^ {2}) d x d y d z - 0 = \\iiint_ {\\Omega} (1 + 3 y ^ {2} + 3 z ^ {2}) d x d y d z \\\\ \\end{array}\n$$\n\n利用柱坐标变换 $y = r\\cos \\theta, z = r\\sin \\theta, x = x$ 得\n\n$$\n\\begin{array}{l} \\iiint_ {\\Omega} (1 + 3 y ^ {2} + 3 z ^ {2}) \\mathrm {d} x \\mathrm {d} y \\mathrm {d} z = \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {\\frac {\\sqrt {3}}{3}} \\mathrm {d} r \\int_ {0} ^ {\\sqrt {1 - 3 r ^ {2}}} (1 + 3 r ^ {2}) r \\mathrm {d} x \\\\ = 2 \\pi \\int_ {0} ^ {\\frac {\\sqrt {3}}{3}} \\sqrt {1 - 3 r ^ {2}} (1 + 3 r ^ {2}) r d r = \\frac {2 \\pi}{3} \\int_ {0} ^ {1} (2 - t ^ {2}) t ^ {2} d t = \\frac {1 4 \\pi}{4 5}. \\\\ \\end{array}\n$$",
    "steps": [
     "补平面 $\\Sigma_1:x=0\\ (3y^2+3z^2\\le1)$，取后侧，与 $\\Sigma$ 围成 $\\Omega:0\\le x\\le\\sqrt{1-3y^2-3z^2}$，$\\Sigma+\\Sigma_1$ 为外侧。",
     "高斯公式：$\\operatorname{div}=1+3y^2+3z^2$，$\\iiint_\\Omega(1+3y^2+3z^2)\\mathrm dV=\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{1/\\sqrt3}(1+3r^2)\\sqrt{1-3r^2}\\,r\\,\\mathrm dr=\\frac{14\\pi}{45}$。",
     "在 $\\Sigma_1$ 上 $x=0$，且 $\\mathrm dz\\mathrm dx=\\mathrm dx\\mathrm dy=0$，积分为 0。",
     "故 $I=\\frac{14\\pi}{45}$（sympy 验算）。"
    ],
    "keyPoints": [
     "第二类曲面积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·一阶非齐次线性微分方程",
    "type": "analysis",
    "question": "已知微分方程 $y' + y = f(x)$ ，其中 $f(x)$ 是 $\\mathbf{R}$ 上的连续函数\n\n（I）若 $f(x) = x$ ，求方程的通解；  \n（Ⅱ）若 $f(x)$ 是周期为 $T$ 的函数，证明：方程存在唯一的以 $T$ 为周期的解",
    "correctAnswer": "(I) $y=x-1+C\\mathrm e^{-x}$；(II) 证明见解析",
    "explanation": "（I）当 $f(x) = x$ 时，方程化为 $y^\\prime +y = x$ ，其通解为\n\n$$\ny = \\mathrm {e} ^ {- x} (C + \\int x \\mathrm {e} ^ {x} \\mathrm {d} x) = \\mathrm {e} ^ {- x} (C + x \\mathrm {e} ^ {x} - \\mathrm {e} ^ {x}) = C \\mathrm {e} ^ {- x} + x - 1.\n$$\n\n（Ⅱ）方程 $y' + y = f(x)$ 的通解为 $y = \\mathrm{e}^{-\\int_0^x \\mathrm{d}t} \\left[ C + \\int_0^x \\mathrm{e}^{\\int_0^t \\mathrm{d}s} f(t) \\, \\mathrm{d}t \\right]$ ，\n\n即 $y = \\mathrm{e}^{-x}\\left[C + \\int_0^x\\mathrm{e}^t f(t)\\mathrm{d}t\\right].$\n\n得 $y(x + T) - y(x) = \\mathrm{e}^{-x}\\left[\\left(\\frac{1}{\\mathrm{e}^T} - 1\\right)C + \\frac{1}{\\mathrm{e}^T}\\int_0^{x + T}\\mathrm{e}^t f(t)\\mathrm{d}t - \\int_0^x\\mathrm{e}^t f(t)\\mathrm{d}t\\right]$\n\n若 $f(x)$ 是周期为 $T$ 的连续函数，则\n\n$$\n\\begin{array}{l} \\frac {1}{\\mathrm {e} ^ {T}} \\int_ {0} ^ {x + T} \\mathrm {e} ^ {t} f (t) \\mathrm {d} t = \\frac {1}{\\mathrm {e} ^ {T}} \\int_ {0} ^ {T} \\mathrm {e} ^ {t} f (t) \\mathrm {d} t + \\frac {1}{\\mathrm {e} ^ {T}} \\int_ {T} ^ {x + T} \\mathrm {e} ^ {t} f (t) \\mathrm {d} t \\\\ = \\frac {1}{\\mathrm {e} ^ {T}} \\int_ {0} ^ {T} \\mathrm {e} ^ {t} f (t) \\mathrm {d} t + \\frac {1}{\\mathrm {e} ^ {T}} \\int_ {0} ^ {x} \\mathrm {e} ^ {u + T} f (u + T) \\mathrm {d} u \\\\ = \\frac {1}{\\mathrm {e} ^ {T}} \\int_ {0} ^ {T} \\mathrm {e} ^ {t} f (t) \\mathrm {d} t + \\frac {1}{\\mathrm {e} ^ {T}} \\int_ {0} ^ {x} \\mathrm {e} ^ {T} \\mathrm {e} ^ {u} f (u) \\mathrm {d} u = \\frac {1}{\\mathrm {e} ^ {T}} \\int_ {0} ^ {T} \\mathrm {e} ^ {t} f (t) \\mathrm {d} t + \\int_ {0} ^ {x} \\mathrm {e} ^ {s} f (t) \\mathrm {d} t \\\\ \\end{array}\n$$\n\n于是 $y(x + T) - y(x) = \\mathrm{e}^{-x}\\left[\\left(\\frac{1}{\\mathrm{e}^T} - 1\\right)C + \\frac{1}{\\mathrm{e}^T}\\int_0^T\\mathrm{e}^t f(t)\\mathrm{d}t\\right]$ ,\n\n因此当且仅当 $C = \\frac{1}{\\mathrm{e}^T - 1}\\int_0^T\\mathrm{e}^t f(t)\\mathrm{d}t$ 时， $y(x + T) - y(x) = 0$ ，即方程存在唯一的以 $T$ 为周期的解.",
    "steps": [
     "(I) 一阶线性方程：$y=\\mathrm e^{-x}\\left(\\int x\\mathrm e^x\\mathrm dx+C\\right)=x-1+C\\mathrm e^{-x}$。",
     "(II) 通解 $y(x)=\\mathrm e^{-x}\\left(C+\\int_0^x\\mathrm e^tf(t)\\mathrm dt\\right)$。",
     "利用 $f$ 的周期性：$y(x+T)-y(x)=\\mathrm e^{-x}\\left[(\\mathrm e^{-T}-1)C+\\mathrm e^{-T}\\int_0^T\\mathrm e^tf(t)\\mathrm dt\\right]$。",
     "它对所有 $x$ 为 0 当且仅当 $C=\\frac{1}{\\mathrm e^T-1}\\int_0^T\\mathrm e^tf(t)\\mathrm dt$，$C$ 唯一，故以 $T$ 为周期的解存在且唯一。"
    ],
    "keyPoints": [
     "一阶非齐次线性微分方程"
    ],
    "difficulty": "困难",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·常数项级数敛散性的判定",
    "type": "analysis",
    "question": "设数列 $\\{x_{n}\\}$ 满足： $x_{1} > 0, x_{n} \\mathrm{e}^{x_{n + 1}} = \\mathrm{e}^{x_{n}} - 1 (n = 1,2,\\dots)$ . 证明数列 $\\{x_{n}\\}$ 收敛，并求 $\\lim_{n\\to \\infty}x_n$",
    "correctAnswer": "$\\{x_n\\}$ 收敛，$\\lim_{n\\to\\infty}x_n=0$",
    "explanation": "【证明】因为 $x_{1} \\neq 0$ ，所以 $\\mathrm{e}^{x_2} = \\frac{\\mathrm{e}^{x_1} - 1}{x_1}$\n\n由微分中值定理，存在 $\\xi \\in (0,x_1)$ ，使得 $\\frac{\\mathrm{e}^{x_1} - 1}{x_1} = \\mathrm{e}^{\\xi}$ 即 $\\mathrm{e}^{x_2} = \\mathrm{e}^{\\xi}$ ，因此 $0 < x_{2} < x_{1}$\n\n假设 $0 < x_{n + 1} < x_n$ ，则 $\\mathrm{e}^{x_{n + 2}} = \\frac{\\mathrm{e}^{x_{n + 1}} - 1}{x_{n + 1}} = \\mathrm{e}^{\\eta}(0 < \\eta < x_{n + 1})$ ，得 $0 < x_{n + 2} < x_{n + 1}$ 。故 $\\{x_n\\}$ 是单调减少的数列，且有下界，从而 $\\{x_n\\}$ 收敛。\n\n设 $\\lim_{n\\to \\infty}x_n = a$ ，在等式 $x_{n}\\mathrm{e}^{x_{n + 1}} = \\mathrm{e}^{x_{n}} - 1$ 两边取极限，得 $a\\mathrm{e}^a = \\mathrm{e}^a -1$ ，显然 $a = 0$ 为其解又令 $f(x) = x\\mathrm{e}^{x} - \\mathrm{e}^{x} + 1$ ，则 $f^{\\prime}(x) = x\\mathrm{e}^{x}$\n\n当 $x > 0$ 时， $f^{\\prime}(x) = x\\mathrm{e}^{x} > 0$ ，函数 $f(x)$ 在 $[0, + \\infty)$ 上单调增加，\n\n所以 $a = 0$ 是方程 $a\\mathrm{e}^a = \\mathrm{e}^a -1$ 在 $[0, + \\infty)$ 上的唯一解，故 $\\lim_{n\\to \\infty}x_n = 0$",
    "steps": [
     "$x_{n+1}=\\ln\\frac{\\mathrm e^{x_n}-1}{x_n}$。因 $x>0$ 时 $\\mathrm e^x-1>x$，归纳得 $x_n>0$。",
     "$x_{n+1}-x_n=\\ln\\frac{\\mathrm e^{x_n}-1}{x_n\\mathrm e^{x_n}}$；令 $g(x)=x\\mathrm e^x-\\mathrm e^x+1$，$g(0)=0,\\ g'(x)=x\\mathrm e^x>0$，故 $\\mathrm e^x-1<x\\mathrm e^x$，$x_{n+1}<x_n$。",
     "单调递减有下界 0，极限 $a\\ge0$ 存在，满足 $a\\mathrm e^a=\\mathrm e^a-1$。",
     "由 $g$ 在 $[0,+\\infty)$ 严格增且 $g(0)=0$，唯一解为 $a=0$。"
    ],
    "keyPoints": [
     "常数项级数敛散性的判定",
     "数列敛散性的判定"
    ],
    "difficulty": "困难",
    "tags": [
     "2018真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2018-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "analysis",
    "question": "设实二次型 $f(x_{1},x_{2},x_{3}) = (x_{1} - x_{2} + x_{3})^{2} + (x_{2} + x_{3})^{2} + (x_{1} + ax_{3})^{2}$ ，其中 $a$ 是参数.\n\n(I) 求 $f(x_{1}, x_{2}, x_{3}) = 0$ 的解；  \n（Ⅱ）求 $f(x_{1},x_{2},x_{3})$ 的规范形",
    "correctAnswer": "(I) $a\\ne2$ 时只有零解；$a=2$ 时 $x=k(-2,-1,1)^{\\mathrm T}$；(II) $a\\ne2$ 时规范形 $y_1^2+y_2^2+y_3^2$，$a=2$ 时规范形 $z_1^2+z_2^2$",
    "explanation": "（I） $f(x_{1},x_{2},x_{3}) = (x_{1} - x_{2} + x_{3})^{2} + (x_{2} + x_{3})^{2} + (x_{1} + ax_{3})^{2} = 0$ 的充分必要条件是 $\\begin{cases} x_1 - x_2 + x_3 = 0,\\\\ x_2 + x_3 = 0,\\\\ x_1 + ax_3 = 0. \\end{cases}$ 对齐次线性方程组的系数矩阵作初等行变换得\n\n$$\n\\boldsymbol {A} = \\left(\\begin{array}{c c c}1&- 1&1\\\\0&1&1\\\\1&0&a\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c}1&- 1&1\\\\0&1&1\\\\0&1&a - 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c}1&- 1&1\\\\0&1&1\\\\0&0&a - 2\\end{array}\\right),\n$$\n\n$a \\neq 2$ 时， $f(x_{1},x_{2},x_{3}) = 0$ 只有零解 $x = (x_{1},x_{2},x_{3})^{\\mathrm{T}} = (0,0,0)^{\\mathrm{T}}$\n\n$a = 2$ 时， $\\mathbf{A}\\rightarrow \\left( \\begin{array}{lll}1 & 0 & 2\\\\ 0 & 1 & 1\\\\ 0 & 0 & 0 \\end{array} \\right),$\n\n$f(x_{1},x_{2},x_{3}) = 0$ 有非零解 $x = (x_{1},x_{2},x_{3})^{\\mathrm{T}} = k(-2, - 1,1)^{\\mathrm{T}}$ ，其中 $k\\neq 0$\n\n（Ⅱ） $a\\neq 2$ 时，令 $\\binom{y_1}{y_2}=\\binom{1-1}{0}\\binom{1}{1}\\binom{x_1}{x_2},$\n\n因 $\\left| \\begin{array}{ccc}1 & -1 & 1\\\\ 0 & 1 & 1\\\\ 1 & 0 & a \\end{array} \\right| = \\left| \\begin{array}{ccc}1 & -1 & 1\\\\ 0 & 1 & 1\\\\ 0 & 0 & a - 2 \\end{array} \\right| = a - 2\\neq 0$ ，则矩阵 $\\left( \\begin{array}{ccc}1 & -1 & 1\\\\ 0 & 1 & 1\\\\ 1 & 0 & a \\end{array} \\right)$ 可逆，\n\n所以 $f(x_{1},x_{2},x_{3})$ 的规范形为 $f(y_{1},y_{2},y_{3}) = y_{1}^{2} + y_{2}^{2} + y_{3}^{2}$\n\n$a = 2$ 时，\n\n$$\n\\begin{array}{l} f \\left(x _ {1}, x _ {2}, x _ {3}\\right) = \\left(x _ {1} - x _ {2} + x _ {3}\\right) ^ {2} + \\left(x _ {2} + x _ {3}\\right) ^ {2} + \\left(x _ {1} + a x _ {3}\\right) ^ {2} \\\\ = 2 x _ {1} ^ {2} + 2 x _ {2} ^ {2} + 6 x _ {3} ^ {2} - 2 x _ {1} x _ {2} + 6 x _ {1} x _ {3} \\\\ = 2 \\left(x _ {1} - x _ {2} + x _ {3}\\right) ^ {2} + \\frac {3}{2} x _ {2} ^ {2} + \\frac {3}{2} x _ {3} ^ {2} + 3 x _ {2} x _ {3} \\\\ = 2 \\left(x _ {1} - x _ {2} + x _ {3}\\right) ^ {2} + \\frac {3}{2} \\left(x _ {2} + x _ {3}\\right) ^ {2} \\\\ \\end{array}\n$$\n\n所以 $f(x_{1},x_{2},x_{3})$ 的规范形为 $f(y_{1},y_{2},y_{3}) = y_{1}^{2} + y_{2}^{2}$",
    "steps": [
     "(I) $f=0$ 等价于 $x_1-x_2+x_3=0,\\ x_2+x_3=0,\\ x_1+ax_3=0$，系数行列式为 $a-2$。",
     "$a\\ne2$ 时只有零解；$a=2$ 时解为 $k(-2,-1,1)^{\\mathrm T}$。",
     "(II) $a\\ne2$ 时 $f$ 正定，规范形为 $y_1^2+y_2^2+y_3^2$。",
     "$a=2$ 时矩阵 $A^{\\mathrm T}A=\\begin{pmatrix}2&-1&3\\\\-1&2&0\\\\3&0&6\\end{pmatrix}$，特征值 $5\\pm\\sqrt7,0$，正惯性指数 2，规范形 $z_1^2+z_2^2$（sympy 验算）。"
    ],
    "keyPoints": [
     "二次型"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2018-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·伴随矩阵与可逆矩阵",
    "type": "analysis",
    "question": "已知 $a$ 是常数，且矩阵 $\\mathbf{A} = \\begin{pmatrix} 1 & 2 & a \\\\ 1 & 3 & 0 \\\\ 2 & 7 & -a \\end{pmatrix}$ 可经初等列变换化为矩阵 $\\mathbf{B} = \\begin{pmatrix} 1 & a & 2 \\\\ 0 & 1 & 1 \\\\ -1 & 1 & 1 \\end{pmatrix}$ .\n\n(I) 求 $a$ ;   \n（Ⅱ）求满足 $AP = B$ 的可逆矩阵 $\\pmb{P}$",
    "correctAnswer": "(I) $a=2$；(II) $P=\\begin{pmatrix}3-6k_1&4-6k_2&4-6k_3\\\\2k_1-1&2k_2-1&2k_3-1\\\\k_1&k_2&k_3\\end{pmatrix}$，$k_2\\ne k_3$",
    "explanation": "（I）显然 $r(\\mathbf{A}) = 2$ ，因为初等变换不改变矩阵的秩，所以 $r(\\mathbf{B}) = 2$\n\n而 $\\pmb {B} = \\left( \\begin{array}{rrr}1 & a & 2\\\\ 0 & 1 & 1\\\\ -1 & 1 & 1 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}1 & a & 2\\\\ 0 & 1 & 1\\\\ 0 & a + 1 & 3 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}1 & a & 2\\\\ 0 & 1 & 1\\\\ 0 & 0 & 2 - a \\end{array} \\right),$ 故 $a = 2$\n\n$(\\mathrm{II})\\mathbf{A} = \\left( \\begin{array}{lll}1 & 2 & 2\\\\ 1 & 3 & 0\\\\ 2 & 7 & -2 \\end{array} \\right),\\mathbf{B} = \\left( \\begin{array}{lll}1 & 2 & 2\\\\ 0 & 1 & 1\\\\ -1 & 1 & 1 \\end{array} \\right),$\n\n令 $P = (X_{1},X_{2},X_{3})$\n\n由 $(\\mathbf{A} \\mid \\mathbf{B}) = \\begin{pmatrix} 1 & 2 & 2 & 1 & 2 & 2 \\\\ 1 & 3 & 0 & 0 & 1 & 1 \\\\ 2 & 7 & -2 & -1 & 1 & 1 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & 0 & 6 & 3 & 4 & 4 \\\\ 0 & 1 & -2 & -1 & -1 & -1 \\\\ 0 & 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$ 得\n\n$$\n\\mathbf {X} _ {1} = k _ {1} \\binom {- 6} {2} + \\binom {3} {- 1} = \\binom {- 6 k _ {1} + 3} {2 k _ {1} - 1}, \\mathbf {X} _ {2} = k _ {2} \\binom {- 6} {2} + \\binom {4} {- 1} = \\binom {- 6 k _ {2} + 4} {2 k _ {2} - 1},\n$$\n\n$$\n\\boldsymbol {X} _ {3} = k _ {3} \\binom {- 6} {2} + \\binom {4} {- 1} = \\binom {- 6 k _ {3} + 4} {2 k _ {3} - 1},\n$$\n\n则所求的可逆矩阵为 $P = \\left( \\begin{array}{ccc} - 6k_{1} + 3 & -6k_{2} + 4 & -6k_{3} + 4\\\\ 2k_{1} - 1 & 2k_{2} - 1 & 2k_{3} - 1\\\\ k_{1} & k_{2} & k_{3} \\end{array} \\right)(k_{1},k_{2},k_{3}$ 为任意常数且 $k_{2}\\neq k_{3})$",
    "steps": [
     "同型矩阵可经初等列变换互化当且仅当秩相等。$|A|=0$（对任意 $a$），前两列无关，$r(A)=2$。",
     "$|B|=2-a$，需 $r(B)=2$，故 $a=2$。",
     "解 $AP=B$：对 $(A\\mid B)$ 行化简，$Ax=0$ 的基础解系为 $(-6,2,1)^{\\mathrm T}$，三列特解为 $(3,-1,0)^{\\mathrm T},(4,-1,0)^{\\mathrm T},(4,-1,0)^{\\mathrm T}$。",
     "$P$ 的第 $j$ 列 $=$ 特解 $+k_j(-6,2,1)^{\\mathrm T}$；$|P|=k_3-k_2$，可逆要求 $k_2\\ne k_3$（sympy 验证 $AP=B$）。"
    ],
    "keyPoints": [
     "伴随矩阵与可逆矩阵",
     "线性方程组"
    ],
    "difficulty": "困难",
    "tags": [
     "2018真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2018-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量及其分布·二维随机变量及其分布",
    "type": "analysis",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立, $X$ 的概率分布为 $P\\{X = 1\\} = P\\{X = -1\\} = \\frac{1}{2}, Y$ 服从参数为 $\\lambda$ 的泊松分布. 令 $Z = XY$ .\n\n(I) 求 $\\operatorname{Cov}(X, Z)$ ;   \n（Ⅱ）求 $Z$ 的概率分布",
    "correctAnswer": "(I) $\\operatorname{Cov}(X,Z)=\\lambda$；(II) $P\\{Z=0\\}=\\mathrm e^{-\\lambda}$，$P\\{Z=k\\}=\\frac12\\frac{\\lambda^{|k|}\\mathrm e^{-\\lambda}}{|k|!}\\ (k=\\pm1,\\pm2,\\dots)$",
    "explanation": "（I）因为 $E(X) = 0, E(X^2) = 1, E(Y) = \\lambda$ ，以及 $X, Y$ 相互独立，故\n\n$$\n\\operatorname {C o v} (X, Z) = \\operatorname {C o v} (X, X Y) = E \\left(X ^ {2} Y\\right) - E (X) E (X Y) = E \\left(X ^ {2}\\right) E (Y) - E ^ {2} (X) E (Y) = \\lambda .\n$$\n\n（Ⅱ）由 $Y$ 服从参数为 $\\lambda$ 的泊松分布，即 $P(Y = j) = \\frac{\\lambda^j}{j!}\\mathrm{e}^{-\\lambda}(j = 0,1,2,\\dots)$ ，于是， $Z$ 的所有可能取值为全体整数。故 $Z$ 的概率分布为\n\n1）当 $k$ 为正整数时，有\n\n$$\nP (Z = k) = P (X Y = k) = P (X = 1, Y = k) = P (X = 1) P (Y = k)\n$$\n\n$$\n= \\frac {1}{2} \\cdot \\frac {\\lambda^ {k}}{k !} \\mathrm {e} ^ {- \\lambda} (k = 1, 2, 3, \\dots),\n$$\n\n2）当 $k$ 为负整数时，有\n\n$$\n\\begin{array}{l} P (Z = k) = P (X Y = k) = P (X = - 1, Y = - k) = P (X = - 1) P (Y = - k) \\\\ = \\frac {1}{2} \\cdot \\frac {\\lambda^ {- k}}{(- k) !} \\mathrm {e} ^ {- \\lambda} (k = - 1, - 2, - 3, \\dots), \\\\ \\end{array}\n$$\n\n3) 当 $k$ 为0时，有\n\n$$\n\\begin{array}{l} P (Z = 0) = P (X Y = 0) = P (X = - 1, Y = 0) + P (X = 1) P (Y = 0) = P (X = - 1, Y = 0) \\\\ = \\frac {1}{2} e ^ {- \\lambda} + \\frac {1}{2} e ^ {- \\lambda} = e ^ {- \\lambda}. \\\\ \\end{array}\n$$\n\n故 $P(Z = k) = \\left\\{ \\begin{array}{ll} \\frac{1}{2} \\cdot \\frac{\\lambda^k}{k!} \\mathrm{e}^{-\\lambda}, & k = 1, 2, 3, \\dots \\\\ \\mathrm{e}^{-\\lambda}, & k = 0, \\\\ \\frac{1}{2} \\cdot \\frac{\\lambda^{-k}}{(-k)!} \\mathrm{e}^{-\\lambda}, & k = -1, -2, -3, \\dots \\end{array} \\right.$",
    "steps": [
     "(I) $E(X)=0$，$X^2=1$，$\\operatorname{Cov}(X,Z)=E(X^2Y)-E(X)E(XY)=E(Y)=\\lambda$。",
     "(II) $Z$ 取整数值。$P\\{Z=0\\}=P\\{Y=0\\}=\\mathrm e^{-\\lambda}$。",
     "$k\\ge1$：$P\\{Z=k\\}=P\\{X=1\\}P\\{Y=k\\}=\\frac12\\frac{\\lambda^k\\mathrm e^{-\\lambda}}{k!}$；$k\\le-1$：$P\\{Z=k\\}=P\\{X=-1\\}P\\{Y=-k\\}=\\frac12\\frac{\\lambda^{-k}\\mathrm e^{-\\lambda}}{(-k)!}$。"
    ],
    "keyPoints": [
     "二维随机变量及其分布",
     "协方差与相关系数"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2018-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·矩估计和最大似然估计",
    "type": "analysis",
    "question": "设总体 $X$ 的概率密度为\n\n$$\nf (x; \\sigma) = \\frac {1}{2 \\sigma} \\mathrm {e} ^ {- \\frac {| x |}{\\sigma}}, - \\infty <   x <   + \\infty ,\n$$\n\n其中 $\\sigma \\in (0, +\\infty)$ 为未知参数， $X_1, X_2, \\dots, X_n$ 为来自总体 $X$ 的简单随机样本。记 $\\sigma$ 的最大似然估计量为 $\\hat{\\sigma}$ 。\n\n(I) 求 $\\hat{\\sigma}$ ;   \n（Ⅱ）求 $E(\\hat{\\sigma}),D(\\hat{\\sigma})$",
    "correctAnswer": "(I) $\\hat\\sigma=\\dfrac1n\\sum_{i=1}^n|X_i|$；(II) $E(\\hat\\sigma)=\\sigma,\\ D(\\hat\\sigma)=\\dfrac{\\sigma^2}{n}$",
    "explanation": "（I）似然函数为\n\n$$\nL \\left(x _ {1}, x _ {2}, \\dots , x _ {n}; \\sigma\\right) = \\prod_ {i = 1} ^ {n} f \\left(x _ {i}; \\sigma\\right) = \\frac {1}{2 ^ {n} \\sigma^ {n}} e ^ {- \\frac {1}{\\sigma} \\sum_ {i = 1} ^ {n} | x _ {i} |}, - \\infty <   x _ {i} <   + \\infty , i = 1, 2, \\dots\n$$\n\n于是 $\\ln L = -n\\ln 2 - n\\ln \\sigma -\\frac{1}{\\sigma}\\sum_{i = 1}^{n}|x_i|$\n\n令 $\\frac{\\mathrm{d}\\ln L}{\\mathrm{d}\\sigma} = -\\frac{n}{\\sigma} + \\frac{1}{\\sigma^2} \\sum_{i=1}^{n} |x_i| = 0$ ，得 $\\sigma$ 的最大似然估计量为 $\\hat{\\sigma} = \\frac{1}{n} \\sum_{i=1}^{n} |X_i|$ .\n\n$(\\mathrm{II})E(\\hat{\\sigma}) = \\frac{1}{n}\\sum_{i = 1}^{n}E(|X_i|) = E(|X|) = \\int_{-\\infty}^{+\\infty}|x|\\frac{1}{2\\sigma}\\mathrm{e}^{-\\frac{|x|}{\\sigma}}\\mathrm{d}x = \\int_0^{+\\infty}\\frac{x}{\\sigma}\\mathrm{e}^{-\\frac{x}{\\sigma}}\\mathrm{d}x$\n\n$$\n= - \\int_ {0} ^ {+ \\infty} x \\mathrm {d e} ^ {- \\frac {x}{\\sigma}} = - x \\mathrm {e} ^ {- \\frac {x}{\\sigma}} \\Big | _ {0} ^ {+ \\infty} + \\int_ {0} ^ {+ \\infty} \\mathrm {e} ^ {- \\frac {x}{\\sigma}} \\mathrm {d} x = \\sigma .\n$$\n\n$$\n\\begin{array}{l} D (\\hat {\\sigma}) = \\frac {1}{n ^ {2}} \\sum_ {i = 1} ^ {n} D (| X _ {i} |) = \\frac {D (| X |)}{n} = \\frac {E [ | X | ^ {2} - E ^ {2} (| X |) ]}{n} \\\\ = \\frac {1}{n} \\left(\\int_ {- \\infty} ^ {+ \\infty} | x | ^ {2} \\frac {1}{2 \\sigma} \\mathrm {e} ^ {- \\frac {| x |}{\\sigma}} \\mathrm {d} x - \\sigma^ {2}\\right) = \\frac {1}{n} \\left(\\int_ {0} ^ {+ \\infty} \\frac {x ^ {2}}{\\sigma} \\mathrm {e} ^ {- \\frac {x}{\\sigma}} \\mathrm {d} x - \\sigma^ {2}\\right) \\\\ = \\frac {1}{n} \\left(\\int_ {0} ^ {+ \\infty} - x ^ {2} \\mathrm {d e} ^ {- \\frac {x}{\\sigma}} - \\sigma^ {2}\\right) \\\\ = \\frac {1}{n} \\left(\\int_ {0} ^ {+ \\infty} 2 x \\mathrm {e} ^ {- \\frac {x}{\\sigma}} \\mathrm {d} x - \\sigma^ {2}\\right) = \\frac {1}{n} (2 \\sigma^ {2} - \\sigma^ {2}) = \\frac {\\sigma^ {2}}{n}. \\\\ \\end{array}\n$$",
    "steps": [
     "(I) $\\ln L=-n\\ln(2\\sigma)-\\frac1\\sigma\\sum|x_i|$，$\\frac{\\mathrm d\\ln L}{\\mathrm d\\sigma}=-\\frac n\\sigma+\\frac{1}{\\sigma^2}\\sum|x_i|=0$，得 $\\hat\\sigma=\\frac1n\\sum|X_i|$。",
     "(II) $E|X|=\\int_0^{+\\infty}\\frac x\\sigma\\mathrm e^{-x/\\sigma}\\mathrm dx=\\sigma$，$E(X^2)=2\\sigma^2$，$D|X|=2\\sigma^2-\\sigma^2=\\sigma^2$。",
     "故 $E(\\hat\\sigma)=\\sigma$，$D(\\hat\\sigma)=\\frac1nD|X|=\\frac{\\sigma^2}{n}$。"
    ],
    "keyPoints": [
     "矩估计和最大似然估计"
    ],
    "difficulty": "困难",
    "tags": [
     "2018真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2017",
  "year": 2017,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2017 全国统考",
  "title": "2017 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2017 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2017年考研数学(一)真题.md（题面 Markdown）",
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/solutions/2017年解析/2017年解析.md（解析，旧数据即由此转换）",
   "https://csgraduates.com/study_methods/math/math1/2017/（逐题题面、答案与知识点标签）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_images/数学一/2017/Qxx_*.png 原卷逐题截图与 answers/Qxx_*_answer.png 答案截图；kaoyan_math_images/数学一/answers.json 选择题答案）"
  ],
  "questions": [
   {
    "id": "m1-2017-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·函数的连续性",
    "type": "choice",
    "question": "若函数 $f(x) = \\left\\{ \\begin{array}{ll} \\frac{1 - \\cos \\sqrt{x}}{ax}, & x > 0, \\\\ b, & x \\leqslant 0 \\end{array} \\right.$ ，在 $x = 0$ 处连续，则（ ）",
    "options": [
     "A. $ab = \\frac{1}{2}$",
     "B. $ab = -\\frac{1}{2}$",
     "C. $ab = 0$",
     "D. $ab = 2$"
    ],
    "correctAnswer": "A",
    "explanation": "$f(0 + 0) = \\lim_{x\\to 0^{+}}\\frac{1 - \\cos\\sqrt{x}}{ax} = \\frac{1}{2a},$ $f(0) = f(0 - 0) = b,$\n\n因为 $f(x)$ 在 $x = 0$ 处连续，所以 $f(0 + 0) = f(0) = f(0 - 0)$\n\n从而 $ab = \\frac{1}{2}$ ，应选（A）.",
    "keyPoints": [
     "函数的连续性"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数的几何意义",
    "type": "choice",
    "question": "设函数 $f(x)$ 可导, 且 $f(x)f'(x) > 0$ , 则( )",
    "options": [
     "A. $f(1) > f(-1)$",
     "B. $f(1) < f(-1)$",
     "C. $|f(1)| > |f(-1)|$",
     "D. $|f(1)| < |f(-1)|$"
    ],
    "correctAnswer": "C",
    "explanation": "方法一 若 $f(x) > 0$ ，则 $f^{\\prime}(x) > 0$ ，从而 $f(1) > f(-1) > 0$\n\n若 $f(x) < 0$ ，则 $f^{\\prime}(x) < 0$ ，从而 $f(1) < f(-1) < 0$\n\n故 $|f(1)| > |f(-1)|$ ，应选(C).\n\n方法二 由 $f(x) \\cdot f'(x) = \\left[\\frac{1}{2} f^2(x)\\right]' > 0$ 得 $f^2(x)$ 单调递增，\n\n从而 $f^2 (1) > f^2 (-1)$ ，故 $|f(1)| > |f(-1)|$ ，应选(C).",
    "keyPoints": [
     "导数的几何意义",
     "函数的单调性、极值与最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·方向导数和梯度",
    "type": "choice",
    "question": "函数 $f(x, y, z) = x^{2}y + z^{2}$ 在点 $(1, 2, 0)$ 处沿向量 $\\mathbf{n} = (1, 2, 2)$ 的方向导数为（）",
    "options": [
     "A. 12",
     "B. 6",
     "C. 4",
     "D. 2"
    ],
    "correctAnswer": "D",
    "explanation": "$\\frac{\\partial f}{\\partial x} = 2xy,\\quad \\frac{\\partial f}{\\partial y} = x^2,\\quad \\frac{\\partial f}{\\partial z} = 2z,$\n\n$$\n\\left. \\frac {\\partial f}{\\partial x} \\right| _ {(1, 2, 0)} = 4, \\quad \\left. \\frac {\\partial f}{\\partial y} \\right| _ {(1, 2, 0)} = 1, \\quad \\left. \\frac {\\partial f}{\\partial z} \\right| _ {(1, 2, 0)} = 0,\n$$\n\n$$\n\\cos \\alpha = \\frac {1}{3}, \\quad \\cos \\beta = \\frac {2}{3}, \\quad \\cos \\gamma = \\frac {2}{3},\n$$\n\n所求的方向导数为 $\\left.\\frac{\\partial f}{\\partial\\boldsymbol{n}}\\right|_{(1,2,0)} = 4\\times \\frac{1}{3} +1\\times \\frac{2}{3} = 2$ ，应选(D).",
    "keyPoints": [
     "方向导数和梯度"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的应用",
    "type": "choice",
    "question": "甲、乙两人赛跑，计时开始时，甲在乙前方 10（单位：m）处，图中，实线表示甲的速度曲线 $v=v_1(t)$（单位：m/s），虚线表示乙的速度曲线 $v=v_2(t)$，三块阴影部分面积的数值依次是 10，20，3. 计时开始后乙追上甲的时刻记为 $t_0$（单位：s），则（　）\n\n【图】$v$-$t$ 坐标图，横轴 $t$(s) 标有 0, 5, 10, 15, 20, 25, 30，纵轴为 $v$(m/s)。实线 $v_1(t)$ 与虚线 $v_2(t)$ 在 $t=10$ 与 $t=25$ 处相交（各画有竖直虚线），图形止于 $t=30$。三块阴影：$0\\le t\\le10$ 内实线在虚线上方，两曲线间阴影面积为 10；$10\\le t\\le25$ 内虚线在实线上方，阴影面积为 20；$25\\le t\\le30$ 内实线又在虚线上方，阴影面积为 3。",
    "options": [
     "A. $t_0 = 10$",
     "B. $15 < t_{0} < 20$",
     "C. $t_0 = 25$",
     "D. $t_{0} > 25$"
    ],
    "correctAnswer": "C",
    "explanation": "从 $t = 0$ 到 $t = t_0$ 的时间段上，甲、乙走过的距离分别为\n\n$$\nS _ {1} = \\int_ {0} ^ {t _ {0}} v _ {1} (t) \\mathrm {d} t, \\quad S _ {2} = \\int_ {0} ^ {t _ {0}} v _ {2} (t) \\mathrm {d} t,\n$$\n\n在 $t = t_0$ 时， $S_{1} = S_{2} + 10$ ，即 $\\int_{0}^{t_0} v_1(t) \\, \\mathrm{d}t = \\int_{0}^{t_0} v_2(t) \\, \\mathrm{d}t + 10$\n\n或 $\\int_0^{t_0}\\left[v_1(t) - v_2(t)\\right]\\mathrm{d}t = 10$ ，故 $t_0 = 25$ ，应选(C).",
    "keyPoints": [
     "定积分的应用"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m1-2017-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·伴随矩阵与可逆矩阵",
    "type": "choice",
    "question": "设 $\\alpha$ 为 $n$ 维单位列向量, $\\pmb{E}$ 为 $n$ 阶单位矩阵, 则( )",
    "options": [
     "A. $E - \\alpha \\alpha^{\\mathrm{T}}$ 不可逆",
     "B. $E + \\alpha \\alpha^{\\mathrm{T}}$ 不可逆",
     "C. $E + 2\\alpha \\alpha^{\\mathrm{T}}$ 不可逆",
     "D. $E - 2\\alpha \\alpha^{\\mathrm{T}}$ 不可逆"
    ],
    "correctAnswer": "A",
    "explanation": "方法一 令 $A = \\alpha \\alpha^{\\mathrm{T}}$ ， $A^2 = A$\n\n令 $AX = \\lambda X$ ，由 $(A^2 - A)X = (\\lambda^2 - \\lambda)X = 0$ 得 $\\lambda^2 - \\lambda = 0, \\lambda = 0$ 或 $\\lambda = 1$\n\n因为 $\\operatorname{tr} \\mathbf{A} = \\boldsymbol{\\alpha}^{\\mathrm{T}} \\boldsymbol{\\alpha} = 1 = \\lambda_{1} + \\dots + \\lambda_{n}$ 得 $\\mathbf{A}$ 的特征值为 $\\lambda_{1} = \\dots = \\lambda_{n-1} = 0, \\lambda_{n} = 1$\n\n$\\mathbf{E} - \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}$ 的特征值为 $\\lambda_{1} = \\dots = \\lambda_{n - 1} = 1,\\lambda_{n} = 0$ ，从而 $|\\textbf{E} -\\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}| = 0$\n\n即 $\\pmb {E} - \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}$ 不可逆，应选（A）.\n\n方法二 令 $A = E - \\alpha \\alpha^{\\mathrm{T}}, A^{2} = (E - \\alpha \\alpha^{\\mathrm{T}}) \\cdot (E - \\alpha \\alpha^{\\mathrm{T}}) = E - 2\\alpha \\alpha^{\\mathrm{T}} + \\alpha \\alpha^{\\mathrm{T}} = A$\n\n由 $\\mathbf{A}(\\mathbf{E} - \\mathbf{A}) = \\mathbf{0}$ 得 $r(\\mathbf{A}) + r(\\mathbf{E} - \\mathbf{A})\\leqslant n$\n\n再由 $r(\\mathbf{A}) + r(\\mathbf{E} - \\mathbf{A})\\geqslant r[\\mathbf{A} + (\\mathbf{E} - \\mathbf{A})] = r(\\mathbf{E}) = n$ 得\n\n$$\nr (\\mathbf {A}) + r (\\mathbf {E} - \\mathbf {A}) = n,\n$$\n\n而 $\\pmb {E} - \\pmb {A} = \\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}},r(\\pmb {E} - \\pmb {A}) = r(\\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}) = r(\\pmb {\\alpha}) = 1$\n\n于是 $r(\\mathbf{A}) = n - 1 <   n$ ，即 $\\pmb {E} - \\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}$ 不可逆，应选（A）.",
    "keyPoints": [
     "伴随矩阵与可逆矩阵"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2017-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的特征值与特征向量·矩阵的相似与相似对角化",
    "type": "choice",
    "question": "已知矩阵 $\\mathbf{A} = \\left( \\begin{array}{lll} 2 & 0 & 0 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 1 \\end{array} \\right), \\mathbf{B} = \\left( \\begin{array}{lll} 2 & 1 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right), \\mathbf{C} = \\left( \\begin{array}{lll} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{array} \\right)$ , 则( )",
    "options": [
     "A. $A$ 与 $C$ 相似, $B$ 与 $C$ 相似",
     "B. $A$ 与 $C$ 相似, $B$ 与 $C$ 不相似",
     "C. $A$ 与 $C$ 不相似, $B$ 与 $C$ 相似",
     "D. $A$ 与 $C$ 不相似, $B$ 与 $C$ 不相似"
    ],
    "correctAnswer": "B",
    "explanation": "显然矩阵 $A, B, C$ 的特征值都是 $\\lambda_{1} = \\lambda_{2} = 2, \\lambda_{3} = 1$\n\n由 $2E - A = \\begin{pmatrix} 0 & 0 & 0\\\\ 0 & 0 & -1\\\\ 0 & 0 & 1 \\end{pmatrix}$ 得 $r(2E - A) = 1$ ，则 $\\mathbf{A}$ 可相似对角化，从而 $A\\sim C$\n\n由 $2\\pmb {E} - \\pmb {B} = \\left( \\begin{array}{lll}0 & -1 & 0\\\\ 0 & 0 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$ 得 $r(2E - B) = 2$ ，则 $\\pmb{B}$ 不可相似对角化，从而 $\\pmb{B}$ 与 $\\mathbf{A},\\mathbf{C}$ 不相似，应选(B).",
    "keyPoints": [
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2017-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率",
    "type": "choice",
    "question": "设 $A, B$ 为随机事件. 若 $0<P(A)<1,\\ 0<P(B)<1$，则 $P(A\\mid B)>P(A\\mid \\overline{B})$ 的充分必要条件是（　）",
    "options": [
     "A. $P(B\\mid A)>P(B\\mid \\overline{A})$",
     "B. $P(B\\mid A)<P(B\\mid \\overline{A})$",
     "C. $P(\\overline{B}\\mid A)>P(B\\mid \\overline{A})$",
     "D. $P(\\overline{B}\\mid A)<P(B\\mid \\overline{A})$"
    ],
    "correctAnswer": "A",
    "explanation": "由 $P(A|B) > P(A|\\overline{B})$ 得 $\\frac{P(AB)}{P(B)} >\\frac{P(A\\overline{B})}{P(\\overline{B})} = \\frac{P(A) - P(AB)}{1 - P(B)}$\n\n$P(A|B) > P(A|\\overline{B})$ 等价于 $P(AB) > P(A)P(B)$\n\n由 $P(B|A) > P(B|\\overline{A})$ 得 $\\frac{P(AB)}{P(A)} >\\frac{P(B) - P(AB)}{1 - P(A)}$\n\n$P(B|A) > P(B|\\overline{A})$ 等价于 $P(AB) > P(A)P(B)$ ，应选（A）.",
    "keyPoints": [
     "随机事件和概率"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2017-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "choice",
    "question": "设 $X_{1}, X_{2}, \\dots, X_{n} (n \\geqslant 2)$ 为来自总体 $N(\\mu, 1)$ 的简单随机样本，记 $\\overline{X} = \\frac{1}{n} \\sum_{i=1}^{n} X_{i}$ ，则下列结论中不正确的是（）",
    "options": [
     "A. $\\sum_{i=1}^{n}\\left(X_{i}-\\mu\\right)^{2}$ 服从 $\\chi^{2}$ 分布",
     "B. $2(X_{n} - X_{1})^{2}$ 服从 $\\chi^2$ 分布",
     "C. $\\sum_{i=1}^{n} (X_i - \\overline{X})^2$ 服从 $\\chi^2$ 分布",
     "D. $n(\\overline{X} - \\mu)^2$ 服从 $\\chi^2$ 分布"
    ],
    "correctAnswer": "B",
    "explanation": "若总体 $X \\sim N(\\mu, \\sigma^2)$ ，则\n\n$$\n\\frac {1}{\\sigma^ {2}} \\sum_ {i = 1} ^ {n} (X _ {i} - \\mu) ^ {2} \\sim \\chi^ {2} (n), \\quad \\frac {1}{\\sigma^ {2}} \\sum_ {i = 1} ^ {n} (X _ {i} - \\overline {{X}}) ^ {2} \\sim \\chi^ {2} (n - 1),\n$$\n\n因为总体 $X \\sim N(\\mu, 1)$ ，所以 $\\sum_{i=1}^{n}(X_i - \\mu)^2 \\sim \\chi^2(n)$ ， $\\sum_{i=1}^{n}(X_i - \\overline{X})^2 \\sim \\chi^2(n-1)$\n\n再由 $\\overline{X} \\sim N\\left(\\mu, \\frac{1}{n}\\right)$ 得 $\\frac{\\overline{X} - \\mu}{\\frac{1}{\\sqrt{n}}} = \\sqrt{n} (\\overline{X} - \\mu) \\sim N(0, 1)$ ，从而 $n(\\overline{X} - \\mu)^2 \\sim \\chi^2(1)$ ，\n\n不正确的是(B)，应选(B).",
    "keyPoints": [
     "随机变量及其分布",
     "数理统计的基本概念"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2017-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的计算",
    "type": "blank",
    "question": "已知函数 $f(x) = \\frac{1}{1 + x^2}$ ，则 $f^{(3)}(0) =$ ______.",
    "correctAnswer": "0",
    "explanation": "方法一 $f(x) = \\frac{1}{1 + x^2} = 1 - x^2 +x^4 -x^6 +x^8 +o(x^8),$\n\n由 $\\frac{f^{(3)}(0)}{3!} = 0$ 得 $f^{(3)}(0) = 0$ .\n\n方法二 根据求导改变奇偶性的性质，因为 $f(x)$ 为偶函数，所以 $f^{(3)}(x)$ 为奇函数，故 $f^{(3)}(0) = 0$",
    "keyPoints": [
     "导数与微分的计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·常系数齐次线性微分方程",
    "type": "blank",
    "question": "微分方程 $y'' + 2y' + 3y = 0$ 的通解为 $y = \\_$",
    "correctAnswer": "$y=\\mathrm{e}^{-x}(C_1\\cos\\sqrt{2}x+C_2\\sin\\sqrt{2}x)$（$C_1,C_2$ 为任意常数）",
    "explanation": "特征方程为 $\\lambda^2 + 2\\lambda + 3 = 0$ ，特征值为 $\\lambda_{1,2} = -1 \\pm \\sqrt{2}\\mathrm{i}$ ，\n\n通解为 $y = \\mathrm{e}^{-x}(C_1\\cos \\sqrt{2} x + C_2\\sin \\sqrt{2} x)(C_1,C_2$ 为任意常数).",
    "keyPoints": [
     "常系数齐次线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "blank",
    "question": "若曲线积分 $\\int_{L} \\frac{x \\mathrm{~d} x - a y \\mathrm{~d} y}{x^{2} + y^{2} - 1}$ 在区域 $D = \\{(x, y) \\mid x^{2} + y^{2} < 1\\}$ 内与路径无关, 则 $a =$",
    "correctAnswer": "-1",
    "explanation": "$P = \\frac{x}{x^2 + y^2 - 1},\\quad Q = -\\frac{ay}{x^2 + y^2 - 1},$\n\n$$\n\\frac {\\partial P}{\\partial y} = - \\frac {2 x y}{\\left(x ^ {2} + y ^ {2} - 1\\right) ^ {2}}, \\quad \\frac {\\partial Q}{\\partial x} = \\frac {2 a x y}{\\left(x ^ {2} + y ^ {2} - 1\\right) ^ {2}},\n$$\n\n因为曲线积分与路径无关，所以 $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$ 故 $a = -1$",
    "keyPoints": [
     "第二类曲线积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数的和函数及幂级数展开式",
    "type": "blank",
    "question": "幂级数 $\\sum_{n=1}^{\\infty} (-1)^{n-1} n x^{n-1}$ 在区间 $(-1, 1)$ 内的和函数 $S(x) =$",
    "correctAnswer": "$\\frac{1}{(1 + x)^2}$",
    "explanation": "方法一 $S(x) = \\sum_{n=1}^{\\infty} (-1)^{n-1} n x^{n-1} = -\\left[\\sum_{n=1}^{\\infty} (-1)^{n} x^{n}\\right]' = -\\left(\\frac{-x}{1+x}\\right)' = \\frac{1}{(1+x)^{2}}.$\n\n方法二 令 $S(x) = \\sum_{n=1}^{\\infty} (-1)^{n-1} n x^{n-1}$ ,\n\n则 $\\int_0^x S(x)\\mathrm{d}x = \\sum_{n = 1}^\\infty \\int_0^x (-1)^{n - 1}nx^{n - 1}\\mathrm{d}x = \\sum_{n = 1}^\\infty (-1)^{n - 1}x^n$\n\n$$\n= - \\sum_ {n = 1} ^ {\\infty} (- x) ^ {n} = - \\frac {- x}{1 + x} = \\frac {x}{1 + x},\n$$\n\n故 $S(x) = \\left(\\frac{x}{1 + x}\\right)' = \\frac{1}{(1 + x)^2}.$",
    "keyPoints": [
     "幂级数的和函数及幂级数展开式"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "blank",
    "question": "设矩阵 $\\mathbf{A} = \\begin{pmatrix} 1 & 0 & 1 \\\\ 1 & 1 & 2 \\\\ 0 & 1 & 1 \\end{pmatrix}$ , $\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{3}$ 为线性无关的 3 维列向量组, 则向量组 $A\\pmb{\\alpha}_{1}, A\\pmb{\\alpha}_{2}, A\\pmb{\\alpha}_{3}$ 的秩为",
    "correctAnswer": "2",
    "explanation": "$(A\\alpha_{1}, A\\alpha_{2}, A\\alpha_{3}) = A(\\alpha_{1}, \\alpha_{2}, \\alpha_{3})$\n\n因为 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性无关，所以 $(\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3})$ 可逆，从而 $r(A\\pmb{\\alpha}_1,A\\pmb{\\alpha}_2,A\\pmb{\\alpha}_3) = r(\\pmb {A})$\n\n由 $\\mathbf{A}\\rightarrow \\left( \\begin{array}{lll}1 & 0 & 1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得 $r(\\mathbf{A}) = 2$ ，故向量组 $A\\pmb{\\alpha}_{1},A\\pmb{\\alpha}_{2},A\\pmb{\\alpha}_{3}$ 的秩为2.",
    "keyPoints": [
     "矩阵的秩"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2017-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "blank",
    "question": "设随机变量 $X$ 的分布函数为 $F(x) = 0.5\\Phi(x) + 0.5\\Phi\\left(\\frac{x - 4}{2}\\right)$ , 其中 $\\Phi(x)$ 为标准正态分布函数, 则 $E(X) = \\_$ .",
    "correctAnswer": "2",
    "explanation": "$X$ 的密度为 $f(x) = 0.5\\varphi (x) + 0.25\\varphi \\left(\\frac{x - 4}{2}\\right)$\n\n$$\n\\begin{array}{l} E (X) = \\int_ {- \\infty} ^ {+ \\infty} x f (x) d x = 0. 5 \\int_ {- \\infty} ^ {+ \\infty} x \\varphi (x) d x + 0. 2 5 \\int_ {- \\infty} ^ {+ \\infty} x \\varphi \\left(\\frac {x - 4}{2}\\right) d x \\\\ = 0 + \\int_ {- \\infty} ^ {+ \\infty} \\left(\\frac {x - 4}{2} + 2\\right) \\varphi \\left(\\frac {x - 4}{2}\\right) \\mathrm {d} \\left(\\frac {x - 4}{2}\\right) \\\\ = \\int_ {- \\infty} ^ {+ \\infty} (x + 2) \\varphi (x) d x = 2 \\int_ {- \\infty} ^ {+ \\infty} \\varphi (x) d x = 2. \\\\ \\end{array}\n$$",
    "keyPoints": [
     "随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2017-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·偏导数的概念与计算",
    "type": "analysis",
    "question": "设函数 $f(u,v)$ 具有2阶连续偏导数， $y = f(\\mathrm{e}^x,\\cos x)$ ，求 $\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\Big|_{x=0}, \\frac{\\mathrm{d}^2y}{\\mathrm{dx}^2}\\Big|_{x=0}$ .",
    "correctAnswer": "$\\left.\\dfrac{\\mathrm dy}{\\mathrm dx}\\right|_{x=0}=f_1'(1,1)$，$\\left.\\dfrac{\\mathrm d^2y}{\\mathrm dx^2}\\right|_{x=0}=f_1'(1,1)+f_{11}''(1,1)-f_2'(1,1)$",
    "explanation": "$\\frac{\\mathrm{dy}}{\\mathrm{dx}} = \\mathrm{e}^{x}f_{1}^{\\prime} - \\sin x\\cdot f_{2}^{\\prime},\\quad \\frac{\\mathrm{dy}}{\\mathrm{dx}}\\bigg|_{x = 0} = f_{1}^{\\prime}(1,1);$\n\n$$\n\\frac {\\mathrm {d} ^ {2} y}{\\mathrm {d} x ^ {2}} = \\mathrm {e} ^ {x} f _ {1} ^ {\\prime} + \\mathrm {e} ^ {x} \\left(\\mathrm {e} ^ {x} f _ {1 1} ^ {\\prime \\prime} - \\sin x \\cdot f _ {1 2} ^ {\\prime \\prime}\\right) - \\cos x \\cdot f _ {2} ^ {\\prime} - \\sin x \\left(\\mathrm {e} ^ {x} f _ {2 1} ^ {\\prime \\prime} - \\sin x \\cdot f _ {2 2} ^ {\\prime \\prime}\\right),\n$$\n\n则 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\Big|_{x = 0} = f_1'(1,1) + f_{11}''(1,1) - f_2'(1,1).$",
    "steps": [
     "$x=0$ 时 $(u,v)=(1,1)$。$y'=\\mathrm e^xf_1'-\\sin x\\,f_2'$，故 $y'(0)=f_1'(1,1)$。",
     "$y''=\\mathrm e^xf_1'+\\mathrm e^x(\\mathrm e^xf_{11}''-\\sin x\\,f_{12}'')-\\cos x\\,f_2'-\\sin x(\\mathrm e^xf_{21}''-\\sin x\\,f_{22}'')$。",
     "代入 $x=0$：$y''(0)=f_1'(1,1)+f_{11}''(1,1)-f_2'(1,1)$（sympy 对抽象函数求导验算）。"
    ],
    "keyPoints": [
     "偏导数的概念与计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的概念、性质及几何意义",
    "type": "analysis",
    "question": "求 $\\lim_{n\\to \\infty}\\sum_{k = 1}^{n}\\frac{k}{n^2}\\ln \\left(1 + \\frac{k}{n}\\right).$",
    "correctAnswer": "$\\dfrac14$",
    "explanation": "$\\lim_{n\\to \\infty}\\sum_{k = 1}^{n}\\frac{k}{n^2}\\ln \\left(1 + \\frac{k}{n}\\right) = \\lim_{n\\to \\infty}\\frac{1}{n}\\sum_{k = 1}^{n}\\frac{k}{n}\\ln \\left(1 + \\frac{k}{n}\\right) = \\int_0^1 x\\ln (1 + x)\\mathrm{d}x$\n\n$$\n\\begin{array}{l} = \\frac {1}{2} \\int_ {0} ^ {1} \\ln (1 + x) d \\left(x ^ {2}\\right) = \\frac {1}{2} x ^ {2} \\ln (1 + x) \\Big | _ {0} ^ {1} - \\frac {1}{2} \\int_ {0} ^ {1} \\frac {\\left(x ^ {2} - 1\\right) + 1}{1 + x} d x \\\\ = \\frac {1}{2} \\ln 2 - \\frac {1}{2} \\int_ {0} ^ {1} (x - 1 + \\frac {1}{1 + x}) d x = \\frac {1}{2} \\ln 2 - \\frac {1}{4} + \\frac {1}{2} - \\frac {1}{2} \\ln 2 = \\frac {1}{4}. \\\\ \\end{array}\n$$",
    "steps": [
     "原式 $=\\lim_{n\\to\\infty}\\frac1n\\sum_{k=1}^n\\frac kn\\ln\\left(1+\\frac kn\\right)=\\int_0^1x\\ln(1+x)\\mathrm dx$。",
     "分部积分：$\\int_0^1x\\ln(1+x)\\mathrm dx=\\frac{x^2-1}{2}\\ln(1+x)\\Big|_0^1-\\int_0^1\\frac{x-1}{2}\\mathrm dx=0+\\frac14$。",
     "结果为 $\\frac14$（sympy 验算）。"
    ],
    "keyPoints": [
     "定积分的概念、性质及几何意义"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·函数的单调性、极值与最值",
    "type": "analysis",
    "question": "已知函数 $y(x)$ 由方程 $x^{3} + y^{3} - 3x + 3y - 2 = 0$ 确定，求 $y(x)$ 的极值",
    "correctAnswer": "极大值 $y(1)=1$，极小值 $y(-1)=0$",
    "explanation": "$x^{3} + y^{3} - 3x + 3y - 2 = 0$ 两边对 $x$ 求导得 $3x^{2} + 3y^{2}y^{\\prime} - 3 + 3y^{\\prime} = 0$\n\n令 $y^\\prime = 0$ 得 $x_{1} = -1,x_{2} = 1$ ，对应的函数值为 $y_{1} = 0,y_{2} = 1$\n\n$3x^{2} + 3y^{2}y^{\\prime} - 3 + 3y^{\\prime} = 0$ 两边再对 $x$ 求导得 $6x + 6yy^{\\prime 2} + 3y^{2}y^{\\prime \\prime} + 3y^{\\prime \\prime} = 0$\n\n由 $y^{\\prime \\prime}(-1) = 2 > 0$ 得 $x = -1$ 为极小值点，极小值为 $y = 0$\n\n由 $y''(1) = -1 < 0$ 得 $x = 1$ 为极大值点，极大值为 $y = 1$",
    "steps": [
     "求导：$3x^2+3y^2y'-3+3y'=0$，$y'=\\frac{1-x^2}{1+y^2}$，令 $y'=0$ 得 $x=\\pm1$。",
     "$x=1$：$y^3+3y-4=0$，$y=1$；$x=-1$：$y^3+3y=0$，$y=0$。",
     "由 $y'(1+y^2)=1-x^2$ 再求导，在 $y'=0$ 处 $y''=\\frac{-2x}{1+y^2}$：$y''(1)=-1<0$，$y''(-1)=2>0$。",
     "故极大值 $y(1)=1$，极小值 $y(-1)=0$。"
    ],
    "keyPoints": [
     "函数的单调性、极值与最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·方程根的存在性与个数",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在区间 $[0,1]$ 上具有2阶导数，且 $f(1) > 0, \\lim_{x \\to 0^+} \\frac{f(x)}{x} < 0.$ 证明：\n\n(I) 方程 $f(x) = 0$ 在区间 $(0,1)$ 内至少存在一个实根；  \n（Ⅱ）方程 $f(x)f''(x) + [f'(x)]^2 = 0$ 在区间 $(0,1)$ 内至少存在两个不同实根.",
    "correctAnswer": "(I)(II) 证明见解析",
    "explanation": "【证明】（I）根据极限保号性，因为 $\\lim_{x\\to 0^{+}}\\frac{f(x)}{x} < 0$ ，所以存在 $\\delta >0$\n\n当 $x \\in (0, \\delta)$ 时， $\\frac{f(x)}{x} < 0$ ，即当 $x \\in (0, \\delta)$ 时 $f(x) < 0$\n\n于是存在 $c \\in (0, \\delta)$ ，使得 $f(c) < 0$\n\n因为 $f(c)f(1) < 0$ ，所以存在 $x_0 \\in (c,1) \\subset (0,1)$ ，使得 $f(x_0) = 0$\n\n（Ⅱ）令 $F(x) = f(x)f'(x)$ ，则 $F'(x) = f(x)f''(x) + f'^2(x)$ ，\n\n由 $f(0) = f(c) = 0$ ，得存在 $x\\in (0,c)$ ，使得 $f^{\\prime}(\\xi_{1}) = 0$\n\n因 $f(0) = f(c) = 0$ ，所以 $F(0) = F(\\xi_1) = F(c)$\n\n由罗尔定理，存在 $\\eta_1\\in (0,\\xi_1)$ ，存在 $\\eta_{2}\\in (\\xi_{1},c)$ ，使 $F^{\\prime}(\\eta_{1}) = 0,F^{\\prime}(\\eta_{2}) = 0$\n\n即方程 $f(x)f''(x) + f'^2(x) = 0$ 在 $(0,1)$ 内至少有两个不同的实根.",
    "steps": [
     "(I) 由 $\\lim_{x\\to0^+}\\frac{f(x)}{x}<0$，存在 $\\delta\\in(0,1)$ 使 $f(\\delta)<0$；又 $f(1)>0$，由零点定理存在 $c\\in(\\delta,1)$ 使 $f(c)=0$。",
     "(II) 极限存在且 $f$ 连续，得 $f(0)=\\lim_{x\\to0^+}x\\cdot\\frac{f(x)}{x}=0$。对 $f$ 在 $[0,c]$ 用罗尔定理，存在 $\\xi\\in(0,c)$ 使 $f'(\\xi)=0$。",
     "令 $F(x)=f(x)f'(x)$，则 $F(0)=F(\\xi)=F(c)=0$。",
     "分别在 $[0,\\xi]$、$[\\xi,c]$ 上用罗尔定理，得两个不同点使 $F'=ff''+(f')^2=0$。"
    ],
    "keyPoints": [
     "方程根的存在性与个数"
    ],
    "difficulty": "困难",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第一类曲面积分",
    "type": "analysis",
    "question": "设薄片型物体 $S$ 是圆锥面 $z = \\sqrt{x^2 + y^2}$ 被柱面 $z^2 = 2x$ 割下的有限部分, 其上任一点的密度为 $\\mu(x, y, z) = 9\\sqrt{x^2 + y^2 + z^2}$ . 记圆锥面与柱面的交线为 $C$ .\n\n(I) 求 $C$ 在 $xOy$ 平面上的投影曲线的方程；  \n(II) 求 $S$ 的质量 $M$ .",
    "correctAnswer": "(I) $\\begin{cases}x^2+y^2=2x\\\\ z=0\\end{cases}$；(II) $M=64$",
    "explanation": "（I）由 $\\left\\{ \\begin{array}{l} z = \\sqrt{x^2 + y^2}, \\\\ z^2 = 2x, \\end{array} \\right.$ 得 $x^2 + y^2 = 2x$\n\n故 $C$ 在 $xOy$ 平面上的投影曲线为 $L:\\left\\{ \\begin{array}{l}(x - 1)^2 +y^2 = 1,\\\\ z = 0, \\end{array} \\right.$\n\n（Ⅱ） $M = \\iint_{S} 9\\sqrt{x^2 + y^2 + z^2} \\, \\mathrm{d}S$\n\n由 $z_{x}^{\\prime} = \\frac{x}{\\sqrt{x^{2} + y^{2}}}, z_{y}^{\\prime} = \\frac{y}{\\sqrt{x^{2} + y^{2}}}$ 得 $\\mathrm{d}S = \\sqrt{1 + z_{x}^{\\prime 2} + z_{y}^{\\prime 2}}\\mathrm{d}x\\mathrm{d}y = \\sqrt{2}\\mathrm{d}x\\mathrm{d}y,$\n\n则 $M = \\iint_{S} 9\\sqrt{x^2 + y^2 + z^2} \\, \\mathrm{d}S = 9\\sqrt{2} \\iint_{D} \\sqrt{x^2 + y^2} \\cdot \\sqrt{2} \\, \\mathrm{d}x \\, \\mathrm{d}y$\n\n$$\n\\begin{array}{l} = 1 8 \\iint_ {D} \\sqrt {x ^ {2} + y ^ {2}} d x d y = 1 8 \\int_ {- \\frac {\\pi}{2}} ^ {\\frac {\\pi}{2}} d \\theta \\int_ {0} ^ {2 \\cos \\theta} r ^ {2} d r \\\\ = 1 8 \\times \\frac {8}{3} \\int_ {- \\frac {\\pi}{2}} ^ {\\frac {\\pi}{2}} \\cos^ {3} \\theta d \\theta = 1 8 \\times \\frac {1 6}{3} \\int_ {0} ^ {\\frac {\\pi}{2}} \\cos^ {3} \\theta d \\theta = 6 4. \\\\ \\end{array}\n$$",
    "steps": [
     "(I) 由 $z^2=x^2+y^2$ 与 $z^2=2x$ 消去 $z$ 得 $x^2+y^2=2x$，投影曲线为 $x^2+y^2=2x,\\ z=0$。",
     "(II) 锥面上 $\\sqrt{x^2+y^2+z^2}=\\sqrt2\\sqrt{x^2+y^2}$，$\\mathrm dS=\\sqrt2\\,\\mathrm dx\\mathrm dy$，投影区域 $D:x^2+y^2\\le2x$。",
     "$M=\\iint_D9\\sqrt2 r\\cdot\\sqrt2\\,\\mathrm dx\\mathrm dy=18\\int_{-\\pi/2}^{\\pi/2}\\mathrm d\\theta\\int_0^{2\\cos\\theta}r^2\\mathrm dr=48\\int_{-\\pi/2}^{\\pi/2}\\cos^3\\theta\\,\\mathrm d\\theta=64$（sympy 验算）。"
    ],
    "keyPoints": [
     "第一类曲面积分"
    ],
    "difficulty": "困难",
    "tags": [
     "2017真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2017-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·伴随矩阵与可逆矩阵",
    "type": "analysis",
    "question": "设3阶矩阵 $A = (\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3)$ 有3个不同的特征值，且 $\\pmb{\\alpha}_3 = \\pmb{\\alpha}_1 + 2\\pmb{\\alpha}_2$\n\n（I）证明 $r(\\mathbf{A}) = 2$   \n（Ⅱ）设 $\\pmb {\\beta} = \\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2} + \\pmb{\\alpha}_{3}$ ，求方程组 $Ax = \\beta$ 的通解",
    "correctAnswer": "(I) 证明见解析；(II) 通解 $x=k(1,2,-1)^{\\mathrm T}+(1,1,1)^{\\mathrm T}$（$k$ 任意）",
    "explanation": "【证明】（I）设 $\\mathbf{A}$ 的特征值为 $\\lambda_1, \\lambda_2, \\lambda_3$\n\n因为 $\\mathbf{A}$ 有三个不同的特征值，所以 $\\mathbf{A}$ 可以相似对角化，即存在可逆矩阵 $\\pmb{P}$ ，使得\n\n$$\n\\boldsymbol {P} ^ {- 1} \\boldsymbol {A} \\boldsymbol {P} = \\left( \\begin{array}{c c c} \\lambda_ {1} & & \\\\ & \\lambda_ {2} & \\\\ & & \\lambda_ {3} \\end{array} \\right),\n$$\n\n因为 $\\lambda_1, \\lambda_2, \\lambda_3$ 两两不同，所以 $r(A) \\geqslant 2$\n\n又因为 $\\pmb{\\alpha}_{3} = \\pmb{\\alpha}_{1} + 2\\pmb{\\alpha}_{2}$ ，所以 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性相关，从而 $r(A) <   3$ ，于是 $r(A) = 2$\n\n（Ⅱ）因为 $r(\\mathbf{A}) = 2$ ，所以 $\\mathbf{AX} = \\mathbf{0}$ 基础解系含一个线性无关的解向量，\n\n由 $\\left\\{ \\begin{array}{l} \\alpha_{1} + 2\\alpha_{2} - \\alpha_{3} = 0, \\\\ \\alpha_{1} + \\alpha_{2} + \\alpha_{3} = \\beta, \\end{array} \\right.$ 得 $AX = \\beta$ 的通解为\n\n$X = k\\binom{1}{2} + \\binom{1}{1}$ （ $k$ 为任意常数）.",
    "steps": [
     "(I) $\\alpha_3=\\alpha_1+2\\alpha_2$，列向量线性相关，$|A|=0$，0 是特征值；三个特征值互不相同，其余两个非零。",
     "$A$ 有 3 个不同特征值，可对角化，秩等于非零特征值个数，故 $r(A)=2$。",
     "(II) 由 $\\alpha_1+2\\alpha_2-\\alpha_3=0$ 得 $Ax=0$ 的基础解系 $(1,2,-1)^{\\mathrm T}$；由 $\\beta=\\alpha_1+\\alpha_2+\\alpha_3$ 得特解 $(1,1,1)^{\\mathrm T}$。",
     "通解 $x=k(1,2,-1)^{\\mathrm T}+(1,1,1)^{\\mathrm T}$。"
    ],
    "keyPoints": [
     "伴随矩阵与可逆矩阵",
     "线性方程组"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2017-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "analysis",
    "question": "设二次型 $f(x_{1},x_{2},x_{3}) = 2x_{1}^{2} - x_{2}^{2} + ax_{3}^{2} + 2x_{1}x_{2} - 8x_{1}x_{3} + 2x_{2}x_{3}$ 在正交变换 $\\pmb {x} = \\pmb{Q}\\pmb{y}$ 下的标准形为 $\\lambda_1y_1^2 +\\lambda_2y_2^2$ ，求 $a$ 的值及一个正交矩阵 $\\pmb{Q}$",
    "correctAnswer": "$a=2$；$Q=\\begin{pmatrix}-\\frac1{\\sqrt2}&\\frac1{\\sqrt3}&\\frac1{\\sqrt6}\\\\0&-\\frac1{\\sqrt3}&\\frac2{\\sqrt6}\\\\ \\frac1{\\sqrt2}&\\frac1{\\sqrt3}&\\frac1{\\sqrt6}\\end{pmatrix}$，标准形 $6y_1^2-3y_2^2$",
    "explanation": "$\\mathbf{A} = \\left( \\begin{array}{rrr}2 & 1 & -4\\\\ 1 & -1 & 1\\\\ -4 & 1 & a \\end{array} \\right),\\quad \\mathbf{X} = \\left( \\begin{array}{l}x_{1}\\\\ x_{2}\\\\ x_{3} \\end{array} \\right),\\quad f(x_{1},x_{2},x_{3}) = \\mathbf{X}^{\\mathrm{T}}\\mathbf{A}\\mathbf{X},$\n\n因为 $\\lambda_3 = 0$ ，所以 $|\\mathbf{A}| = 0$\n\n由 $|\\mathbf{A}| = \\left| \\begin{array}{ccc}2 & 1 & -4\\\\ 1 & -1 & 1\\\\ -4 & 1 & a \\end{array} \\right| = -3(a - 2) = 0$ ，得 $a = 2$\n\n由 $|\\lambda E - A| = \\left| \\begin{array}{ccc}\\lambda -2 & -1 & 4\\\\ -1 & \\lambda +1 & -1\\\\ 4 & -1 & \\lambda -2 \\end{array} \\right| = \\lambda (\\lambda +3)(\\lambda -6) = 0$ ，得 $\\lambda_{1} = -3,\\lambda_{2} = 6,\\lambda_{3} = 0.$\n\n由 $-3\\pmb {E} - \\pmb {A}\\rightarrow \\left( \\begin{array}{rrr}5 & 1 & -4\\\\ 1 & 2 & 1\\\\ -4 & 1 & 5 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}1 & 0 & -1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得\n\n$\\lambda_{1} = -3$ 对应的线性无关的特征向量为 $\\pmb{\\alpha}_{1} = \\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$ ;\n\n由 $6\\pmb {E} - \\pmb {A} = \\left( \\begin{array}{rrr}4 & -1 & 4\\\\ -1 & 7 & -1\\\\ 4 & -1 & 4 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}1 & 0 & 1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得\n\n$\\lambda_{2} = 6$ 对应的线性无关的特征向量为 $\\pmb{\\alpha}_{2} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ ;\n\n由 $0E - A \\rightarrow \\left( \\begin{array}{ccc}1 & 0 & -1\\\\ 0 & 1 & -2\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得 $\\lambda_{3} = 0$ 对应的线性无关的特征向量为 $\\pmb{\\alpha}_{3} = \\binom{1}{2}$ .\n\n规范化得 $\\gamma_{1} = \\frac{1}{\\sqrt{3}}\\binom{1}{-1}$ ， $\\gamma_{2} = \\frac{1}{\\sqrt{2}}\\binom{-1}{0}$ ， $\\gamma_{3} = \\frac{1}{\\sqrt{6}}\\binom{1}{2}$ ，\n\n故正交矩阵为 $Q = \\left[ \\begin{array}{ccc} \\frac{1}{\\sqrt{3}} & -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}} \\\\ -\\frac{1}{\\sqrt{3}} & 0 & \\frac{2}{\\sqrt{6}} \\\\ \\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}} \\end{array} \\right]$\n\n$$\nf \\left(x _ {1}, x _ {2}, x _ {3}\\right) = \\boldsymbol {X} ^ {\\mathrm {T}} \\boldsymbol {A} \\boldsymbol {X} \\xlongequal {\\boldsymbol {X} = Q \\boldsymbol {Y}} - 3 y _ {1} ^ {2} + 6 y _ {2} ^ {2}.\n$$",
    "steps": [
     "二次型矩阵 $A=\\begin{pmatrix}2&1&-4\\\\1&-1&1\\\\-4&1&a\\end{pmatrix}$。标准形只有两项，0 是特征值，$|A|=-3a+6=0$，$a=2$。",
     "$|\\lambda E-A|=\\lambda(\\lambda-6)(\\lambda+3)$，特征值 $6,-3,0$。",
     "对应特征向量：$\\lambda=6$：$(-1,0,1)^{\\mathrm T}$；$\\lambda=-3$：$(1,-1,1)^{\\mathrm T}$；$\\lambda=0$：$(1,2,1)^{\\mathrm T}$，两两正交，单位化后作为 $Q$ 的列。",
     "$Q^{\\mathrm T}AQ=\\operatorname{diag}(6,-3,0)$，$f=6y_1^2-3y_2^2$（sympy 验证）。"
    ],
    "keyPoints": [
     "二次型"
    ],
    "difficulty": "困难",
    "tags": [
     "2017真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2017-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·数学期望与方差",
    "type": "analysis",
    "question": "设随机变量 $X, Y$ 相互独立，且 $X$ 的概率分布为 $P\\{X = 0\\} = P\\{X = 2\\} = \\frac{1}{2}, Y$ 的概率密度为 $f(y) = \\left\\{ \\begin{array}{ll} 2y, & 0 < y < 1, \\\\ 0, & \\text{其他}. \\end{array} \\right.$\n\n(I) 求 $P\\{Y \\leqslant E(Y)\\}$ ;   \n（Ⅱ）求 $Z = X + Y$ 的概率密度",
    "correctAnswer": "(I) $P\\{Y\\le E(Y)\\}=\\dfrac49$；(II) $f_Z(z)=\\begin{cases}z,&0<z<1\\\\ z-2,&2<z<3\\\\ 0,&\\text{其他}\\end{cases}$",
    "explanation": "$(\\mathrm{I})E(Y) = \\int_{0}^{1}y\\cdot 2y\\mathrm{d}y = \\frac{2}{3},$\n\n$$\nP \\left\\{Y \\leqslant E (Y) \\right\\} = P \\left\\{Y \\leqslant \\frac {2}{3} \\right\\} = \\int_ {0} ^ {\\frac {2}{3}} 2 y \\mathrm {d} y = \\frac {4}{9}.\n$$\n\n（Ⅱ）方法一 $F_{Z}(z) = P\\{Z \\leqslant z\\} = P\\{X + Y \\leqslant z\\}$ ，\n\n当 $z < 0$ 时， $F_{Z}(z) = 0$\n\n当 $z \\geq 3$ 时， $F_Z(z) = 1$\n\n当 $0 \\leqslant z < 1$ 时， $F_Z(z) = P\\{X = 0, Y \\leqslant z\\} = P\\{X = 0, Y \\leqslant z\\}$\n\n$$\n= P \\{X = 0 \\} P \\{Y \\leqslant z \\} = \\frac {1}{2} \\int_ {0} ^ {z} 2 y \\mathrm {d} y = \\frac {z ^ {2}}{2};\n$$\n\n当 $1 \\leqslant z < 2$ 时， $F_{Z}(z) = P\\{X = 0, Y \\leqslant z\\} = P\\{X = 0\\} P\\{Y \\leqslant 1\\} = \\frac{1}{2}$\n\n当 $2 \\leqslant z < 3$ 时， $F_{Z}(z) = P\\{X = 0, Y \\leqslant z\\} + P\\{X = 2, Z \\leqslant z - 2\\}$\n\n$$\n\\begin{array}{l} = P \\{X = 0 \\} P \\{Y \\leqslant 1 \\} + P \\{X = 2 \\} P \\{Y \\leqslant z - 2 \\} \\\\ = \\frac {1}{2} + \\frac {1}{2} \\int_ {0} ^ {z - 2} 2 y d y = \\frac {1}{2} + \\frac {1}{2} (z - 2) ^ {2}, \\\\ \\end{array}\n$$\n\n即 $F_{Z}(z) = \\left\\{ \\begin{array}{ll}0, & z <   0,\\\\ \\frac{z^{2}}{2}, & 0\\leqslant z <   1,\\\\ \\frac{1}{2} +\\frac{1}{2} (z - 2)^{2}, & 2\\leqslant z <   3,\\\\ 1, & z\\geqslant 3, \\end{array} \\right.$\n\n概率密度为 $f_{Z}(z) = \\left\\{ \\begin{array}{ll} z, & 0 < z < 1, \\\\ z - 2, & 2 < z < 3, \\\\ 0, & \\text{其他}. \\end{array} \\right.$\n\n方法二 由全概率公式得\n\n$$\n\\begin{array}{l} F _ {Z} (z) = P \\{Z \\leqslant z \\} = P \\{X + Y \\leqslant z \\} \\\\ = P \\{X = 0 \\} P \\{X + Y \\leqslant z \\mid X = 0 \\} + P \\{X = 2 \\} P \\{X + Y \\leqslant z \\mid X = 2 \\} \\\\ = \\frac {1}{2} P \\{Y \\leqslant z \\} + \\frac {1}{2} P \\{Y \\leqslant z - 2 \\}, \\\\ \\end{array}\n$$\n\n当 $z < 0$ 时， $F_{Z}(z) = 0$\n\n当 $0 \\leqslant z < 1$ 时， $F_{Z}(z) = \\frac{1}{2} P\\{Y \\leqslant z\\} = \\frac{1}{2} \\int_{0}^{z} 2y \\, \\mathrm{d}y = \\frac{z^2}{2}$\n\n当 $1 \\leqslant z < 2$ 时， $F_{Z}(z) = \\frac{1}{2} P\\{Y \\leqslant 1\\} = \\frac{1}{2}$\n\n当 $2 \\leqslant z < 3$ 时， $F_{Z}(z) = \\frac{1}{2} + \\frac{1}{2} P\\{Y \\leqslant z - 2\\}$\n\n$$\n= \\frac {1}{2} + \\frac {1}{2} \\int_ {0} ^ {z - 2} 2 y d y = \\frac {1}{2} + \\frac {(z - 2) ^ {2}}{2};\n$$\n\n当 $z \\geqslant 3$ 时， $F_Z(z) = 1$\n\n故 $f_{Z}(z) = F^{\\prime}(z) = \\left\\{ \\begin{array}{ll}z, & 0 <   z <   1,\\\\ z - 2, & 2 <   z <   3,\\\\ 0, & \\text{其他}. \\end{array} \\right.$",
    "steps": [
     "(I) $E(Y)=\\int_0^12y^2\\mathrm dy=\\frac23$，$P\\{Y\\le\\frac23\\}=\\int_0^{2/3}2y\\,\\mathrm dy=\\frac49$。",
     "(II) 由全概率公式 $F_Z(z)=\\frac12P\\{Y\\le z\\}+\\frac12P\\{Y\\le z-2\\}$。",
     "求导：$f_Z(z)=\\frac12f_Y(z)+\\frac12f_Y(z-2)$，即 $0<z<1$ 时为 $z$，$2<z<3$ 时为 $z-2$，其他为 0。"
    ],
    "keyPoints": [
     "数学期望与方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2017-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·矩估计和最大似然估计",
    "type": "analysis",
    "question": "某工程师为了解一台天平的精度, 用该天平对一物体的质量做 $n$ 次测量, 该物体的质量 $\\mu$ 是已知的. 设 $n$ 次测量结果 $X_{1}, X_{2}, \\dots, X_{n}$ 相互独立且均服从正态分布 $N(\\mu, \\sigma^{2})$ , 该工程师记录的是 $n$ 次测量的绝对误差 $Z_{i} = |X_{i} - \\mu| (i = 1, 2, \\dots, n)$ . 利用 $Z_{1}, Z_{2}, \\dots, Z_{n}$ 估计 $\\sigma$ .\n\n(I)求 $Z_{1}$ 的概率密度；  \n（Ⅱ）利用一阶矩求 $\\sigma$ 的矩估计量；  \n(III)求 $\\sigma$ 的最大似然估计量.",
    "correctAnswer": "(I) $f_{Z_1}(z)=\\sqrt{\\frac2\\pi}\\frac1\\sigma\\mathrm e^{-\\frac{z^2}{2\\sigma^2}}\\ (z\\ge0)$，$z<0$ 时为 0；(II) $\\hat\\sigma=\\sqrt{\\frac\\pi2}\\,\\overline Z$；(III) $\\hat\\sigma=\\sqrt{\\frac1n\\sum_{i=1}^nZ_i^2}$",
    "explanation": "（I）由 $X_{1} \\sim N(\\mu, \\sigma^{2})$ 得 $\\frac{X_{1} - \\mu}{\\sigma} \\sim N(0, 1)$ ，\n\n$Z_{1}$ 的分布函数为 $F(z) = P\\{Z_1\\leqslant z\\}$\n\n当 $z < 0$ 时， $F(z) = 0$\n\n当 $z \\geqslant 0$ 时， $F(z) = P\\left\\{\\left|\\frac{X_1 - \\mu}{\\sigma}\\right| \\leqslant \\frac{z}{\\sigma}\\right\\} = \\Phi\\left(\\frac{z}{\\sigma}\\right) - \\Phi\\left(-\\frac{z}{\\sigma}\\right) = 2\\Phi\\left(\\frac{z}{\\sigma}\\right) - 1,$\n\n$$\nF (z) = \\left\\{ \\begin{array}{l l} 0, & z <   0, \\\\ 2 \\Phi \\left(\\frac {z}{\\sigma}\\right) - 1, & z \\geqslant 0, \\end{array} \\right.\n$$\n\n$Z_{1}$ 的密度函数为 $f(z) = \\left\\{ \\begin{array}{ll}0, & z\\leqslant 0,\\\\ \\frac{2}{\\sigma}\\varphi \\left(\\frac{z}{\\sigma}\\right), & z > 0. \\end{array} \\right.$\n\n$(\\mathrm{II})E(Z) = E(|X_i - \\mu |) = E(|X_1 - \\mu |)$\n\n$$\n\\begin{array}{l} = \\int_ {0} ^ {+ \\infty} z \\cdot \\frac {2}{\\sigma} \\varphi (\\frac {z}{\\sigma}) d z = 2 \\sigma \\int_ {0} ^ {+ \\infty} \\frac {z}{\\sigma} \\varphi (\\frac {z}{\\sigma}) d \\left(\\frac {z}{\\sigma}\\right) \\\\ = 2 \\sigma \\int_ {0} ^ {+ \\infty} t \\varphi (t) d t = \\frac {2 \\sigma}{\\sqrt {2 \\pi}} \\int_ {0} ^ {+ \\infty} t e ^ {- \\frac {t ^ {2}}{2}} d t = \\frac {2 \\sigma}{\\sqrt {2 \\pi}} \\int_ {0} ^ {+ \\infty} e ^ {- \\frac {t ^ {2}}{2}} d \\left(\\frac {t ^ {2}}{2}\\right) = \\frac {2 \\sigma}{\\sqrt {2 \\pi}}, \\\\ \\end{array}\n$$\n\n由 $\\frac{2\\sigma}{\\sqrt{2\\pi}} = \\frac{1}{n}\\sum_{i = 1}^{n}Z_{i} = \\overline{Z}$ ，得 $\\sigma$ 的矩估计量为 $\\hat{\\sigma} = \\sqrt{\\frac{\\pi}{2}}\\overline{Z}$\n\n（Ⅲ）似然函数为\n\n$$\nL = f \\left(z _ {1}\\right) \\dots f \\left(z _ {n}\\right) = \\frac {2 ^ {n}}{\\sigma^ {n}} \\cdot \\left(\\frac {1}{\\sqrt {2 \\pi}}\\right) ^ {n} \\cdot e ^ {- \\frac {1}{2 \\sigma^ {2}} \\left(z _ {1} ^ {2} + \\dots + z _ {n} ^ {2}\\right)} \\left(z _ {i} > 0, i = 1, 2, \\dots , n\\right),\n$$\n\n$$\n\\ln L = n \\ln 2 - n \\ln \\sigma - n \\ln \\sqrt {2 \\pi} - \\frac {1}{2 \\sigma^ {2}} \\left(z _ {1} ^ {2} + \\dots + z _ {n} ^ {2}\\right),\n$$\n\n由 $\\frac{\\mathrm{d}}{\\mathrm{d}\\sigma}\\ln L = -\\frac{n}{\\sigma} +\\frac{1}{\\sigma^3} (z_1^2 +\\dots +z_n^2) = 0$ 得 $\\hat{\\sigma} = \\sqrt{\\frac{1}{n}\\sum_{i = 1}^{n}z_i^2},$\n\n故 $\\sigma$ 的最大似然估计量为 $\\hat{\\sigma} = \\sqrt{\\frac{1}{n}\\sum_{i = 1}^{n}Z_i^2}$",
    "steps": [
     "(I) $X_1-\\mu\\sim N(0,\\sigma^2)$，$z\\ge0$ 时 $F_{Z_1}(z)=P\\{|X_1-\\mu|\\le z\\}=2\\Phi\\left(\\frac z\\sigma\\right)-1$，求导得 $f_{Z_1}(z)=\\frac{2}{\\sqrt{2\\pi}\\sigma}\\mathrm e^{-z^2/(2\\sigma^2)}$。",
     "(II) $E(Z_1)=\\int_0^{+\\infty}z\\frac{2}{\\sqrt{2\\pi}\\sigma}\\mathrm e^{-z^2/(2\\sigma^2)}\\mathrm dz=\\sqrt{\\frac2\\pi}\\sigma$，令其等于 $\\overline Z$ 得 $\\hat\\sigma=\\sqrt{\\frac\\pi2}\\overline Z$。",
     "(III) $\\ln L=n\\ln\\sqrt{\\frac2\\pi}-n\\ln\\sigma-\\frac{1}{2\\sigma^2}\\sum z_i^2$，$\\frac{\\mathrm d\\ln L}{\\mathrm d\\sigma}=-\\frac n\\sigma+\\frac{1}{\\sigma^3}\\sum z_i^2=0$，得 $\\hat\\sigma=\\sqrt{\\frac1n\\sum Z_i^2}$。"
    ],
    "keyPoints": [
     "矩估计和最大似然估计"
    ],
    "difficulty": "困难",
    "tags": [
     "2017真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2016",
  "year": 2016,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2016 全国统考",
  "title": "2016 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2016 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2016年考研数学(一)真题.md（题面 Markdown）",
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/solutions/2016年解析/2016年解析.md（解析，旧数据即由此转换）",
   "https://csgraduates.com/study_methods/math/math1/2016/（逐题题面、答案与知识点标签）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_images/数学一/2016/Qxx_*.png 原卷逐题截图与 answers/Qxx_*_answer.png 答案截图；kaoyan_math_images/数学一/answers.json 选择题答案）"
  ],
  "questions": [
   {
    "id": "m1-2016-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·反常积分的计算与敛散性",
    "type": "choice",
    "question": "若反常积分 $\\int_{0}^{+\\infty} \\frac{1}{x^a (1 + x)^b} \\mathrm{d}x$ 收敛, 则( )",
    "options": [
     "A. $a < 1$ 且 $b > 1$",
     "B. $a > 1$ 且 $b > 1$",
     "C. $a < 1$ 且 $a + b > 1$",
     "D. $a > 1$ 且 $a + b > 1$"
    ],
    "correctAnswer": "C",
    "explanation": "$\\int_0^{+\\infty}\\frac{\\mathrm{d}x}{x^a(1 + x)^b} = \\int_0^1\\frac{\\mathrm{d}x}{x^a(1 + x)^b} +\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^a(1 + x)^b},$\n\n由 $\\lim_{x\\to 0^{+}}x^{a}\\cdot \\frac{1}{x^{a}(1 + x)^{b}} = 1$ 且 $\\int_0^1\\frac{\\mathrm{d}x}{x^a(1 + x)^b}$ 收敛得 $a <   1$\n\n再由 $\\lim_{x\\to +\\infty}x^{a + b}\\cdot \\frac{1}{x^a(1 + x)^b} = 1$ 且 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^a(1 + x)^b}$ 收敛得 $a + b > 1$\n\n即 $a < 1$ 且 $a + b > 1$ ，应选(C).",
    "keyPoints": [
     "反常积分的计算与敛散性"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·不定积分的计算",
    "type": "choice",
    "question": "已知函数 $f(x)=\\begin{cases}2(x-1), & x<1,\\\\ \\ln x, & x\\geqslant 1,\\end{cases}$ 则 $f(x)$ 的一个原函数是（　）",
    "options": [
     "A. $F(x)=\\begin{cases}(x-1)^{2}, & x<1,\\\\ x(\\ln x-1), & x\\geqslant 1.\\end{cases}$",
     "B. $F(x)=\\begin{cases}(x-1)^{2}, & x<1,\\\\ x(\\ln x+1)-1, & x\\geqslant 1.\\end{cases}$",
     "C. $F(x)=\\begin{cases}(x-1)^{2}, & x<1,\\\\ x(\\ln x+1)+1, & x\\geqslant 1.\\end{cases}$",
     "D. $F(x)=\\begin{cases}(x-1)^{2}, & x<1,\\\\ x(\\ln x-1)+1, & x\\geqslant 1.\\end{cases}$"
    ],
    "correctAnswer": "D",
    "explanation": "$F(x) = \\int f(x)\\mathrm{d}x = \\left\\{ \\begin{array}{ll}(x - 1)^2 +C, & x <   1,\\\\ x(\\ln x - 1) + C + 1, & x\\geqslant 1. \\end{array} \\right.$\n\n取 $C = 0$ 得 $f(x)$ 的一个原函数为 $F(x) = \\begin{cases} (x - 1)^2, & x < 1, \\\\ x(\\ln x - 1) + 1, & x \\geqslant 1. \\end{cases}$ 应选(D).",
    "keyPoints": [
     "不定积分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·线性微分方程的解的结构",
    "type": "choice",
    "question": "若 $y = (1 + x^{2})^{2} - \\sqrt{1 + x^{2}}$ , $y = (1 + x^{2})^{2} + \\sqrt{1 + x^{2}}$ 是微分方程 $y' + p(x)y = q(x)$ 的两个解, 则 $q(x) = (\\quad)$",
    "options": [
     "A. $3x(1 + x^{2})$",
     "B. $-3x(1 + x^{2})$",
     "C. $\\frac{x}{1 + x^{2}}$",
     "D. $-\\frac{x}{1 + x^2}$"
    ],
    "correctAnswer": "A",
    "explanation": "设 $y_{1} = (1 + x^{2})^{2} - \\sqrt{1 + x^{2}}$ ， $y_{2} = (1 + x^{2})^{2} + \\sqrt{1 + x^{2}}$\n\n由线性微分方程解的结构得 $y_{2} - y_{1} = 2\\sqrt{1 + x^{2}}$ 为 $y^\\prime +p(x)y = 0$ 的解，\n\n代入得 $\\frac{2x}{\\sqrt{1 + x^2}} + p(x) \\cdot 2\\sqrt{1 + x^2} = 0$ ，解得 $p(x) = -\\frac{x}{1 + x^2}$\n\n再由线性微分方程解的结构，得 $\\frac{y_1 + y_2}{2} = (1 + x^2)^2$ 为 $y^\\prime +p(x)y = q(x)$ 的解，代入得 $4x(1 + x^{2}) - \\frac{x}{1 + x^{2}}\\bullet (1 + x^{2})^{2} = q(x)$ ，解得 $q(x) = 3x(1 + x^2)$ ，应选(A).",
    "keyPoints": [
     "线性微分方程的解的结构",
     "一阶非齐次线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·函数的连续性",
    "type": "choice",
    "question": "已知函数 $f(x) = \\left\\{ \\begin{array}{ll}x, & x\\leqslant 0,\\\\ \\frac{1}{n}, & \\frac{1}{n + 1} <  x\\leqslant \\frac{1}{n},n = 1,2,\\dots , \\end{array} \\right.$ 则（　）",
    "options": [
     "A. $x = 0$ 是 $f(x)$ 的第一类间断点",
     "B. $x = 0$ 是 $f(x)$ 的第二类间断点",
     "C. $f(x)$ 在 $x = 0$ 处连续但不可导",
     "D. $f(x)$ 在 $x = 0$ 处可导"
    ],
    "correctAnswer": "D",
    "explanation": "$f(0) = 0, \\lim_{x \\to 0^{-}} f(x) = 0, \\lim_{x \\to 0^{+}} f(x) = \\lim_{n \\to \\infty} \\frac{1}{n} = 0,$\n\n由 $f(0) = f(0 - 0) = f(0 + 0) = 0$ 得 $f(x)$ 在 $x = 0$ 处连续.\n\n由 $\\lim_{x\\to 0^{-}}\\frac{f(x) - f(0)}{x} = \\lim_{x\\to 0^{-}}\\frac{x}{x} = 1$ 得 $f_{-}^{\\prime}(0) = 1$\n\n$$\n\\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {f (x) - f (0)}{x} = \\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {\\frac {1}{n}}{x},\n$$\n\n由 $\\frac{1}{n + 1} < x < \\frac{1}{n}$ 得 $\\frac{n}{n + 1} < \\frac{x}{\\frac{1}{n}} < 1$ ，从而 $\\lim_{x \\to 0^+} \\frac{x}{\\frac{1}{n}} = 1$ ，于是 $f_+^\\prime(0) = 1$\n\n因为 $f_{-}^{\\prime}(0) = f_{+}^{\\prime}(0) = 1$ ，所以 $f(x)$ 在 $x = 0$ 处可导，应选(D).",
    "keyPoints": [
     "函数的连续性",
     "导数与微分的概念"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的相似与相似对角化",
    "type": "choice",
    "question": "设 $A, B$ 是可逆矩阵，且 $A$ 与 $B$ 相似，则下列结论错误的是（）",
    "options": [
     "A. $A^{\\mathrm{T}}$ 与 $\\pmb{B}^{\\mathrm{T}}$ 相似",
     "B. $A^{-1}$ 与 $\\pmb{B}^{-1}$ 相似",
     "C. $A + A^{\\mathrm{T}}$ 与 $\\boldsymbol{B} + \\boldsymbol{B}^{\\mathrm{T}}$ 相似",
     "D. $\\pmb {A} + \\pmb{A}^{-1}$ 与 $\\pmb {B} + \\pmb{B}^{-1}$ 相似"
    ],
    "correctAnswer": "C",
    "explanation": "由 $\\mathbf{A}$ 与 $\\pmb{B}$ 相似可知，存在可逆矩阵 $P$ ，使得 $P^{-1}AP = B$\n\n对 $P^{-1}AP = B$ 两边取转置得 $\\pmb{P}^{\\mathrm{T}}\\pmb{A}^{\\mathrm{T}}(\\pmb{P}^{-1})^{\\mathrm{T}} = \\pmb{B}^{\\mathrm{T}}$ ，或 $[(\\pmb{P}^{\\mathrm{T}})^{-1}]^{-1}\\pmb{A}^{\\mathrm{T}}[(\\pmb{P}^{\\mathrm{T}})^{-1}] = \\pmb{B}^{\\mathrm{T}}$\n\n即 $\\mathbf{A}^{\\mathrm{T}}$ 与 $\\pmb{B}^{\\mathrm{T}}$ 相似，（A）正确；\n\n由 $P^{-1}AP = B$ 得 $P^{-1}A^{-1}P = B^{-1}$ ，即 $A^{-1}$ 与 $B^{-1}$ 相似，（B）正确；\n\n由 $P^{-1}AP = B$ 及 $P^{-1}A^{-1}P = B^{-1}$ 得 $P^{-1}(A + A^{-1})P = B + B^{-1}$\n\n即 $\\mathbf{A} + \\mathbf{A}^{-1}$ 与 $\\pmb {B} + \\pmb{B}^{-1}$ 相似，（D）正确，应选(C).",
    "keyPoints": [
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2016-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "choice",
    "question": "设二次型 $f(x_{1}, x_{2}, x_{3}) = x_{1}^{2} + x_{2}^{2} + x_{3}^{2} + 4x_{1}x_{2} + 4x_{1}x_{3} + 4x_{2}x_{3}$ ，则 $f(x_{1}, x_{2}, x_{3}) = 2$ 在空间直角坐标下表示的二次曲面为（）",
    "options": [
     "A. 单叶双曲面",
     "B. 双叶双曲面",
     "C. 椭球面",
     "D. 柱面"
    ],
    "correctAnswer": "B",
    "explanation": "二次型的矩阵为 $\\mathbf{A} = \\begin{pmatrix} 1 & 2 & 2\\\\ 2 & 1 & 2\\\\ 2 & 2 & 1 \\end{pmatrix}$\n\n由 $|\\lambda \\pmb {E} - \\pmb {A}| = \\left| \\begin{array}{ccc}\\lambda -1 & -2 & -2\\\\ -2 & \\lambda -1 & -2\\\\ -2 & -2 & \\lambda -1 \\end{array} \\right| = (\\lambda +1)^{2}(\\lambda -5) = 0$ 得\n\n矩阵 $\\mathbf{A}$ 的特征值为 $\\lambda_{1} = 5, \\lambda_{2} = \\lambda_{3} = -1$\n\n二次型的规范形为 $f(x_{1},x_{2},x_{3}) = 5y_{1}^{2} - y_{2}^{2} - y_{3}^{2}$\n\n从而 $f(x_{1},x_{2},x_{3}) = 2$ 表示的曲面为 $5y_{1}^{2} - y_{2}^{2} - y_{3}^{2} = 2$ ，该曲面表示双叶双曲面，应选(B).",
    "keyPoints": [
     "二次型"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2016-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "choice",
    "question": "设随机变量 $X \\sim N(\\mu, \\sigma^2) (\\sigma > 0)$ , 记 $p = P\\{X \\leqslant \\mu + \\sigma^2\\}$ , 则( )",
    "options": [
     "A. $p$ 随着 $\\mu$ 的增加而增加",
     "B. $p$ 随着 $\\sigma$ 的增加而增加",
     "C. $p$ 随着 $\\mu$ 的增加而减少",
     "D. $p$ 随着 $\\sigma$ 的增加而减少"
    ],
    "correctAnswer": "B",
    "explanation": "由 $X \\sim N(\\mu, \\sigma^2)$ 得 $\\frac{X - \\mu}{\\sigma} \\sim N(0,1)$ ,\n\n$$\np = P \\{X \\leqslant \\mu + \\sigma^ {2} \\} = P \\left\\{\\frac {X - \\mu}{\\sigma} \\leqslant \\sigma \\right\\} = \\Phi (\\sigma),\n$$\n\n则 $p$ 随着 $\\sigma$ 的增加而增加，应选（B）.",
    "keyPoints": [
     "随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2016-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·协方差与相关系数",
    "type": "choice",
    "question": "随机试验 $E$ 有三种两两不相容的结果 $A_{1}, A_{2}, A_{3}$ , 且三种结果发生的概率均为 $\\frac{1}{3}$ , 将试验 $E$ 独立重复做 2 次, $X$ 表示 2 次试验中结果 $A_{1}$ 发生的次数, $Y$ 表示 2 次试验中结果 $A_{2}$ 发生的次数, 则 $X$ 与 $Y$ 的相关系数为 ( )",
    "options": [
     "A. $-\\frac{1}{2}$",
     "B. $-\\frac{1}{3}$",
     "C. $\\frac{1}{3}$",
     "D. $\\frac{1}{2}$"
    ],
    "correctAnswer": "A",
    "explanation": "方法一 $X\\sim B\\left(2,\\frac{1}{3}\\right),Y\\sim B\\left(2,\\frac{1}{3}\\right),$\n\n$$\nE (X) = E (Y) = \\frac {2}{3}, D (X) = D (Y) = \\frac {4}{9}, E (X Y) = 1 \\times 1 \\times P \\{X = 1, Y = 1 \\} = \\frac {2}{9},\n$$\n\n$$\n\\operatorname {C o v} (X, Y) = E (X Y) - E (X) E (Y) = \\frac {2}{9} - \\frac {4}{9} = - \\frac {2}{9},\n$$\n\n则 $\\rho_{XY} = \\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{D(X)}\\cdot\\sqrt{D(Y)}} = -\\frac{2}{9}\\times \\frac{9}{4} = -\\frac{1}{2}$ ，应选（A）.\n\n方法二 $P\\{X = 0\\} = \\mathrm{C}_2^0\\left(\\frac{1}{3}\\right)^0\\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9},$\n\n$$\nP \\{X = 1 \\} = C _ {2} ^ {1} \\frac {1}{3} \\cdot \\frac {2}{3} = \\frac {4}{9}, \\quad P \\{X = 2 \\} = C _ {2} ^ {2} \\left(\\frac {1}{3}\\right) ^ {2} \\left(\\frac {2}{3}\\right) ^ {0} = \\frac {1}{9},\n$$\n\n$X\\sim \\left( \\begin{array}{ccc}0 & 1 & 2\\\\ \\frac{4}{9} & \\frac{4}{9} & \\frac{1}{9} \\end{array} \\right),$ 同理 $Y\\sim \\left( \\begin{array}{ccc}0 & 1 & 2\\\\ \\frac{4}{9} & \\frac{4}{9} & \\frac{1}{9} \\end{array} \\right),$\n\n$$\nE (X) = \\frac {2}{3}, E \\left(X ^ {2}\\right) = \\frac {8}{9}, D (X) = \\frac {8}{9} - \\frac {4}{9} = \\frac {4}{9}, E (Y) = \\frac {2}{3}, D (Y) = \\frac {4}{9}.\n$$\n\n$$\nP \\{X Y = 1 \\} = P \\{X = 1, Y = 1 \\} = \\frac {2}{9},\n$$\n\n$P\\{XY = 0\\} = \\frac{7}{9}$ 即 $XY\\sim \\left( \\begin{array}{ll}0 & 1\\\\ \\frac{7}{9} & \\frac{2}{9} \\end{array} \\right).$\n\n$$\nE (X Y) = \\frac {2}{9}, \\operatorname {C o v} (X, Y) = E (X Y) - E (X) E (Y) = \\frac {2}{9} - \\frac {4}{9} = - \\frac {2}{9},\n$$\n\n$$\n\\rho_ {X Y} = \\frac {\\operatorname {C o v} (X , Y)}{\\sqrt {D (X)} \\cdot \\sqrt {D (Y)}} = - \\frac {2}{9} \\times \\frac {9}{4} = - \\frac {1}{2}.\n$$",
    "keyPoints": [
     "协方差与相关系数"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "概率论与数理统计"
    ],
    "answerNote": "csgraduates 标为 B，但其自身解析算得 $-\\frac12$；lx-ruc answers.json、TsekaLuk 解析均为 A，自行计算 $\\rho=-\\frac12$，采用 A。"
   },
   {
    "id": "m1-2016-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·函数极限的计算",
    "type": "blank",
    "question": "$\\lim_{x\\to 0}\\frac{\\int_{0}^{x}t\\ln(1 + t\\sin t)\\mathrm{d}t}{1 - \\cos x^2} = \\underline{\\quad}$",
    "correctAnswer": "$\\frac{1}{2}$",
    "explanation": "$$\n\\lim  _ {x \\rightarrow 0} \\frac {\\int_ {0} ^ {x} t \\ln (1 + t \\sin t) \\mathrm {d} t}{1 - \\cos x ^ {2}} = \\lim  _ {x \\rightarrow 0} \\frac {\\int_ {0} ^ {x} t \\ln (1 + t \\sin t) \\mathrm {d} t}{\\frac {1}{2} x ^ {4}} = \\lim  _ {x \\rightarrow 0} \\frac {x \\ln (1 + x \\sin x)}{2 x ^ {3}} = \\frac {1}{2}.\n$$",
    "keyPoints": [
     "函数极限的计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·旋度的定义",
    "type": "blank",
    "question": "向量场 $A(x, y, z) = (x + y + z)\\pmb{i} + xy\\pmb{j} + z\\pmb{k}$ 的旋度 $\\operatorname{rot} A =$ ______.",
    "correctAnswer": "$\\boldsymbol{j}+(y-1)\\boldsymbol{k}$",
    "explanation": "rot $\\mathbf{A} = \\left| \\begin{array}{ccc}i & j & k\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ x + y + z & xy & z \\end{array} \\right| = j + (y - 1)\\pmb {k}.$",
    "keyPoints": [
     "旋度的定义"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·全微分的概念与计算",
    "type": "blank",
    "question": "设函数 $f(u, v)$ 可微， $z = z(x, y)$ 由方程 $(x + 1)z - y^2 = x^2f(x - z, y)$ 确定，则 $\\mathrm{d}z|_{(0,1)} =$ ______.",
    "correctAnswer": "$-\\mathrm{d}x + 2\\mathrm{d}y$",
    "explanation": "将 $x = 0, y = 1$ 代入得 $z = 1$ .\n\n$(x + 1)z - y^{2} = x^{2}f(x - z,y)$ 两边关于 $x$ 求偏导得\n\n$$\nz + (x + 1) z _ {x} ^ {\\prime} = 2 x f (x - z, y) + x ^ {2} f _ {1} ^ {\\prime} (x - z, y) \\cdot \\left(1 - z _ {x} ^ {\\prime}\\right),\n$$\n\n将 $x = 0, y = 1, z = 1$ 代入得 $z_x'(0,1) = -1$\n\n$(x + 1)z - y^{2} = x^{2}f(x - z,y)$ 两边关于 $y$ 求偏导得\n\n$$\n(x + 1) z _ {y} ^ {\\prime} - 2 y = x ^ {2} \\left[ f _ {1} ^ {\\prime} (x - z, y) \\left(- z _ {y} ^ {\\prime}\\right) + f _ {y} ^ {\\prime} (x - z, y) \\right],\n$$\n\n将 $x = 0, y = 1, z = 1$ 代入得 $z_{y}^{\\prime}(0,1) = 2$ ，故 $\\mathrm{d}z|_{(0,1)} = -\\mathrm{d}x + 2\\mathrm{d}y$",
    "keyPoints": [
     "全微分的概念与计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的计算",
    "type": "blank",
    "question": "设函数 $f(x) = \\arctan x - \\frac{x}{1 + ax^2}$ ，且 $f'''(0) = 1$ ，则 $a =$ ______.",
    "correctAnswer": "$\\frac{1}{2}$",
    "explanation": "方法一 $\\arctan x = x - \\frac{x^3}{3} + o(x^3), \\frac{1}{1 + ax^2} = 1 - ax^2 + o(x^2)$\n\n则 $\\arctan x - \\frac{x}{1 + ax^2} = \\left(a - \\frac{1}{3}\\right)x^3 + o(x^3)$\n\n再由 $f(x) = f(0) + f'(0)x + \\frac{f''(0)}{2!} x^2 +\\frac{f'''(0)}{3!} x^3 +o(x^3)$ 得\n\n$\\frac{f^{\\prime\\prime}(0)}{3!} = a - \\frac{1}{3}$ 解得 $a = \\frac{1}{2}$\n\n方法二 $f^{\\prime}(x) = \\frac{1}{1 + x^{2}} -\\frac{1 - ax^{2}}{(1 + ax^{2})^{2}},$\n\n$$\n\\begin{array}{l} f ^ {\\prime \\prime} (x) = - \\frac {2 x}{\\left(1 + x ^ {2}\\right) ^ {2}} + \\frac {6 a x - 2 a ^ {2} x ^ {3}}{\\left(1 + a x ^ {2}\\right) ^ {3}}, \\\\ f ^ {\\prime \\prime} (x) = - \\frac {2 - 6 x ^ {2}}{(1 + x ^ {2}) ^ {3}} - \\frac {(6 a - 6 a ^ {2} x ^ {2}) (1 + a x ^ {2}) - 6 a x (6 a x - 2 a ^ {2} x ^ {3})}{(1 + a x ^ {2}) ^ {4}}, \\\\ \\end{array}\n$$\n\n所以 $f^{\\prime \\prime}(0) = -2 + 6a$ ，由 $-2 + 6a = 1$ 得 $a = \\frac{1}{2}$",
    "keyPoints": [
     "导数与微分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "行列式",
    "type": "blank",
    "question": "行列式 $\\left| \\begin{array}{cccc} \\lambda & -1 & 0 & 0 \\\\ 0 & \\lambda & -1 & 0 \\\\ 0 & 0 & \\lambda & -1 \\\\ 4 & 3 & 2 & \\lambda + 1 \\end{array} \\right| = \\_$ .",
    "correctAnswer": "$\\lambda^4 +\\lambda^3 +2\\lambda^2 +3\\lambda +4$",
    "explanation": "$\\begin{array}{r}\\left| \\begin{array}{cccc} \\lambda & -1 & 0 & 0\\\\ 0 & \\lambda & -1 & 0\\\\ 0 & 0 & \\lambda & -1\\\\ 4 & 3 & 2 & \\lambda +1 \\end{array} \\right| = \\lambda \\cdot \\left| \\begin{array}{ccc}\\lambda & -1 & 0\\\\ 0 & \\lambda & -1\\\\ 3 & 2 & \\lambda +1 \\end{array} \\right| + \\left| \\begin{array}{ccc}0 & -1 & 0\\\\ 0 & \\lambda & -1\\\\ 4 & 2 & \\lambda +1 \\end{array} \\right| \\end{array}$\n\n$$\n\\begin{array}{l} = \\lambda \\left[ \\lambda \\left| \\begin{array}{c c} \\lambda & - 1 \\\\ 2 & \\lambda + 1 \\end{array} \\right| + \\left| \\begin{array}{c c} 0 & - 1 \\\\ 3 & \\lambda + 1 \\end{array} \\right| \\right] + \\left| \\begin{array}{c c} 0 & - 1 \\\\ 4 & \\lambda + 1 \\end{array} \\right| \\\\ = \\lambda \\left[ \\lambda (\\lambda^ {2} + \\lambda + 2) + 3 \\right] + 4 \\\\ = \\lambda^ {4} + \\lambda^ {3} + 2 \\lambda^ {2} + 3 \\lambda + 4. \\\\ \\end{array}\n$$",
    "keyPoints": [
     "行列式"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2016-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·区间估计和置信区间",
    "type": "blank",
    "question": "设 $X_{1}, X_{2}, \\dots, X_{n}$ 为来自总体 $N(\\mu, \\sigma^{2})$ 的简单随机样本，样本均值 $\\overline{X} = 9.5$ ，参数 $\\mu$ 的置信度为0.95的双侧置信区间的置信上限为10.8，则 $\\mu$ 的置信度为0.95的双侧置信区间为",
    "correctAnswer": "(8.2, 10.8)",
    "explanation": "$P\\left\\{-u_{0.025} < \\frac{\\overline{x} - \\mu}{\\frac{\\sigma}{\\sqrt{n}}} < u_{0.025}\\right\\} = 0.95,$\n\n得 $P\\left\\{\\overline{x} - \\frac{\\sigma}{\\sqrt{n}} u_{0.025} < \\mu < \\overline{x} + \\frac{\\sigma}{\\sqrt{n}} u_{0.025}\\right\\} = 0.95,$\n\n由 $\\overline{x} +\\frac{\\sigma}{\\sqrt{n}} u_{0.025} = 10.8$ 得 $\\frac{\\sigma}{\\sqrt{n}} u_{0.025} = 10.8 - \\overline{x} = 1.3$ ，从而 $\\overline{x} -\\frac{\\sigma}{\\sqrt{n}} u_{0.025} = 8.2,$\n\n故 $\\mu$ 的置信度为0.95的双侧置信区间为(8.2，10.8).",
    "keyPoints": [
     "区间估计和置信区间"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2016-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·重积分的计算",
    "type": "analysis",
    "question": "已知平面区域 $D = \\left\\{(r, \\theta) \\mid 2 \\leqslant r \\leqslant 2(1 + \\cos \\theta), -\\frac{\\pi}{2} \\leqslant \\theta \\leqslant \\frac{\\pi}{2}\\right\\}$ , 计算二重积分 $\\iint_{D} x \\, \\mathrm{d}x \\, \\mathrm{d}y$ .",
    "correctAnswer": "$5\\pi+\\dfrac{32}{3}$",
    "explanation": "$\\iint_{D}x\\mathrm{d}x\\mathrm{d}y = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\mathrm{d}\\theta \\int_{2}^{2(1 + \\cos \\theta)}r^{2}\\cos \\theta \\mathrm{d}r$\n\n$$\n\\begin{array}{l} = \\frac {8}{3} \\int_ {- \\frac {\\pi}{2}} ^ {\\frac {\\pi}{2}} \\left(\\cos^ {4} \\theta + 3 \\cos^ {3} \\theta + 3 \\cos^ {2} \\theta\\right) d \\theta \\\\ = \\frac {1 6}{3} \\int_ {0} ^ {\\frac {\\pi}{2}} (\\cos^ {4} \\theta + 3 \\cos^ {3} \\theta + 3 \\cos^ {2} \\theta) d \\theta \\\\ = \\frac {1 6}{3} \\left(I _ {4} + 3 I _ {3} + 3 I _ {2}\\right) = 5 \\pi + \\frac {3 2}{3}. \\\\ \\end{array}\n$$",
    "steps": [
     "在极坐标下 $x=r\\cos\\theta$，$\\mathrm dx\\mathrm dy=r\\,\\mathrm dr\\mathrm d\\theta$：$\\iint_Dx\\,\\mathrm dx\\mathrm dy=\\int_{-\\pi/2}^{\\pi/2}\\cos\\theta\\,\\mathrm d\\theta\\int_2^{2(1+\\cos\\theta)}r^2\\mathrm dr$。",
     "内层 $=\\frac83[(1+\\cos\\theta)^3-1]=\\frac83(3\\cos\\theta+3\\cos^2\\theta+\\cos^3\\theta)$。",
     "利用偶性：$\\frac{16}{3}\\int_0^{\\pi/2}(3\\cos^2\\theta+3\\cos^3\\theta+\\cos^4\\theta)\\mathrm d\\theta=\\frac{16}{3}\\left(\\frac{3\\pi}{4}+2+\\frac{3\\pi}{16}\\right)=5\\pi+\\frac{32}{3}$（sympy 验算）。"
    ],
    "keyPoints": [
     "重积分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·常系数齐次线性微分方程",
    "type": "analysis",
    "question": "设函数 $y(x)$ 满足方程 $y'' + 2y' + ky = 0$ ，其中 $0 < k < 1$ .\n\n(I) 证明: 反常积分 $\\int_{0}^{+\\infty} y(x) \\mathrm{d}x$ 收敛;  \n(II) 若 $y(0) = 1, y'(0) = 1$ ，求 $\\int_{0}^{+\\infty} y(x) \\mathrm{d}x$ 的值.",
    "correctAnswer": "(I) 证明见解析；(II) $\\int_0^{+\\infty}y(x)\\mathrm dx=\\dfrac3k$",
    "explanation": "【证明】（I）微分方程 $y^{\\prime \\prime} + 2y^{\\prime} + ky = 0$ 的特征方程为 $\\lambda^2 +2\\lambda +k = 0$\n\n解得 $\\lambda_{1} = -1 + \\sqrt{1 - k}$ ， $\\lambda_{2} = -1 - \\sqrt{1 - k}$\n\n因为 $0 < k < 1$ ，所以 $\\lambda_1 < 0, \\lambda_2 < 0$ ，从而 $\\int_{0}^{+\\infty} \\mathrm{e}^{\\lambda_1 x} \\mathrm{d}x$ 与 $\\int_{0}^{+\\infty} \\mathrm{e}^{\\lambda_2 x} \\mathrm{d}x$ 都收敛.\n\n该方程的通解为 $y = C_{1}\\mathrm{e}^{\\lambda_{1}x} + C_{2}\\mathrm{e}^{\\lambda_{2}x}$\n\n由 $\\int_{0}^{+\\infty}y(x)\\mathrm{d}x = C_{1}\\int_{0}^{+\\infty}\\mathrm{e}^{\\lambda_{1}x}\\mathrm{d}x + C_{2}\\int_{0}^{+\\infty}\\mathrm{e}^{\\lambda_{2}x}\\mathrm{d}x$ ，得 $\\int_0^{+\\infty}y(x)\\mathrm{d}x$ 收敛.\n\n（Ⅱ）方法一 由 $\\lambda_1 < 0, \\lambda_2 < 0$ 得 $\\lim_{x \\to +\\infty} y(x) = \\lim_{x \\to +\\infty} (C_1 e^{\\lambda_1 x} + C_2 e^{\\lambda_2 x}) = 0,$\n\n$$\n\\lim  _ {x \\rightarrow + \\infty} y ^ {\\prime} (x) = \\lim  _ {x \\rightarrow + \\infty} \\left(C _ {1} \\lambda_ {1} e ^ {\\lambda_ {1} x} + C _ {2} \\lambda_ {2} e ^ {\\lambda_ {2} x}\\right) = 0,\n$$\n\n于是 $\\int_0^{+\\infty}y(x)\\mathrm{d}x = -\\frac{1}{k}\\left[\\int_0^{+\\infty}y''(x)\\mathrm{d}x + 2\\int_0^{+\\infty}y'(x)\\mathrm{d}x\\right],$\n\n再由 $\\int_{0}^{+\\infty}y^{\\prime \\prime}(x)\\mathrm{d}x = y^{\\prime}(x)\\Big|_{0}^{+\\infty} = -y^{\\prime}(0) = -1,$\n\n$$\n\\int_ {0} ^ {+ \\infty} y ^ {\\prime} (x) \\mathrm {d} x = y (x) \\Big | _ {0} ^ {+ \\infty} = - y (0) = - 1,\n$$\n\n得 $\\int_{0}^{+\\infty}y(x)\\mathrm{d}x = \\frac{3}{k}$\n\n方法二 将 $y(0) = 1, y'(0) = 1$ 代入 $y = C_1 \\mathrm{e}^{\\lambda_1 x} + C_2 \\mathrm{e}^{\\lambda_2 x}$ 得 $\\left\\{ \\begin{array}{l} C_1 + C_2 = 1, \\\\ \\lambda_1 C_1 + \\lambda_2 C_2 = 1. \\end{array} \\right.$\n\n解得 $C_1 = \\frac{1 - \\lambda_2}{\\lambda_1 - \\lambda_2} = \\frac{2 + \\sqrt{1 - k}}{2\\sqrt{1 - k}}, C_2 = \\frac{\\lambda_1 - 1}{\\lambda_1 - \\lambda_2} = \\frac{-2 + \\sqrt{1 - k}}{2\\sqrt{1 - k}},$\n\n故 $\\int_0^{+\\infty}y(x)\\mathrm{d}x = -\\left(\\frac{C_1}{\\lambda_1} +\\frac{C_1}{\\lambda_1}\\right) = \\frac{3}{k}.$",
    "steps": [
     "(I) 特征方程 $\\lambda^2+2\\lambda+k=0$ 的根 $\\lambda_{1,2}=-1\\pm\\sqrt{1-k}$，因 $0<k<1$，两根均为负实数。",
     "通解 $y=C_1\\mathrm e^{\\lambda_1x}+C_2\\mathrm e^{\\lambda_2x}$ 按指数衰减，故 $\\int_0^{+\\infty}y\\,\\mathrm dx$ 收敛，且 $y(+\\infty)=y'(+\\infty)=0$。",
     "(II) 对方程从 0 到 $+\\infty$ 积分：$[y']_0^{+\\infty}+2[y]_0^{+\\infty}+k\\int_0^{+\\infty}y\\,\\mathrm dx=0$。",
     "即 $(0-1)+2(0-1)+k\\int_0^{+\\infty}y\\,\\mathrm dx=0$，得 $\\int_0^{+\\infty}y\\,\\mathrm dx=\\frac3k$（取 $k=\\frac12$ 用 sympy 验算为 6）。"
    ],
    "keyPoints": [
     "常系数齐次线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "analysis",
    "question": "设函数 $f(x,y)$ 满足 $\\frac{\\partial f(x,y)}{\\partial x} = (2x + 1)\\mathrm{e}^{2x - y}$ , 且 $f(0,y) = y + 1, L_t$ 是从点 $(0,0)$ 到点 $(1,t)$ 的光滑曲线. 计算曲线积分 $I(t) = \\int_{L_t} \\frac{\\partial f(x,y)}{\\partial x} \\mathrm{d}x + \\frac{\\partial f(x,y)}{\\partial y} \\mathrm{d}y$ , 并求 $I(t)$ 的最小值.",
    "correctAnswer": "$I(t)=\\mathrm e^{2-t}+t$，最小值 $I(2)=3$",
    "explanation": "方法一 由 $\\frac{\\partial f(x,y)}{\\partial x} = (2x + 1)\\mathrm{e}^{2x - y}$ 得\n\n$$\n\\begin{array}{l} f (x, y) = \\frac {1}{2} \\mathrm {e} ^ {- y} \\int (2 x + 1) \\mathrm {d} \\left(\\mathrm {e} ^ {2 x}\\right) + \\varphi (y) = \\frac {1}{2} \\mathrm {e} ^ {- y} \\left[ (2 x + 1) \\mathrm {e} ^ {2 x} - 2 \\int \\mathrm {e} ^ {2 x} \\mathrm {d} x \\right] + \\varphi (y) \\\\ = x \\mathrm {e} ^ {2 x - y} + \\varphi (y). \\\\ \\end{array}\n$$\n\n由 $f(0,y) = y + 1$ 得 $\\varphi (y) = y + 1$ ，于是 $f(x,y) = x\\mathrm{e}^{2x - y} + y + 1.$\n\n$$\n\\frac {\\partial f (x , y)}{\\partial y} = - x \\mathrm {e} ^ {2 x - y} + 1,\n$$\n\n令 $P(x,y) = \\frac{\\partial f(x,y)}{\\partial x},\\quad Q(x,y) = \\frac{\\partial f(x,y)}{\\partial y},$\n\n$$\n\\frac {\\partial P}{\\partial y} = - (2 x + 1) \\mathrm {e} ^ {2 x - y}, \\quad \\frac {\\partial Q}{\\partial x} = - (2 x + 1) \\mathrm {e} ^ {2 x - y},\n$$\n\n因为 $\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}$ 所以曲线积分与路径无关，\n\n于是 $I(t) = \\int_{0}^{1}(2x + 1)\\mathrm{e}^{2x}\\mathrm{d}x + \\int_{0}^{t}(1 - \\mathrm{e}^{2 - y})\\mathrm{d}y = t + \\mathrm{e}^{2 - t}.$\n\n由 $I^{\\prime}(t) = 1 - \\mathrm{e}^{2 - t} = 0$ 得 $t = 2$\n\n因为 $I''(t) = \\mathrm{e}^{2 - t} > 0$ ，所以当 $t = 2$ 时， $I(t)$ 取最小值，最小值为 $I(2) = 3$\n\n方法二 由 $\\frac{\\partial f(x,y)}{\\partial x} = (2x + 1)\\mathrm{e}^{2x - y}$ 得 $f(x,y) = x\\mathrm{e}^{2x - y} + \\varphi (y)$\n\n由 $f(0,y) = y + 1$ 得 $\\varphi (y) = y + 1$ ，从而 $f(x,y) = x\\mathrm{e}^{2x - y} + y + 1.$\n\n于是 $I(t) = \\int_{L_t} \\mathrm{d}f(x, y) = f(1, t) - f(0, 0) = \\mathrm{e}^{2 - t} + t$ .\n\n由 $I^{\\prime}(t) = 1 - \\mathrm{e}^{2 - t} = 0$ 得 $t = 2$\n\n当 $t < 2$ 时， $I'(t) < 0$ ；当 $t > 2$ 时， $I'(t) > 0$ ，则 $t = 2$ 时 $I(t)$ 取最小值，且最小值为\n\n$$\nI (2) = 3.\n$$",
    "steps": [
     "由 $f_x=(2x+1)\\mathrm e^{2x-y}$ 积分得 $f=x\\mathrm e^{2x-y}+\\varphi(y)$；由 $f(0,y)=y+1$ 得 $\\varphi(y)=y+1$。",
     "被积式为 $\\mathrm df$，积分与路径无关：$I(t)=f(1,t)-f(0,0)=\\mathrm e^{2-t}+t+1-1=\\mathrm e^{2-t}+t$。",
     "$I'(t)=1-\\mathrm e^{2-t}$，$t<2$ 时为负，$t>2$ 时为正，最小值 $I(2)=3$。"
    ],
    "keyPoints": [
     "第二类曲线积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "第二类曲面积分",
    "type": "analysis",
    "question": "设有界区域 $\\Omega$ 由平面 $2x + y + 2z = 2$ 与三个坐标平面围成， $\\Sigma$ 为 $\\Omega$ 整个表面的外侧，计算曲面积分 $I = \\iint_{\\Sigma} (x^2 + 1) \\, \\mathrm{d}y \\, \\mathrm{d}z - 2y \\, \\mathrm{d}z \\, \\mathrm{d}x + 3z \\, \\mathrm{d}x \\, \\mathrm{d}y.$",
    "correctAnswer": "$I=\\dfrac12$",
    "explanation": "由高斯公式得 $I = \\iint_{\\Sigma}(x^{2} + 1)\\mathrm{d}y\\mathrm{d}z - 2y\\mathrm{d}z\\mathrm{d}x + 3z\\mathrm{d}x\\mathrm{d}y = \\iiint_{\\Omega}(2x + 1)\\mathrm{d}v,$\n\n而 $\\iiint_{\\Omega} \\mathrm{d}v = \\frac{1}{3} \\times \\frac{1}{2} \\times 2 \\times 1 \\times 1 = \\frac{1}{3}$ ,\n\n$$\n\\begin{array}{l} \\iiint_ {\\Omega} x \\mathrm {d} v = \\int_ {0} ^ {1} x \\mathrm {d} x \\int_ {0} ^ {2 (1 - x)} \\mathrm {d} y \\int_ {0} ^ {1 - x - \\frac {y}{2}} \\mathrm {d} z = \\int_ {0} ^ {1} x \\mathrm {d} x \\int_ {0} ^ {2 (1 - x)} \\left(1 - x - \\frac {y}{2}\\right) \\mathrm {d} y \\\\ = \\int_ {0} ^ {1} x (1 - x) ^ {2} d x = \\frac {1}{1 2}, \\\\ \\end{array}\n$$\n\n故 $I = \\frac{1}{3} +2\\times \\frac{1}{12} = \\frac{1}{2}$",
    "steps": [
     "$\\Sigma$ 为闭曲面外侧，用高斯公式：$\\operatorname{div}=2x-2+3=2x+1$。",
     "$\\Omega$ 为截距 $1,2,1$ 的四面体，体积 $V=\\frac13$；$\\iiint_\\Omega x\\,\\mathrm dV=\\int_0^1x\\cdot\\frac{(2-2x)(1-x)}{2}\\mathrm dx=\\int_0^1x(1-x)^2\\mathrm dx=\\frac1{12}$。",
     "$I=2\\cdot\\frac1{12}+\\frac13=\\frac12$（sympy 验算）。"
    ],
    "keyPoints": [
     "第二类曲面积分"
    ],
    "difficulty": "困难",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·微分中值定理",
    "type": "analysis",
    "question": "已知函数 $f(x)$ 可导，且 $f(0) = 1, 0 < f'(x) < \\frac{1}{2}$ . 设数列 $\\{x_{n}\\}$ 满足 $x_{n+1} = f(x_{n}) (n = 1, 2, \\dots)$ . 证明：\n\n(I) 级数 $\\sum_{n=1}^{\\infty}\\left(x_{n+1}-x_{n}\\right)$ 绝对收敛;  \n(II) $\\lim_{n\\to \\infty}x_n$ 存在，且 $0 < \\lim_{n\\to \\infty}x_n < 2.$",
    "correctAnswer": "(I)(II) 证明见解析",
    "explanation": "【证明】\n\n(I) $|x_{n+1} - x_n| = |f(x_n) - f(x_{n-1})| = |f'(\\xi)(x_n - x_{n-1})|$ ，其中 $\\xi$ 介于 $x_{n-1}$ 与 $x_n$ 之间.\n\n因为 $0 < f'(x) < \\frac{1}{2}$ ，所以 $\\left|x_{n+1} - x_n\\right| \\leqslant \\frac{1}{2}\\left|x_n - x_{n-1}\\right|$ ，\n\n由递推关系得 $|x_{n + 1} - x_n| \\leqslant \\frac{1}{2^{n - 1}} |x_2 - x_1|$ .\n\n因为级数 $\\sum_{n=1}^{\\infty} \\frac{1}{2^{n-1}} |x_2 - x_1|$ 收敛，所以 $\\sum_{n=1}^{\\infty} |x_{n+1} - x_n|$ 收敛，\n\n故级数 $\\sum_{n = 1}^{\\infty}(x_{n + 1} - x_n)$ 绝对收敛.\n\n（Ⅱ）级数 $\\sum_{n = 1}^{\\infty}(x_{n + 1} - x_n)$ 的部分和为\n\n$$\nS _ {n} = \\left(x _ {2} - x _ {1}\\right) + \\left(x _ {3} - x _ {2}\\right) + \\dots + \\left(x _ {n + 1} - x _ {n}\\right) = x _ {n + 1} - x _ {1},\n$$\n\n因为级数 $\\sum_{n=1}^{\\infty}(x_{n+1}-x_n)$ 收敛，即 $\\lim_{n\\to\\infty}S_n$ 存在，所以 $\\lim_{n\\to\\infty}x_n$ 存在.\n\n令 $\\lim_{n\\to \\infty}x_n = a,x_{n + 1} = f(x_n)$ 及函数 $f(x)$ 的连续性得 $a = f(a)$\n\n令 $\\varphi (x) = x - f(x)$ ，即 $x = a$ 为 $\\varphi (x)$ 的零点\n\n因为 $\\varphi (0) = -f(0) = -1$\n\n$\\varphi (2) = 2 - f(2) = 1 - [f(2) - f(0)] = 1 - 2f'(\\eta) > 0$ ，其中 $\\eta \\in (0,2)$\n\n所以 $\\varphi (x)$ 在(0，2）内有零点\n\n又因为 $\\varphi'(x) = 1 - f'(x) > 0$ ，所以 $\\varphi(x)$ 只有唯一的一个零点，且位于 $(0,2)$ 内，于是 $0 < a < 2$ ，即 $0 < \\lim_{n\\to \\infty}x_n < 2$",
    "steps": [
     "(I) 由拉格朗日中值定理 $|x_{n+1}-x_n|=|f(x_n)-f(x_{n-1})|=f'(\\xi_n)|x_n-x_{n-1}|<\\frac12|x_n-x_{n-1}|$。",
     "递推得 $|x_{n+1}-x_n|<\\left(\\frac12\\right)^{n-1}|x_2-x_1|$，由比较判别法 $\\sum(x_{n+1}-x_n)$ 绝对收敛。",
     "(II) 部分和 $x_{n+1}-x_1$ 收敛，故 $\\lim x_n=a$ 存在；$f$ 连续，令 $n\\to\\infty$ 得 $a=f(a)$。",
     "设 $g(x)=x-f(x)$：$g(0)=-1<0$；$g(2)=2-f(0)-2f'(\\eta)=1-2f'(\\eta)>0$；$g'=1-f'>0$，故 $g$ 在 $(0,2)$ 内有唯一零点，即 $0<a<2$。"
    ],
    "keyPoints": [
     "微分中值定理",
     "常数项级数敛散性的判定"
    ],
    "difficulty": "困难",
    "tags": [
     "2016真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2016-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组",
    "type": "analysis",
    "question": "设矩阵 $A = \\left( \\begin{array}{rrr}1 & -1 & -1\\\\ 2 & a & 1\\\\ -1 & 1 & a \\end{array} \\right),B = \\left( \\begin{array}{rr}2 & 2\\\\ 1 & a\\\\ -a - 1 & -2 \\end{array} \\right)$ 当 $a$ 为何值时，方程 $AX = B$ 无解、有唯一解、有无穷多解？在有解时，求解此方程",
    "correctAnswer": "$a=-2$ 时无解；$a=1$ 时无穷多解 $X=\\begin{pmatrix}1&1\\\\-1-c_1&-1-c_2\\\\c_1&c_2\\end{pmatrix}$；$a\\ne1,-2$ 时唯一解 $X=\\begin{pmatrix}1&\\frac{3a}{a+2}\\\\0&\\frac{a-4}{a+2}\\\\-1&0\\end{pmatrix}$",
    "explanation": "方法一\n\n$$\n(\\mathbf {A} \\mid \\mathbf {B}) = \\left(\\begin{array}{c c c c c c}1&- 1&- 1&2&2\\\\2&a&1&1&a\\\\- 1&1&a&- a - 1&- 2\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c c c}1&- 1&- 1&2&2\\\\0&a + 2&3&- 3&a - 4\\\\0&0&a - 1&1 - a&0\\end{array}\\right)\n$$\n\n当 $a \\neq -2$ 且 $a \\neq 1$ 时，\n\n$$\n(\\mathbf {A} \\vdots \\mathbf {B}) \\rightarrow \\left(\\begin{array}{c c c c c}1&- 1&- 1&2&2\\\\0&a + 2&3&- 3&a - 4\\\\0&0&1&- 1&0\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c c}1&0&0&1&\\frac {3 a}{a + 2}\\\\0&1&0&0&\\frac {a - 4}{a + 2}\\\\0&0&1&- 1&0\\end{array}\\right),\n$$\n\n$\\mathbf{AX} = \\mathbf{B}$ 有唯一解， $X = A^{-1}B = \\left[ \\begin{array}{cc}1 & \\frac{3a}{a + 2}\\\\ 0 & \\frac{a - 4}{a + 2}\\\\ -1 & 0 \\end{array} \\right];$\n\n当 $a = 1$ 时， $(\\mathbf{A}\\vdots \\mathbf{B})\\rightarrow \\left( \\begin{array}{ccc}1 & -1 & -1\\\\ 0 & 3 & 3\\\\ 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{ccc}1 & 0 & 0\\\\ 0 & 1 & 1\\\\ 0 & 0 & 0 \\end{array} \\right),$\n\n由 $r(\\mathbf{A}) = r(\\mathbf{A} \\mid \\mathbf{B}) = 2 < 3$ 得 $\\mathbf{AX} = \\mathbf{B}$ 有无数个解，\n\n令 $X = (X_{1},X_{2})$\n\n由 $X_{1} = k_{1}\\binom{0}{-1} + \\binom{1}{-1} = \\binom{1}{-k_{1} - 1},$ $X_{2} = k_{2}\\binom{0}{-1} + \\binom{1}{-1} = \\binom{1}{-k_{2} - 1}$ 得\n\n$\\mathbf{X} = \\left( \\begin{array}{cc}1 & 1\\\\ -k_1 - 1 & -k_2 - 1\\\\ k_1 & k_2 \\end{array} \\right)(k_1,k_2$ 为任意常数）.\n\n$a = -2$ 时， $(\\mathbf{A}\\mid \\mathbf{B})\\to \\left( \\begin{array}{cccc}1 & -1 & -1 & 2\\\\ 0 & 0 & 3 & -3\\\\ 0 & 0 & -3 & 3 \\end{array} \\right)\\to \\left( \\begin{array}{cccc}1 & -1 & -1 & 2\\\\ 0 & 0 & 1 & -1\\\\ 0 & 0 & 0 & 0 \\end{array} \\right),$\n\n因为 $r(\\mathbf{A})\\neq r(\\mathbf{A}\\vdots \\mathbf{B})$ ，所以 $\\mathbf{AX} = \\mathbf{B}$ 无解.\n\n方法二 $|\\mathbf{A}| = \\left| \\begin{array}{ccc}1 & -1 & -1\\\\ 2 & a & 1\\\\ -1 & 1 & a \\end{array} \\right| = \\left| \\begin{array}{ccc}1 & -1 & -1\\\\ 0 & a + 2 & 3\\\\ 0 & 0 & a - 1 \\end{array} \\right| = (a + 2)(a - 1),$\n\n当 $a \\neq -2$ 且 $a \\neq 1$ 时，因为 $r(\\mathbf{A}) = r(\\mathbf{A} \\mid \\mathbf{B}) = 3$ ，所以 $\\mathbf{AX} = \\mathbf{B}$ 有唯一解，\n\n由 $(\\mathbf{A}\\vdots \\mathbf{B})\\rightarrow \\left( \\begin{array}{cccc}1 & -1 & -1 & 2 & 2\\\\ 0 & a + 2 & 3 & -3 & a - 4\\\\ 0 & 0 & 1 & -1 & 0 \\end{array} \\right)\\rightarrow \\left[ \\begin{array}{cccc}1 & 0 & 0 & 1 & \\frac{3a}{a + 2}\\\\ 0 & 1 & 0 & 0 & \\frac{a - 4}{a + 2}\\\\ 0 & 0 & 1 & -1 & 0 \\end{array} \\right],$\n\n得 $\\mathbf{X} = \\mathbf{A}^{-1}\\mathbf{B} = \\left[ \\begin{array}{cc}1 & \\frac{3a}{a + 2}\\\\ 0 & \\frac{a - 4}{a + 2}\\\\ -1 & 0 \\end{array} \\right];$\n\n当 $a = 1$ 时， $(A\\mid B)\\rightarrow \\left( \\begin{array}{rrrr}1 & -1 & -1 & 2 & 2\\\\ 0 & 3 & 3 & -3 & -3\\\\ 0 & 0 & 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrrr}1 & 0 & 0 & 1 & 1\\\\ 0 & 1 & 1 & -1 & -1\\\\ 0 & 0 & 0 & 0 & 0 \\end{array} \\right),$\n\n由 $r(\\mathbf{A}) = r(\\mathbf{A} \\vdots \\mathbf{B}) = 2 < 3$ 得 $\\mathbf{AX} = \\mathbf{B}$ 有无数个解，\n\n令 $X = (X_{1},X_{2})$\n\n由 $X_{1} = k_{1}\\left( \\begin{array}{l}0\\\\ -1\\\\ 1 \\end{array} \\right) + \\left( \\begin{array}{l}1\\\\ -1\\\\ 0 \\end{array} \\right) = \\left( \\begin{array}{l}1\\\\ -k_{1} - 1\\\\ k_{1} \\end{array} \\right),$ $X_{2} = k_{2}\\left( \\begin{array}{l}0\\\\ -1\\\\ 1 \\end{array} \\right) + \\left( \\begin{array}{l}1\\\\ -1\\\\ 0 \\end{array} \\right) = \\left( \\begin{array}{l}1\\\\ -k_{2} - 1\\\\ k_{2} \\end{array} \\right)$ 得\n\n$\\pmb {X} = \\left( \\begin{array}{cc}1 & 1\\\\ -k_1 - 1 & -k_2 - 1\\\\ k_1 & k_2 \\end{array} \\right)(k_1,k_2$ 为任意常数）.\n\n$a = -2$ 时， $(\\mathbf{A}\\mid \\mathbf{B})\\to \\left( \\begin{array}{ccc}1 & -1 & -1\\\\ 0 & 0 & 3\\\\ 0 & 0 & -3 \\end{array} \\right)\\to \\left( \\begin{array}{ccc}1 & -1 & -1\\\\ 0 & 0 & 1\\\\ 0 & 0 & 0 \\end{array} \\right),$\n\n因为 $r(\\mathbf{A})\\neq r(\\mathbf{A}\\vdots \\mathbf{B})$ ，所以 $\\mathbf{AX} = \\mathbf{B}$ 无解.",
    "steps": [
     "$(A\\mid B)\\to\\left(\\begin{array}{ccc|cc}1&-1&-1&2&2\\\\0&a+2&3&-3&a-4\\\\0&0&a-1&1-a&0\\end{array}\\right)$，$|A|=(a+2)(a-1)$。",
     "$a\\ne1,-2$：$r(A)=3$，唯一解，继续化简得 $X=\\begin{pmatrix}1&\\frac{3a}{a+2}\\\\0&\\frac{a-4}{a+2}\\\\-1&0\\end{pmatrix}$（sympy 验证 $AX=B$）。",
     "$a=1$：$r(A)=r(A\\mid B)=2$，$Ax=0$ 的基础解系为 $(0,-1,1)^{\\mathrm T}$，两列特解均为 $(1,-1,0)^{\\mathrm T}$，得 $X=\\begin{pmatrix}1&1\\\\-1-c_1&-1-c_2\\\\c_1&c_2\\end{pmatrix}$。",
     "$a=-2$：第二、三行出现 $0=3$ 型矛盾，$r(A)=2<r(A\\mid B)=3$，无解。"
    ],
    "keyPoints": [
     "线性方程组"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2016-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的运算与变换",
    "type": "analysis",
    "question": "已知矩阵 $A = \\begin{pmatrix} 0 & -1 & 1 \\\\ 2 & -3 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ .\n\n(I)求 $A^{99}$   \n（Ⅱ）设3阶矩阵 $\\pmb {B} = (\\pmb {\\alpha}_1,\\pmb {\\alpha}_2,\\pmb {\\alpha}_3)$ 满足 $B^{2} = BA$ 记 $B^{100} = (\\beta_{1},\\beta_{2},\\beta_{3})$ ，将 $\\beta_{1},\\beta_{2},\\beta_{3}$ 分别表示为 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 的线性组合.",
    "correctAnswer": "(I) $A^{99}=\\begin{pmatrix}2^{99}-2&1-2^{99}&2-2^{98}\\\\2^{100}-2&1-2^{100}&2-2^{99}\\\\0&0&0\\end{pmatrix}$；(II) $\\beta_1=(2^{99}-2)\\alpha_1+(2^{100}-2)\\alpha_2$，$\\beta_2=(1-2^{99})\\alpha_1+(1-2^{100})\\alpha_2$，$\\beta_3=(2-2^{98})\\alpha_1+(2-2^{99})\\alpha_2$",
    "explanation": "（I）由 $|\\lambda E - A| = \\left| \\begin{array}{ccc}\\lambda & 1 & -1\\\\ -2 & \\lambda +3 & 0\\\\ 0 & 0 & \\lambda \\end{array} \\right| = \\lambda (\\lambda +1)(\\lambda +2) = 0$ 得\n\n矩阵 $\\mathbf{A}$ 的特征值为 $\\lambda_{1} = -1, \\lambda_{2} = -2, \\lambda_{3} = 0$\n\n将 $\\lambda_{1} = -1$ 代入 $(\\lambda E - A)X = 0$ ，由 $-E - A = \\begin{pmatrix} -1 & 1 & -1 \\\\ -2 & 2 & 0 \\\\ 0 & 0 & -1 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & -1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$ 得 $\\lambda_{1} = -1$ 对\n\n应的特征向量为 $\\xi_{1} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$\n\n将 $\\lambda_{2} = -2$ 代入 $(\\lambda E - A)X = 0$ ，由 $-2E - A = \\begin{pmatrix} -2 & 1 & -1 \\\\ -2 & 1 & 0 \\\\ 0 & 0 & -2 \\end{pmatrix} \\rightarrow \\begin{bmatrix} 1 & -\\frac{1}{2} & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$ 得\n\n$\\lambda_{2} = -2$ 对应的特征向量为 $\\xi_{2} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix}$\n\n将 $\\lambda_{3} = 0$ 代入 $(\\lambda E - A)X = 0$ ，由 $-A = \\begin{pmatrix} 0 & 1 & -1 \\\\ -2 & 3 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix} \\rightarrow \\begin{bmatrix} 1 & 0 & -\\frac{3}{2} \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 0 \\end{bmatrix}$ 得 $\\lambda_{3} = 0$ 对应\n\n的特征向量为 $\\xi_{3} = \\begin{pmatrix} 3\\\\ 2\\\\ 2 \\end{pmatrix} .$\n\n令 $\\pmb{P} = \\begin{pmatrix} 1 & 1 & 3 \\\\ 1 & 2 & 2 \\\\ 0 & 0 & 2 \\end{pmatrix}$ , 由 $\\pmb{P}^{-1}\\pmb{A}\\pmb{P} = \\begin{pmatrix} -1 & 0 & 0 \\\\ 0 & -2 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ 得\n\n$$\n\\begin{array}{l} \\boldsymbol {A} ^ {9 9} = \\boldsymbol {P} \\left( \\begin{array}{c c c} (- 1) ^ {9 9} & 0 & 0 \\\\ 0 & (- 2) ^ {9 9} & 0 \\\\ 0 & 0 & 0 \\end{array} \\right) \\boldsymbol {P} ^ {- 1} = \\left( \\begin{array}{c c c} 1 & 1 & 3 \\\\ 1 & 2 & 2 \\\\ 0 & 0 & 2 \\end{array} \\right) \\left( \\begin{array}{c c c} (- 1) ^ {9 9} & 0 & 0 \\\\ 0 & (- 2) ^ {9 9} & 0 \\\\ 0 & 0 & 0 \\end{array} \\right) \\left( \\begin{array}{c c c} 2 & - 1 & - 2 \\\\ - 1 & 1 & \\frac {1}{2} \\\\ 0 & 0 & \\frac {1}{2} \\end{array} \\right) \\\\ = \\left( \\begin{array}{c c c} 2 ^ {9 9} - 2 & 1 - 2 ^ {9 9} & 2 - 2 ^ {9 8} \\\\ 2 ^ {1 0 0} - 2 & 1 - 2 ^ {1 0 0} & 2 - 2 ^ {9 9} \\\\ 0 & 0 & 0 \\end{array} \\right). \\\\ \\end{array}\n$$\n\n（Ⅱ）由 $\\pmb{B}^{2} = \\pmb{BA}$ 得 $\\pmb{B}^{100} = \\pmb{B}^{98}\\pmb{B}^{2} = \\pmb{B}^{99}\\pmb{A} = \\dots = \\pmb{BA}^{99}$\n\n即 $(\\pmb{\\beta}_1, \\pmb{\\beta}_2, \\pmb{\\beta}_3) = (\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3)\\left( \\begin{array}{ccc} 2^{99} - 2 & 1 - 2^{99} & 2 - 2^{98} \\\\ 2^{100} - 2 & 1 - 2^{100} & 2 - 2^{99} \\\\ 0 & 0 & 0 \\end{array} \\right),$\n\n$\\begin{array}{l}\\pmb {\\beta}_1 = (2^{99} - 2)\\pmb {\\alpha}_1 + (2^{100} - 2)\\pmb {\\alpha}_2 + 0\\pmb {\\alpha}_3,\\\\ \\pmb {\\beta}_2 = (1 - 2^{99})\\pmb {\\alpha}_1 + (1 - 2^{100})\\pmb {\\alpha}_2 + 0\\pmb {\\alpha}_3,\\\\ \\pmb {\\beta}_3 = (2 - 2^{98})\\pmb {\\alpha}_1 + (2 - 2^{99})\\pmb {\\alpha}_2 + 0\\pmb {\\alpha}_3. \\end{array}$ 故",
    "steps": [
     "$|\\lambda E-A|=\\lambda(\\lambda+1)(\\lambda+2)$，特征值 $0,-1,-2$，对应特征向量 $(3,2,2)^{\\mathrm T},(1,1,0)^{\\mathrm T},(1,2,0)^{\\mathrm T}$。",
     "令 $P$ 以之为列，$A=P\\operatorname{diag}(0,-1,-2)P^{-1}$，$A^{99}=P\\operatorname{diag}(0,-1,-2^{99})P^{-1}$，计算得答案中的矩阵（sympy 验证 $A^{99}$）。",
     "(II) 由 $B^2=BA$ 递推 $B^{100}=BA^{99}$，即 $(\\beta_1,\\beta_2,\\beta_3)=(\\alpha_1,\\alpha_2,\\alpha_3)A^{99}$。",
     "按 $A^{99}$ 的各列读出系数，第三行为 0，故 $\\beta_j$ 只含 $\\alpha_1,\\alpha_2$。"
    ],
    "keyPoints": [
     "矩阵的运算与变换",
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "困难",
    "tags": [
     "2016真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2016-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量及其分布·二维随机变量及其分布",
    "type": "analysis",
    "question": "设二维随机变量 $(X,Y)$ 在区域 $D = \\{(x,y) \\mid 0 < x < 1, x^2 < y < \\sqrt{x}\\}$ 上服从均匀分布，令 $U = \\left\\{ \\begin{array}{ll} 1, & X \\leqslant Y, \\\\ 0, & X > Y. \\end{array} \\right.$\n\n(I) 写出 $(X, Y)$ 的概率密度;  \n（Ⅱ）问 $U$ 与 $X$ 是否相互独立？并说明理由；  \n（Ⅲ）求 $Z = U + X$ 的分布函数 $F(z)$",
    "correctAnswer": "(I) $f(x,y)=3$（$(x,y)\\in D$），否则 0；(II) 不独立；(III) $F(z)=\\begin{cases}0,&z<0\\\\ \\frac32z^2-z^3,&0\\le z<1\\\\ \\frac12+2(z-1)^{\\frac32}-\\frac32(z-1)^2,&1\\le z<2\\\\ 1,&z\\ge2\\end{cases}$",
    "explanation": "（I）区域 $D$ 的面积为 $A = \\int_{0}^{1}(\\sqrt{x} -x^{2})\\mathrm{d}x = \\frac{2}{3} -\\frac{1}{3} = \\frac{1}{3},$\n\n随机变量 $(X,Y)$ 的联合密度为 $f(x,y) = \\left\\{ \\begin{array}{ll}3, & (x,y)\\in D,\\\\ 0, & (x,y)\\notin D. \\end{array} \\right.$\n\n（Ⅱ）设 $(U,X)$ 的联合分布函数为 $G(u,x)$\n\n$$\nG \\left(0, \\frac {1}{2}\\right) = P \\left\\{U \\leqslant 0, X \\leqslant \\frac {1}{2} \\right\\} = P \\left\\{X > Y, X \\leqslant \\frac {1}{2} \\right\\} = \\int_ {0} ^ {\\frac {1}{2}} d x \\int_ {x ^ {2}} ^ {x} 3 d y = \\frac {1}{4},\n$$\n\n$$\nP \\{U \\leqslant 0 \\} = P \\{X > Y \\} = \\int_ {0} ^ {1} \\mathrm {d} x \\int_ {x ^ {2}} ^ {x} 3 \\mathrm {d} y = \\frac {1}{2},\n$$\n\n$$\nP \\left\\{X \\leqslant \\frac {1}{2} \\right\\} = \\int_ {0} ^ {\\frac {1}{2}} d x \\int_ {x ^ {2}} ^ {\\sqrt {x}} 3 d y = \\frac {\\sqrt {2}}{2} - \\frac {1}{8},\n$$\n\n因为 $\\frac{1}{4} \\neq \\frac{1}{2} \\times \\left(\\frac{\\sqrt{2}}{2} - \\frac{1}{8}\\right)$ , 所以 $U$ 与 $X$ 不独立.\n\n（Ⅲ）当 $z < 0$ 时， $F(z) = 0$\n\n当 $0 \\leqslant z < 1$ 时，\n\n$$\nF (z) = P \\{Z \\leqslant z \\} = P \\{U = 0, X \\leqslant z \\} = P \\{X > Y, X \\leqslant z \\} = \\int_ {0} ^ {z} d x \\int_ {x ^ {2}} ^ {x} 3 d y = \\frac {3}{2} z ^ {2} - z ^ {3};\n$$\n\n当 $1 \\leqslant z < 2$ 时，\n\n$$\n\\begin{array}{l} F (z) = P \\{U + X \\leqslant z \\} = P \\{U = 0, X \\leqslant z \\} + P \\{U = 1, X \\leqslant z - 1 \\} \\\\ = \\frac {1}{2} + 2 (z - 1) ^ {\\frac {3}{2}} - \\frac {3}{2} (z - 1) ^ {2}; \\\\ \\end{array}\n$$\n\n当 $z \\geqslant 2$ 时， $F(z) = 1$\n\n故 $F(z) = \\left\\{ \\begin{array}{ll}0, & z <   0,\\\\ \\frac{3}{2} z^2 -z^3, & 0\\leqslant z <   1,\\\\ \\frac{1}{2} +2(z - 1)^{\\frac{3}{2}} - \\frac{3}{2} (z - 1)^2, & 1\\leqslant z <   2,\\\\ 1, & z\\geqslant 2. \\end{array} \\right.$",
    "steps": [
     "(I) $D$ 的面积 $\\int_0^1(\\sqrt x-x^2)\\mathrm dx=\\frac13$，故密度为 3。",
     "(II) $P\\{U=0\\}=P\\{X>Y\\}=3\\int_0^1(x-x^2)\\mathrm dx=\\frac12$；$P\\{X\\le\\frac12\\}=3\\int_0^{1/2}(\\sqrt x-x^2)\\mathrm dx=\\frac{\\sqrt2}{2}-\\frac18$；$P\\{U=0,X\\le\\frac12\\}=3\\int_0^{1/2}(x-x^2)\\mathrm dx=\\frac14$。",
     "$\\frac14\\ne\\frac12\\left(\\frac{\\sqrt2}{2}-\\frac18\\right)$，故 $U$ 与 $X$ 不独立。",
     "(III) $F(z)=P\\{U=0,X\\le z\\}+P\\{U=1,X\\le z-1\\}=3\\int_0^{\\min(z,1)}(x-x^2)\\mathrm dx+3\\int_0^{\\min(z-1,1)}(\\sqrt x-x)\\mathrm dx$（各上限小于 0 时该项取 0）。",
     "$0\\le z<1$：$\\frac32z^2-z^3$；$1\\le z<2$：$\\frac12+2(z-1)^{3/2}-\\frac32(z-1)^2$（$=2(z-1)^{3/2}-\\frac32z^2+3z-1$）；数值积分验算一致。"
    ],
    "keyPoints": [
     "二维随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2016-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·估计量的无偏性",
    "type": "analysis",
    "question": "设总体 $X$ 的概率密度为 $f(x;\\theta) = \\left\\{ \\begin{array}{ll} \\frac{3x^2}{\\theta^3}, & 0 < x < \\theta, \\\\ 0, & \\text{其他}, \\end{array} \\right.$ 其中 $\\theta \\in (0, +\\infty)$ 为未知参数， $X_1, X_2, X_3$ 为来自总体 $X$ 的简单随机样本，令 $T = \\max \\{X_1, X_2, X_3\\}$ .\n\n(I)求 $T$ 的概率密度；  \n（Ⅱ）确定 $a$ ，使得 $aT$ 为 $\\theta$ 的无偏估计",
    "correctAnswer": "(I) $f_T(t)=\\dfrac{9t^8}{\\theta^9}\\ (0<t<\\theta)$，否则 0；(II) $a=\\dfrac{10}{9}$",
    "explanation": "（I）总体 $X$ 的分布函数为 $F(x) = \\int_{-\\infty}^{x}f(t)\\mathrm{d}t.$\n\n当 $x < 0$ 时， $F(x) = 0$\n\n当 $x \\geqslant \\theta$ 时， $F(x) = 1$\n\n当 $0 \\leqslant x < \\theta$ 时， $F(x) = \\int_{0}^{x} \\frac{3x^2}{\\theta^3} \\, \\mathrm{d}x = \\frac{x^3}{\\theta^3}$ ，\n\n即 $F(x) = \\left\\{ \\begin{array}{ll}0, & x <   0,\\\\ \\frac{x^3}{\\theta^3}, & 0\\leqslant x <   \\theta ,\\\\ 1, & x\\geqslant \\theta . \\end{array} \\right.$\n\n设 $T$ 的分布函数为 $F_{T}(t)$ ，则\n\n$$\n\\begin{array}{l} F _ {T} (t) = P \\{T \\leqslant t \\} = P \\{\\max  \\left\\{X _ {1}, X _ {2}, X _ {3} \\right\\} \\leqslant t \\} \\\\ = P \\left\\{X _ {1} \\leqslant t, X _ {2} \\leqslant t, X _ {3} \\leqslant t \\right\\} \\\\ = P \\left\\{X _ {1} \\leqslant t \\right\\} P \\left\\{X _ {2} \\leqslant t \\right\\} P \\left\\{X _ {3} \\leqslant t \\right\\} \\\\ = P ^ {3} \\{X \\leqslant t \\} = F ^ {3} (t) = \\left\\{ \\begin{array}{l l} 0, & t <   0, \\\\ \\frac {t ^ {9}}{\\theta^ {9}}, & 0 \\leqslant t <   \\theta , \\\\ 1, & t \\geqslant \\theta . \\end{array} \\right. \\\\ \\end{array}\n$$\n\n随机变量 $T$ 的概率密度为 $f_{T}(t) = \\begin{cases} \\frac{9t^{8}}{\\theta^{9}}, & 0 < t < \\theta, \\\\ 0, & \\text{其他.} \\end{cases}$\n\n$(\\mathrm{II})E(aT) = aE(T) = a\\int_{0}^{\\theta}t\\cdot \\frac{9t^{8}}{\\theta^{9}}\\mathrm{d}t = \\frac{9a}{10}\\theta ,$\n\n由 $E(aT) = \\theta$ 得 $a = \\frac{10}{9}$ ，即当 $a = \\frac{10}{9}$ 时， $aT$ 为参数 $\\theta$ 的无偏估计.",
    "steps": [
     "$X$ 的分布函数在 $[0,\\theta]$ 上为 $F(x)=\\frac{x^3}{\\theta^3}$，$T$ 的分布函数 $F_T(t)=F(t)^3=\\frac{t^9}{\\theta^9}$（$0\\le t<\\theta$）。",
     "求导得 $f_T(t)=\\frac{9t^8}{\\theta^9}$，$0<t<\\theta$。",
     "$E(T)=\\int_0^\\theta\\frac{9t^9}{\\theta^9}\\mathrm dt=\\frac{9}{10}\\theta$，令 $aE(T)=\\theta$ 得 $a=\\frac{10}{9}$。"
    ],
    "keyPoints": [
     "估计量的无偏性"
    ],
    "difficulty": "困难",
    "tags": [
     "2016真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2015",
  "year": 2015,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2015 全国统考",
  "title": "2015 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2015 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2015年考研数学(一)真题.md（题面 Markdown）",
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/solutions/2015年解析/2015年解析.md（解析，旧数据即由此转换）",
   "https://csgraduates.com/study_methods/math/math1/2015/（逐题题面、答案与知识点标签）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_images/数学一/2015/Qxx_*.png 原卷逐题截图与 answers/Qxx_*_answer.png 答案截图；kaoyan_math_images/数学一/answers.json 选择题答案）"
  ],
  "questions": [
   {
    "id": "m1-2015-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·曲线的凹凸性、拐点及渐近线",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 上连续，其 2 阶导函数 $f''(x)$ 的图形如右图所示，则曲线 $y=f(x)$ 的拐点个数为（　）\n\n【图】$f''(x)$ 的图形（纵轴为 $f''(x)$，横轴为 $x$）：在 $x<0$ 部分，曲线从左上方下降，在某点 $x=a\\ (a<0)$ 处与 $x$ 轴相切（$f''(a)=0$，两侧 $f''>0$），随后向上升高至 $y$ 轴附近；在 $x=0$ 处 $f''(x)$ 不存在（图形在 $y$ 轴处断开）；在 $x>0$ 部分，曲线从 $y$ 轴右侧的下方（$f''<0$）出发单调上升，在某点 $x=b\\ (b>0)$ 处穿过 $x$ 轴，此后 $f''>0$。",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "C",
    "explanation": "设 $f^{\\prime \\prime}(x) = 0$ 左边的零点为 $x = a$ ，右边的零点为 $x = b$\n\n又在 $x = 0$ 处 $f''(x)$ 不存在.\n\n因为 $x = a$ 的左、右两侧 $f''(x)$ 都大于零，所以 $(a, f(a))$ 不是拐点；\n\n因为 $x = 0$ 左、右两侧 $f''(x)$ 异号，所以 $(0, f(0))$ 为拐点；\n\n因为 $x = b$ 左、右两侧 $f''(x)$ 异号，所以 $(b, f(b))$ 为拐点，\n\n故 $y = f(x)$ 有两个拐点，应选(C).",
    "keyPoints": [
     "曲线的凹凸性、拐点及渐近线"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m1-2015-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·常系数非齐次线性微分方程",
    "type": "choice",
    "question": "设 $y = \\frac{1}{2}\\mathrm{e}^{2x} + \\left(x - \\frac{1}{3}\\right)\\mathrm{e}^x$ 是二阶常系数非齐次线性微分方程 $y'' + ay' + by = ce^x$ 的一个特解，则（ ）",
    "options": [
     "A. $a = -3, b = 2, c = -1$",
     "B. $a = 3, b = 2, c = -1$",
     "C. $a = -3, b = 2, c = 1$",
     "D. $a = 3, b = 2, c = 1$"
    ],
    "correctAnswer": "A",
    "explanation": "因为 $y = \\frac{1}{2}\\mathrm{e}^{2x} + \\left(x - \\frac{1}{3}\\right)\\mathrm{e}^x$ 为 $y'' + ay' + by = ce^x$ 的特解，\n\n所以 $y^{\\prime \\prime} + ay^{\\prime} + by = 0$ 的特征方程的特征值为 $\\lambda_1 = 1, \\lambda_2 = 2$ ，则 $a = -3, b = 2$ .\n\n显然 $y = x \\mathrm{e}^{x}$ 为原方程的特解，将 $y = x \\mathrm{e}^{x}$ 代入原方程得 $c = -1$ ，应选(A).",
    "keyPoints": [
     "常系数非齐次线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·求幂级数的收敛半径、收敛区间和收敛域",
    "type": "choice",
    "question": "若级数 $\\sum_{n=1}^{\\infty} a_n$ 条件收敛, 则 $x = \\sqrt{3}$ 与 $x = 3$ 依次为幂级数 $\\sum_{n=1}^{\\infty} n a_n (x - 1)^n$ 的( )",
    "options": [
     "A. 收敛点, 收敛点",
     "B. 收敛点，发散点",
     "C. 发散点, 收敛点",
     "D. 发散点, 发散点"
    ],
    "correctAnswer": "B",
    "explanation": "因为 $\\sum_{n=1}^{\\infty} a_{n}$ 条件收敛，所以 $\\sum_{n=1}^{\\infty} a_{n} x^{n}$ 的收敛半径为 1，\n\n$\\sum_{n=1}^{\\infty} a_n (x - 1)^n$ 的收敛区间为 $-1 < x - 1 < 1$ ，即 $0 < x < 2$\n\n因为 $\\sqrt{3} - 1 \\in (-1, 1)$ , $3 - 1 \\notin [-1, 1]$ ,\n\n所以级数 $\\sum_{n=1}^{\\infty} a_n (x - 1)^n$ 在 $x = \\sqrt{3}$ 处绝对收敛，在 $x = 3$ 处发散，\n\n因为 $\\sum_{n=1}^{\\infty} n a_n (x - 1)^n$ 与 $\\sum_{n=1}^{\\infty} a_n (x - 1)^n$ 收敛半径相同、收敛区间相同，\n\n所以 $\\sum_{n=1}^{\\infty} n a_n (x - 1)^n$ 在 $x = \\sqrt{3}$ 处绝对收敛，在 $x = 3$ 处发散，应选(B).",
    "keyPoints": [
     "求幂级数的收敛半径、收敛区间和收敛域"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·交换积分次序与坐标系之间的转化",
    "type": "choice",
    "question": "设 $D$ 是第一象限中的曲线 $2xy = 1, 4xy = 1$ 与直线 $y = x, y = \\sqrt{3}x$ 围成的平面区域, 函数 $f(x, y)$ 在 $D$ 上连续, 则 $\\iint_{D} f(x, y) \\mathrm{d}x \\mathrm{d}y = (\\quad)$",
    "options": [
     "A. $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}}\\mathrm{d}\\theta \\int_{\\frac{1}{2\\sin 2\\theta}}^{\\frac{1}{\\sin 2\\theta}}f(r\\cos \\theta ,r\\sin \\theta)r\\mathrm{d}r$",
     "B. $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} \\mathrm{d}\\theta \\int_{\\frac{1}{\\sqrt{2\\sin 2\\theta}}}^{\\frac{1}{\\sqrt{\\sin 2\\theta}}} f(r \\cos \\theta, r \\sin \\theta) r \\mathrm{d}r$",
     "C. $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}}\\mathrm{d}\\theta \\int_{\\frac{1}{2\\sin 2\\theta}}^{\\frac{1}{\\sin 2\\theta}}f(r\\cos \\theta ,r\\sin \\theta)\\mathrm{d}r$",
     "D. $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} \\mathrm{d}\\theta \\int_{\\frac{1}{\\sqrt{2\\sin 2\\theta}}}^{\\frac{1}{\\sqrt{\\sin 2\\theta}}} f(r \\cos \\theta, r \\sin \\theta) \\mathrm{d}r$"
    ],
    "correctAnswer": "B",
    "explanation": "令 $\\left\\{ \\begin{array}{l}x = r\\cos \\theta ,\\\\ y = r\\sin \\theta , \\end{array} \\right.\\left(\\frac{\\pi}{4}\\leqslant \\theta \\leqslant \\frac{\\pi}{3},\\frac{1}{\\sqrt{2\\sin 2\\theta}}\\leqslant r\\leqslant \\frac{1}{\\sqrt{\\sin 2\\theta}}\\right)$ ，则\n\n$\\iint_{D} f(x, y) \\mathrm{d}x \\mathrm{~d}y = \\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} \\mathrm{d}\\theta \\int_{\\frac{1}{\\sqrt{2\\sin 2\\theta}}}^{\\frac{1}{\\sqrt{\\sin 2\\theta}}} f(r \\cos \\theta, r \\sin \\theta) r \\mathrm{d}r$ ，应选（B）.",
    "keyPoints": [
     "交换积分次序与坐标系之间的转化"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "旧数据误标为 A。lx-ruc answers.json 与 TsekaLuk 解析为 B；csgraduates 标 A，但其公式渲染丢失根号且其推导结果 $r=1/\\sqrt{\\sin2\\theta}$ 等正对应选项 B；自行推导 $2xy=1\\Rightarrow r=1/\\sqrt{\\sin2\\theta}$，$4xy=1\\Rightarrow r=1/\\sqrt{2\\sin2\\theta}$，答案 B。"
   },
   {
    "id": "m1-2015-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组",
    "type": "choice",
    "question": "设矩阵 $\\mathbf{A} = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & a \\\\ 1 & 4 & a^2 \\end{pmatrix}, \\mathbf{b} = \\begin{pmatrix} 1 \\\\ d \\\\ d^2 \\end{pmatrix}$ . 若集合 $\\Omega = \\{1, 2\\}$ ，则线性方程组 $\\mathbf{Ax} = \\mathbf{b}$ 有无穷多解的充分必要条件为（ ）",
    "options": [
     "A. $a \\notin \\Omega, d \\notin \\Omega$",
     "B. $a \\notin \\Omega, d \\in \\Omega$",
     "C. $a\\in \\Omega ,d\\notin \\Omega$",
     "D. $a\\in \\Omega ,d\\in \\Omega$"
    ],
    "correctAnswer": "D",
    "explanation": "因为 $AX = b$ 有无数个解，所以 $r(A) = r(\\overline{A}) < 3$\n\n由 $|\\mathbf{A}| = (a - 1)(a - 2) = 0$ 得 $a = 1, a = 2$\n\n当 $a = 1$ 时，\n\n$$\n\\overline {{A}} = \\left(\\begin{array}{c c c c}1&1&1&1\\\\1&2&1&d\\\\1&4&1&d ^ {2}\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c}1&1&1&1\\\\0&1&0&d - 1\\\\0&3&0&d ^ {2} - 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c}1&1&1&1\\\\0&1&0&d - 1\\\\0&0&0&d ^ {2} - 3 d + 2\\end{array}\\right),\n$$\n\n因为方程组有无数个解，所以 $d = 1$ 或 $d = 2$\n\n当 $a = 2$ 时，\n\n$$\n\\overline {{A}} = \\left(\\begin{array}{c c c c}1&1&1&1\\\\1&2&2&d\\\\1&4&4&d ^ {2}\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c}1&1&1&1\\\\0&1&1&d - 1\\\\0&3&3&d ^ {2} - 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c}1&1&1&1\\\\0&1&1&d - 1\\\\0&0&0&d ^ {2} - 3 d + 2\\end{array}\\right),\n$$\n\n因为方程组有无数个解，所以 $d = 1$ 或 $d = 2$ ，应选(D).",
    "keyPoints": [
     "线性方程组"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2015-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "choice",
    "question": "设二次型 $f(x_{1}, x_{2}, x_{3})$ 在正交变换 $\\mathbf{x} = \\mathbf{P}\\mathbf{y}$ 下的标准形为 $2y_{1}^{2} + y_{2}^{2} - y_{3}^{2}$ ，其中 $\\mathbf{P} = (\\mathbf{e}_{1}, \\mathbf{e}_{2}, \\mathbf{e}_{3})$ 。若 $Q = (e_{1}, -e_{3}, e_{2})$ ，则 $f(x_{1}, x_{2}, x_{3})$ 在正交变换 $\\mathbf{x} = Q\\mathbf{y}$ 下的标准形为（ ）",
    "options": [
     "A. $2y_{1}^{2} - y_{2}^{2} + y_{3}^{2}$",
     "B. $2y_{1}^{2} + y_{2}^{2} - y_{3}^{2}$",
     "C. $2y_{1}^{2} - y_{2}^{2} - y_{3}^{2}$",
     "D. $2y_{1}^{2} + y_{2}^{2} + y_{3}^{2}$"
    ],
    "correctAnswer": "A",
    "explanation": "因为 $f(x_{1},x_{2},x_{3})$ 经过正交变换 $\\mathbf{X} = \\mathbf{P}\\mathbf{Y}$ 化为标准形 $2y_{1}^{2} + y_{2}^{2} - y_{3}^{2}$\n\n所以 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = 2, \\lambda_2 = 1, \\lambda_3 = -1$ ，其对应的特征向量为 $e_1, e_2, e_3$\n\n因为 $e_1, - e_3,e_2$ 为特征值2，一1，1对应的特征向量，\n\n所以 $X = QY$ 下二次型的标准形为 $2y_{1}^{2} - y_{2}^{2} + y_{3}^{2}$ ，应选(A).",
    "keyPoints": [
     "二次型"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2015-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率",
    "type": "choice",
    "question": "若 $A, B$ 为任意两个随机事件，则（　）",
    "options": [
     "A. $P(AB)\\leqslant P(A)P(B)$",
     "B. $P(AB)\\geqslant P(A)P(B)$",
     "C. $P(AB)\\leqslant \\frac{P(A)+P(B)}{2}$",
     "D. $P(AB)\\geqslant \\frac{P(A)+P(B)}{2}$"
    ],
    "correctAnswer": "C",
    "explanation": "$P(A + B) = P(A) + P(B) - P(AB)$\n\n因为 $P(A + B) \\geqslant P(AB)$ ，所以 $P(A) + P(B) - P(AB) \\geqslant P(AB)$\n\n故 $P(AB) \\leqslant \\frac{P(A) + P(B)}{2}$ , 应选(C).",
    "keyPoints": [
     "随机事件和概率"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2015-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·数学期望与方差",
    "type": "choice",
    "question": "设随机变量 $X, Y$ 不相关，且 $E(X) = 2, E(Y) = 1, D(X) = 3$ ，则 $E[X(X + Y - 2)] = (\\quad)$",
    "options": [
     "A. -3",
     "B. 3",
     "C. -5",
     "D. 5"
    ],
    "correctAnswer": "D",
    "explanation": "由 $X, Y$ 不相关得 $\\operatorname{Cov}(X, Y) = 0$ ，从而 $E(XY) = E(X)E(Y)$\n\n$$\n\\begin{array}{l} E [ X (X + Y - 2) ] = E \\left(X ^ {2}\\right) + E (X Y) - 2 E (X) \\\\ = D (X) + \\left[ E (X) \\right] ^ {2} + E (X) E (Y) - 2 E (X) = 3 + 4 + 2 - 4 = 5, \\\\ \\end{array}\n$$\n\n应选(D).",
    "keyPoints": [
     "数学期望与方差",
     "协方差与相关系数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2015-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·函数极限的计算",
    "type": "blank",
    "question": "$\\lim_{x \\to 0} \\frac{\\ln(\\cos x)}{x^2} = \\underline{\\quad}$ .",
    "correctAnswer": "$-\\frac{1}{2}$",
    "explanation": "方法一 $\\lim_{x\\to 0}\\frac{\\ln(\\cos x)}{x^2} = \\lim_{x\\to 0}\\frac{\\ln[1 + (\\cos x - 1)]}{x^2} = \\lim_{x\\to 0}\\frac{\\cos x - 1}{x^2} = -\\frac{1}{2}.$\n\n方法二 $\\lim_{x\\to 0}\\frac{\\ln(\\cos x)}{x^2} = \\lim_{x\\to 0}\\frac{-\\frac{\\sin x}{\\cos x}}{2x} = -\\frac{1}{2}\\lim_{x\\to 0}\\frac{\\sin x}{x}\\cdot \\frac{1}{\\cos x} = -\\frac{1}{2}.$",
    "keyPoints": [
     "函数极限的计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的计算",
    "type": "blank",
    "question": "$\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\left(\\frac{\\sin x}{1 + \\cos x} + |x|\\right)\\mathrm{d}x = \\underline{\\quad}$ .",
    "correctAnswer": "$\\frac{\\pi^2}{4}$",
    "explanation": "$\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\left(\\frac{\\sin x}{1 + \\cos x} + |x|\\right) \\mathrm{d}x = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} |x| \\mathrm{d}x = 2\\int_{0}^{\\frac{\\pi}{2}} x \\mathrm{d}x = \\frac{\\pi^2}{4}$ .",
    "keyPoints": [
     "定积分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·全微分的概念与计算",
    "type": "blank",
    "question": "若函数 $z = z(x, y)$ 由方程 $\\mathrm{e}^z + xyz + x + \\cos x = 2$ 确定，则 $\\left. \\mathrm{d}z \\right|_{(0,1)} =$ ________.",
    "correctAnswer": "$-\\mathrm{d}x$",
    "explanation": "方法一 将 $x = 0, y = 1$ 代入 $\\mathrm{e}^z + xyz + x + \\cos x = 2$ 中，得 $z = 0, \\mathrm{e}^z + xyz + x + \\cos x = 2$ 两边分别对 $x, y$ 求偏导得\n\n$$\n\\mathrm {e} ^ {z} \\cdot \\frac {\\partial z}{\\partial x} + y (z + x \\frac {\\partial z}{\\partial x}) + 1 - \\sin x = 0, \\quad \\mathrm {e} ^ {z} \\cdot \\frac {\\partial z}{\\partial y} + x (z + y \\frac {\\partial z}{\\partial y}) = 0,\n$$\n\n代入得 $\\left.\\frac{\\partial z}{\\partial x}\\right|_{(0,1)} = -1,\\left.\\frac{\\partial z}{\\partial y}\\right|_{(0,1)} = 0,$\n\n故 $\\mathrm{d}z\\Big|_{(0,1)} = \\frac{\\partial z}{\\partial x}\\Big|_{(0,1)}\\mathrm{d}x + \\frac{\\partial z}{\\partial y}\\Big|_{(0,1)}\\mathrm{d}y = -\\mathrm{d}x.$\n\n方法二 将 $x = 0, y = 1$ 代入 $\\mathrm{e}^z + xyz + x + \\cos x = 2$ 中得 $z = 0$ .\n\n$\\mathrm{e}^z + xyz + x + \\cos x = 2$ 两边求全微分得\n\n$$\n\\mathrm {e} ^ {z} \\mathrm {d} z + y z \\mathrm {d} x + x z \\mathrm {d} y + x y \\mathrm {d} z + \\mathrm {d} x - \\sin x \\mathrm {d} x = 0,\n$$\n\n将 $x = 0, y = 1, z = 0$ 代入得 $\\mathrm{d}z|_{(0,1)} = -\\mathrm{d}x$",
    "keyPoints": [
     "全微分的概念与计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·重积分的计算",
    "type": "blank",
    "question": "设 $\\Omega$ 是由平面 $x + y + z = 1$ 与三个坐标平面所围成的空间区域, 则 $\\iiint_{\\Omega} (x + 2y + 3z) \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z =$",
    "correctAnswer": "$\\frac{1}{4}$",
    "explanation": "方法一 由对称性得\n\n$$\n\\begin{array}{l} \\iiint_ {\\Omega} (x + 2 y + 3 z) \\mathrm {d} v = 6 \\iiint_ {\\Omega} z \\mathrm {d} v \\\\ = 6 \\int_ {0} ^ {1} \\mathrm {d} x \\int_ {0} ^ {1 - x} \\mathrm {d} y \\int_ {0} ^ {1 - x - y} z \\mathrm {d} z = 3 \\int_ {0} ^ {1} \\mathrm {d} x \\int_ {0} ^ {1 - x} (1 - x - y) ^ {2} \\mathrm {d} y \\\\ = \\int_ {0} ^ {1} (1 - x) ^ {3} d x = - \\frac {(1 - x) ^ {4}}{4} \\Big | _ {0} ^ {1} = \\frac {1}{4}. \\\\ \\end{array}\n$$\n\n方法二 $\\Omega = \\{(x,y,z) \\mid (x,y) \\in D, 0 \\leqslant z \\leqslant 1 - x - y\\}$ ,\n\n其中 $D = \\{(x,y)\\mid 0\\leqslant x\\leqslant 1,0\\leqslant y\\leqslant 1 - x\\}$ ，则\n\n$$\n\\begin{array}{l} \\iiint_ {\\Omega} (x + 2 y + 3 z) \\mathrm {d} v = \\iint_ {D} \\mathrm {d} x \\mathrm {d} y \\int_ {0} ^ {1 - x - y} (x + 2 y + 3 z) \\mathrm {d} z \\\\ = \\iint_ {D} \\left[ (x + 2 y) (1 - x - y) + \\frac {3}{2} (1 - x - y) ^ {2} \\right] d x d y \\\\ = \\int_ {0} ^ {1} \\mathrm {d} x \\int_ {0} ^ {1 - x} \\left[ (x + 2 y) (1 - x - y) + \\frac {3}{2} (1 - x - y) ^ {2} \\right] \\mathrm {d} y = \\frac {1}{4}. \\\\ \\end{array}\n$$",
    "keyPoints": [
     "重积分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "行列式",
    "type": "blank",
    "question": "$n$ 阶行列式 $\\left| \\begin{array}{ccccc}2 & 0 & \\dots & 0 & 2\\\\ -1 & 2 & \\dots & 0 & 2\\\\ \\vdots & \\vdots & & \\vdots & \\vdots \\\\ 0 & 0 & \\dots & 2 & 2\\\\ 0 & 0 & \\dots & -1 & 2 \\end{array} \\right| = \\underline{\\quad}$",
    "correctAnswer": "$2^{n + 1} - 2$",
    "explanation": "$D_{n} = \\left| \\begin{array}{ccccc}2 & 0 & \\dots & 0 & 2\\\\ -1 & 2 & \\dots & 0 & 2\\\\ \\vdots & \\vdots & & \\vdots & \\vdots \\\\ 0 & 0 & \\dots & 2 & 2\\\\ 0 & 0 & \\dots & -1 & 2 \\end{array} \\right| = 2D_{n - 1} + 2\\times A_{1n}$\n\n$$\n\\begin{array}{l} = 2 D _ {n - 1} + 2 \\times (- 1) ^ {n + 1} \\times (- 1) ^ {n - 1} = 2 D _ {n - 1} + 2 \\\\ = 2 \\left(2 D _ {n - 2} + 2\\right) + 2 = 2 ^ {2} D _ {n - 2} + 2 ^ {2} + 2 \\\\ = \\dots = 2 ^ {n} + \\dots + 2 ^ {2} + 2 = \\frac {2 (1 - 2 ^ {n})}{1 - 2} = 2 ^ {n + 1} - 2. \\\\ \\end{array}\n$$",
    "keyPoints": [
     "行列式"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2015-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量及其分布·二维随机变量及其分布",
    "type": "blank",
    "question": "设二维随机变量 $(X, Y)$ 服从正态分布 $N(1, 0; 1, 1; 0)$ , 则 $P\\{XY - Y < 0\\} =$ ______.",
    "correctAnswer": "$\\frac{1}{2}$",
    "explanation": "因为 $\\rho = 0$ ，所以 $X,Y$ 独立且不相关，且 $X\\sim N(1,1),Y\\sim N(0,1)$\n\n$$\n\\begin{array}{l} P \\{X Y - Y <   0 \\} = P \\{(X - 1) Y <   0 \\} \\\\ = P \\{X <   1 \\} P \\{Y > 0 \\} + P \\{X > 1 \\} P \\{Y <   0 \\} \\\\ = \\frac {1}{2} (P \\{X <   1 \\} + P \\{X > 1 \\}) = \\frac {1}{2}. \\\\ \\end{array}\n$$",
    "keyPoints": [
     "二维随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2015-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·确定极限中的参数",
    "type": "analysis",
    "question": "设函数 $f(x) = x + a\\ln (1 + x) + bx\\sin x, g(x) = kx^3.$ 若 $f(x)$ 与 $g(x)$ 在 $x \\to 0$ 时是等价无穷小，求 $a, b, k$ 值.",
    "correctAnswer": "$a=-1,\\ b=-\\frac12,\\ k=-\\frac13$",
    "explanation": "方法一 由 $\\ln (1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} + o(x^3)$ , $\\sin x = x - \\frac{x^3}{6} + o(x^3)$ 得\n\n$$\nf (x) = x + a x - \\frac {a x ^ {2}}{2} + \\frac {a x ^ {3}}{3} + b x ^ {2} + o (x ^ {3}) = (1 + a) x + \\left(b - \\frac {a}{2}\\right) x ^ {2} + \\frac {a}{3} x ^ {3} + o (x ^ {3}),\n$$\n\n因为 $f(x)\\sim g(x)$\n\n所以 $1 + a = 0, b - \\frac{a}{2} = 0, \\frac{a}{3} = k$ ，解得 $a = -1, b = -\\frac{1}{2}, k = -\\frac{1}{3}$\n\n方法二 由 $1 = \\lim_{x\\to 0}\\frac{f(x)}{g(x)} = \\lim_{x\\to 0}\\frac{x + a\\ln(1 + x) + bx\\sin x}{kx^3}$\n\n$$\n= \\lim  _ {x \\rightarrow 0} \\frac {1 + \\frac {a}{1 + x} + b \\sin x + b x \\cos x}{3 k x ^ {2}}, \\text {得} a = - 1,\n$$\n\n再由 $1 = \\lim_{x\\to 0}\\frac{1 - \\frac{1}{1 + x} + b\\sin{x} + bx\\cos{x}}{3kx^2} = \\lim_{x\\to 0}\\frac{\\frac{x}{1 + x} + b\\sin{x} + bx\\cos{x}}{3kx^2}$   \n$\\lim_{x \\to 0} \\frac{\\frac{1}{(1 + x)^2} + 2b\\cos x - bx\\sin x}{6kx}$ , 得 $b = -\\frac{1}{2}$\n\n再由 $1 = \\lim_{x\\to 0}\\frac{\\frac{1}{(1 + x)^2} - \\cos{x} + \\frac{1}{2}x\\sin{x}}{6kx} = \\lim_{x\\to 0}\\frac{\\frac{1}{(1 + x)^2} - \\cos{x}}{6kx}$\n\n$$\n= \\lim  _ {x \\to 0} - \\frac {- \\frac {2}{(1 + x) ^ {3}} + \\sin x}{6 k} = - \\frac {1}{3 k}, \\text {得} k = - \\frac {1}{3}.\n$$",
    "steps": [
     "展开：$f(x)=x+a\\left(x-\\frac{x^2}{2}+\\frac{x^3}{3}\\right)+bx^2+o(x^3)=(1+a)x+\\left(b-\\frac a2\\right)x^2+\\frac a3x^3+o(x^3)$。",
     "与 $kx^3$ 等价，需 $1+a=0,\\ b-\\frac a2=0,\\ \\frac a3=k$。",
     "得 $a=-1,\\ b=-\\frac12,\\ k=-\\frac13$（sympy 级数验算）。"
    ],
    "keyPoints": [
     "确定极限中的参数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的应用",
    "type": "analysis",
    "question": "设函数 $f(x)$ 在定义域 $I$ 上的导数大于零. 若对任意的 $x_0 \\in I$ , 曲线 $y = f(x)$ 在点 $(x_0, f(x_0))$ 处的切线与直线 $x = x_0$ 及 $x$ 轴所围成区域的面积恒为 4 , 且 $f(0) = 2$ , 求 $f(x)$ 的表达式.",
    "correctAnswer": "$f(x)=\\dfrac{8}{4-x},\\ x\\in I$",
    "explanation": "$y = f(x)$ 在点 $(x_0, f(x_0))$ 处的切线方程为\n\n$$\ny - f \\left(x _ {0}\\right) = f ^ {\\prime} \\left(x _ {0}\\right) \\left(x - x _ {0}\\right),\n$$\n\n令 $y = 0$ ，则 $x = x_0 - \\frac{f(x_0)}{f'(x_0)}$\n\n切线、 $x = x_{0}$ 及 $x$ 轴所围成区域的面积为\n\n$$\nS = \\frac {1}{2} f (x _ {0}) \\left[ x _ {0} - \\left(x _ {0} - \\frac {f (x _ {0})}{f ^ {\\prime} (x _ {0})}\\right) \\right] = 4,\n$$\n\n即 $\\frac{1}{2} y^2 = 4y'$ ，变量分离得 $\\frac{8\\mathrm{d}y}{y^2} = \\mathrm{d}x$ ，积分得 $-\\frac{8}{y} = x + C$\n\n因为 $y(0) = 2$ ，所以 $C = -4$ ，故所求的曲线为 $y = \\frac{8}{4 - x}$",
    "steps": [
     "点 $(x_0,f(x_0))$ 处切线与 $x$ 轴交于 $x_0-\\frac{f(x_0)}{f'(x_0)}$，所围三角形两直角边为 $f(x_0)$ 与 $\\frac{f(x_0)}{f'(x_0)}$（$f'>0$）。",
     "面积条件 $\\frac12\\cdot\\frac{f^2}{f'}=4$，即 $y'=\\frac{y^2}{8}$。",
     "分离变量 $\\frac{8dy}{y^2}=dx$，$-\\frac8y=x+C$；由 $f(0)=2$ 得 $C=-4$。",
     "$f(x)=\\frac{8}{4-x}$（代回验算面积恒为 4）。"
    ],
    "keyPoints": [
     "定积分的应用",
     "微分方程的应用"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·方向导数和梯度",
    "type": "analysis",
    "question": "已知函数 $f(x, y) = x + y + xy$ ，曲线 $C: x^2 + y^2 + xy = 3$ ，求 $f(x, y)$ 在曲线 $C$ 上的最大方向导数.",
    "correctAnswer": "最大方向导数为 $3$",
    "explanation": "$f_{x}^{\\prime}(x,y) = 1 + y$ ， $f_{y}^{\\prime} = 1 + x$\n\n$f(x,y)$ 在点 $(x,y)$ 的方向导数取的最大值的方向即梯度的方向，且最大值即梯度的模，则最大值为 $g(x,y) = |\\mathbf{grad}f(x,y)| = \\sqrt{(x + 1)^2 + (y + 1)^2}$ .\n\n令 $F = (x + 1)^2 +(y + 1)^2 +\\lambda (x^2 +y^2 +xy - 3)$\n\n由 $\\begin{cases} F_{x}^{\\prime} = 2(x + 1) + 2\\lambda x + \\lambda y = 0 \\\\ F_{y}^{\\prime} = 2(y + 1) + 2\\lambda y + \\lambda x = 0 \\\\ F_{\\lambda}^{\\prime} = x^{2} + y^{2} + xy - 3 = 0 \\end{cases}$ 解得\n\n$$\n\\left\\{ \\begin{array}{l} x = 1, \\left\\{ \\begin{array}{l} x = - 1, \\\\ y = 1, \\end{array} \\right. \\left\\{ \\begin{array}{l} x = - 1, \\\\ y = - 1, \\end{array} \\right. \\left\\{ \\begin{array}{l} x = - 1, \\\\ y = - 1, \\end{array} \\right. \\right.\n$$\n\n由 $g(1,1) = \\sqrt{8}, g(-1, - 1) = 0,g(2, - 1) = \\sqrt{9} = 3,g(-1,2) = \\sqrt{9} = 3$ 得方向导数的最大值为3.",
    "steps": [
     "$\\operatorname{grad}f=(1+y,1+x)$，在点 $(x,y)$ 处最大方向导数为 $|\\operatorname{grad}f|=\\sqrt{(1+y)^2+(1+x)^2}$。",
     "在约束 $x^2+y^2+xy=3$ 下求 $g=(1+x)^2+(1+y)^2$ 的最大值，用拉格朗日乘数法：$2(1+x)=\\lambda(2x+y),\\ 2(1+y)=\\lambda(2y+x)$。",
     "解得候选点 $(1,1),(-1,-1),(2,-1),(-1,2)$，对应 $g=8,0,9,9$。",
     "最大值 $\\sqrt9=3$（sympy 求解验算）。"
    ],
    "keyPoints": [
     "方向导数和梯度",
     "多元函数的极值问题"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的计算",
    "type": "analysis",
    "question": "(I) 设函数 $u(x), v(x)$ 可导, 利用导数定义证明 $[u(x)v(x)]' = u'(x)v(x) + u(x)v'(x)$ ; (II) 设函数 $u_1(x), u_2(x), \\dots, u_n(x)$ 可导, $f(x) = u_1(x)u_2(x)\\dots u_n(x)$ , 写出 $f(x)$ 的求导公式.",
    "correctAnswer": "(I) 证明见解析；(II) $f'(x)=\\sum_{i=1}^n u_i'(x)\\prod_{j\\ne i}u_j(x)$",
    "explanation": "【证明】（I）令 $f(x) = u(x)v(x)$\n\n$$\n\\begin{array}{l} \\Delta f = u (x + \\Delta x) v (x + \\Delta x) - u (x) v (x) \\\\ = u (x + \\Delta x) v (x + \\Delta x) - u (x) v (x + \\Delta x) + u (x) v (x + \\Delta x) - u (x) v (x) \\\\ = [ u (x + \\Delta x) - u (x) ] v (x + \\Delta x) + u (x) [ v (x + \\Delta x) - v (x) ] \\\\ = \\Delta u v (x + \\Delta x) + u (x) \\Delta v, \\\\ \\end{array}\n$$\n\n则 $\\left[u(x)v(x)\\right]' = \\lim_{\\Delta x\\to 0}\\frac{\\Delta f}{\\Delta x}$\n\n$$\n\\begin{array}{l} = \\lim  _ {\\Delta x \\rightarrow 0} \\frac {\\Delta u}{\\Delta x} v (x + \\Delta x) + \\lim  _ {\\Delta x \\rightarrow 0} u (x) \\frac {\\Delta v}{\\Delta x} \\\\ = u ^ {\\prime} (x) v (x) + u (x) v ^ {\\prime} (x). \\\\ \\end{array}\n$$\n\n$(\\mathrm{II})f^{\\prime}(x) = u_{1}^{\\prime}(x)u_{2}(x)\\dots u_{n}(x) + u_{1}(x)u_{2}^{\\prime}(x)\\dots u_{n}(x) + \\dots +u_{1}(x)u_{2}(x)\\dots u_{n}^{\\prime}(x).$",
    "steps": [
     "(I) $\\frac{u(x+h)v(x+h)-u(x)v(x)}{h}=\\frac{u(x+h)-u(x)}{h}v(x+h)+u(x)\\frac{v(x+h)-v(x)}{h}$。",
     "令 $h\\to0$，由 $v$ 可导必连续，$v(x+h)\\to v(x)$，得 $[uv]'=u'v+uv'$。",
     "(II) 由 (I) 归纳：$f'(x)=u_1'u_2\\cdots u_n+u_1u_2'\\cdots u_n+\\cdots+u_1u_2\\cdots u_n'$。"
    ],
    "keyPoints": [
     "导数与微分的计算",
     "导数与微分的概念"
    ],
    "difficulty": "困难",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "analysis",
    "question": "已知曲线 $L$ 的方程为 $\\left\\{ \\begin{array}{l} z = \\sqrt{2 - x^2 - y^2}, \\\\ z = x, \\end{array} \\right.$ 起点为 $A(0, \\sqrt{2}, 0)$ , 终点为 $B(0, -\\sqrt{2}, 0)$ , 计算曲线积分 $I = \\int_{L} (y + z) \\mathrm{d}x + (z^2 - x^2 + y) \\mathrm{d}y + x^2 y^2 \\mathrm{d}z$ .",
    "correctAnswer": "$I=\\dfrac{\\sqrt2}{2}\\pi$",
    "explanation": "$L$ 的参数方程为 $L:\\left\\{ \\begin{array}{l}x = \\cos t,\\\\ y = \\sqrt{2}\\sin t,\\\\ z = \\cos t, \\end{array} \\right.$ 其中起点 $t = \\frac{\\pi}{2}$ 终点 $t = -\\frac{\\pi}{2}$ 则\n\n$$\n\\begin{array}{l} I = \\int_ {\\frac {\\pi}{2}} ^ {- \\frac {\\pi}{2}} (\\sqrt {2} \\sin t + \\cos t) (- \\sin t) d t + \\sqrt {2} \\sin t \\cdot \\sqrt {2} \\cos t d t + 2 \\sin^ {2} t \\cos^ {2} t (- \\sin t) d t \\\\ = 2 \\sqrt {2} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {2} t \\mathrm {d} t = 2 \\sqrt {2} \\times \\frac {1}{2} \\times \\frac {\\pi}{2} = \\frac {\\sqrt {2}}{2} \\pi . \\\\ \\end{array}\n$$",
    "steps": [
     "由 $z=x$ 与 $x^2+y^2+z^2=2$ 得 $2x^2+y^2=2$，取 $x=\\cos t,\\ y=\\sqrt2\\sin t,\\ z=\\cos t$；$A$ 对应 $t=\\frac\\pi2$，$B$ 对应 $t=-\\frac\\pi2$（$z\\ge0$）。",
     "代入：$I=\\int_{\\pi/2}^{-\\pi/2}\\left[-(\\sqrt2\\sin t+\\cos t)\\sin t+\\sqrt2\\sin t\\cdot\\sqrt2\\cos t-2\\sin^2t\\cos^2t\\sin t\\right]dt$。",
     "奇函数部分积分为 0，剩下 $\\int_{-\\pi/2}^{\\pi/2}\\sqrt2\\sin^2t\\,dt=\\frac{\\sqrt2}{2}\\pi$。",
     "$I=\\frac{\\sqrt2}{2}\\pi$（sympy 验算）。"
    ],
    "keyPoints": [
     "第二类曲线积分"
    ],
    "difficulty": "困难",
    "tags": [
     "2015真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2015-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量组的线性相关性",
    "type": "analysis",
    "question": "设向量组 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}$ 为 $\\mathbf{R}^3$ 的一个基， $\\pmb {\\beta}_1 = 2\\pmb {\\alpha}_1 + 2k\\pmb {\\alpha}_3$ ， $\\pmb {\\beta}_2 = 2\\pmb {\\alpha}_2$ ， $\\pmb {\\beta}_3 = \\pmb {\\alpha}_1 + (k + 1)\\pmb {\\alpha}_3$\n\n(I) 证明向量组 $\\pmb{\\beta}_{1}, \\pmb{\\beta}_{2}, \\pmb{\\beta}_{3}$ 为 $\\mathbf{R}^{3}$ 的一个基；  \n（Ⅱ）当 $k$ 为何值时，存在非零向量 $\\pmb{\\xi}$ 在基 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 与基 $\\beta_{1},\\beta_{2},\\beta_{3}$ 下的坐标相同，并求所有的 $\\pmb{\\xi}$",
    "correctAnswer": "(I) 证明见解析；(II) $k=0$，$\\xi=c\\alpha_1-c\\alpha_3$（$c\\ne0$ 为任意常数）",
    "explanation": "$(\\mathrm{I})(\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3}) = (\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3})\\left( \\begin{array}{ccc}2 & 0 & 1\\\\ 0 & 2 & 0\\\\ 2k & 0 & k + 1 \\end{array} \\right),$\n\n因为 $\\left| \\begin{array}{ccc}2 & 0 & 1\\\\ 0 & 2 & 0\\\\ 2k & 0 & k + 1 \\end{array} \\right| = 4\\neq 0$ ，所以 $r(\\pmb {\\beta}_1,\\pmb {\\beta}_2,\\pmb {\\beta}_3) = r(\\pmb {\\alpha}_1,\\pmb {\\alpha}_2,\\pmb {\\alpha}_3) = 3$\n\n即 $\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3}$ 线性无关，所以 $\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3}$ 为 $\\mathbf{R}^3$ 的一组基\n\n（Ⅱ）令 $\\xi$ 在两组基下的坐标都是 $(x_{1}, x_{2}, x_{3})$\n\n由 $x_{1}\\pmb{\\alpha}_{1} + x_{2}\\pmb{\\alpha}_{2} + x_{3}\\pmb{\\alpha}_{3} = x_{1}\\pmb{\\beta}_{1} + x_{2}\\pmb{\\beta}_{2} + x_{3}\\pmb{\\beta}_{3}$ ，或\n\n$x_{1}(\\pmb{\\beta}_{1} - \\pmb{\\alpha}_{1}) + x_{2}(\\pmb{\\beta}_{2} - \\pmb{\\alpha}_{2}) + x_{3}(\\pmb{\\beta}_{3} - \\pmb{\\alpha}_{3}) = 0$ ，整理得\n\n$$\nx _ {1} \\left(\\boldsymbol {\\alpha} _ {1} + 2 k \\boldsymbol {\\alpha} _ {3}\\right) + x _ {2} \\boldsymbol {\\alpha} _ {2} + x _ {3} \\left(\\boldsymbol {\\alpha} _ {1} + k \\boldsymbol {\\alpha} _ {3}\\right) = \\mathbf {0},\n$$\n\n因为 $\\xi$ 为非零向量，所以 $x_{1}(\\alpha_{1} + 2k\\alpha_{3}) + x_{2}\\alpha_{2} + x_{3}(\\alpha_{1} + k\\alpha_{3}) = 0$ 有非零解，从而 $|\\alpha_{1} + 2k\\alpha_{3},\\alpha_{2},\\alpha_{1} + k\\alpha_{3}| = 0$\n\n而 $|\\pmb{\\alpha}_{1} + 2k\\pmb{\\alpha}_{3}, \\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{1} + k\\pmb{\\alpha}_{3}| = |\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{3}| \\cdot \\left| \\begin{array}{ccc} 1 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ 2k & 0 & k \\end{array} \\right|$ 且 $|\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{3}| \\neq 0$\n\n则 $\\left| \\begin{array}{lll}1 & 0 & 1\\\\ 0 & 1 & 0\\\\ 2k & 0 & k \\end{array} \\right| = 0$ ，故 $k = 0$\n\n当 $k = 0$ 时，由 $x_{1}(\\alpha_{1} + 2k\\alpha_{3}) + x_{2}\\alpha_{2} + x_{3}(\\alpha_{1} + k\\alpha_{3}) = 0,$\n\n即 $\\pmb{\\alpha}_{1}x_{1} + \\pmb{\\alpha}_{2}x_{2} + \\pmb{\\alpha}_{3}x_{3} = 0$ ，或 $(\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3})\\left( \\begin{array}{lll}1 & 0 & 1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)\\left( \\begin{array}{l}x_{1}\\\\ x_{2}\\\\ x_{3} \\end{array} \\right) = \\mathbf{0}$\n\n因为 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 为一个基，所以 $(\\pmb {\\alpha}_1,\\pmb {\\alpha}_2,\\pmb {\\alpha}_3)$ 可逆，\n\n于是 $\\left( \\begin{array}{lll}1 & 0 & 1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)\\left( \\begin{array}{l}x_{1}\\\\ x_{2}\\\\ x_{3} \\end{array} \\right) = 0$ ，故 $\\xi$ 在基 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 或 $\\beta_{1},\\beta_{2},\\beta_{3}$ 下坐标为\n\n$$\n\\binom {x _ {1}} {x _ {2}} = C \\binom {- 1} {0} (C \\text {为 任 意 常 数}).\n$$",
    "steps": [
     "$(\\beta_1,\\beta_2,\\beta_3)=(\\alpha_1,\\alpha_2,\\alpha_3)P$，$P=\\begin{pmatrix}2&0&1\\\\0&2&0\\\\2k&0&k+1\\end{pmatrix}$。",
     "(I) $|P|=2[2(k+1)-2k]=4\\ne0$，$\\beta_1,\\beta_2,\\beta_3$ 线性无关，是 $\\mathbf R^3$ 的基。",
     "(II) 坐标相同即 $\\xi=(\\alpha)x=(\\alpha)Px$，需 $(P-E)x=0$ 有非零解，$|P-E|=\\begin{vmatrix}1&0&1\\\\0&1&0\\\\2k&0&k\\end{vmatrix}=-k=0$，得 $k=0$。",
     "$k=0$ 时 $(P-E)x=0$ 的解为 $x=c(1,0,-1)^{\\mathrm T}$，故 $\\xi=c\\alpha_1-c\\alpha_3$（$c\\ne0$）。"
    ],
    "keyPoints": [
     "向量组的线性相关性",
     "向量内积与向量正交"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2015-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的相似与相似对角化",
    "type": "analysis",
    "question": "设矩阵 $\\mathbf{A} = \\left( \\begin{array}{rrr}0 & 2 & -3\\\\ -1 & 3 & -3\\\\ 1 & -2 & a \\end{array} \\right)$ 相似于矩阵 $\\mathbf{B} = \\left( \\begin{array}{rrr}1 & -2 & 0\\\\ 0 & b & 0\\\\ 0 & 3 & 1 \\end{array} \\right).$\n\n(I)求 $a, b$ 的值；  \n（Ⅱ）求可逆矩阵 $P$ ，使 $P^{-1}AP$ 为对角矩阵",
    "correctAnswer": "(I) $a=4,\\ b=5$；(II) $P=\\begin{pmatrix}-1&2&-3\\\\-1&1&0\\\\1&0&1\\end{pmatrix}$，$P^{-1}AP=\\operatorname{diag}(5,1,1)$",
    "explanation": "（I）因为 $A\\sim B$ ，所以 $\\left\\{ \\begin{array}{l}\\operatorname {tr}A = \\operatorname {tr}B,\\\\ |\\boldsymbol {A}| = |\\boldsymbol {B}|, \\end{array} \\right.$\n\n从而 $\\left\\{ \\begin{array}{l}a + 3 = b + 2,\\\\ 2a - 3 = b, \\end{array} \\right.$ 解得 $a = 4,b = 5$\n\n（Ⅱ）因为 $A\\sim B$ ，所以 $A,B$ 的特征值相同，\n\n由 $|\\lambda \\pmb {E} - \\pmb {B}| = \\left| \\begin{array}{ccc}\\lambda -1 & 2 & 0\\\\ 0 & \\lambda -5 & 0\\\\ 0 & -3 & \\lambda -1 \\end{array} \\right| = (\\lambda -1)^{2}(\\lambda -5) = 0$ 得\n\n$\\mathbf{A}, \\mathbf{B}$ 的特征值为 $\\lambda_{1} = \\lambda_{2} = 1, \\lambda_{3} = 5$\n\n将 $\\lambda = 1$ 代入 $(\\lambda E - A)X = 0$ ，即 $(E - A)X = 0$\n\n由 $\\pmb {E} - \\pmb {A} = \\left( \\begin{array}{rrr}1 & -2 & 3\\\\ 1 & -2 & 3\\\\ -1 & 2 & -3 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}1 & -2 & 3\\\\ 0 & 0 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得\n\nA的属于特征值 $\\lambda = 1$ 的线性无关的特征向量为 $\\pmb{\\alpha}_{1} = \\begin{pmatrix} 2\\\\ 1\\\\ 0 \\end{pmatrix},\\pmb{\\alpha}_{2} = \\begin{pmatrix} -3\\\\ 0\\\\ 1 \\end{pmatrix}$\n\n将 $\\lambda = 5$ 代入 $(\\lambda E - A)X = 0$ ，即 $(5E - A)X = 0$\n\n由 $5\\pmb {E} - \\pmb {A} = \\left( \\begin{array}{rrr}5 & -2 & 3\\\\ 1 & 2 & 3\\\\ -1 & 2 & 1 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}1 & -2 & -1\\\\ 1 & 2 & 3\\\\ 5 & -2 & 3 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}1 & -2 & -1\\\\ 0 & 4 & 4\\\\ 0 & 8 & 8 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{rrr}1 & 0 & 1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 0 \\end{array} \\right)$ 得\n\n$\\mathbf{A}$ 的属于特征值 $\\lambda = 5$ 的特征向量为 $\\pmb{\\alpha}_{3} = \\begin{pmatrix} -1 \\\\ -1 \\\\ 1 \\end{pmatrix}$ ,\n\n令 $\\pmb{P} = \\begin{pmatrix} 2 & -3 & -1 \\\\ 1 & 0 & -1 \\\\ 0 & 1 & 1 \\end{pmatrix}$ , 则 $\\pmb{P}^{-1}\\pmb{A}\\pmb{P} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 5 \\end{pmatrix}$ .",
    "steps": [
     "相似矩阵迹与行列式相同：$3+a=2+b$，$|A|=2a-3=|B|=b$，解得 $a=4,\\ b=5$。",
     "$B$ 的特征值为 $1,1,5$，故 $A$ 的特征值也为 $1,1,5$。",
     "$(E-A)x=0$：$x_1-2x_2+3x_3=0$，基础解系 $(2,1,0)^{\\mathrm T},(-3,0,1)^{\\mathrm T}$；$(5E-A)x=0$：得 $(-1,-1,1)^{\\mathrm T}$。",
     "取 $P=\\begin{pmatrix}-1&2&-3\\\\-1&1&0\\\\1&0&1\\end{pmatrix}$，则 $P^{-1}AP=\\operatorname{diag}(5,1,1)$（sympy 验算特征向量）。"
    ],
    "keyPoints": [
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "困难",
    "tags": [
     "2015真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2015-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "analysis",
    "question": "设随机变量 $X$ 的概率密度为\n\n$$\nf (x) = \\left\\{ \\begin{array}{l l} 2 ^ {- x} \\ln 2, & x > 0, \\\\ 0, & x \\leqslant 0. \\end{array} \\right.\n$$\n\n对 $X$ 进行独立重复的观测，直到第2个大于3的观测值出现时停止，记 $Y$ 为观测次数\n\n(I)求 $Y$ 的概率分布；  \n(II) 求 $E(Y)$ .",
    "correctAnswer": "(I) $P\\{Y=k\\}=(k-1)\\left(\\frac18\\right)^2\\left(\\frac78\\right)^{k-2},\\ k=2,3,\\dots$；(II) $E(Y)=16$",
    "explanation": "（I）令 $p = P\\{X > 3\\} = \\int_{3}^{+\\infty}2^{-x}\\ln 2\\mathrm{d}x = -2^{-x}\\mid_{3}^{+\\infty} = \\frac{1}{8},$\n\n$Y$ 的可能取值为 $2,3,\\dots ,Y$ 的分布律为\n\n$$\nP \\{Y = k \\} = p \\cdot C _ {k - 1} ^ {1} \\cdot p \\cdot (1 - p) ^ {k - 2} = (k - 1) p ^ {2} (1 - p) ^ {k - 2} (k = 2, 3, \\dots).\n$$\n\n$(\\mathrm{II})E(Y) = \\sum_{k = 2}^{\\infty}kP\\{Y = k\\} = p^{2}\\sum_{k = 2}^{\\infty}k(k - 1)(1 - p)^{k - 2}$\n\n$$\n= p ^ {2} \\left(\\sum_ {k = 2} ^ {\\infty} x ^ {k}\\right) ^ {\\prime \\prime} \\Big | _ {x = \\frac {7}{8}} = p ^ {2} \\left(\\frac {x ^ {2}}{1 - x}\\right) ^ {\\prime \\prime} \\Big | _ {x = \\frac {7}{8}} = \\frac {2 p ^ {2}}{(1 - x) ^ {3}} \\Big | _ {x = \\frac {7}{8}} = 1 6.\n$$",
    "steps": [
     "单次观测值大于 3 的概率 $p=\\int_3^{+\\infty}2^{-x}\\ln2\\,dx=2^{-3}=\\frac18$。",
     "$Y=k$ 表示前 $k-1$ 次恰有 1 次大于 3 且第 $k$ 次大于 3：$P\\{Y=k\\}=C_{k-1}^1p^2(1-p)^{k-2}=\\frac{k-1}{64}\\left(\\frac78\\right)^{k-2},\\ k\\ge2$。",
     "$E(Y)=\\sum_{k\\ge2}k(k-1)p^2q^{k-2}=p^2\\cdot\\frac{2}{(1-q)^3}=\\frac2p=16$（sympy 求和验算）。"
    ],
    "keyPoints": [
     "随机变量及其分布",
     "数学期望与方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2015-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·矩估计和最大似然估计",
    "type": "analysis",
    "question": "设总体 $X$ 的概率密度为\n\n$$\nf (x; \\theta) = \\left\\{ \\begin{array}{l l} \\frac {1}{1 - \\theta}, & \\theta \\leqslant x \\leqslant 1, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n其中 $\\theta$ 为未知参数. $X_{1}, X_{2}, \\dots, X_{n}$ 为来自该总体的简单随机样本\n\n(I)求 $\\theta$ 的矩估计量；  \n(II) 求 $\\theta$ 的最大似然估计量.",
    "correctAnswer": "(I) $\\hat\\theta=2\\overline X-1$；(II) $\\hat\\theta=\\min\\{X_1,\\dots,X_n\\}$",
    "explanation": "$(\\mathrm{I})E(X) = \\int_{\\theta}^{1}\\frac{x}{1 - \\theta}\\mathrm{d}x = \\frac{1 + \\theta}{2},$\n\n令 $E(X) = \\overline{X}$ ，则 $\\theta$ 的矩估计量为 $\\hat{\\theta} = 2\\overline{X} - 1$\n\n（Ⅱ）似然函数为\n\n$$\nL (\\theta) = f (x _ {1}) f (x _ {2}) \\dots f (x _ {n}) = \\frac {1}{(1 - \\theta) ^ {n}} (\\theta \\leqslant x _ {i} \\leqslant 1, i = 1, 2, \\dots , n),\n$$\n\n因为 $\\frac{\\mathrm{d}}{\\mathrm{d}\\theta} L(\\theta) = \\frac{n}{(1 - \\theta)^{n + 1}} >0$ ，所以 $L(\\theta)$ 关于 $\\theta$ 为增函数，\n\n故 $\\theta$ 的最大似然估计量为 $\\hat{\\theta} = \\min_{1\\leqslant i\\leqslant n}\\{X_i\\}$",
    "steps": [
     "$E(X)=\\int_\\theta^1\\frac{x}{1-\\theta}dx=\\frac{1+\\theta}{2}$，令 $\\overline X=\\frac{1+\\theta}{2}$，得矩估计量 $\\hat\\theta=2\\overline X-1$。",
     "似然函数 $L(\\theta)=\\frac{1}{(1-\\theta)^n}$（当 $\\theta\\le x_i\\le1$ 对所有 $i$ 成立），否则为 0。",
     "$L$ 关于 $\\theta$ 单调增，而 $\\theta\\le\\min x_i$，故最大似然估计量 $\\hat\\theta=\\min_{1\\le i\\le n}X_i$。"
    ],
    "keyPoints": [
     "矩估计和最大似然估计"
    ],
    "difficulty": "困难",
    "tags": [
     "2015真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2014",
  "year": 2014,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2014 全国统考",
  "title": "2014 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2014 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2014年考研数学(一)真题.md（题面 Markdown）",
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/solutions/2014年解析/2014年解析.md（解析，旧数据即由此转换）",
   "https://csgraduates.com/study_methods/math/math1/2014/（逐题题面、答案与知识点标签）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_images/数学一/2014/Qxx_*.png 原卷逐题截图与 answers/Qxx_*_answer.png 答案截图；kaoyan_math_images/数学一/answers.json 选择题答案）"
  ],
  "questions": [
   {
    "id": "m1-2014-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·曲线的凹凸性、拐点及渐近线",
    "type": "choice",
    "question": "下列曲线中有渐近线的是( )",
    "options": [
     "A. $y = x + \\sin x$",
     "B. $y = x^{2} + \\sin x$",
     "C. $y = x + \\sin {\\frac{1}{x}}$",
     "D. $y = x^{2} + \\sin{\\frac{1}{x}}$"
    ],
    "correctAnswer": "C",
    "explanation": "对 $y = x + \\sin{\\frac{1}{x}}$\n\n由 $\\lim_{x\\to \\infty}\\frac{y}{x} = \\lim_{x\\to \\infty}\\left(1 + \\frac{1}{x}\\sin \\frac{1}{x}\\right) = 1,\\quad \\lim_{x\\to \\infty}(y - x) = \\lim_{x\\to \\infty}\\sin \\frac{1}{x} = 0$\n\n得曲线 $y = x + \\sin \\frac{1}{x}$ 有斜渐近线 $y = x$ ，应选(C).",
    "keyPoints": [
     "曲线的凹凸性、拐点及渐近线"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·微分中值定理",
    "type": "choice",
    "question": "设函数 $f(x)$ 具有 2 阶导数, $g(x) = f(0)(1 - x) + f(1)x$ , 则在区间 $[0,1]$ 上 ( )",
    "options": [
     "A. 当 $f^{\\prime}(x) \\geqslant 0$ 时, $f(x) \\geqslant g(x)$",
     "B. 当 $f^{\\prime}(x) \\geqslant 0$ 时, $f(x) \\leqslant g(x)$",
     "C. 当 $f''(x) \\geqslant 0$ 时, $f(x) \\geqslant g(x)$",
     "D. 当 $f''(x) \\geqslant 0$ 时, $f(x) \\leqslant g(x)$"
    ],
    "correctAnswer": "D",
    "explanation": "方法一 令 $\\varphi (x) = f(x) - g(x) = f(x) - f(0)(1 - x) - f(1)x$\n\n且 $\\varphi''(x) = f''(x)$ ，\n\n当 $f^{\\prime \\prime}(x)\\geqslant 0$ 时， $\\varphi ''(x) = f''(x)\\geqslant 0$ ，曲线 $y = \\varphi (x)$ 为凹函数，\n\n因为 $\\varphi (0) = 0,\\varphi (1) = 0$ ，所以当 $x\\in [0,1]$ 时， $\\varphi (x)\\leqslant 0$\n\n即 $f(x)\\leqslant g(x)$ ，应选(D).\n\n方法二 如图所示，当 $f^{\\prime \\prime}(x) \\geqslant 0$ 时， $y = f(x)$ 为凹函数，\n\n因为 $y = g(x)$ 为连接 $A(0,f(0))$ 与 $B(1,f(1))$ 的直线，\n\n所以 $f(x)\\leqslant g(x)$ ，应选(D).",
    "keyPoints": [
     "微分中值定理",
     "曲线的凹凸性、拐点及渐近线"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·交换积分次序与坐标系之间的转化",
    "type": "choice",
    "question": "设 $f(x, y)$ 是连续函数, 则 $\\int_{0}^{1} \\mathrm{d}y \\int_{-\\sqrt{1 - y^2}}^{1 - y} f(x, y) \\mathrm{d}x = (\\quad)$",
    "options": [
     "A. $\\int_0^1\\mathrm{d}x\\int_0^{x - 1}f(x,y)\\mathrm{d}y + \\int_{-1}^0\\mathrm{d}x\\int_0^{\\sqrt{1 - x^2}}f(x,y)\\mathrm{d}y$",
     "B. $\\int_0^1\\mathrm{d}x\\int_0^{1 - x}f(x,y)\\mathrm{d}y + \\int_{-1}^0\\mathrm{d}x\\int_{-\\sqrt{1 - x^2}}^0 f(x,y)\\mathrm{d}y$",
     "C. $\\int_{0}^{\\frac{\\pi}{2}}\\mathrm{d}\\theta \\int_{0}^{\\frac{1}{\\cos\\theta + \\sin\\theta}}f(r\\cos \\theta ,r\\sin \\theta)\\mathrm{d}r + \\int_{\\frac{\\pi}{2}}^{\\pi}\\mathrm{d}\\theta \\int_{0}^{1}f(r\\cos \\theta ,r\\sin \\theta)\\mathrm{d}r$",
     "D. $\\int_0^{\\frac{\\pi}{2}}\\mathrm{d}\\theta \\int_0^{\\frac{1}{\\cos\\theta + \\sin\\theta}}f(r\\cos \\theta ,r\\sin \\theta)r\\mathrm{d}r + \\int_{\\frac{\\pi}{2}}^{\\pi}\\mathrm{d}\\theta \\int_0^1 f(r\\cos \\theta ,r\\sin \\theta)r\\mathrm{d}r$"
    ],
    "correctAnswer": "D",
    "explanation": "令 $\\left\\{ \\begin{array}{l}x = r\\cos \\theta ,\\\\ y = r\\sin \\theta , \\end{array} \\right.$\n\n则 $D_{1} = \\left\\{(r,\\theta)\\mid 0\\leqslant \\theta \\leqslant \\frac{\\pi}{2},0\\leqslant r\\leqslant \\frac{1}{\\sin\\theta + \\cos\\theta}\\right\\} ,$\n\n$$\nD _ {2} = \\left\\{(r, \\theta) \\left| \\frac {\\pi}{2} \\leqslant \\theta \\leqslant \\pi , 0 \\leqslant r \\leqslant 1 \\right. \\right\\},\n$$\n\n  \n\n则 $\\int_0^1\\mathrm{d}y\\int_{-\\sqrt{1 - y^2}}^{1 - y}f(x,y)\\mathrm{d}x = \\int_0^{\\frac{\\pi}{2}}\\mathrm{d}\\theta \\int_0^{\\frac{1}{\\cos\\theta + \\sin\\theta}}f(r\\cos \\theta ,r\\sin \\theta)r\\mathrm{d}r + \\int_{\\frac{\\pi}{2}}^{\\pi}\\mathrm{d}\\theta \\int_0^1 f(r\\cos \\theta ,r\\sin \\theta)r\\mathrm{d}r,$\n\n应选(D).",
    "keyPoints": [
     "交换积分次序与坐标系之间的转化"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数的和函数及幂级数展开式",
    "type": "choice",
    "question": "若 $\\int_{-\\pi}^{\\pi}\\left(x - a_{1}\\cos x - b_{1}\\sin x\\right)^{2}\\mathrm{d}x = \\min_{a,b\\in \\mathbf{R}}\\left\\{\\int_{-\\pi}^{\\pi}\\left(x - a\\cos x - b\\sin x\\right)^{2}\\mathrm{d}x\\right\\}$ , 则 $a_{1}\\cos x + b_{1}\\sin x = (\\quad)$",
    "options": [
     "A. $2\\sin x$",
     "B. $2\\cos x$",
     "C. $2\\pi \\sin x$",
     "D. $2\\pi \\cos x$"
    ],
    "correctAnswer": "A",
    "explanation": "令 $F(a,b) = \\int_{-\\pi}^{\\pi}(x - a\\cos x - b\\sin x)^{2}\\mathrm{d}x$\n\n$$\n\\begin{array}{l} = \\int_ {- \\pi} ^ {\\pi} \\left(x ^ {2} + a ^ {2} \\cos^ {2} x + b ^ {2} \\sin^ {2} x - 2 a x \\cos x - 2 b x \\sin x + 2 a b \\sin x \\cos x\\right) d x \\\\ = 2 \\int_ {0} ^ {\\pi} \\left(x ^ {2} + a ^ {2} \\cos^ {2} x + b ^ {2} \\sin^ {2} x - 2 b x \\sin x\\right) d x \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} = \\frac {2}{3} \\pi^ {3} + 2 a ^ {2} \\int_ {0} ^ {\\pi} \\cos^ {2} x \\mathrm {d} x + 2 b ^ {2} \\int_ {0} ^ {\\pi} \\sin^ {2} x \\mathrm {d} x - 4 b \\int_ {0} ^ {\\pi} x \\sin x \\mathrm {d} x \\\\ = \\frac {2}{3} \\pi^ {3} + 4 a ^ {2} \\int_ {0} ^ {\\frac {\\pi}{2}} \\cos^ {2} x d x + 4 b ^ {2} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {2} x d x - 4 b \\cdot \\frac {\\pi}{2} \\int_ {0} ^ {\\pi} \\sin x d x \\\\ = \\frac {2}{3} \\pi^ {3} + \\pi a ^ {2} + \\pi b ^ {2} - 4 \\pi b, \\\\ \\end{array}\n$$\n\n由 $\\left\\{ \\begin{array}{l} F_{a}^{\\prime} = 2\\pi a = 0, \\\\ F_{b}^{\\prime} = 2\\pi b - 4\\pi = 0 \\end{array} \\right.$ 得 $a = 0, b = 2$\n\n$$\nA = F _ {a a} ^ {\\prime \\prime} = 2 \\pi , \\quad B = F _ {a b} ^ {\\prime \\prime} = 0, \\quad C = F _ {b b} ^ {\\prime \\prime} = 2 \\pi ,\n$$\n\n由 $AC - B^2 = 4\\pi^2 >0$ 且 $A > 0$ 得 $a = 0,b = 2$ 时， $F(a,b)$ 取最小值，故 $a_1 = 0,b_1 = 2$ 应选(A).",
    "keyPoints": [
     "幂级数的和函数及幂级数展开式",
     "定积分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "行列式",
    "type": "choice",
    "question": "行列式 $\\left| \\begin{array}{cccc}0 & a & b & 0\\\\ a & 0 & 0 & b\\\\ 0 & c & d & 0\\\\ c & 0 & 0 & d \\end{array} \\right| = ()$",
    "options": [
     "A. $(ad - bc)^2$",
     "B. $-(ad - bc)^2$",
     "C. $a^2 d^2 - b^2 c^2$",
     "D. $b^{2}c^{2} - a^{2}d^{2}$"
    ],
    "correctAnswer": "B",
    "explanation": "$\\left| \\begin{array}{cccc}0 & a & b & 0\\\\ a & 0 & 0 & b\\\\ 0 & c & d & 0\\\\ c & 0 & 0 & d \\end{array} \\right| = -a\\left| \\begin{array}{ccc}a & 0 & b\\\\ 0 & d & 0\\\\ c & 0 & d \\end{array} \\right| + b\\left| \\begin{array}{ccc}a & 0 & b\\\\ 0 & c & 0\\\\ c & 0 & d \\end{array} \\right|$\n\n$$\n\\begin{array}{l} = - a d (a d - b c) + b c (a d - b c) \\\\ = - a ^ {2} d ^ {2} + 2 a b c d - b ^ {2} c ^ {2} = - (a d - b c) ^ {2}, \\\\ \\end{array}\n$$\n\n应选(B).",
    "keyPoints": [
     "行列式"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2014-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量·向量组的线性相关性",
    "type": "choice",
    "question": "设 $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$ 均为 3 维向量, 则对任意常数 $k, l$ , 向量组 $\\alpha_{1} + k\\alpha_{3}, \\alpha_{2} + l\\alpha_{3}$ 线性无关是向量组 $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$ 线性无关的 ( )",
    "options": [
     "A. 必要非充分条件",
     "B. 充分非必要条件",
     "C. 充分必要条件",
     "D. 既非充分也非必要条件"
    ],
    "correctAnswer": "A",
    "explanation": "若 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性无关，\n\n由 $(\\pmb{\\alpha}_{1} + k\\pmb{\\alpha}_{3},\\pmb{\\alpha}_{2} + l\\pmb{\\alpha}_{3}) = (\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3})\\left( \\begin{array}{ll}1 & 0\\\\ 0 & 1\\\\ k & l \\end{array} \\right),$\n\n因为 $(\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3})$ 可逆，所以 $\\pmb{\\alpha}_{1} + k\\pmb{\\alpha}_{3},\\pmb{\\alpha}_{2} + l\\pmb{\\alpha}_{3}$ 的秩与矩阵 $\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ k & l \\end{pmatrix}$ 的秩相等，因为 $\\left( \\begin{array}{ll}1 & 0\\\\ 0 & 1\\\\ k & l \\end{array} \\right)$ 两列不成比例，所以 $r\\left( \\begin{array}{ll}1 & 0\\\\ 0 & 1\\\\ k & l \\end{array} \\right) = 2$ ，故 $\\pmb{\\alpha}_{1} + k\\pmb{\\alpha}_{3},\\pmb{\\alpha}_{2} + l\\pmb{\\alpha}_{3}$ 线性无关.\n\n反之，若 $\\alpha_{1} + k\\alpha_{3},\\alpha_{2} + l\\alpha_{3}$ 线性无关， $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 不一定线性无关，\n\n如 $\\alpha_{1},\\alpha_{2}$ 线性无关， $\\pmb{\\alpha}_{3} = \\mathbf{0}$ ，显然 $\\alpha_{1} + k\\alpha_{3},\\alpha_{2} + l\\alpha_{3}$ 线性无关，但 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性相关，应选（A）.",
    "keyPoints": [
     "向量组的线性相关性"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2014-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率",
    "type": "choice",
    "question": "设随机事件 $A$ 与 $B$ 相互独立，且 $P(B)=0.5,\\ P(A-B)=0.3$，则 $P(B-A)=$（　）",
    "options": [
     "A. 0.1",
     "B. 0.2",
     "C. 0.3",
     "D. 0.4"
    ],
    "correctAnswer": "B",
    "explanation": "由 $P(B) = 0.5$ 得 $P(\\overline{B}) = 0.5$\n\n由 $A, B$ 相互独立及减法公式得 $P(A - B) = P(AB) = P(A)P(\\overline{B}) = 0.5P(A) = 0.3,$ 则 $P(A) = 0.6$ ，从而 $P(\\overline{A}) = 0.4$\n\n于是 $P(B - A) = P(\\overline{A} B) = P(\\overline{A})P(B) = 0.4\\times 0.5 = 0.2$ ，应选（B）",
    "keyPoints": [
     "随机事件和概率"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2014-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量的数字特征·数学期望与方差",
    "type": "choice",
    "question": "设连续型随机变量 $X_{1}$ 与 $X_{2}$ 相互独立且方差均存在, $X_{1}$ 与 $X_{2}$ 概率密度分别为 $f_{1}(x)$ 与 $f_{2}(x)$ , 随机变量 $Y_{1}$ 的概率密度为 $f_{Y_{1}}(y) = \\frac{1}{2} [f_{1}(y) + f_{2}(y)]$ , 随机变量 $Y_{2} = \\frac{1}{2} (X_{1} + X_{2})$ , 则( )",
    "options": [
     "A. $E(Y_{1})>E(Y_{2}),\\ D(Y_{1})>D(Y_{2})$",
     "B. $E(Y_{1})=E(Y_{2}),\\ D(Y_{1})=D(Y_{2})$",
     "C. $E(Y_{1})=E(Y_{2}),\\ D(Y_{1})<D(Y_{2})$",
     "D. $E(Y_{1})=E(Y_{2}),\\ D(Y_{1})>D(Y_{2})$"
    ],
    "correctAnswer": "D",
    "explanation": "$E(Y_{1}) = \\frac{1}{2}\\int_{-\\infty}^{+\\infty}y[f_{1}(y) + f_{2}(y)]\\mathrm{d}y = \\frac{1}{2} [E(X_{1}) + E(X_{2})]$\n\n[ E(Y_{2}) = \\frac{1}{2} [E(X_{1}) + E(X_{2})] ]，显然 $E(Y_{1}) = E(Y_{2})$\n\n$$\nE \\left(Y _ {1} ^ {2}\\right) = \\frac {1}{2} \\int_ {- \\infty} ^ {+ \\infty} y ^ {2} \\left[ f _ {1} (y) + f _ {2} (y) \\right] d y = \\frac {1}{2} \\left[ E \\left(X _ {1} ^ {2}\\right) + E \\left(X _ {2} ^ {2}\\right) \\right],\n$$\n\n$$\n\\begin{array}{l} D \\left(Y _ {1}\\right) = \\frac {1}{2} \\left[ E \\left(X _ {1} ^ {2}\\right) + E \\left(X _ {2} ^ {2}\\right) \\right] - \\frac {1}{4} \\left[ E \\left(X _ {1}\\right) \\right] ^ {2} - \\frac {1}{4} \\left[ E \\left(X _ {2}\\right) \\right] ^ {2} - \\frac {1}{2} E \\left(X _ {1}\\right) E \\left(X _ {2}\\right) \\\\ = \\frac {1}{4} D \\left(X _ {1}\\right) + \\frac {1}{4} D \\left(X _ {2}\\right) + \\frac {1}{4} \\left[ E \\left(X _ {1} ^ {2}\\right) + E \\left(X _ {2} ^ {2}\\right) \\right] - \\frac {1}{2} E \\left(X _ {1}\\right) E \\left(X _ {2}\\right), \\\\ = \\frac {1}{4} D \\left(X _ {1}\\right) + \\frac {1}{4} D \\left(X _ {2}\\right) + \\frac {1}{4} E \\left(X _ {1} - X _ {2}\\right) ^ {2}, \\\\ \\end{array}\n$$\n\n[ D(Y_{2}) = \\frac{1}{4} [D(X_{1}) + D(X_{2})] ]，显然 $D(Y_{1}) > D(Y_{2})$ ，应选(D).",
    "keyPoints": [
     "数学期望与方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2014-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·偏导数的概念与计算",
    "type": "blank",
    "question": "曲面 $z = x^{2}(1 - \\sin y) + y^{2}(1 - \\sin x)$ 在点(1,0,1)处的切平面方程为",
    "correctAnswer": "$2x - y - z - 1 = 0$",
    "explanation": "$F = x^{2}(1 - \\sin y) + y^{2}(1 - \\sin x) - z$\n\n$$\n\\boldsymbol {n} = (2 x (1 - \\sin y) - y ^ {2} \\cos x, 2 y (1 - \\sin x) - x ^ {2} \\cos y, - 1),\n$$\n\n在点 $(1,0,1)$ 处的法向量为 $n = (2, - 1, - 1)$ ，切平面为\n\n$$\n\\pi : 2 (x - 1) - y - (z - 1) = 0 \\text {, 即} 2 x - y - z - 1 = 0.\n$$",
    "keyPoints": [
     "偏导数的概念与计算",
     "多元函数微分学的几何应用"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的计算",
    "type": "blank",
    "question": "设 $f(x)$ 是周期为 4 的可导奇函数, 且 $f'(x) = 2(x - 1), x \\in [0, 2]$ , 则 $f(7) =$ ________.",
    "correctAnswer": "1",
    "explanation": "由 $f^{\\prime}(x) = 2(x - 1), x \\in [0,2]$ 得 $f(x) = (x - 1)^{2} + C, x \\in [0,2]$ ，\n\n因为 $f(0) = 0$ ，所以 $C = -1$ ，故 $f(x) = x^{2} - 2x,x\\in [0,2]$\n\n$$\nf (7) = f (- 1) = - f (1) = 1.\n$$",
    "keyPoints": [
     "导数与微分的计算",
     "定积分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "lx-ruc 截图题干写“可导函数”，TsekaLuk 与 csgraduates 均为“可导奇函数”（求 $f(7)$ 需用到奇性），按后者录入。"
   },
   {
    "id": "m1-2014-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·可分离变量的微分方程与齐次方程",
    "type": "blank",
    "question": "微分方程 $xy' + y(\\ln x - \\ln y) = 0$ 满足条件 $y(1) = \\mathrm{e}^3$ 的解为 $y =$",
    "correctAnswer": "$x\\mathrm{e}^{2x + 1}$",
    "explanation": "$xy^{\\prime} + y(\\ln x - \\ln y) = 0$ 化为 $\\frac{\\mathrm{dy}}{\\mathrm{dx}} +\\frac{y}{x}\\ln \\frac{x}{y} = 0,$\n\n令 $u = \\frac{y}{x}$ ，则 $u + x\\frac{\\mathrm{d}u}{\\mathrm{d}x} -u\\ln u = 0$ ，变量分离得 $\\frac{\\mathrm{d}u}{u(\\ln u - 1)} = \\frac{\\mathrm{d}x}{x}$\n\n积分得 $\\ln (\\ln u - 1) = \\ln x + \\ln C$ ，即 $\\ln u = Cx + 1$\n\n原方程通解为 $y = x\\mathrm{e}^{Cx + 1}$ ，由 $y(1) = \\mathrm{e}^3$ 得 $C = 2$ ，故 $y = x\\mathrm{e}^{2x + 1}$",
    "keyPoints": [
     "可分离变量的微分方程与齐次方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "blank",
    "question": "设 $L$ 是柱面 $x^{2} + y^{2} = 1$ 与平面 $y + z = 0$ 的交线, 从 $z$ 轴正向往 $z$ 轴负向看去为逆时针方向, 则曲线积分 $\\oint_{L} z \\mathrm{~d} x + y \\mathrm{~d} z = \\underline{\\quad}$ .",
    "correctAnswer": "$\\pi$",
    "explanation": "方法一 令 $\\left\\{ \\begin{array}{l}x = \\cos t,\\\\ y = \\sin t,\\\\ z = -\\sin t, \\end{array} \\right.$ （起点 $t = 0$ ，终点 $t = 2\\pi$ ，则\n\n$$\n\\begin{array}{l} \\oint_ {L} z \\mathrm {d} x + y \\mathrm {d} z = \\int_ {0} ^ {2 \\pi} \\sin^ {2} t \\mathrm {d} t + \\sin t (- \\cos t) \\mathrm {d} t = \\int_ {- \\pi} ^ {\\pi} \\sin^ {2} t \\mathrm {d} t + \\sin t (- \\cos t) \\mathrm {d} t \\\\ = 2 \\int_ {0} ^ {\\pi} \\sin^ {2} t \\mathrm {d} t = 4 \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {2} t \\mathrm {d} t = \\pi \\\\ \\end{array}\n$$\n\n方法二 设截口面上侧为 $\\Sigma$ ，则\n\n$n = (0,1,1),\\cos \\alpha = 0,\\cos \\beta = \\frac{1}{\\sqrt{2}},\\cos \\gamma = \\frac{1}{\\sqrt{2}}$ ，由斯托克斯公式得\n\n$$\n\\oint_ {L} z \\mathrm {d} x + y \\mathrm {d} z = \\frac {1}{\\sqrt {2}} \\iint_ {\\Sigma} \\left| \\begin{array}{c c c} 0 & 1 & 1 \\\\ \\frac {\\partial}{\\partial x} & \\frac {\\partial}{\\partial y} & \\frac {\\partial}{\\partial z} \\\\ z & 0 & y \\end{array} \\right| \\mathrm {d} S = \\frac {1}{\\sqrt {2}} \\iint_ {\\Sigma} \\mathrm {d} S,\n$$\n\n而 $\\mathrm{d}S = \\sqrt{1 + z_x'^2 + z_y'^2}\\mathrm{d}x\\mathrm{d}y = \\sqrt{2}\\mathrm{d}x\\mathrm{d}y,$\n\n所以 $\\oint_{L} z \\, \\mathrm{d}x + y \\, \\mathrm{d}z = \\frac{1}{\\sqrt{2}} \\iint_{\\Sigma} \\mathrm{d}S = \\iint_{x^2 + y^2 \\leqslant 1} \\, \\mathrm{d}x \\, \\mathrm{d}y = \\pi.$",
    "keyPoints": [
     "第二类曲线积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "blank",
    "question": "设二次型 $f(x_{1}, x_{2}, x_{3}) = x_{1}^{2} - x_{2}^{2} + 2ax_{1}x_{3} + 4x_{2}x_{3}$ 的负惯性指数为 1, 则 $a$ 的取值范围是",
    "correctAnswer": "$[-2,2]$（即 $-2\\leqslant a\\leqslant 2$）",
    "explanation": "$\\mathbf{A} = \\begin{pmatrix} 1 & 0 & a \\\\ 0 & -1 & 2 \\\\ a & 2 & 0 \\end{pmatrix}, \\quad |\\mathbf{A}| = a^2 - 4,$\n\n因为 $\\mathbf{A}$ 的负惯性指数为1，所以 $|\\mathbf{A}|\\leqslant 0$\n\n由 $|\\mathbf{A}| < 0$ 得 $-2 < a < 2$ .\n\n若 $|\\mathbf{A}| = 0$ 得 $a = -2$ 或 $a = 2$\n\n当 $a = -2$ 时，由 $|\\lambda E - A| = 0$ 得 $\\lambda_{1} = -3, \\lambda_{2} = 0, \\lambda_{3} = 3$ ，负惯性指数为1；\n\n当 $a = 2$ 时，由 $\\mid \\lambda E - A\\mid = 0$ 得 $\\lambda_{1} = -3,\\lambda_{2} = 0,\\lambda_{3} = 3$ ，负惯性指数为1，故 $-2\\leqslant a\\leqslant 2.$",
    "keyPoints": [
     "二次型"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2014-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·估计量的无偏性",
    "type": "blank",
    "question": "设总体 $X$ 的概率密度为 $f(x; \\theta) = \\begin{cases} \\frac{2x}{3\\theta^2}, & \\theta < x < 2\\theta, \\\\ 0, & \\text{其他}, \\end{cases}$ 其中 $\\theta$ 是未知参数， $X_1, X_2, \\dots, X_n$ 为来自总体 $X$ 的简单随机样本，若 $c \\sum_{i=1}^{n} X_i^2$ 是 $\\theta^2$ 的无偏估计，则 $c =$",
    "correctAnswer": "$\\frac{2}{5n}$",
    "explanation": "$E(X^{2}) = \\frac{2}{3\\theta^{2}}\\int_{\\theta}^{2\\theta}x^{3}\\mathrm{d}x = \\frac{5}{2}\\theta^{2},$\n\n由 $E\\left(c\\sum_{i = 1}^{n}X_{i}^{2}\\right) = \\frac{5nc}{2}\\theta^{2} = \\theta^{2}$ ，得 $c = \\frac{2}{5n}$",
    "keyPoints": [
     "估计量的无偏性"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2014-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·变限积分",
    "type": "analysis",
    "question": "求极限 $\\lim_{x\\to +\\infty}\\frac{\\int_1^x[t^2(\\mathrm{e}^{\\frac{1}{t}} - 1) - t]\\mathrm{d}t}{x^2\\ln\\left(1 + \\frac{1}{x}\\right)}.$",
    "correctAnswer": "$\\dfrac12$",
    "explanation": "方法一\n\n$$\n\\begin{array}{l} \\lim  _ {x \\rightarrow + \\infty} \\frac {\\int_ {1} ^ {x} \\left[ t ^ {2} \\left(\\mathrm {e} ^ {\\frac {1}{t}} - 1\\right) - t \\right] \\mathrm {d} t}{x ^ {2} \\ln \\left(1 + \\frac {1}{x}\\right)} = \\lim  _ {x \\rightarrow + \\infty} \\frac {\\int_ {1} ^ {x} \\left[ t ^ {2} \\left(\\mathrm {e} ^ {\\frac {1}{t}} - 1\\right) - t \\right] \\mathrm {d} t}{x} \\cdot \\frac {\\frac {1}{x}}{\\ln \\left(1 + \\frac {1}{x}\\right)} \\\\ = \\lim  _ {x \\rightarrow + \\infty} \\frac {\\int_ {1} ^ {x} \\left[ t ^ {2} \\left(\\mathrm {e} ^ {\\frac {1}{t}} - 1\\right) - t \\right] \\mathrm {d} t}{x} = \\lim  _ {x \\rightarrow + \\infty} \\left[ x ^ {2} \\left(\\mathrm {e} ^ {\\frac {1}{x}} - 1\\right) - x \\right] \\\\ = \\lim  _ {x \\rightarrow + \\infty} x ^ {2} \\left(\\mathrm {e} ^ {\\frac {1}{x}} - 1 - \\frac {1}{x}\\right) ^ {\\frac {1}{x} = t} = \\lim  _ {t \\rightarrow 0} \\frac {\\mathrm {e} ^ {t} - 1 - t}{t ^ {2}} = \\lim  _ {t \\rightarrow 0} \\frac {\\mathrm {e} ^ {t} - 1}{2 t} = \\frac {1}{2}. \\\\ \\end{array}\n$$\n\n方法二\n\n$$\n\\begin{array}{l} \\lim  _ {x \\rightarrow + \\infty} \\frac {\\int_ {1} ^ {x} \\left[ t ^ {2} \\left(\\mathrm {e} ^ {\\frac {1}{t}} - 1\\right) - t \\right] \\mathrm {d} t}{x ^ {2} \\ln \\left(1 + \\frac {1}{x}\\right)} = \\lim  _ {x \\rightarrow + \\infty} \\frac {\\int_ {1} ^ {x} \\left[ t ^ {2} \\left(\\mathrm {e} ^ {\\frac {1}{t}} - 1\\right) - t \\right] \\mathrm {d} t}{x} \\\\ = \\lim  _ {x \\rightarrow + \\infty} \\left[ x ^ {2} \\left(\\mathrm {e} ^ {\\frac {1}{x}} - 1\\right) - x \\right] = \\lim  _ {x \\rightarrow + \\infty} \\left[ x ^ {2} \\left(\\frac {1}{x} + \\frac {1}{2 x ^ {2}} + o \\left(\\frac {1}{x ^ {2}}\\right)\\right) - x \\right] \\\\ = \\lim  _ {x \\rightarrow + \\infty} x ^ {2} \\left[ \\frac {1}{2 x ^ {2}} + o \\left(\\frac {1}{x ^ {2}}\\right)\\right] = \\frac {1}{2}. \\\\ \\end{array}\n$$",
    "steps": [
     "分母 $x^2\\ln\\left(1+\\frac1x\\right)\\sim x$（$x\\to+\\infty$），原式 $=\\lim\\frac{\\int_1^x[t^2(\\mathrm e^{1/t}-1)-t]dt}{x}$。",
     "$\\frac\\infty\\infty$ 型，洛必达：$=\\lim_{x\\to+\\infty}\\left[x^2(\\mathrm e^{1/x}-1)-x\\right]$。",
     "令 $u=\\frac1x$：$=\\lim_{u\\to0^+}\\frac{\\mathrm e^{u}-1-u}{u^2}=\\frac12$。"
    ],
    "keyPoints": [
     "变限积分",
     "函数极限的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·函数的单调性、极值与最值",
    "type": "analysis",
    "question": "设函数 $y = f(x)$ 由方程 $y^{3} + xy^{2} + x^{2}y + 6 = 0$ 确定，求 $f(x)$ 的极值.",
    "correctAnswer": "极小值 $f(1)=-2$（无极大值）",
    "explanation": "$y^{3} + xy^{2} + x^{2}y + 6 = 0$ 两边对 $x$ 求导得\n\n$$\n3 y ^ {2} \\frac {\\mathrm {d} y}{\\mathrm {d} x} + y ^ {2} + 2 x y \\frac {\\mathrm {d} y}{\\mathrm {d} x} + 2 x y + x ^ {2} \\frac {\\mathrm {d} y}{\\mathrm {d} x} = 0,\n$$\n\n令 $\\frac{\\mathrm{dy}}{\\mathrm{dx}} = 0$ 得 $y = -2x$ 或 $y = 0$ （不适合原方程，舍去），\n\n将 $y = -2x$ 代入原方程得 $\\left\\{ \\begin{array}{l} x = 1, \\\\ y = -2. \\end{array} \\right.$\n\n$3y^{2}\\frac{\\mathrm{dy}}{\\mathrm{dx}} +y^{2} + 2xy\\frac{\\mathrm{dy}}{\\mathrm{dx}} +2xy + x^{2}\\frac{\\mathrm{dy}}{\\mathrm{dx}} = 0$ 两边再对 $x$ 求导整理得\n\n$$\n\\left(3 y ^ {2} + 2 x y + x ^ {2}\\right) y ^ {\\prime \\prime} + 2 (x + 3 y) y ^ {\\prime 2} + 4 (x + y) y ^ {\\prime} + 2 y = 0,\n$$\n\n将 $\\left\\{ \\begin{array}{l}x = 1,\\\\ y = -2 \\end{array} \\right.$ 代入得 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = \\frac{4}{9} >0$ 故 $x = 1$ 为函数 $y = f(x)$ 极小值点，极小值为 $y = -2$",
    "steps": [
     "对 $y^3+xy^2+x^2y+6=0$ 求导：$(3y^2+2xy+x^2)y'+y^2+2xy=0$。",
     "令 $y'=0$ 得 $y(y+2x)=0$。$y=0$ 代入原方程得 $6=0$，舍去；故 $y=-2x$，代入得 $-6x^3+6=0$，$x=1,\\ y=-2$。",
     "再对 $x$ 求导一次并代入 $x=1,y=-2,y'=0$：$(3y^2+2xy+x^2)y''+2y=0$，即 $9y''-4=0$，$y''(1)=\\frac49>0$。",
     "所以 $x=1$ 是极小值点，极小值 $f(1)=-2$。"
    ],
    "keyPoints": [
     "函数的单调性、极值与最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·全微分的概念与计算",
    "type": "analysis",
    "question": "设函数 $f(u)$ 具有二阶连续导数， $z = f(\\mathrm{e}^{x}\\cos y)$ 满足 $\\frac{\\partial^2 z}{\\partial x^2} + \\frac{\\partial^2 z}{\\partial y^2} = (4z + \\mathrm{e}^x\\cos y)\\mathrm{e}^{2x}$ . 若 $f(0) = 0$ ， $f'(0) = 0$ ，求 $f(u)$ 的表达式.",
    "correctAnswer": "$f(u)=\\dfrac{1}{16}\\left(\\mathrm{e}^{2u}-\\mathrm{e}^{-2u}\\right)-\\dfrac u4$",
    "explanation": "$\\frac{\\partial z}{\\partial x} = \\mathrm{e}^{x}\\cos y\\cdot f^{\\prime},\\quad \\frac{\\partial z}{\\partial y} = -\\mathrm{e}^{x}\\sin y\\cdot f^{\\prime},$\n\n$$\n\\begin{array}{l} \\frac {\\partial^ {2} z}{\\partial x ^ {2}} = \\mathrm {e} ^ {x} \\cos y \\cdot f ^ {\\prime} + \\mathrm {e} ^ {2 x} \\cos^ {2} y \\cdot f ^ {\\prime \\prime}, \\quad \\frac {\\partial^ {2} z}{\\partial y ^ {2}} = - \\mathrm {e} ^ {x} \\cos y \\cdot f ^ {\\prime} + \\mathrm {e} ^ {2 x} \\sin^ {2} y \\cdot f ^ {\\prime \\prime}, \\\\ \\frac {\\partial^ {2} z}{\\partial x ^ {2}} + \\frac {\\partial^ {2} z}{\\partial y ^ {2}} = \\mathrm {e} ^ {2 x} f ^ {\\prime \\prime}, \\\\ \\end{array}\n$$\n\n令 $u = \\mathrm{e}^{x}\\cos y$ ，由 $\\frac{\\partial^2z}{\\partial x^2} +\\frac{\\partial^2z}{\\partial y^2} = (4z + \\mathrm{e}^x\\cos y)\\mathrm{e}^{2x}$ 得\n\n$$\nf ^ {\\prime \\prime} (u) = 4 f (u) + u \\text {, 或} f ^ {\\prime \\prime} (u) - 4 f (u) = u\n$$\n\n解得 $f(u) = C_{1}\\mathrm{e}^{-2u} + C_{2}\\mathrm{e}^{2u} - \\frac{1}{4} u$\n\n由 $f(0) = 0, f'(0) = 0$ 得 $\\left\\{ \\begin{array}{l} C_1 + C_2 = 0, \\\\ -2C_1 + 2C_2 - \\frac{1}{4} = 0, \\end{array} \\right.$ 解得 $C_1 = -\\frac{1}{16}, C_2 = \\frac{1}{16}$ ,\n\n故 $f(u) = \\frac{1}{16} (\\mathrm{e}^{2u} - \\mathrm{e}^{-2u}) - \\frac{1}{4} u.$",
    "steps": [
     "令 $u=\\mathrm e^x\\cos y$，则 $z_{xx}=f''(u)\\mathrm e^{2x}\\cos^2y+f'(u)\\mathrm e^x\\cos y$，$z_{yy}=f''(u)\\mathrm e^{2x}\\sin^2y-f'(u)\\mathrm e^x\\cos y$。",
     "相加得 $z_{xx}+z_{yy}=f''(u)\\mathrm e^{2x}$，代入条件得 $f''(u)=4f(u)+u$。",
     "齐次通解 $C_1\\mathrm e^{2u}+C_2\\mathrm e^{-2u}$，特解 $-\\frac u4$，故 $f(u)=C_1\\mathrm e^{2u}+C_2\\mathrm e^{-2u}-\\frac u4$。",
     "由 $f(0)=0,f'(0)=0$：$C_1+C_2=0,\\ 2C_1-2C_2-\\frac14=0$，得 $C_1=\\frac1{16},C_2=-\\frac1{16}$（sympy dsolve 验算）。"
    ],
    "keyPoints": [
     "全微分的概念与计算",
     "常系数非齐次线性微分方程"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分",
    "type": "analysis",
    "question": "设 $\\Sigma$ 为曲面 $z = x^{2} + y^{2}(z\\leqslant 1)$ 的上侧，计算曲面积分\n\n$$\nI = \\iint_ {\\Sigma} (x - 1) ^ {3} \\mathrm {d} y \\mathrm {d} z + (y - 1) ^ {3} \\mathrm {d} z \\mathrm {d} x + (z - 1) \\mathrm {d} x \\mathrm {d} y.\n$$",
    "correctAnswer": "$I=-4\\pi$",
    "explanation": "方法一 令 $\\Sigma_0: z = 1(x^2 + y^2 \\leqslant 1)$ ，取下侧，其中 $\\Sigma$ 与 $\\Sigma_0$ 围成的几何体为 $\\Omega$ ，由高斯公式得\n\n$$\n\\iint_ {\\Sigma + \\Sigma_ {0}} (x - 1) ^ {3} d y d z + (y - 1) ^ {3} d z d x + (z - 1) d x d y = - \\iiint_ {\\Omega} [ 3 (x - 1) ^ {2} + 3 (y - 1) ^ {2} + 1 ] d v\n$$\n\n由三重积分的对称性与奇偶性性质得 $\\iiint_{\\Omega} x \\, \\mathrm{d}v = 0$ ， $\\iiint_{\\Omega} y \\, \\mathrm{d}v = 0$\n\n从而 $I = -\\iiint_{\\Omega} [3(x^2 + y^2) - 6x - 6y + 7] \\, \\mathrm{d}v = -\\iiint_{\\Omega} [3(x^2 + y^2) + 7] \\, \\mathrm{d}v$\n\n$$\n\\begin{array}{l} = - \\int_ {0} ^ {1} d z \\iint_ {x ^ {2} + y ^ {2} \\leqslant z} [ 3 (x ^ {2} + y ^ {2}) + 7 ] d v = - \\int_ {0} ^ {1} d z \\int_ {0} ^ {2 \\pi} d \\theta \\int_ {0} ^ {\\sqrt {z}} (3 r ^ {3} + 7 r) d r \\\\ = - 2 \\pi \\int_ {0} ^ {1} \\left(\\frac {3}{4} z ^ {2} + \\frac {7}{2} z\\right) d z = - 2 \\pi \\left(\\frac {1}{4} + \\frac {7}{4}\\right) = - 4 \\pi , \\\\ \\end{array}\n$$\n\n由于 $\\iint_{\\Sigma_0}(x - 1)^3\\mathrm{d}y\\mathrm{d}z + (y - 1)^3\\mathrm{d}z\\mathrm{d}x + (z - 1)\\mathrm{d}x\\mathrm{d}y = \\iint_{\\Sigma_0}(z - 1)\\mathrm{d}x\\mathrm{d}y = 0,$\n\n故 $I = \\iint_{\\Sigma}(x - 1)^{3}\\mathrm{d}y\\mathrm{d}z + (y - 1)^{3}\\mathrm{d}z\\mathrm{d}x + (z - 1)\\mathrm{d}x\\mathrm{d}y = -4\\pi .$\n\n方法二 由 $z = x^2 + y^2$ 得 $\\frac{\\partial z}{\\partial x} = 2x, \\frac{\\partial z}{\\partial y} = 2y$ ，曲面的法向量为 $\\pmb{n} = (-2x, -2y, 1)$ ，\n\n$$\n\\cos \\alpha = - \\frac {2 x}{\\sqrt {1 + 4 x ^ {2} + 4 y ^ {2}}}, \\cos \\beta = - \\frac {2 y}{\\sqrt {1 + 4 x ^ {2} + 4 y ^ {2}}}, \\cos \\gamma = - \\frac {1}{\\sqrt {1 + 4 x ^ {2} + 4 y ^ {2}}},\n$$\n\n$$\n\\mathrm {d} y \\mathrm {d} z = \\cos \\alpha \\mathrm {d} S = \\frac {\\cos \\alpha}{\\cos \\gamma} \\cdot \\cos \\gamma \\mathrm {d} S = - 2 x \\mathrm {d} x \\mathrm {d} y,\n$$\n\n$$\n\\mathrm {d} z \\mathrm {d} x = \\cos \\beta \\mathrm {d} S = \\frac {\\cos \\beta}{\\cos \\gamma} \\cdot \\cos \\gamma \\mathrm {d} S = - 2 y \\mathrm {d} x \\mathrm {d} y,\n$$\n\n令 $D = \\{(x,y)\\mid x^2 +y^2\\leqslant 1\\}$ ，则\n\n$$\n\\begin{array}{l} I = \\iint_ {\\Sigma} \\left[ (x - 1) ^ {3} (- 2 x) + (y - 1) ^ {3} (- 2 y) + (z - 1) \\right] d x d y \\\\ = \\iint_ {D} \\left[ (x - 1) ^ {3} (- 2 x) + (y - 1) ^ {3} (- 2 y) + (x ^ {2} + y ^ {2} - 1) \\right] d x d y \\\\ = \\iint_ {D} (- 2 x ^ {4} - 2 y ^ {4} - 5 x ^ {2} - 5 y ^ {2} - 1) d x d y \\\\ = - \\int_ {0} ^ {2 \\pi} d \\theta \\int_ {0} ^ {1} (2 r ^ {5} \\cos^ {4} \\theta + 2 r ^ {5} \\sin^ {4} \\theta + 5 r ^ {3} + r) d r \\\\ = - \\int_ {0} ^ {2 \\pi} \\left(\\frac {1}{3} \\cos^ {4} \\theta + \\frac {1}{3} \\sin^ {4} \\theta + \\frac {5}{4} + \\frac {1}{2}\\right) d \\theta \\\\ = - \\frac {8}{3} I _ {4} - \\frac {5 \\pi}{2} - \\pi = - 4 \\pi . \\\\ \\end{array}\n$$",
    "steps": [
     "补平面 $\\Sigma_1: z=1\\ (x^2+y^2\\le1)$，取下侧，与 $\\Sigma$ 围成 $\\Omega$，$\\Sigma+\\Sigma_1$ 为 $\\Omega$ 边界的内侧。",
     "散度 $=3(x-1)^2+3(y-1)^2+1$。由高斯公式 $\\oiint_{\\Sigma+\\Sigma_1}=-\\iiint_\\Omega[3(x-1)^2+3(y-1)^2+1]dV$。",
     "用柱坐标并利用对称性（奇次项积分为 0）：$\\iiint_\\Omega[3(x^2+y^2)+7]dV=\\int_0^{2\\pi}d\\theta\\int_0^1(3r^2+7)(1-r^2)r\\,dr=2\\pi\\cdot2=4\\pi$，故 $\\oiint=-4\\pi$。",
     "在 $\\Sigma_1$ 上 $z-1=0$ 且 $dy\\,dz=dz\\,dx=0$，$\\iint_{\\Sigma_1}=0$。所以 $I=-4\\pi$。"
    ],
    "keyPoints": [
     "第二类曲面积分"
    ],
    "difficulty": "困难",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·常数项级数敛散性的判定",
    "type": "analysis",
    "question": "设数列 $\\{a_{n}\\},\\{b_{n}\\}$ 满足 $0 < a_{n} < \\frac{\\pi}{2}, 0 < b_{n} < \\frac{\\pi}{2}, \\cos a_{n} - a_{n} = \\cos b_{n}$ , 且级数 $\\sum_{n=1}^{\\infty} b_{n}$ 收敛.\n\n(I) 证明 $\\lim_{n \\to \\infty} a_n = 0$ ;  \n（Ⅱ）证明级数 $\\sum_{n = 1}^{\\infty}\\frac{a_n}{b_n}$ 收敛.",
    "correctAnswer": "(I)(II) 证明见解析",
    "explanation": "【证明】（I）由 $\\cos a_{n} - a_{n} = \\cos b_{n}$ 得 $a_{n} = \\cos a_{n} - \\cos b_{n}$\n\n因为 $a_{n} > 0$ ，所以 $a_{n} = \\cos a_{n} - \\cos b_{n} > 0$ ，故 $0 < a_{n} < b_{n}$\n\n又因为 $\\sum_{n = 1}^{\\infty}b_n$ 收敛，所以 $\\sum_{n = 1}^{\\infty}a_{n}$ 收敛，故 $\\lim_{n\\to \\infty}a_n = 0.$\n\n（Ⅱ）方法一 由 $a_{n} = \\cos a_{n} - \\cos b_{n}$ 得\n\n$$\n\\frac {a _ {n}}{b _ {n}} = \\frac {\\cos a _ {n} - \\cos b _ {n}}{b _ {n}} = - \\frac {2 \\sin \\left(\\frac {a _ {n} + b _ {n}}{2}\\right) \\sin \\left(\\frac {a _ {n} - b _ {n}}{2}\\right)}{b _ {n}} \\sim \\frac {b _ {n} ^ {2} - a _ {n} ^ {2}}{2 b _ {n}},\n$$\n\n因为 $0 \\leqslant \\frac{b_n^2 - a_n^2}{2b_n} \\leqslant \\frac{b_n}{2}$ 且 $\\sum_{n=1}^{\\infty} b_n$ 收敛，所以 $\\sum_{n=1}^{\\infty} \\frac{b_n^2 - a_n^2}{2b_n}$ 收敛，\n\n由正项级数比较审敛法得 $\\sum_{n = 1}^{\\infty}\\frac{a_n}{b_n}$ 收敛.\n\n方法二 由 $\\lim_{n\\to \\infty}\\frac{\\frac{a_n}{b_n}}{b_n} = \\lim_{n\\to \\infty}\\frac{a_n}{b_n^2} = \\lim_{n\\to \\infty}\\frac{1 - \\cos b_n}{b_n^2}\\cdot \\frac{a_n}{1 - \\cos b_n}$\n\n$$\n= \\frac {1}{2} \\lim  _ {n \\rightarrow \\infty} \\frac {a _ {n}}{1 - \\cos b _ {n}} = \\frac {1}{2} \\lim  _ {n \\rightarrow \\infty} \\frac {a _ {n}}{a _ {n} + 1 - \\cos a _ {n}} = \\frac {1}{2},\n$$\n\n且级数 $\\sum_{n=1}^{\\infty} b_n$ 收敛，根据正项级数比较审敛法得级数 $\\sum_{n=1}^{\\infty} \\frac{a_n}{b_n}$ 收敛.",
    "steps": [
     "(I) $0<a_n=\\cos a_n-\\cos b_n$，$\\cos$ 在 $(0,\\frac\\pi2)$ 递减，故 $0<a_n<b_n$。",
     "$\\sum b_n$ 收敛 $\\Rightarrow b_n\\to0$，由夹逼 $a_n\\to0$。",
     "(II) $\\frac{a_n}{b_n}=\\frac{\\cos a_n-\\cos b_n}{b_n}=\\frac{2\\sin\\frac{b_n+a_n}{2}\\sin\\frac{b_n-a_n}{2}}{b_n}\\le\\frac{2\\cdot\\frac{b_n+a_n}{2}\\cdot\\frac{b_n-a_n}{2}}{b_n}<\\frac{b_n^2}{2b_n}=\\frac{b_n}{2}$。",
     "由比较判别法，$\\sum\\frac{a_n}{b_n}$ 收敛。"
    ],
    "keyPoints": [
     "常数项级数敛散性的判定"
    ],
    "difficulty": "困难",
    "tags": [
     "2014真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2014-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组",
    "type": "analysis",
    "question": "设 $\\mathbf{A} = \\begin{pmatrix} 1 & -2 & 3 & -4 \\\\ 0 & 1 & -1 & 1 \\\\ 1 & 2 & 0 & -3 \\end{pmatrix}, \\mathbf{E}$ 为3阶单位矩阵.\n\n(I) 求方程组 $Ax = 0$ 的一个基础解系；  \n(II) 求满足 $AB = E$ 的所有矩阵 $\\mathbf{B}$ .",
    "correctAnswer": "(I) 基础解系 $\\xi=(-1,2,3,1)^{\\mathrm T}$；(II) $B=\\begin{pmatrix}2-k_1&6-k_2&-1-k_3\\\\-1+2k_1&-3+2k_2&1+2k_3\\\\-1+3k_1&-4+3k_2&1+3k_3\\\\k_1&k_2&k_3\\end{pmatrix}$（$k_i$ 任意）",
    "explanation": "$(\\mathrm{I})\\mathbf{A} = \\begin{pmatrix} 1 & -2 & 3 & -4 \\\\ 0 & 1 & -1 & 1 \\\\ 1 & 2 & 0 & -3 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & -2 & 3 & -4 \\\\ 0 & 1 & -1 & 1 \\\\ 0 & 4 & -3 & 1 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & -2 & 3 & -4 \\\\ 0 & 1 & -1 & 1 \\\\ 0 & 0 & 1 & -3 \\end{pmatrix}$\n\n$$\n\\rightarrow \\left(\\begin{array}{c c c c}1&- 2&0&5\\\\0&1&0&- 2\\\\0&0&1&- 3\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c}1&0&0&1\\\\0&1&0&- 2\\\\0&0&1&- 3\\end{array}\\right),\n$$\n\n则方程组 $\\mathbf{A}\\mathbf{X} = \\mathbf{0}$ 的一个基础解系为 $\\xi = (-1,2,3,1)^{\\mathrm{T}}$\n\n（Ⅱ）方法一\n\n由 $(\\mathbf{A}:\\mathbf{E}) = \\begin{pmatrix} 1 & -2 & 3 & -4 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & 1 & 0 & 1 & 0 \\\\ 1 & 2 & 0 & -3 & 0 & 0 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & -2 & 3 & -4 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & 1 & 0 & 1 & 0 \\\\ 0 & 4 & -3 & 1 & -1 & 0 & 1 \\end{pmatrix}$\n\n$$\n\\begin{array}{l} \\rightarrow \\left(\\begin{array}{c c c c c c c}1&- 2&3&- 4&1&0&0\\\\0&1&- 1&1&0&1&0\\\\0&0&1&- 3&- 1&- 4&1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c c c c}1&- 2&0&5&4&1 2&- 3\\\\0&1&0&- 2&- 1&- 3&1\\\\0&0&1&- 3&- 1&- 4&1\\end{array}\\right) \\\\ \\rightarrow \\left(\\begin{array}{c c c c c c c}1&0&0&1&2&6&- 1\\\\0&1&0&- 2&- 1&- 3&1\\\\0&0&1&- 3&- 1&- 4&1\\end{array}\\right), \\\\ \\end{array}\n$$\n\n得 $\\pmb{B} = \\begin{bmatrix} 2 - k_1 & 6 - k_2 & -k_3 - 1 \\\\ 2k_1 - 1 & 2k_2 - 3 & 2k_3 + 1 \\\\ 3k_1 - 1 & 3k_2 - 4 & 3k_3 + 1 \\\\ k_1 & k_2 & k_3 \\end{bmatrix} (k_1, k_2, k_3$ 为任意常数）.\n\n方法二 令 $\\pmb{B} = (\\pmb{X}_1, \\pmb{X}_2, \\pmb{X}_3)$ ， $\\pmb{E} = (e_1, e_2, e_3)$\n\n则 $\\mathbf{AB} = \\mathbf{E}$ 等价于 $\\mathbf{AX}_1 = \\mathbf{e}_1$ ， $\\mathbf{AX}_2 = \\mathbf{e}_2$ ， $\\mathbf{AX}_3 = \\mathbf{e}_3$\n\n方程组 $\\mathbf{A}\\mathbf{X}_1 = \\mathbf{e}_1$ 的通解为\n\n$$\n\\pmb {X} _ {1} = k _ {1} \\left[ \\begin{array}{c} {- 1} \\\\ {2} \\\\ {3} \\\\ {1} \\end{array} \\right] + \\left[ \\begin{array}{c} {2} \\\\ {- 1} \\\\ {- 1} \\\\ {0} \\end{array} \\right] = \\left[ \\begin{array}{c} {- k _ {1} + 2} \\\\ {2 k _ {1} - 1} \\\\ {3 k _ {1} - 1} \\\\ {k _ {1}} \\end{array} \\right] (k _ {1} \\text {为 任 意 常 数}),\n$$\n\n方程组 $\\mathbf{A}\\mathbf{X}_2 = \\mathbf{e}_2$ 的通解为\n\n$$\n\\pmb {X} _ {2} = k _ {2} \\left[ \\begin{array}{c} {- 1} \\\\ {2} \\\\ {3} \\\\ {1} \\end{array} \\right] + \\left[ \\begin{array}{c} {6} \\\\ {- 3} \\\\ {- 4} \\\\ {0} \\end{array} \\right] = \\left[ \\begin{array}{c} {- k _ {2} + 6} \\\\ {2 k _ {2} - 3} \\\\ {3 k _ {2} - 4} \\\\ {k _ {2}} \\end{array} \\right] (k _ {2} \\text {为 任 意 常 数}),\n$$\n\n方程组 $\\mathbf{A}\\mathbf{X}_3 = \\mathbf{e}_3$ 的通解为\n\n$$\n\\pmb {X} _ {3} = k _ {3} \\left[ \\begin{array}{c} {- 1} \\\\ {2} \\\\ {3} \\\\ {1} \\end{array} \\right] + \\left[ \\begin{array}{c} {- 1} \\\\ {1} \\\\ {1} \\\\ {0} \\end{array} \\right] = \\left[ \\begin{array}{c} {- k _ {3} - 1} \\\\ {2 k _ {3} + 1} \\\\ {3 k _ {3} + 1} \\\\ {k _ {3}} \\end{array} \\right] (k _ {3} \\text {为 任 意 常 数}),\n$$\n\n故 $\\pmb{B} = \\begin{bmatrix} -k_{1} + 2 & -k_{2} + 6 & -k_{3} - 1\\\\ 2k_{1} - 1 & 2k_{2} - 3 & 2k_{3} + 1\\\\ 3k_{1} - 1 & 3k_{2} - 4 & 3k_{3} + 1\\\\ k_{1} & k_{2} & k_{3} \\end{bmatrix} (k_{1},k_{2},k_{3}$ 为任意常数）.\n\n方法三\n\n令 $\\mathbf{B} = \\begin{bmatrix} x_{1} & x_{2} & x_{3}\\\\ x_{4} & x_{5} & x_{6}\\\\ x_{7} & x_{8} & x_{9}\\\\ x_{10} & x_{11} & x_{12} \\end{bmatrix}$ ，由 $\\mathbf{AB} = \\mathbf{E}$ 得 $x_{1} - x_{4} + 3x_{7} - 4x_{10} = 1,$ $x_{2} - 2x_{5} + 3x_{8} - 4x_{11} = 0,$ $x_{3} - 2x_{6} + 3x_{9} - 4x_{12} = 0,$ $x_{4} - x_{7} + x_{10} = 0,$ $x_{5} - x_{8} + x_{11} = 1,$ $x_{6} - x_{9} + x_{12} = 0,$ $x_{1} + 2x_{4} - 3x_{10} = 0,$ $x_{2} + 2x_{5} - 3x_{11} = 0,$ $x_{3} + 2x_{6} - 3x_{12} = 1,$\n\n解得 $\\begin{bmatrix} x_{1}\\\\ x_{4}\\\\ x_{7}\\\\ x_{10} \\end{bmatrix} = k_{1}\\begin{bmatrix} -1\\\\ 2\\\\ 3\\\\ 1 \\end{bmatrix} + \\begin{bmatrix} 2\\\\ -1\\\\ -1\\\\ 0 \\end{bmatrix} = \\begin{bmatrix} -k_{1} + 2\\\\ 2k_{1} - 1\\\\ 3k_{1} - 1\\\\ k_{1} \\end{bmatrix},$\n\n$$\n\\left[ \\begin{array}{l} x _ {2} \\\\ x _ {5} \\\\ x _ {8} \\\\ x _ {1 1} \\end{array} \\right] = k _ {2} \\left[ \\begin{array}{c} - 1 \\\\ 2 \\\\ 3 \\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{l} 6 \\\\ - 3 \\\\ - 4 \\\\ 0 \\end{array} \\right] = \\left[ \\begin{array}{l} - k _ {2} + 6 \\\\ 2 k _ {2} - 3 \\\\ 3 k _ {2} - 4 \\\\ k _ {2} \\end{array} \\right],\n$$\n\n$$\n\\left[ \\begin{array}{l} x _ {3} \\\\ x _ {6} \\\\ x _ {9} \\\\ x _ {1 2} \\end{array} \\right] = k _ {3} \\left[ \\begin{array}{c} - 1 \\\\ 2 \\\\ 3 \\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{c} - 1 \\\\ 1 \\\\ 1 \\\\ 0 \\end{array} \\right] = \\left[ \\begin{array}{l} - k _ {3} - 1 \\\\ 2 k _ {3} + 1 \\\\ 3 k _ {3} + 1 \\\\ k _ {3} \\end{array} \\right],\n$$\n\n故 $\\pmb{B} = \\left[ \\begin{array}{ccc} - k_{1} + 2 & -k_{2} + 6 & -k_{3} - 1\\\\ 2k_{1} - 1 & 2k_{2} - 3 & 2k_{3} + 1\\\\ 3k_{1} - 1 & 3k_{2} - 4 & 3k_{3} + 1\\\\ k_{1} & k_{2} & k_{3} \\end{array} \\right](k_{1},k_{2},k_{3}$ 为任意常数）.",
    "steps": [
     "对 $(A\\mid E)$ 作初等行变换化为 $\\left(\\begin{array}{cccc|ccc}1&0&0&1&2&6&-1\\\\0&1&0&-2&-1&-3&1\\\\0&0&1&-3&-1&-4&1\\end{array}\\right)$。",
     "(I) $Ax=0$ 的基础解系为 $\\xi=(-1,2,3,1)^{\\mathrm T}$。",
     "(II) $AB=E$ 等价于 $Ax=e_j\\ (j=1,2,3)$，特解分别为 $(2,-1,-1,0)^{\\mathrm T},(6,-3,-4,0)^{\\mathrm T},(-1,1,1,0)^{\\mathrm T}$。",
     "故 $B$ 的第 $j$ 列为特解 $+k_j\\xi$，即答案中的矩阵（sympy 验证 $AB=E$）。"
    ],
    "keyPoints": [
     "线性方程组"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2014-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的相似与相似对角化",
    "type": "analysis",
    "question": "证明 $n$ 阶矩阵 $\\left( \\begin{array}{cccc}1 & 1 & \\dots & 1\\\\ 1 & 1 & \\dots & 1\\\\ \\vdots & \\vdots & & \\vdots \\\\ 1 & 1 & \\dots & 1 \\end{array} \\right)$ 与 $\\left( \\begin{array}{cccc}0 & \\dots & 0 & 1\\\\ 0 & \\dots & 0 & 2\\\\ \\vdots & & \\vdots & \\vdots \\\\ 0 & \\dots & 0 & n \\end{array} \\right)$ 相似.",
    "correctAnswer": "证明见解析（两矩阵特征值均为 $n,0,\\dots,0$ 且都可对角化）",
    "explanation": "【证明】\n\n令 $\\mathbf{A} = \\begin{bmatrix} 1 & 1 & \\dots & 1\\\\ 1 & 1 & \\dots & 1\\\\ \\vdots & \\vdots & & \\vdots \\\\ 1 & 1 & \\dots & 1 \\end{bmatrix}$ ， $\\pmb {B} = \\left[ \\begin{array}{cccc}0 & \\dots & 0 & 1\\\\ 0 & \\dots & 0 & 2\\\\ \\vdots & & \\vdots & \\vdots \\\\ 0 & \\dots & 0 & n \\end{array} \\right]$\n\n由 $|\\lambda E - A| = 0$ 得 $\\mathbf{A}$ 的特征值为 $\\lambda_{1} = \\dots = \\lambda_{n - 1} = 0, \\lambda_{n} = n$\n\n由 $|\\lambda \\pmb {E} - \\pmb {B}| = 0$ 得 $\\pmb{B}$ 的特征值为 $\\lambda_1 = \\dots = \\lambda_{n - 1} = 0,\\lambda_n = n$\n\n因为 $A^{\\mathrm{T}} = A$ ，所以 $\\mathbf{A}$ 可对角化；\n\n因为 $r(0\\pmb {E} - \\pmb {B}) = r(\\pmb {B}) = 1$ ，所以 $\\pmb{B}$ 可对角化，\n\n因为 $\\mathbf{A},\\mathbf{B}$ 特征值相同且都可对角化，所以 $A\\sim B$",
    "steps": [
     "设 $A$ 为全 1 矩阵，$B$ 为最后一列为 $(1,2,\\dots,n)^{\\mathrm T}$、其余为 0 的矩阵。",
     "$A$ 实对称，$r(A)=1$，$\\operatorname{tr}A=n$，特征值为 $n,0,\\dots,0$，可对角化为 $\\operatorname{diag}(n,0,\\dots,0)$。",
     "$|\\lambda E-B|=\\lambda^{n-1}(\\lambda-n)$，特征值也为 $n,0,\\dots,0$；$r(0E-B)=r(B)=1$，0 的几何重数为 $n-1$，故 $B$ 也可对角化为 $\\operatorname{diag}(n,0,\\dots,0)$。",
     "两者相似于同一对角阵，由传递性 $A\\sim B$。"
    ],
    "keyPoints": [
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "困难",
    "tags": [
     "2014真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2014-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量及其分布·边缘分布和条件分布",
    "type": "analysis",
    "question": "设随机变量 $X$ 的概率分布为 $P\\{X = 1\\} = P\\{X = 2\\} = \\frac{1}{2}$ . 在给定 $X = i$ 的条件下, 随机变量 $Y$ 服从均匀分布 $U(0,i) (i = 1,2)$ .\n\n(I)求 $Y$ 的分布函数 $F_{Y}(y)$   \n(II) 求 $E(Y)$ .",
    "correctAnswer": "(I) $F_Y(y)=\\begin{cases}0,&y<0\\\\ \\frac34y,&0\\le y<1\\\\ \\frac12+\\frac14y,&1\\le y<2\\\\ 1,&y\\ge2\\end{cases}$；(II) $E(Y)=\\frac34$",
    "explanation": "（I) $F_{Y}(y) = P\\{Y\\leqslant y\\}$\n\n$$\n= P \\{X = 1 \\} P \\{Y \\leqslant y \\mid X = 1 \\} + P \\{X = 2 \\} P \\{Y \\leqslant y \\mid X = 2 \\}\n$$\n\n$$\n= \\frac {1}{2} P \\{Y \\leqslant y \\mid X = 1 \\} + \\frac {1}{2} P \\{Y \\leqslant y \\mid X = 2 \\},\n$$\n\n当 $y < 0$ 时， $F_{Y}(y) = 0$\n\n当 $0 \\leqslant y < 1$ 时， $F_{Y}(y) = \\frac{1}{2} \\cdot \\frac{y}{1} + \\frac{1}{2} \\cdot \\frac{y}{2} = \\frac{3y}{4}$\n\n当 $1 \\leqslant y < 2$ 时， $F_{Y}(y) = \\frac{1}{2} + \\frac{1}{2} \\cdot \\frac{y}{2} = \\frac{y}{4} + \\frac{1}{2}$\n\n当 $y \\geqslant 2$ 时， $F_{Y}(y) = 1$\n\n故 $Y$ 的分布函数为 $F_{Y}(y) = \\left\\{ \\begin{array}{ll}0, & y <   0,\\\\ \\frac{3y}{4}, & 0\\leqslant y <   1,\\\\ \\frac{y}{4} +\\frac{1}{2}, & 1\\leqslant y <   2,\\\\ 1, & y\\geqslant 2. \\end{array} \\right.$\n\n$\\left(\\mathrm{II}\\right)f_{Y}(y) = \\begin{cases} \\frac{3}{4}, & 0 < y < 1, \\\\ \\frac{1}{4}, & 1 < y < 2, \\\\ 0, & \\text{其他}. \\end{cases}$\n\n$$\nE (Y) = \\int_ {0} ^ {1} \\frac {3 x}{4} \\mathrm {d} x + \\int_ {1} ^ {2} \\frac {x}{4} \\mathrm {d} x = \\frac {3}{8} + \\frac {3}{8} = \\frac {3}{4}.\n$$",
    "steps": [
     "由全概率公式 $F_Y(y)=\\frac12P\\{Y\\le y\\mid X=1\\}+\\frac12P\\{Y\\le y\\mid X=2\\}$。",
     "$0\\le y<1$：$F_Y=\\frac12y+\\frac12\\cdot\\frac y2=\\frac34y$；$1\\le y<2$：$F_Y=\\frac12+\\frac12\\cdot\\frac y2=\\frac12+\\frac y4$；$y<0$ 为 0，$y\\ge2$ 为 1。",
     "$E(Y)=\\frac12E(Y\\mid X=1)+\\frac12E(Y\\mid X=2)=\\frac12\\cdot\\frac12+\\frac12\\cdot1=\\frac34$。"
    ],
    "keyPoints": [
     "边缘分布和条件分布",
     "数学期望与方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2014-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·矩估计和最大似然估计",
    "type": "analysis",
    "question": "设总体 $X$ 的分布函数为 $F(x;\\theta)=\\begin{cases}1-\\mathrm{e}^{-\\frac{x^2}{\\theta}}, & x\\geqslant 0,\\\\ 0, & x<0,\\end{cases}$ 其中 $\\theta$ 是未知参数且大于零. $X_{1},X_{2},\\dots ,X_{n}$ 为来自总体 $X$ 的简单随机样本.\n\n(I) 求 $E(X)$ 与 $E(X^2)$；\n(II) 求 $\\theta$ 的最大似然估计量 $\\widehat{\\theta}_n$；\n(III) 是否存在实数 $a$，使得对任何 $\\varepsilon>0$，都有 $\\lim_{n\\to\\infty}P\\left\\{\\left|\\widehat{\\theta}_{n}-a\\right|\\geqslant\\varepsilon\\right\\}=0$？",
    "correctAnswer": "(I) $E(X)=\\frac{\\sqrt{\\pi\\theta}}{2},\\ E(X^2)=\\theta$；(II) $\\hat\\theta_n=\\frac1n\\sum_{i=1}^nX_i^2$；(III) 存在，$a=\\theta$",
    "explanation": "（I）总体 $X$ 的密度函数为 $f(x; \\theta) = \\begin{cases} \\frac{2x}{\\theta} \\mathrm{e}^{-\\frac{x^2}{\\theta}}, & x > 0, \\\\ 0, & x \\leqslant 0. \\end{cases}$\n\n$$\n\\begin{array}{l} E (X) = \\int_ {- \\infty} ^ {+ \\infty} x f (x) d x = 2 \\int_ {0} ^ {+ \\infty} \\frac {x ^ {2}}{\\theta} e ^ {- \\frac {x ^ {2}}{\\theta}} d x \\stackrel {\\frac {x ^ {2}}{\\theta} = t} {=} 2 \\int_ {0} ^ {+ \\infty} t e ^ {- t} \\cdot \\frac {\\sqrt {\\theta}}{2 \\sqrt {t}} d t \\\\ = \\sqrt {\\theta} \\int_ {0} ^ {+ \\infty} \\sqrt {t} e ^ {- t} d t = \\sqrt {\\theta} \\Gamma \\left(\\frac {1}{2} + 1\\right) = \\frac {\\sqrt {\\pi \\theta}}{2}. \\\\ E \\left(X ^ {2}\\right) = \\int_ {- \\infty} ^ {+ \\infty} x ^ {2} f (x) d x = 2 \\int_ {0} ^ {+ \\infty} \\frac {x ^ {3}}{\\theta} e ^ {- \\frac {x ^ {2}}{\\theta}} d x = \\theta \\int_ {0} ^ {+ \\infty} \\frac {x ^ {2}}{\\theta} e ^ {- \\frac {x ^ {2}}{\\theta}} d \\left(\\frac {x ^ {2}}{\\theta}\\right) = \\theta \\Gamma (2) = \\theta . \\\\ \\end{array}\n$$\n\n（Ⅱ）设 $x_{1}, x_{2}, \\dots, x_{n}$ 为样本 $X_{1}, X_{2}, \\dots, X_{n}$ 的观察值，似然函数为\n\n$$\nL (\\theta) = f (x _ {1}; \\theta) f (x _ {2}; \\theta) \\dots f (x _ {n}; \\theta) = \\left\\{ \\begin{array}{l l} \\frac {2 ^ {n} x _ {1} x _ {2} \\cdots x _ {n}}{\\theta^ {n}} \\mathrm {e} ^ {- \\frac {x _ {1} ^ {2} + x _ {2} ^ {2} + \\cdots + x _ {n} ^ {2}}{\\theta}}, & x _ {1}, x _ {2}, \\dots , x _ {n} > 0, \\\\ 0, & \\text {其 他}. \\end{array} \\right.\n$$\n\n当 $x_{1}, x_{2}, \\dots, x_{n} > 0$ 时，\n\n$$\n\\ln L (\\theta) = n \\ln 2 + \\sum_ {i = 1} ^ {n} \\ln x _ {i} - n \\ln \\theta - \\frac {x _ {1} ^ {2} + x _ {2} ^ {2} + \\cdots + x _ {n} ^ {2}}{\\theta},\n$$\n\n由 $\\frac{\\mathrm{d}}{\\mathrm{d}\\theta}\\ln L(\\theta) = -\\frac{n}{\\theta} +\\frac{x_1^2 + x_2^2 + \\cdots + x_n^2}{\\theta^2} = 0$ 得 $\\theta$ 的最大似然估计值为 $\\hat{\\theta}_n = \\frac{1}{n}\\sum_{i = 1}^{n}x_i^2$ 故 $\\theta$ 的最大似然估计量为 $\\hat{\\theta} = \\frac{1}{n}\\sum_{i = 1}^{n}X_{i}^{2}$\n\n（Ⅲ）因为 $\\{X_n^2\\}$ 是独立同分布的随机变量序列，且 $E(X_{n}^{2}) = E(X^{2}) = \\theta$ 所以根据辛钦大数定律， $\\hat{\\theta} = \\frac{1}{n}\\sum_{i = 1}^{n}X_{i}^{2}$ 依概率收敛于 $E(X^{2}) = \\theta$ 故存在 $a = \\theta$ ，使得对任意的 $\\varepsilon >0$ ，有 $\\lim_{n\\to \\infty}P\\{\\mid \\hat{\\theta} -a\\mid \\geqslant \\varepsilon \\} = 0.$",
    "steps": [
     "密度 $f(x)=\\frac{2x}{\\theta}\\mathrm e^{-x^2/\\theta}\\ (x\\ge0)$。$E(X)=\\int_0^{+\\infty}\\frac{2x^2}{\\theta}\\mathrm e^{-x^2/\\theta}dx=\\frac{\\sqrt{\\pi\\theta}}{2}$，$E(X^2)=\\int_0^{+\\infty}\\frac{2x^3}{\\theta}\\mathrm e^{-x^2/\\theta}dx=\\theta$（sympy 验算）。",
     "$\\ln L=n\\ln2+\\sum\\ln x_i-n\\ln\\theta-\\frac1\\theta\\sum x_i^2$，$\\frac{d\\ln L}{d\\theta}=-\\frac n\\theta+\\frac{1}{\\theta^2}\\sum x_i^2=0$，得 $\\hat\\theta_n=\\frac1n\\sum X_i^2$。",
     "$X_i^2$ 独立同分布且 $E(X_i^2)=\\theta$，由辛钦大数定律 $\\hat\\theta_n\\xrightarrow{P}\\theta$。",
     "故取 $a=\\theta$，对任意 $\\varepsilon>0$ 有 $\\lim_{n\\to\\infty}P\\{|\\hat\\theta_n-a|\\ge\\varepsilon\\}=0$。"
    ],
    "keyPoints": [
     "矩估计和最大似然估计",
     "大数定律和中心极限定理"
    ],
    "difficulty": "困难",
    "tags": [
     "2014真题",
     "数一",
     "概率论与数理统计"
    ],
    "answerNote": "TsekaLuk 题面 (III) 漏掉“$-a$”，按 lx-ruc 原卷截图与 csgraduates 改为 $|\\widehat\\theta_n-a|$。"
   }
  ]
 },
 {
  "id": "paper-math1-2013",
  "year": 2013,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2013 全国统考",
  "title": "2013 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2013 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2013年考研数学(一)真题.md（题面 Markdown）",
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/solutions/2013年解析/2013年解析.md（解析，旧数据即由此转换）",
   "https://csgraduates.com/study_methods/math/math1/2013/（逐题题面、答案与知识点标签）",
   "https://github.com/lx-ruc/kaoyanshuxue（kaoyan_math_images/数学一/2013/Qxx_*.png 原卷逐题截图与 answers/Qxx_*_answer.png 答案截图；kaoyan_math_images/数学一/answers.json 选择题答案）"
  ],
  "questions": [
   {
    "id": "m1-2013-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数、极限、连续·无穷小量的比较",
    "type": "choice",
    "question": "已知极限 $\\lim_{x\\to 0}\\frac{x - \\arctan{x}}{x^k} = c$ ，其中 $k,c$ 为常数，且 $c\\neq 0$ ，则（　）",
    "options": [
     "A. $k = 2, c = -\\frac{1}{2}$",
     "B. $k = 2, c = \\frac{1}{2}$",
     "C. $k = 3, c = -\\frac{1}{3}$",
     "D. $k = 3, c = \\frac{1}{3}$"
    ],
    "correctAnswer": "D",
    "explanation": "方法一 由洛必达法则，得\n\n$$\n\\lim  _ {x \\rightarrow 0} \\frac {x - \\arctan x}{x ^ {k}} = \\lim  _ {x \\rightarrow 0} \\frac {1 - \\frac {1}{1 + x ^ {2}}}{k x ^ {k - 1}} = \\lim  _ {x \\rightarrow 0} \\frac {x ^ {2}}{k (1 + x ^ {2}) x ^ {k - 1}} = \\frac {1}{k} \\lim  _ {x \\rightarrow 0} \\frac {x ^ {2}}{x ^ {k - 1}},\n$$\n\n于是 $k - 1 = 2$ ，即 $k = 3$ ，且 $\\lim_{x\\to 0}\\frac{x - \\arctan x}{x^k} = \\frac{1}{3}$ ，应选(D).\n\n方法二 由 $\\arctan x = x - \\frac{x^3}{3} + o(x^3)$ 得 $x - \\arctan x \\sim \\frac{x^3}{3}$ ,\n\n于是 $k = 3$ ，且 $\\lim_{x\\to 0}\\frac{x - \\arctan x}{x^k} = \\lim_{x\\to 0}\\frac{x - \\arctan x}{x^3} = \\frac{1}{3}$ ，应选(D).",
    "keyPoints": [
     "无穷小量的比较",
     "确定极限中的参数"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数微分学的几何应用",
    "type": "choice",
    "question": "曲面 $x^{2} + \\cos (xy) + yz + x = 0$ 在点 $(0,1,-1)$ 处的切平面方程为( )",
    "options": [
     "A. $x - y + z = -2$",
     "B. $x + y + z = 0$",
     "C. $x - 2y + z = -3$",
     "D. $x - y - z = 0$"
    ],
    "correctAnswer": "A",
    "explanation": "令 $F(x,y,z) = x^{2} + \\cos (xy) + yz + x$\n\n则 $n = (F_x', F_y', F_z') = (2x - y\\sin(xy) + 1, -x\\sin(xy) + z, y)$ ,\n\n曲面 $x^{2} + \\cos (xy) + yz + x = 0$ 在点(0,1，-1）处的法向量为 $\\pmb {n} = (1, - 1,1)$\n\n切平面方程为 $\\pi : (x - 0) - (y - 1) + (z + 1) = 0$ ，即 $\\pi : x - y + z = -2$ ，应选(A).",
    "keyPoints": [
     "多元函数微分学的几何应用"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·傅里叶级数",
    "type": "choice",
    "question": "设 $f(x) = \\left|x - \\frac{1}{2}\\right|, b_n = 2\\int_0^1 f(x)\\sin n\\pi x\\mathrm{d}x (n = 1,2,\\dots)$ . 令 $S(x) = \\sum_{n=1}^{\\infty} b_n \\sin n\\pi x$ ，则 $S\\left(-\\frac{9}{4}\\right) =$ （）",
    "options": [
     "A. $\\frac{3}{4}$",
     "B. $\\frac{1}{4}$",
     "C. $-\\frac{1}{4}$",
     "D. $-\\frac{3}{4}$"
    ],
    "correctAnswer": "C",
    "explanation": "将函数 $f(x)$ 进行奇延拓，再进行周期延拓，函数 $f(x)$ 的正弦级数为 $\\sum_{n=1}^{\\infty} b_n \\sin n\\pi x$ 。 $S(x)$ 为正弦级数的和函数，显然 $S(x)$ 是以2为周期的函数。\n\n于是 $S\\left(-\\frac{9}{4}\\right) = S\\left(-\\frac{1}{4}\\right) = -S\\left(\\frac{1}{4}\\right)$ .\n\n因为 $x = \\frac{1}{4}$ 为 $f(x)$ 的连续点，所以 $S\\left(-\\frac{9}{4}\\right) = S\\left(-\\frac{1}{4}\\right) = -S\\left(\\frac{1}{4}\\right) = -f\\left(\\frac{1}{4}\\right) = -\\frac{1}{4}$ ，应选(C).",
    "keyPoints": [
     "傅里叶级数"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "choice",
    "question": "设 $L_{1}: x^{2} + y^{2} = 1, L_{2}: x^{2} + y^{2} = 2, L_{3}: x^{2} + 2y^{2} = 2, L_{4}: 2x^{2} + y^{2} = 2$ 为四条逆时针方向的平面曲线. 记 $I_{i} = \\oint_{L_{i}}\\left(y + \\frac{y^{3}}{6}\\right)\\mathrm{d}x + \\left(2x - \\frac{x^{3}}{3}\\right)\\mathrm{d}y (i = 1,2,3,4)$ , 则 $\\max \\left\\{I_{1}, I_{2}, I_{3}, I_{4}\\right\\} = (\\quad)$",
    "options": [
     "A. $I_{1}$",
     "B. $I_{2}$",
     "C. $I_{3}$",
     "D. $I_{4}$"
    ],
    "correctAnswer": "D",
    "explanation": "如图所示，令 $D_{1}:x^{2} + y^{2}\\leqslant 1$ ， $D_{2}:x^{2} + y^{2}\\leqslant 2$\n\n$$\nD _ {3}: x ^ {2} + 2 y ^ {2} \\leqslant 2, \\quad D _ {4}: 2 x ^ {2} + y ^ {2} \\leqslant 2,\n$$\n\n由格林公式，得 $I_{1} = \\iint_{D_{1}}\\left(2 - x^{2} - 1 - \\frac{y^{2}}{2}\\right)\\mathrm{d}x\\mathrm{d}y$\n\n$$\n\\begin{array}{l} = \\iint_ {D _ {1}} \\left(1 - x ^ {2} - \\frac {y ^ {2}}{2}\\right) d x d y \\\\ = \\pi - \\iint_ {D _ {1}} x ^ {2} \\mathrm {d} x \\mathrm {d} y - \\frac {1}{2} \\iint_ {D _ {1}} y ^ {2} \\mathrm {d} x \\mathrm {d} y \\\\ \\end{array}\n$$\n\n  \n\n$$\n\\begin{array}{l} = \\pi - \\frac {3}{2} \\iint_ {D _ {1}} x ^ {2} d x d y \\\\ = \\pi - \\frac {3}{4} \\iint_ {D _ {1}} \\left(x ^ {2} + y ^ {2}\\right) \\mathrm {d} x \\mathrm {d} y = \\pi - \\frac {3}{4} \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {1} r ^ {3} \\mathrm {d} r = \\frac {5 \\pi}{8}; \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} I _ {2} = \\iint_ {D _ {2}} \\left(2 - x ^ {2} - 1 - \\frac {y ^ {2}}{2}\\right) d x d y = \\iint_ {D _ {2}} \\left(1 - x ^ {2} - \\frac {y ^ {2}}{2}\\right) d x d y \\\\ = 2 \\pi - \\frac {3}{2} \\iint_ {D _ {2}} x ^ {2} d x d y = 2 \\pi - \\frac {3}{4} \\iint_ {D _ {2}} \\left(x ^ {2} + y ^ {2}\\right) d x d y \\\\ = 2 \\pi - \\frac {3}{4} \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {\\sqrt {2}} r ^ {3} \\mathrm {d} r = \\frac {\\pi}{2}, \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} I _ {3} = \\iint_ {D _ {3}} \\left(2 - x ^ {2} - 1 - \\frac {y ^ {2}}{2}\\right) d x d y = \\iint_ {D _ {3}} \\left(1 - x ^ {2} - \\frac {y ^ {2}}{2}\\right) d x d y \\\\ = \\int_ {0} ^ {2 \\pi} d \\theta \\int_ {0} ^ {1} \\left(1 - 2 r ^ {2} \\cos^ {2} \\theta - \\frac {1}{2} r ^ {2} \\sin^ {2} \\theta\\right) \\sqrt {2} r d r = \\frac {3 \\sqrt {2}}{8} \\pi , \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} I _ {4} = \\iint_ {D _ {4}} \\left(2 - x ^ {2} - 1 - \\frac {y ^ {2}}{2}\\right) d x d y = \\iint_ {D _ {4}} \\left(1 - x ^ {2} - \\frac {y ^ {2}}{2}\\right) d x d y \\\\ = \\int_ {0} ^ {2 \\pi} d \\theta \\int_ {0} ^ {1} (1 - r ^ {2} \\cos^ {2} \\theta - r ^ {2} \\sin^ {2} \\theta) \\sqrt {2} r d r = \\frac {\\sqrt {2}}{2} \\pi , \\\\ \\end{array}\n$$\n\n因为 $I_{4}$ 最大，所以应选(D).",
    "keyPoints": [
     "第二类曲线积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的运算与变换",
    "type": "choice",
    "question": "设 $A, B, C$ 均为 $n$ 阶矩阵，若 $AB = C$ ，且 $B$ 可逆，则（ ）",
    "options": [
     "A. 矩阵 $C$ 的行向量组与矩阵 $A$ 的行向量组等价",
     "B. 矩阵 $C$ 的列向量组与矩阵 $A$ 的列向量组等价",
     "C. 矩阵 $C$ 的行向量组与矩阵 $\\pmb{B}$ 的行向量组等价",
     "D. 矩阵 $C$ 的列向量组与矩阵 $\\pmb{B}$ 的列向量组等价"
    ],
    "correctAnswer": "B",
    "explanation": "令 $\\pmb {B} = (\\pmb {\\beta}_1,\\pmb {\\beta}_2,\\dots ,\\pmb {\\beta}_n)$ ， $C = (\\gamma_{1},\\gamma_{2},\\dots ,\\gamma_{n})$\n\n由 $AB = C$ ，即 $\\mathbf{A}(\\pmb{\\beta}_1, \\pmb{\\beta}_2, \\dots, \\pmb{\\beta}_n) = (\\gamma_1, \\gamma_2, \\dots, \\gamma_n)$ ，得 $\\mathbf{A}\\pmb{\\beta}_i = \\pmb{\\gamma}_i (i = 1, 2, \\dots, n)$ ，即矩阵 $C$ 的列向量组可由矩阵 $\\mathbf{A}$ 的列向量组线性表示.\n\n因为 $\\pmb{B}$ 可逆，所以 $A = CB^{-1}$ ，即 $\\mathbf{A}$ 的列向量组可由 $\\pmb{C}$ 的列向量组线性表示.\n\n故 $C$ 的列向量组与 $\\mathbf{A}$ 的列向量组等价，应选(B).",
    "keyPoints": [
     "矩阵的运算与变换",
     "向量组之间的线性表示"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2013-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵的相似与相似对角化",
    "type": "choice",
    "question": "矩阵 $\\left( \\begin{array}{lll}1 & a & 1\\\\ a & b & a\\\\ 1 & a & 1 \\end{array} \\right)$ 与 $\\left( \\begin{array}{lll}2 & 0 & 0\\\\ 0 & b & 0\\\\ 0 & 0 & 0 \\end{array} \\right)$ 相似的充分必要条件为（　）",
    "options": [
     "A. $a = 0, b = 2$",
     "B. $a = 0, b$ 为任意常数",
     "C. $a = 2, b = 0$",
     "D. $a = 2,b$ 为任意常数"
    ],
    "correctAnswer": "B",
    "explanation": "令 $\\mathbf{A} = \\begin{pmatrix} 1 & a & 1 \\\\ a & b & a \\\\ 1 & a & 1 \\end{pmatrix}$ , $\\mathbf{B} = \\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & b & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ .\n\n因为 $A, B$ 都是实对称矩阵，所以 $A \\sim B$ 的充分必要条件是 $A, B$ 特征值相同.\n\n$\\pmb{B}$ 的特征值为 $\\lambda_1 = 2, \\lambda_2 = b, \\lambda_3 = 0$\n\n而 $|2E - A| = \\left| \\begin{array}{ccc}1 & -a & -1\\\\ -a & 2 - b & -a\\\\ -1 & -a & 1 \\end{array} \\right| = \\left| \\begin{array}{ccc}1 & -a & -1\\\\ -a & 2 - b & -a\\\\ 0 & -2a & 0 \\end{array} \\right| = 2a\\left| \\begin{array}{cc}1 & -1\\\\ -a & -a \\end{array} \\right| = -4a^2,$\n\n所以 $a = 0$ ，即 $\\mathbf{A} = \\begin{pmatrix} 1 & 0 & 1\\\\ 0 & b & 0\\\\ 1 & 0 & 1 \\end{pmatrix}$ ，且 $\\mathbf{A}$ 的特征值也为 $\\lambda_1 = 2,\\lambda_2 = b,\\lambda_3 = 0.$\n\n故当 $a = 0, b$ 为任意常数时， $\\mathbf{A} \\sim \\mathbf{B}$ ，应选（B）.",
    "keyPoints": [
     "矩阵的相似与相似对角化"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "线性代数"
    ],
    "answerNote": "旧数据 correctAnswer 误标为 A（与其自身解析矛盾）；TsekaLuk 解析、csgraduates、lx-ruc answers.json 均为 B，已改为 B。"
   },
   {
    "id": "m1-2013-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "choice",
    "question": "设 $X_{1}, X_{2}, X_{3}$ 是随机变量，且 $X_{1} \\sim N(0, 1), X_{2} \\sim N(0, 2^{2}), X_{3} \\sim N(5, 3^{2}), p_{i} = P\\{-2 \\leqslant X_{i} \\leqslant 2\\}$ （ $i = 1, 2, 3$ ），则（）",
    "options": [
     "A. $p_{1} > p_{2} > p_{3}$",
     "B. $p_2 > p_1 > p_3$",
     "C. $p_{3} > p_{1} > p_{2}$",
     "D. $p_{1} > p_{3} > p_{2}$"
    ],
    "correctAnswer": "A",
    "explanation": "由 $X_{1}\\sim N(0,1)$ ，得\n\n$$\np _ {1} = P \\{- 2 \\leqslant X _ {1} \\leqslant 2 \\} = \\Phi (2) - \\Phi (- 2) = 2 \\Phi (2) - 1.\n$$\n\n由 $X_{2} \\sim N(0, 2^{2})$ ，得 $\\frac{X_{2}}{2} \\sim N(0, 1)$ ，于是 $p_{2} = P\\left\\{-1 \\leqslant \\frac{X_{2}}{2} \\leqslant 1\\right\\} = 2\\Phi(1) - 1.$\n\n由 $X_{3}\\sim N(5,3^{2})$ ，得 $\\frac{X_3 - 5}{3}\\sim N(0,1)$ ，于是\n\n$$\np _ {3} = P \\left\\{- \\frac {7}{3} \\leqslant \\frac {X _ {3} - 5}{3} \\leqslant - 1 \\right\\} = \\Phi (- 1) - \\Phi \\left(- \\frac {7}{3}\\right) = \\Phi \\left(\\frac {7}{3}\\right) - \\Phi (1).\n$$\n\n由 $p_1 > p_2, p_2 > p_3$ ，得 $p_1 > p_2 > p_3$ ，应选(A).",
    "keyPoints": [
     "随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2013-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "choice",
    "question": "设随机变量 $X \\sim t(n), Y \\sim F(1, n)$ , 给定 $\\alpha (0 < \\alpha < 0.5)$ , 常数 $c$ 满足 $P\\{X > c\\} = \\alpha$ , 则 $P\\{Y > c^2\\} = (\\quad)$",
    "options": [
     "A. $\\alpha$",
     "B. $1 - \\alpha$",
     "C. $2\\alpha$",
     "D. $1 - 2\\alpha$"
    ],
    "correctAnswer": "C",
    "explanation": "因为 $X \\sim t(n)$ ，所以存在 $U \\sim N(0,1), V \\sim \\chi^2(n)$ 且 $U, V$ 相互独立，使得\n\n$X = \\frac{U}{\\sqrt{V / n}}$ $X^{2} = \\frac{U^{2} / 1}{V / n}\\sim F(1,n)$ ，从而 $Y = X^2$\n\n于是 $P\\{Y > c^2\\} = P\\{X^2 >c^2\\} = P\\{X > c\\} +P\\{X <   - c\\}$\n\n由 $X\\sim t(n)$ 得 $P\\{X > c\\} = P\\{X <   - c\\}$\n\n故 $P\\{Y > c^2\\} = P\\{X > c\\} + P\\{X < -c\\} = 2\\alpha$ ，应选(C).",
    "keyPoints": [
     "随机变量及其分布",
     "数理统计的基本概念"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2013-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的计算",
    "type": "blank",
    "question": "设函数 $y = f(x)$ 由方程 $y - x = \\mathrm{e}^{x(1 - y)}$ 确定, 则 $\\lim_{n\\to \\infty}n\\left[f\\left(\\frac{1}{n}\\right) - 1\\right] = \\underline{\\quad}$ .",
    "correctAnswer": "1",
    "explanation": "将 $x = 0$ 代入 $y - x = \\mathrm{e}^{x(1 - y)}$ 中，得 $y = 1$\n\n$y - x = \\mathrm{e}^{x(1 - y)}$ 两边对 $x$ 求导，得 $\\frac{\\mathrm{dy}}{\\mathrm{dx}} - 1 = \\mathrm{e}^{x(1 - y)} \\cdot \\left(1 - y - x\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\right)$\n\n将 $x = 0, y = 1$ 代入，得 $\\left.\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\right|_{x = 0} = f'(0) = 1.$\n\n于是 $\\lim_{n\\to \\infty}n\\left[f\\left(\\frac{1}{n}\\right) - 1\\right] = \\lim_{n\\to \\infty}\\frac{f\\left(\\frac{1}{n}\\right) - f(0)}{\\frac{1}{n}} = f'(0) = 1.$",
    "keyPoints": [
     "导数与微分的计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·常系数非齐次线性微分方程",
    "type": "blank",
    "question": "已知 $y_{1} = \\mathrm{e}^{3x} - x\\mathrm{e}^{2x}, y_{2} = \\mathrm{e}^{x} - x\\mathrm{e}^{2x}, y_{3} = -x\\mathrm{e}^{2x}$ 是某二阶常系数非齐次线性微分方程的3个解，则该方程的通解为 $y =$",
    "correctAnswer": "$y=C_1\\mathrm{e}^{x}+C_2\\mathrm{e}^{3x}-x\\mathrm{e}^{2x}$（$C_1,C_2$ 为任意常数）",
    "explanation": "设二阶常系数非齐次线性微分方程为 $y^{\\prime \\prime} + py^{\\prime} + qy = f(x)$\n\n由线性微分方程解的结构得 $y_{1} - y_{3} = \\mathrm{e}^{3x},y_{2} - y_{3} = \\mathrm{e}^{x}$ 为方程 $y^{\\prime \\prime} + py^{\\prime} + qy = 0$ 的两个解，则该方程的特征值为 $\\lambda_1 = 1,\\lambda_2 = 3$ ，故方程 $y'' + py' + qy = f(x)$ 的通解为\n\n$y = C_{1}\\mathrm{e}^{x} + C_{2}\\mathrm{e}^{3x} - x\\mathrm{e}^{2x}(C_{1},C_{2}$ 为任意常数）.",
    "keyPoints": [
     "常系数非齐次线性微分方程",
     "线性微分方程的解的结构"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数与微分的计算",
    "type": "blank",
    "question": "设 $\\left\\{ \\begin{array}{l} x = \\sin t, \\\\ y = t \\sin t + \\cos t \\end{array} \\right.$ ( $t$ 为参数), 则 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\bigg|_{t=\\frac{\\pi}{4}}=$",
    "correctAnswer": "$\\sqrt{2}$",
    "explanation": "$\\frac{\\mathrm{dy}}{\\mathrm{dx}} = \\frac{\\mathrm{dy} / \\mathrm{dt}}{\\mathrm{dx} / \\mathrm{dt}} = \\frac{\\sin t + t\\cos t - \\sin t}{\\cos t} = t$\n\n$$\n\\frac {\\mathrm {d} ^ {2} y}{\\mathrm {d} x ^ {2}} = \\frac {\\mathrm {d} \\left(\\frac {\\mathrm {d} y}{\\mathrm {d} x}\\right)}{\\mathrm {d} x} = \\frac {\\frac {\\mathrm {d}}{\\mathrm {d} t} \\left(\\frac {\\mathrm {d} y}{\\mathrm {d} x}\\right)}{\\frac {\\mathrm {d} x}{\\mathrm {d} t}} = \\frac {1}{\\cos t},\n$$\n\n于是 $\\left.\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{x = \\frac{\\pi}{4}} = \\sqrt{2}.$",
    "keyPoints": [
     "导数与微分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·反常积分的计算与敛散性",
    "type": "blank",
    "question": "$\\int_{1}^{+\\infty}\\frac{\\ln x}{(1 + x)^{2}}\\mathrm{d}x = \\underline{\\quad}$",
    "correctAnswer": "$\\ln 2$",
    "explanation": "$\\int_{1}^{+\\infty}\\frac{\\ln x}{(1 + x)^{2}}\\mathrm{d}x = -\\int_{1}^{+\\infty}\\ln x\\mathrm{d}\\left(\\frac{1}{1 + x}\\right) = -\\frac{\\ln x}{1 + x}\\Bigg|_{1}^{+\\infty} + \\int_{1}^{+\\infty}\\frac{1}{x(1 + x)}\\mathrm{d}x$\n\n$$\n= \\int_ {1} ^ {+ \\infty} \\frac {1}{x (1 + x)} d x = \\ln \\left. \\frac {x}{1 + x} \\right| _ {1} ^ {+ \\infty} = \\ln 2.\n$$",
    "keyPoints": [
     "反常积分的计算与敛散性"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "行列式",
    "type": "blank",
    "question": "设 $A = (a_{ij})$ 是 3 阶非零矩阵, $|A|$ 为 $A$ 的行列式, $A_{ij}$ 为 $a_{ij}$ 的代数余子式. 若 $a_{ij} + A_{ij} = 0$ $(i,j = 1,2,3)$ , 则 $|A| = \\_$ .",
    "correctAnswer": "-1",
    "explanation": "由 $A_{ij} = -a_{ij}$ ，得 $\\mathbf{A}^{\\mathrm{T}} = -\\mathbf{A}^{*}$ ，两边取行列式，得 $|\\mathbf{A}| = (-1)^3 |\\mathbf{A}^*| = -|\\mathbf{A}|^2$ 于是 $|\\mathbf{A}| = 0$ 或 $|\\mathbf{A}| = -1$\n\n因为 $\\mathbf{A}$ 为非零矩阵，所以 $a_{ij}(i,j = 1,2,3)$ 不全为零，不妨设 $a_{11}\\neq 0$\n\n由 $|\\mathbf{A}| = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13} = -(a_{11}^2 +a_{12}^2 +a_{13}^2) <   0$ ，得 $|\\mathbf{A}| = -1$",
    "keyPoints": [
     "行列式",
     "伴随矩阵与可逆矩阵"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2013-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "blank",
    "question": "设随机变量 $Y$ 服从参数为 1 的指数分布, $a$ 为常数且大于零, 则 $P\\{Y \\leqslant a + 1 \\mid Y > a\\} =$ ________.",
    "correctAnswer": "$1 - \\frac{1}{\\mathrm{e}}$",
    "explanation": "由 $Y \\sim E(1)$ ，得 $Y$ 的分布函数为 $F(x) = \\begin{cases} 1 - \\mathrm{e}^{-x}, & x \\geqslant 0, \\\\ 0, & x < 0. \\end{cases}$\n\n于是 $P\\{Y \\leqslant a + 1 \\mid Y > a\\} = \\frac{P\\{a < Y \\leqslant a + 1\\}}{P\\{Y > a\\}} = \\frac{F(a + 1) - F(a)}{1 - F(a)}$\n\n$$\n= \\frac {\\mathrm {e} ^ {- a} - \\mathrm {e} ^ {- (a + 1)}}{\\mathrm {e} ^ {- a}} = 1 - \\frac {1}{\\mathrm {e}}.\n$$",
    "keyPoints": [
     "随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2013-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·变限积分",
    "type": "analysis",
    "question": "计算 $\\int_0^1\\frac{f(x)}{\\sqrt{x}}\\mathrm{d}x$ ，其中 $f(x) = \\int_{1}^{x}\\frac{\\ln(t + 1)}{t}\\mathrm{d}t.$",
    "correctAnswer": "$8-2\\pi-4\\ln 2$",
    "explanation": "$\\int_0^1\\frac{f(x)}{\\sqrt{x}}\\mathrm{d}x = 2\\int_0^1 f(x)\\mathrm{d}(\\sqrt{x}) = 2\\sqrt{x} f(x)\\Big|_0^1 -2\\int_0^1 f'(x)\\sqrt{x}\\mathrm{d}x$\n\n$$\n\\begin{array}{l} = - 2 \\int_ {0} ^ {1} f ^ {\\prime} (x) \\sqrt {x} d x = - 2 \\int_ {0} ^ {1} \\frac {\\ln (x + 1)}{\\sqrt {x}} d x = - 4 \\int_ {0} ^ {1} \\ln (x + 1) d (\\sqrt {x}) \\\\ = - 4 \\sqrt {x} \\ln (x + 1) \\left| _ {0} ^ {1} + 4 \\int_ {0} ^ {1} \\frac {\\sqrt {x}}{x + 1} d x = - 4 \\ln 2 + 4 \\int_ {0} ^ {1} \\frac {\\sqrt {x}}{x + 1} d x \\right. \\\\ \\frac {\\sqrt {x} = t}{- 4 \\ln 2 + 8 \\int_ {0} ^ {1} \\frac {t ^ {2}}{1 + t ^ {2}} \\mathrm {d} t} = - 4 \\ln 2 + 8 \\int_ {0} ^ {1} \\left(1 - \\frac {1}{1 + t ^ {2}}\\right) \\mathrm {d} t \\\\ = - 4 \\ln 2 + 8 - 8 \\arctan t \\mid_ {0} ^ {1} = - 4 \\ln 2 + 8 - 2 \\pi . \\\\ \\end{array}\n$$",
    "steps": [
     "$f(1)=0$；被积函数 $\\frac{\\ln(1+t)}{t}$ 在 $t\\to0^+$ 时趋于 1，故 $f(x)$ 在 $[0,1]$ 上有界，$2\\sqrt{x}f(x)\\to0\\ (x\\to0^+)$。分部积分：$\\int_0^1\\frac{f(x)}{\\sqrt x}dx=2\\sqrt x f(x)\\Big|_0^1-2\\int_0^1\\sqrt x f'(x)dx=-2\\int_0^1\\frac{\\ln(1+x)}{\\sqrt x}dx$。",
     "再分部：$\\int_0^1\\frac{\\ln(1+x)}{\\sqrt x}dx=2\\sqrt x\\ln(1+x)\\Big|_0^1-2\\int_0^1\\frac{\\sqrt x}{1+x}dx=2\\ln2-2\\int_0^1\\frac{\\sqrt x}{1+x}dx$。",
     "令 $\\sqrt x=t$：$\\int_0^1\\frac{\\sqrt x}{1+x}dx=\\int_0^1\\frac{2t^2}{1+t^2}dt=2-\\frac{\\pi}{2}$。",
     "原式 $=-2\\left[2\\ln2-2\\left(2-\\frac\\pi2\\right)\\right]=8-2\\pi-4\\ln2$（数值积分验算 ≈ −1.0558）。"
    ],
    "keyPoints": [
     "变限积分",
     "定积分的计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数的和函数及幂级数展开式",
    "type": "analysis",
    "question": "设数列 $\\{a_{n}\\}$ 满足条件： $a_0 = 3,a_1 = 1,a_{n - 2} - n(n - 1)a_n = 0(n\\geqslant 2),S(x)$ 是幂级数 $\\sum_{n = 0}^{\\infty}a_nx^n$ 的和函数.\n\n(I) 证明 $S''(x) - S(x) = 0$ ;  \n（Ⅱ）求 $S(x)$ 的表达式",
    "correctAnswer": "(I) 证明见解析；(II) $S(x)=2\\mathrm{e}^{x}+\\mathrm{e}^{-x}$",
    "explanation": "（I）由逐项可导性得 $S^{\\prime}(x) = \\sum_{n = 1}^{\\infty}na_{n}x^{n - 1}$\n\n$$\nS ^ {\\prime \\prime} (x) = \\sum_ {n = 2} ^ {\\infty} n (n - 1) a _ {n} x ^ {n - 2} = \\sum_ {n = 0} ^ {\\infty} (n + 2) (n + 1) a _ {n + 2} x ^ {n}.\n$$\n\n由 $a_{n - 2} - n(n - 1)a_n = 0$ ，得 $a_{n} = (n + 2)(n + 1)a_{n + 2}(n = 0,1,2,\\dots)$\n\n于是 $S''(x) = S(x)$ 或 $S''(x) - S(x) = 0$\n\n（Ⅱ） $S^{\\prime \\prime}(x) - S(x) = 0$ 的特征方程为 $\\lambda^2 -1 = 0$ ，特征值为 $\\lambda_{1} = -1,\\lambda_{2} = 1$\n\n$$\nS (x) = C _ {1} \\mathrm {e} ^ {- x} + C _ {2} \\mathrm {e} ^ {x};\n$$\n\n由 $S(0) = a_0 = 3, S'(0) = a_1 = 1$ 得 $\\left\\{ \\begin{array}{l} C_1 + C_2 = 3, \\\\ -C_1 + C_2 = 1, \\end{array} \\right.$ 解得 $C_1 = 1, C_2 = 2$ ，故幂级数的和函数 $S(x) = \\mathrm{e}^{-x} + 2\\mathrm{e}^{x}$ .",
    "steps": [
     "由 $a_{n-2}=n(n-1)a_n$ 可知 $|a_n|\\le\\frac{\\max(a_0,a_1)}{n!}$ 量级，幂级数收敛半径为 $+\\infty$，可逐项求导。",
     "$S''(x)=\\sum_{n=2}^\\infty n(n-1)a_nx^{n-2}=\\sum_{n=2}^\\infty a_{n-2}x^{n-2}=\\sum_{m=0}^\\infty a_mx^m=S(x)$，即 $S''-S=0$。",
     "通解 $S(x)=C_1\\mathrm e^{x}+C_2\\mathrm e^{-x}$；由 $S(0)=a_0=3$，$S'(0)=a_1=1$ 得 $C_1+C_2=3,\\ C_1-C_2=1$。",
     "解得 $C_1=2,C_2=1$，$S(x)=2\\mathrm e^{x}+\\mathrm e^{-x}$。"
    ],
    "keyPoints": [
     "幂级数的和函数及幂级数展开式"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·多元函数的极值问题",
    "type": "analysis",
    "question": "求函数 $f(x,y) = \\left(y + \\frac{x^3}{3}\\right)\\mathrm{e}^{x + y}$ 的极值",
    "correctAnswer": "极小值 $f\\left(1,-\\frac43\\right)=-\\mathrm{e}^{-\\frac13}$（无极大值）",
    "explanation": "函数 $f(x,y)$ 在整个平面上有定义.\n\n由 $\\left\\{ \\begin{array}{l} f_{x}^{\\prime} = \\left(x^{2} + \\frac{x^{3}}{3} + y\\right) \\mathrm{e}^{x + y} = 0, \\\\ f_{y}^{\\prime} = \\left(y + \\frac{x^{3}}{3} + 1\\right) \\mathrm{e}^{x + y} = 0, \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l} x = -1, \\\\ y = -\\frac{2}{3}, \\end{array} \\right.$\n\n$$\nf _ {x x} ^ {\\prime \\prime} = \\left(2 x + 2 x ^ {2} + \\frac {x ^ {3}}{3} + y\\right) e ^ {x + y}, f _ {x y} ^ {\\prime \\prime} = \\left(x ^ {2} + \\frac {x ^ {3}}{3} + y + 1\\right) e ^ {x + y}, f _ {y y} ^ {\\prime \\prime} = \\left(y + \\frac {x ^ {3}}{3} + 2\\right) e ^ {x + y},\n$$\n\n当 $\\left\\{ \\begin{array}{l}x = -1,\\\\ y = -\\frac{2}{3} \\end{array} \\right.$ 时，\n\n$$\nA = f _ {x x} ^ {\\prime \\prime} \\left(- 1, - \\frac {2}{3}\\right) = - \\mathrm {e} ^ {- \\frac {5}{3}}, B = f _ {x y} ^ {\\prime \\prime} \\left(- 1, - \\frac {2}{3}\\right) = \\mathrm {e} ^ {- \\frac {5}{3}}, C = f _ {y y} ^ {\\prime \\prime} \\left(- 1, - \\frac {2}{3}\\right) = \\mathrm {e} ^ {- \\frac {5}{3}},\n$$\n\n由 $AC - B^2 < 0$ ，得 $\\left(-1, -\\frac{2}{3}\\right)$ 不是函数 $f(x,y)$ 的极值点；\n\n当 $\\left\\{ \\begin{array}{l}x = 1,\\\\ y = -\\frac{4}{3} \\end{array} \\right.$ 时，\n\n$$\nA = f _ {x x} ^ {\\prime \\prime} \\left(1, - \\frac {4}{3}\\right) = 3 \\mathrm {e} ^ {- \\frac {1}{3}}, B = f _ {x y} ^ {\\prime \\prime} \\left(1, - \\frac {4}{3}\\right) = \\mathrm {e} ^ {- \\frac {1}{3}}, C = f _ {y y} ^ {\\prime \\prime} \\left(1, - \\frac {4}{3}\\right) = \\mathrm {e} ^ {- \\frac {1}{3}},\n$$\n\n由 $AC - B^2 = 2\\mathrm{e}^{-\\frac{2}{3}} > 0$ 且 $A > 0$ ，得 $\\left(1, - \\frac{4}{3}\\right)$ 为 $f(x,y)$ 的极小值点，极小值为 $f\\left(1, - \\frac{4}{3}\\right) = -\\mathrm{e}^{-\\frac{1}{3}}.$",
    "steps": [
     "$f_x=\\left(x^2+y+\\frac{x^3}{3}\\right)\\mathrm e^{x+y}$，$f_y=\\left(1+y+\\frac{x^3}{3}\\right)\\mathrm e^{x+y}$。",
     "令二者为 0：相减得 $x^2=1$，$x=\\pm1$，对应 $y=-1-\\frac{x^3}{3}$，驻点 $\\left(1,-\\frac43\\right)$、$\\left(-1,-\\frac23\\right)$。",
     "在 $\\left(1,-\\frac43\\right)$：$A=f_{xx}=3\\mathrm e^{-1/3}$，$B=f_{xy}=\\mathrm e^{-1/3}$，$C=f_{yy}=\\mathrm e^{-1/3}$，$AC-B^2=2\\mathrm e^{-2/3}>0$ 且 $A>0$，为极小值点。",
     "在 $\\left(-1,-\\frac23\\right)$：$A=-\\mathrm e^{-5/3},B=C=\\mathrm e^{-5/3}$，$AC-B^2<0$，不是极值点。",
     "极小值 $f\\left(1,-\\frac43\\right)=\\left(-\\frac43+\\frac13\\right)\\mathrm e^{-1/3}=-\\mathrm e^{-1/3}$（sympy 验算）。"
    ],
    "keyPoints": [
     "多元函数的极值问题"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·微分中值定理",
    "type": "analysis",
    "question": "设奇函数 $f(x)$ 在 $[-1, 1]$ 上具有二阶导数，且 $f(1) = 1$ . 证明：\n\n(I)存在 $\\xi \\in (0,1)$ , 使得 $f'(\\xi) = 1$ ;  \n（Ⅱ）存在 $\\eta \\in (-1,1)$ ，使得 $f''(\\eta) + f'(\\eta) = 1$",
    "correctAnswer": "(I)(II) 证明见解析",
    "explanation": "【证明】（I）方法一 因为 $f(x)$ 为奇函数，所以 $f(-x) = -f(x)$ ，于是 $f(0) = 0$\n\n由拉格朗日中值定理，存在 $\\xi \\in (0,1)$ ，使得 $f^{\\prime}(\\xi) = \\frac{f(1) - f(0)}{1 - 0} = 1$\n\n方法二 因为 $f(x)$ 为奇函数，所以 $f(-x) = -f(x)$ ，于是 $f(0) = 0$\n\n令 $\\varphi (x) = f(x) - x$ ，则 $\\varphi (0) = 0,\\varphi (1) = f(1) - 1 = 0$ ，由罗尔定理，存在 $\\xi \\in (0,1)$ ，使得 $\\varphi^{\\prime}(\\xi) = 0$\n\n而 $\\varphi^{\\prime}(x) = f^{\\prime}(x) - 1$ ，于是 $f^{\\prime}(\\xi) = 1$\n\n（Ⅱ）因为 $f^{\\prime}(x)$ 为偶函数，所以 $f^{\\prime}(-\\xi) = 1$\n\n令 $h(x) = [f'(x) - 1]\\mathrm{e}^x, h(-\\xi) = h(\\xi) = 0$ ，由罗尔定理，存在 $\\eta \\in (-1,1)$ ，使得 $h'(\\eta) = 0$\n\n而 $h^{\\prime}(x) = f^{\\prime \\prime}(x)\\mathrm{e}^{x} + [f^{\\prime}(x) - 1]\\mathrm{e}^{x} = [f^{\\prime \\prime}(x) + f^{\\prime}(x) - 1]\\mathrm{e}^{x}$ 且 $\\mathrm{e}^x\\neq 0$\n\n所以 $f^{\\prime \\prime}(\\eta) + f^{\\prime}(\\eta) = 1$",
    "steps": [
     "(I) $f$ 为奇函数，故 $f(0)=0$。对 $f$ 在 $[0,1]$ 上用拉格朗日中值定理：$f(1)-f(0)=f'(\\xi)$，即 $f'(\\xi)=1$，$\\xi\\in(0,1)$。",
     "(II) $f$ 奇 $\\Rightarrow f'$ 偶，故 $f'(-\\xi)=f'(\\xi)=1$。",
     "令 $F(x)=\\mathrm e^{x}[f'(x)-1]$，则 $F(-\\xi)=F(\\xi)=0$。",
     "由罗尔定理存在 $\\eta\\in(-\\xi,\\xi)\\subset(-1,1)$ 使 $F'(\\eta)=\\mathrm e^{\\eta}[f''(\\eta)+f'(\\eta)-1]=0$，即 $f''(\\eta)+f'(\\eta)=1$。"
    ],
    "keyPoints": [
     "微分中值定理"
    ],
    "difficulty": "困难",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·重积分的应用",
    "type": "analysis",
    "question": "设直线 $L$ 过 $A(1,0,0),B(0,1,1)$ 两点，将 $L$ 绕 $z$ 轴旋转一周得到曲面 $\\Sigma ,\\Sigma$ 与平面 $z = 0,z = 2$ 所围成的立体为 $\\Omega$\n\n(I) 求曲面 $\\Sigma$ 的方程；  \n（Ⅱ）求 $\\varOmega$ 的形心坐标",
    "correctAnswer": "(I) $\\Sigma: x^2+y^2=2z^2-2z+1$；(II) 形心 $\\left(0,0,\\frac75\\right)$",
    "explanation": "（I）直线 $L$ 的方向向量为 $\\overrightarrow{AB} = (-1, 1, 1)$\n\n直线 $L:\\frac{x - 1}{-1} = \\frac{y}{1} = \\frac{z}{1}$\n\n设 $M(x,y,z)$ 为曲面 $\\Sigma$ 上任意一点，其所在的圆位于 $L$ 上的点为 $M_0(x_0,y_0,z)$ ，圆心为 $T(0,0,z)$ ，由 $|MT| = |M_0T|$ ，得 $x^2 + y^2 = x_0^2 + y_0^2$ .\n\n因为 $M_0(x_0, y_0, z) \\in L$ ，所以 $\\frac{x_0 - 1}{-1} = \\frac{y_0}{1} = \\frac{z}{1}$ ，从而 $\\left\\{ \\begin{array}{l} x_0 = 1 - z, \\\\ y_0 = z, \\end{array} \\right.$ 代入 $x^2 + y^2 = x_0^2 + y_0^2$ ，得 $\\Sigma: x^2 + y^2 = (1 - z)^2 + z^2$ ，即 $\\Sigma: x^2 + y^2 = 2z^2 - 2z + 1$ .\n\n（Ⅱ）设 $\\Omega$ 的形心坐标为 $(\\overline{x},\\overline{y},\\overline{z})$ ，由对称性得 $\\overline{x} = 0,\\overline{y} = 0,\\overline{z} = \\frac{\\iiint_{\\Omega}z\\mathrm{d}v}{\\iiint_{\\Omega}\\mathrm{d}v}.$\n\n由 $\\iiint_{\\Omega} \\mathrm{d}v = \\int_{0}^{2} \\mathrm{d}z \\iint_{x^2 + y^2 \\leqslant 2z^2 - 2z + 1} \\mathrm{d}x \\mathrm{d}y = \\pi \\int_{0}^{2} (2z^2 - 2z + 1) \\mathrm{d}z = \\frac{10}{3}\\pi,$\n\n$$\n\\iiint_ {\\Omega} z \\mathrm {d} v = \\int_ {0} ^ {2} z \\mathrm {d} z \\iint_ {x ^ {2} + y ^ {2} \\leqslant 2 z ^ {2} - 2 z + 1} \\mathrm {d} x \\mathrm {d} y = \\pi \\int_ {0} ^ {2} (2 z ^ {3} - 2 z ^ {2} + z) \\mathrm {d} z = \\frac {1 4}{3} \\pi ,\n$$\n\n得 $\\overline{z} = \\frac{7}{5}$ 故形心坐标为 $\\left(0,0,\\frac{7}{5}\\right)$",
    "steps": [
     "直线 $L$：$x=1-t,\\ y=t,\\ z=t$。绕 $z$ 轴旋转时，高度 $z$ 处截面半径平方 $=x^2+y^2=(1-z)^2+z^2$。",
     "故 $\\Sigma: x^2+y^2=2z^2-2z+1$。",
     "由对称性 $\\bar x=\\bar y=0$。截面面积 $\\pi(2z^2-2z+1)$，体积 $V=\\pi\\int_0^2(2z^2-2z+1)dz=\\frac{10\\pi}{3}$。",
     "$\\iiint_\\Omega z\\,dV=\\pi\\int_0^2 z(2z^2-2z+1)dz=\\frac{14\\pi}{3}$，$\\bar z=\\frac{14\\pi/3}{10\\pi/3}=\\frac75$。"
    ],
    "keyPoints": [
     "重积分的应用"
    ],
    "difficulty": "困难",
    "tags": [
     "2013真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2013-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·伴随矩阵与可逆矩阵",
    "type": "analysis",
    "question": "设 $A = \\begin{pmatrix} 1 & a \\\\ 1 & 0 \\end{pmatrix}, B = \\begin{pmatrix} 0 & 1 \\\\ 1 & b \\end{pmatrix}$ . 当 $a, b$ 为何值时，存在矩阵 $C$ 使得 $AC - CA = B$ ，并求所有矩阵 $C$ .",
    "correctAnswer": "当且仅当 $a=-1,b=0$ 时存在；$C=\\begin{pmatrix}k_1+k_2+1&-k_2\\\\k_2&k_1\\end{pmatrix}$（$k_1,k_2$ 任意）",
    "explanation": "令 $C = \\begin{pmatrix} x_{1} & x_{2}\\\\ x_{3} & x_{4} \\end{pmatrix}$\n\n$$\n\\mathbf {A C} = \\left( \\begin{array}{l l} 1 & a \\\\ 1 & 0 \\end{array} \\right) \\left( \\begin{array}{l l} x _ {1} & x _ {2} \\\\ x _ {3} & x _ {4} \\end{array} \\right) = \\left( \\begin{array}{c c} x _ {1} + a x _ {3} & x _ {2} + a x _ {4} \\\\ x _ {1} & x _ {2} \\end{array} \\right),\n$$\n\n$$\n\\mathbf {C A} = \\left( \\begin{array}{l l} x _ {1} & x _ {2} \\\\ x _ {3} & x _ {4} \\end{array} \\right) \\left( \\begin{array}{l l} 1 & a \\\\ 1 & 0 \\end{array} \\right) = \\left( \\begin{array}{l l} x _ {1} + x _ {2} & a x _ {1} \\\\ x _ {3} + x _ {4} & a x _ {3} \\end{array} \\right),\n$$\n\n$$\n\\mathbf {A C} - \\mathbf {C A} = \\left( \\begin{array}{c c} - x _ {2} + a x _ {3} & - a x _ {1} + x _ {2} + a x _ {4} \\\\ x _ {1} - x _ {3} - x _ {4} & x _ {2} - a x _ {3} \\end{array} \\right),\n$$\n\n由 $\\mathbf{AC} - \\mathbf{CA} = \\mathbf{B}$ ，得 $\\begin{cases} -x_{2} + ax_{3} = 0,\\\\ -ax_{1} + x_{2} + ax_{4} = 1,\\\\ x_{1} - x_{3} - x_{4} = 1,\\\\ x_{2} - ax_{3} = b. \\end{cases}$\n\n设以上方程组对应的系数矩阵为 $D$ ，则\n\n$$\n\\begin{array}{l} \\overline {{\\boldsymbol {D}}} = \\left[\\begin{array}{c c c c c}0&- 1&a&0&0\\\\- a&1&0&a&1\\\\1&0&- 1&- 1&1\\\\0&1&- a&0&b\\end{array}\\right]\\rightarrow \\left[\\begin{array}{c c c c c}0&- 1&a&0&0\\\\0&1&- a&0&1 + a\\\\1&0&- 1&- 1&1\\\\0&1&- a&0&b\\end{array}\\right] \\\\ \\rightarrow \\left(\\begin{array}{c c c c c}1&0&- 1&- 1&1\\\\0&1&- a&0&1 + a\\\\0&0&0&0&1 + a\\\\0&0&0&0&b\\end{array}\\right). \\\\ \\end{array}\n$$\n\n当 $a = -1, b = 0$ 时，线性方程组 $\\mathbf{A}\\mathbf{C} - \\mathbf{C}\\mathbf{A} = \\mathbf{B}$ 有解，\n\n由 $\\overline{\\pmb{D}}\\rightarrow \\left[ \\begin{array}{cccc}1 & 0 & -1 & -1\\\\ 0 & 1 & 1 & 0\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 0 & 0 \\end{array} \\right]$ ，得 $AC - CA = B$ 的通解为\n\n$$\n\\mathbf {X} = k _ {1} \\left[ \\begin{array}{l} 1 \\\\ - 1 \\\\ 1 \\\\ 0 \\end{array} \\right] + k _ {2} \\left[ \\begin{array}{l} 1 \\\\ 0 \\\\ 0 \\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{l} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{array} \\right] = \\left[ \\begin{array}{l} k _ {1} + k _ {2} + 1 \\\\ - k _ {1} \\\\ k _ {1} \\\\ k _ {2} \\end{array} \\right],\n$$\n\n故 $C = \\binom{k_1 + k_2 + 1}{k_1} - \\binom{k_1}{k_2}$ （ $k_1, k_2$ 为任意常数）.",
    "steps": [
     "设 $C=\\begin{pmatrix}x_1&x_2\\\\x_3&x_4\\end{pmatrix}$，由 $AC-CA=B$ 得线性方程组：$-x_2+ax_3=0,\\ -ax_1+x_2+ax_4=1,\\ x_1-x_3-x_4=1,\\ x_2-ax_3=b$。",
     "对增广矩阵作行变换，有解的充要条件为 $a+1=0$ 且 $b=0$，即 $a=-1,b=0$。",
     "此时方程组化为 $x_1-x_3-x_4=1,\\ x_2+x_3=0$，令 $x_3=k_2,\\ x_4=k_1$。",
     "得 $x_1=k_1+k_2+1,\\ x_2=-k_2$，即 $C=\\begin{pmatrix}k_1+k_2+1&-k_2\\\\k_2&k_1\\end{pmatrix}$。"
    ],
    "keyPoints": [
     "伴随矩阵与可逆矩阵",
     "线性方程组"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2013-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型",
    "type": "analysis",
    "question": "设二次型 $f(x_{1},x_{2},x_{3}) = 2(a_{1}x_{1} + a_{2}x_{2} + a_{3}x_{3})^{2} + (b_{1}x_{1} + b_{2}x_{2} + b_{3}x_{3})^{2}$ ，记\n\n$$\n\\boldsymbol {\\alpha} = \\left( \\begin{array}{c} a _ {1} \\\\ a _ {2} \\\\ a _ {3} \\end{array} \\right), \\qquad \\boldsymbol {\\beta} = \\left( \\begin{array}{c} b _ {1} \\\\ b _ {2} \\\\ b _ {3} \\end{array} \\right).\n$$\n\n(I) 证明二次型 $f$ 对应的矩阵为 $2\\alpha \\alpha^{\\mathrm{T}} + \\beta \\beta^{\\mathrm{T}}$ ;  \n(II) 若 $\\alpha, \\beta$ 正交且均为单位向量，证明 $f$ 在正交变换下的标准形为 $2y_{1}^{2} + y_{2}^{2}$ .",
    "correctAnswer": "(I)(II) 证明见解析",
    "explanation": "【证明】（I）令 $X = \\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix}$ ，则\n\n$$\n\\begin{array}{l} f = 2 \\mathbf {X} ^ {\\mathrm {T}} \\left( \\begin{array}{l} a _ {1} \\\\ a _ {2} \\\\ a _ {3} \\end{array} \\right) \\cdot (a _ {1}, a _ {2}, a _ {3}) \\mathbf {X} + \\mathbf {X} ^ {\\mathrm {T}} \\left( \\begin{array}{l} b _ {1} \\\\ b _ {2} \\\\ b _ {3} \\end{array} \\right) (b _ {1}, b _ {2}, b _ {3}) \\mathbf {X} \\\\ = \\boldsymbol {X} ^ {\\mathrm {T}} \\left(2 \\boldsymbol {\\alpha} \\boldsymbol {\\alpha} ^ {\\mathrm {T}}\\right) \\boldsymbol {X} + \\boldsymbol {X} ^ {\\mathrm {T}} \\left(\\boldsymbol {\\beta} \\boldsymbol {\\beta} ^ {\\mathrm {T}}\\right) \\boldsymbol {X} = \\boldsymbol {X} ^ {\\mathrm {T}} \\left(2 \\boldsymbol {\\alpha} \\boldsymbol {\\alpha} ^ {\\mathrm {T}} + \\boldsymbol {\\beta} \\boldsymbol {\\beta} ^ {\\mathrm {T}}\\right) \\boldsymbol {X}, \\\\ \\end{array}\n$$\n\n则二次型 $f$ 的矩阵为 $2\\alpha \\alpha^{\\mathrm{T}} + \\beta \\beta^{\\mathrm{T}}$\n\n（Ⅱ）由 $A\\pmb {\\alpha} = (2\\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} + \\pmb {\\beta}\\pmb{\\beta}^{\\mathrm{T}})\\pmb {\\alpha} = 2\\pmb{\\alpha}$ ，得 $\\pmb{\\alpha}$ 为 $\\mathbf{A}$ 的属于特征值 $\\lambda_1 = 2$ 的特征向量；由 $A\\pmb {\\beta} = (2\\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} + \\pmb {\\beta}\\pmb{\\beta}^{\\mathrm{T}})\\pmb {\\beta} = \\pmb{\\beta}$ ，得 $\\pmb{\\beta}$ 为 $\\mathbf{A}$ 的属于特征值 $\\lambda_{2} = 1$ 的特征向量；\n\n因为 $r(\\mathbf{A}) = r(2\\alpha \\pmb{\\alpha}^{\\mathrm{T}} + \\pmb{\\beta}\\pmb{\\beta}^{\\mathrm{T}})\\leqslant r(2\\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}) + r(\\pmb {\\beta}\\pmb {\\beta}^{\\mathrm{T}}) = r(\\pmb {\\alpha}) + r(\\pmb {\\beta}) = 2 <   3$ 所以 $\\lambda_3 = 0$ 为 $\\mathbf{A}$ 的特征值，故二次型 $f$ 在正交变换下的标准形为 $2y_{1}^{2} + y_{2}^{2}$",
    "steps": [
     "(I) $2(\\alpha^{\\mathrm T}x)^2+(\\beta^{\\mathrm T}x)^2=2x^{\\mathrm T}\\alpha\\alpha^{\\mathrm T}x+x^{\\mathrm T}\\beta\\beta^{\\mathrm T}x=x^{\\mathrm T}(2\\alpha\\alpha^{\\mathrm T}+\\beta\\beta^{\\mathrm T})x$，且 $2\\alpha\\alpha^{\\mathrm T}+\\beta\\beta^{\\mathrm T}$ 对称，故为 $f$ 的矩阵。",
     "(II) 记 $A=2\\alpha\\alpha^{\\mathrm T}+\\beta\\beta^{\\mathrm T}$。由 $\\alpha^{\\mathrm T}\\alpha=\\beta^{\\mathrm T}\\beta=1,\\ \\alpha^{\\mathrm T}\\beta=0$：$A\\alpha=2\\alpha$，$A\\beta=\\beta$，所以 2、1 是特征值。",
     "$r(A)\\le r(\\alpha\\alpha^{\\mathrm T})+r(\\beta\\beta^{\\mathrm T})=2<3$，所以 0 也是特征值。",
     "实对称矩阵 $A$ 的特征值为 $2,1,0$，故正交变换下标准形为 $2y_1^2+y_2^2$。"
    ],
    "keyPoints": [
     "二次型"
    ],
    "difficulty": "困难",
    "tags": [
     "2013真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2013-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布",
    "type": "analysis",
    "question": "设随机变量 $X$ 的概率密度为 $f(x) = \\left\\{ \\begin{array}{ll} \\frac{1}{9} x^2, & 0 < x < 3, \\\\ 0, & \\text{其他}. \\end{array} \\right.$ 令随机变量 $Y = \\left\\{ \\begin{array}{ll} 2, & X \\leqslant 1, \\\\ X, & 1 < X < 2, \\\\ 1, & X \\geqslant 2. \\end{array} \\right.$\n\n(I)求 $Y$ 的分布函数；  \n（Ⅱ）求概率 $P\\{X \\leqslant Y\\}$",
    "correctAnswer": "(I) $F_Y(y)=\\begin{cases}0,&y<1\\\\ \\frac{y^3+18}{27},&1\\le y<2\\\\ 1,&y\\ge2\\end{cases}$；(II) $P\\{X\\le Y\\}=\\frac{8}{27}$",
    "explanation": "（I） $P\\{Y = 1\\} = P\\{X \\geqslant 2\\} = \\int_{2}^{3} \\frac{1}{9} x^2 \\, \\mathrm{d}x = \\frac{19}{27}$ ,\n\n$$\nP \\{Y = 2 \\} = P \\{X \\leqslant 1 \\} = \\int_ {0} ^ {1} \\frac {1}{9} x ^ {2} \\mathrm {d} x = \\frac {1}{2 7},\n$$\n\n$$\nP \\{1 <   Y <   2 \\} = 1 - \\frac {1 9}{2 7} - \\frac {1}{2 7} = \\frac {7}{2 7},\n$$\n\n$$\nF _ {Y} (y) = P \\{Y \\leqslant y \\},\n$$\n\n当 $y < 1$ 时， $F_{Y}(y) = 0$\n\n当 $1 \\leqslant y < 2$ 时， $F_{Y}(y) = P\\{Y = 1\\} + P\\{1 < Y < y\\}$\n\n$$\n= \\frac {1 9}{2 7} + \\int_ {1} ^ {y} \\frac {1}{9} x ^ {2} d x = \\frac {1 9}{2 7} + \\frac {y ^ {3} - 1}{2 7} = \\frac {1 8 + y ^ {3}}{2 7};\n$$\n\n当 $y \\geqslant 2$ 时， $F_{Y}(y) = 1$\n\n于是 $F_{Y}(y) = \\left\\{ \\begin{array}{ll}0, & y < 1,\\\\ \\frac{18 + y^{3}}{27}, & 1\\leqslant y < 2,\\\\ 1, & y\\geqslant 2. \\end{array} \\right.$\n\n$$\n\\begin{array}{l} (\\mathrm {I I}) P \\{X \\leqslant Y \\} = P \\{X \\leqslant Y \\mid Y = 1 \\} P \\{Y = 1 \\} + \\\\ P \\{X \\leqslant Y \\mid Y = 2 \\} P \\{Y = 2 \\} + P \\{X \\leqslant Y \\mid 1 <   Y <   2 \\} P \\{1 <   Y <   2 \\} \\\\ = \\frac {1 9}{2 7} P \\{X \\leqslant 1 \\} + \\frac {1}{2 7} P \\{X \\leqslant 2 \\} + \\frac {7}{2 7} P \\{X \\leqslant Y \\} \\\\ = \\frac {1 9}{2 7 \\times 2 7} + \\frac {8}{2 7 \\times 2 7} + \\frac {7}{2 7} = \\frac {8}{2 7}. \\\\ \\end{array}\n$$",
    "steps": [
     "$Y$ 只取 $[1,2]$ 中的值：$P\\{Y=1\\}=P\\{X\\ge2\\}=\\int_2^3\\frac{x^2}{9}dx=\\frac{19}{27}$，$P\\{Y=2\\}=P\\{X\\le1\\}=\\frac1{27}$。",
     "当 $1\\le y<2$：$F_Y(y)=P\\{Y=1\\}+P\\{1<X\\le y\\}=\\frac{19}{27}+\\frac{y^3-1}{27}=\\frac{y^3+18}{27}$；$y<1$ 时为 0，$y\\ge2$ 时为 1。",
     "$X\\le Y$ 当且仅当 $X<2$（$X\\le1$ 时 $Y=2$；$1<X<2$ 时 $Y=X$；$X\\ge2$ 时 $Y=1<X$）。",
     "故 $P\\{X\\le Y\\}=P\\{X<2\\}=\\int_0^2\\frac{x^2}{9}dx=\\frac{8}{27}$。"
    ],
    "keyPoints": [
     "随机变量及其分布",
     "二维随机变量及其分布"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2013-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计与假设检验·矩估计和最大似然估计",
    "type": "analysis",
    "question": "设总体 $X$ 的概率密度为 $f(x;\\theta) = \\left\\{ \\begin{array}{ll} \\frac{\\theta^2}{x^3}\\mathrm{e}^{-\\frac{\\theta}{x}}, & x > 0, \\\\ 0, & \\text{其他}, \\end{array} \\right.$ 其中 $\\theta$ 为未知参数且大于零. $X_{1}, X_{2}, \\dots, X_{n}$ 为来自总体 $X$ 的简单随机样本.\n\n(I)求 $\\theta$ 的矩估计量；  \n(II) 求 $\\theta$ 的最大似然估计量.",
    "correctAnswer": "(I) 矩估计量 $\\hat\\theta=\\overline X$；(II) 最大似然估计量 $\\hat\\theta=\\dfrac{2n}{\\sum_{i=1}^n\\frac1{X_i}}$",
    "explanation": "$(\\mathrm{I})E(X) = \\int_{-\\infty}^{+\\infty}xf(x)\\mathrm{d}x = \\int_{0}^{+\\infty}\\frac{\\theta^{2}}{x^{2}}\\mathrm{e}^{-\\frac{\\theta}{x}}\\mathrm{d}x$\n\n$$\n= - \\theta \\int_ {0} ^ {+ \\infty} \\mathrm {e} ^ {- \\frac {\\theta}{x}} \\mathrm {d} \\left(\\frac {\\theta}{x}\\right) \\frac {\\frac {\\theta}{x} = t}{- \\theta \\int_ {+ \\infty} ^ {0} \\mathrm {e} ^ {- t} \\mathrm {d} t} = \\theta \\int_ {0} ^ {+ \\infty} \\mathrm {e} ^ {- t} \\mathrm {d} t = \\theta ,\n$$\n\n令 $E(X) = \\overline{X}$ ，则参数 $\\theta$ 的矩估计量为 $\\hat{\\theta} = \\overline{X}$\n\n（Ⅱ）最大似然函数 $L(\\theta) = f(x_{1};\\theta)f(x_{2};\\theta)\\dots f(x_{n};\\theta)$\n\n$$\n= \\frac {\\theta^ {2 n}}{\\left(x _ {1} x _ {2} \\cdots x _ {n}\\right) ^ {3}} \\mathrm {e} ^ {- \\theta \\left(\\frac {1}{x _ {1}} + \\frac {1}{x _ {2}} + \\dots + \\frac {1}{x _ {n}}\\right)} \\left(x _ {i} > 0, i = 1, 2, \\dots , n\\right),\n$$\n\n$$\n\\ln L (\\theta) = 2 n \\ln \\theta - 3 \\sum_ {i = 1} ^ {n} \\ln x _ {i} - \\theta \\sum_ {i = 1} ^ {n} \\frac {1}{x _ {i}},\n$$\n\n由 $\\frac{\\mathrm{d}}{\\mathrm{d}\\theta}\\ln L(\\theta) = \\frac{2n}{\\theta} -\\sum_{i = 1}^{n}\\frac{1}{x_i} = 0$ ，得 $\\theta$ 的最大似然估计值为 $\\hat{\\theta} = \\frac{2n}{\\sum_{i = 1}^{n}\\frac{1}{x_i}}$\n\n最大似然估计量为 $\\hat{\\theta} = \\frac{2n}{\\sum_{i=1}^{n} \\frac{1}{X_i}}$",
    "steps": [
     "$E(X)=\\int_0^{+\\infty}\\frac{\\theta^2}{x^2}\\mathrm e^{-\\theta/x}dx$，令 $u=\\theta/x$ 得 $E(X)=\\theta\\int_0^{+\\infty}\\mathrm e^{-u}du=\\theta$。",
     "令 $\\overline X=E(X)$，得矩估计量 $\\hat\\theta=\\overline X$。",
     "似然函数 $L(\\theta)=\\theta^{2n}\\prod x_i^{-3}\\exp\\left(-\\theta\\sum\\frac1{x_i}\\right)$，$\\ln L=2n\\ln\\theta-\\theta\\sum\\frac1{x_i}+C$。",
     "$\\frac{d\\ln L}{d\\theta}=\\frac{2n}{\\theta}-\\sum\\frac1{x_i}=0$，得 $\\hat\\theta=\\frac{2n}{\\sum_{i=1}^n 1/X_i}$。"
    ],
    "keyPoints": [
     "矩估计和最大似然估计"
    ],
    "difficulty": "困难",
    "tags": [
     "2013真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2012",
  "year": 2012,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2012 全国统考",
  "title": "2012 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2012 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2012年考研数学(一)真题.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数一/2012考研数一真题及解析.pdf",
   "https://www.csgraduates.com/study_methods/math/math1/2012/",
   "https://raw.githubusercontent.com/lx-ruc/kaoyanshuxue/main/feishu_part_数学一.md"
  ],
  "questions": [
   {
    "id": "m1-2012-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·曲线的渐近线",
    "type": "choice",
    "question": "曲线 $y = \\frac{{x}^{2} + x}{{x}^{2} - 1}$ 的渐近线的条数为(   )",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】 由 $\\lim_{x\\to \\infty}y = 1$ ，得 $y = 1$ 为曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 的水平渐近线；\n\n由 $\\lim_{x\\to 1}y = \\infty$ ，得 $x = 1$ 为曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 的铅直渐近线；\n\n显然 $x = -1$ 不是曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 的铅直渐近线，且曲线没有斜渐近线，\n\n故曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 有两条渐近线，应选(C).\n\n方法点评：本题考查曲线的渐近线. 渐近线是基础而频繁的考点，需要熟练掌握其求法. 曲线的渐近线共有三种，即水平渐近线、铅直渐近线和斜渐近线.\n\n若 $\\lim_{x\\to \\infty}f(x) = A$ ，则 $y = A$ 为曲线 $y = f(x)$ 的水平渐近线；\n\n若 $\\lim_{x\\to a}f(x) = \\infty$ ，则 $x = a$ 为曲线 $y = f(x)$ 的铅直渐近线；\n\n若 $\\lim_{x\\to \\infty}\\frac{f(x)}{x} = a(\\neq 0,\\infty),\\lim_{x\\to \\infty}[f(x) - ax] = b$ ，则 $y = ax + b$ 为曲线 $y = f(x)$ 的斜渐近线.",
    "steps": [
     "由 $\\lim_{x\\to \\infty}y = 1$ ，得 $y = 1$ 为曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 的水平渐近线；",
     "由 $\\lim_{x\\to 1}y = \\infty$ ，得 $x = 1$ 为曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 的铅直渐近线；",
     "显然 $x = -1$ 不是曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 的铅直渐近线，且曲线没有斜渐近线，",
     "故曲线 $y = \\frac{x^2 + x}{x^2 - 1}$ 有两条渐近线，应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "铅直渐近线（排除可去间断点）",
     "水平渐近线",
     "斜渐近线"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数的定义",
    "type": "choice",
    "question": "设函数 $f(x) = \\left(\\mathrm{e}^{x} - 1\\right)\\left(\\mathrm{e}^{2 x} - 2\\right) \\dots \\left(\\mathrm{e}^{n x} - n\\right)$ ，其中 $n$ 为正整数，则 $f^{\\prime}(0) = (\\quad)$",
    "options": [
     "A. $(-1)^{n - 1}(n - 1)!$",
     "B. $(-1)^{n}(n - 1)!$",
     "C. $(-1)^{n - 1} n!$",
     "D. $(-1)^n n!$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A）.\n\n【解】 方法一 由\n\n$$\n\\begin{array}{l} f ^ {\\prime} (x) = \\mathrm {e} ^ {x} (\\mathrm {e} ^ {2 x} - 2) \\dots (\\mathrm {e} ^ {n x} - n) + 2 (\\mathrm {e} ^ {x} - 1) \\mathrm {e} ^ {2 x} (\\mathrm {e} ^ {3 x} - 3) \\dots (\\mathrm {e} ^ {n x} - n) + \\dots + \\\\ n \\left(\\mathrm {e} ^ {x} - 1\\right) \\left(\\mathrm {e} ^ {2 x} - 2\\right) \\dots \\left(\\mathrm {e} ^ {(n - 1) x} - n + 1\\right) \\mathrm {e} ^ {n x}, \\\\ \\end{array}\n$$\n\n得 $f^{\\prime}(0) = (-1)^{n - 1}(n - 1)!$\n\n应选(A).\n\n方法二 由导数的定义，得\n\n$$\nf ^ {\\prime} (0) = \\lim  _ {x \\rightarrow 0} \\frac {f (x) - f (0)}{x} = \\lim  _ {x \\rightarrow 0} \\frac {e ^ {x} - 1}{x} \\left(e ^ {2 x} - 2\\right) \\dots \\left(e ^ {n x} - n\\right) = (- 1) ^ {n - 1} (n - 1)!\n$$\n\n应选(A).",
    "steps": [
     "由\n$$\n\\begin{array}{l} f ^ {\\prime} (x) = \\mathrm {e} ^ {x} (\\mathrm {e} ^ {2 x} - 2) \\dots (\\mathrm {e} ^ {n x} - n) + 2 (\\mathrm {e} ^ {x} - 1) \\mathrm {e} ^ {2 x} (\\mathrm {e} ^ {3 x} - 3) \\dots (\\mathrm {e} ^ {n x} - n) + \\dots + \\\\ n \\left(\\mathrm {e} ^ {x} - 1\\right) \\left(\\mathrm {e} ^ {2 x} - 2\\right) \\dots \\left(\\mathrm {e} ^ {(n - 1) x} - n + 1\\right) \\mathrm {e} ^ {n x}, \\\\ \\end{array}\n$$",
     "得 $f^{\\prime}(0) = (-1)^{n - 1}(n - 1)!$\n应选(A).",
     "故选 A。"
    ],
    "keyPoints": [
     "导数定义",
     "乘积求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "fjh1997 PDF 本题【答案】标为 C，但其推导与 TsekaLuk、csgraduates、lx-ruc 均得 $f'(0)=(-1)^{n-1}(n-1)!$（sympy 对 $n=1\\sim5$ 验算为 $1,-1,2,-6,24$），对应选项 A，取 A。"
   },
   {
    "id": "m1-2012-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·可微的判定",
    "type": "choice",
    "question": "如果函数 $f(x, y)$ 在点 $(0, 0)$ 处连续, 那么下列命题正确的是( )",
    "options": [
     "A. 若极限 $\\lim_{\\substack{x \\to 0 \\\\ y \\to 0}} \\frac{f(x, y)}{|x| + |y|}$ 存在，则 $f(x, y)$ 在点 $(0, 0)$ 处可微",
     "B. 若极限 $\\lim_{\\substack{x \\to 0 \\\\ y \\to 0}} \\frac{f(x, y)}{x^2 + y^2}$ 存在，则 $f(x, y)$ 在点 $(0, 0)$ 处可微",
     "C. 若 $f(x, y)$ 在点 $(0, 0)$ 处可微, 则极限 $\\lim_{\\substack{x \\to 0 \\\\ y \\to 0}} \\frac{f(x, y)}{|x| + |y|}$ 存在",
     "D. 若 $f(x, y)$ 在点 $(0, 0)$ 处可微, 则极限 $\\lim_{\\substack{x \\to 0 \\\\ y \\to 0}} \\frac{f(x, y)}{x^2 + y^2}$ 存在"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 (B).\n\n【解】方法一 由 $f(x,y)$ 在 $(0,0)$ 连续及 $\\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{f(x,y)}{x^2 + y^2}$ 存在，得 $f(0,0) = 0$\n\n取 $y = 0$ ，由 $\\lim_{x\\to 0}\\frac{f(x,0)}{x^2} = \\lim_{x\\to 0}\\frac{f(x,0) - f(0,0)}{x}\\cdot \\frac{1}{x}$ 存在，得 $\\lim_{x\\to 0}\\frac{f(x,0) - f(0,0)}{x} = 0$ 即 $f_{x}^{\\prime}(0,0) = 0$ ，同理 $f_{y}^{\\prime}(0,0) = 0$\n\n由 $\\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{\\Delta z - f_x'(0,0)x - f_y'(0,0)y}{x^2 + y^2} = \\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{f(x,y)}{x^2 + y^2}$ 存在，得\n\n$\\Delta z - f_x'(0,0)x - f_y'(0,0)y = o(\\rho)$ ，故 $f(x,y)$ 在(0，0）处可微，应选(B).\n\n方法二 由 $\\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{f(x,y)}{x^2 + y^2}$ 存在，得 $f(0,0) = 0$\n\n令 $\\rho = \\sqrt{x^2 + y^2}$ ，设 $\\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{f(x,y)}{x^2 + y^2} = A$ ，则 $\\Delta z = f(x,y) - f(0,0) = 0\\cdot x + 0\\cdot y + o(\\rho)$ ，由可微的定义得 $f(x,y)$ 在(0，0）处可微，应选(B).\n\n方法三 取 $f(x, y) = |x| + |y|$ ， $\\lim_{\\substack{x \\to 0 \\\\ y \\to 0}} \\frac{f(x, y)}{|x| + |y|} = 1$ ，因为 $\\lim_{x \\to 0} \\frac{f(x, 0) - f(0, 0)}{x} = \\lim_{x \\to 0} \\frac{|x|}{x}$ 不存在，所以 $f(x, y)$ 在 $(0, 0)$ 处对 $x$ 不可偏导，由对称性， $f(x, y)$ 在 $(0, 0)$ 处对 $y$ 也不可偏导，于是 $f(x, y)$ 在 $(0, 0)$ 处不可微，（A）不对；\n\n取 $f(x,y) = x$ ，显然 $f(x,y)$ 在(0，0）处可微，因为 $\\lim_{x\\to 0}\\frac{f(x,0)}{|x|} = \\lim_{x\\to 0}\\frac{x}{|x|}$ 不存在，所以 $\\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{f(x,y)}{|x| + |y|}$ 不存在，（C）不对；\n\n取 $f(x,y) = xy$ ，因为 $f(x,y)$ 连续可偏导，所以 $f(x,y)$ 在(0,0)处可微，但 $\\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{f(x,y)}{x^2 + y^2}$ 不存在，（D）不对，应选(B).\n\n方法点评：本题考查二元函数可微的判断. 判断二元函数 $f(x, y)$ 在点 $(x_0, y_0)$ 处可微一般有如下几个方法：\n\n(1) 若 $f(x, y)$ 连续可偏导，则 $f(x, y)$ 在 $(x_0, y_0)$ 处可微；\n(2) 若 $\\Delta z = f(x, y) - f(x_0, y_0) = A(x - x_0) + B(y - y_0) + o(\\sqrt{(x - x_0)^2 + (y - y_0)^2})$ 则 $f(x, y)$ 在 $(x_0, y_0)$ 处可微；\n\n(3) 若 $f(x, y)$ 在 $(x_0, y_0)$ 处可偏导，则 $f(x, y)$ 在 $(x_0, y_0)$ 处可微的充分必要条件是\n\n$$\n\\lim  _ {x \\rightarrow x _ {0} \\atop y \\rightarrow y _ {0}} \\frac {f (x , y) - f (x _ {0} , y _ {0}) - f _ {x} ^ {\\prime} (x _ {0} , y _ {0}) (x - x _ {0}) - f _ {y} ^ {\\prime} (x _ {0} , y _ {0}) (y - y _ {0})}{\\rho} = 0,\n$$\n\n其中 $\\rho = \\sqrt{(x - x_0)^2 + (y - y_0)^2}$",
    "steps": [
     "由 $f(x,y)$ 在 $(0,0)$ 连续及 $\\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{f(x,y)}{x^2 + y^2}$ 存在，得 $f(0,0) = 0$",
     "取 $y = 0$ ，由 $\\lim_{x\\to 0}\\frac{f(x,0)}{x^2} = \\lim_{x\\to 0}\\frac{f(x,0) - f(0,0)}{x}\\cdot \\frac{1}{x}$ 存在，得 $\\lim_{x\\to 0}\\frac{f(x,0) - f(0,0)}{x} = 0$ 即 $f_{x}^{\\prime}(0,0) = 0$ ，同理 $f_{y}^{\\prime}(0,0) = 0$",
     "由 $\\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{\\Delta z - f_x'(0,0)x - f_y'(0,0)y}{x^2 + y^2} = \\lim_{\\substack{x\\to 0\\\\ y\\to 0}}\\frac{f(x,y)}{x^2 + y^2}$ 存在，得",
     "$\\Delta z - f_x'(0,0)x - f_y'(0,0)y = o(\\rho)$ ，故 $f(x,y)$ 在(0，0）处可微，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "可微的定义",
     "偏导数存在",
     "极限与连续"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分比较大小",
    "type": "choice",
    "question": "设 $I_{k} = \\int_{0}^{k\\pi}\\mathrm{e}^{x^{2}}\\sin x\\mathrm{d}x(k = 1,2,3)$ , 则有( )",
    "options": [
     "A. $I_{1} < I_{2} < I_{3}$",
     "B. $I_{3} < I_{2} < I_{1}$",
     "C. $I_{2} < I_{3} < I_{1}$",
     "D. $I_{2} < I_{1} < I_{3}$"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】 由 $I_{2} - I_{1} = \\int_{\\pi}^{2\\pi}\\mathrm{e}^{x^{2}}\\sin x\\mathrm{d}x <   0$ ，得 $I_{1} > I_{2}$\n\n由 $I_{3} - I_{2} = \\int_{2\\pi}^{3\\pi}\\mathrm{e}^{x^{2}}\\sin x\\mathrm{d}x > 0$ ，得 $I_{2} <   I_{3}$\n\n$$\nI _ {3} - I _ {1} = \\int_ {\\pi} ^ {3 \\pi} \\mathrm {e} ^ {x ^ {2}} \\sin x \\mathrm {d} x = \\int_ {\\pi} ^ {2 \\pi} \\mathrm {e} ^ {x ^ {2}} \\sin x \\mathrm {d} x + \\int_ {2 \\pi} ^ {3 \\pi} \\mathrm {e} ^ {x ^ {2}} \\sin x \\mathrm {d} x,\n$$\n\n而 $\\int_{2\\pi}^{3\\pi}\\mathrm{e}^{x^2}\\sin x\\mathrm{d}x = \\int_{\\pi}^{2\\pi}\\mathrm{e}^{(t + \\pi)^2}\\sin (t + \\pi)\\mathrm{d}t = -\\int_{\\pi}^{2\\pi}\\mathrm{e}^{(x + \\pi)^2}\\sin x\\mathrm{d}x,$\n\n由 $I_{3} - I_{1} = \\int_{\\pi}^{2\\pi}\\left[\\mathrm{e}^{x^{2}} - \\mathrm{e}^{(x + \\pi)^{2}}\\right]\\sin x\\mathrm{d}x > 0$ ，得 $I_{1} < I_{3}$ ，于是 $I_{2} < I_{1} < I_{3}$ ，应选(D).",
    "steps": [
     "由 $I_{2} - I_{1} = \\int_{\\pi}^{2\\pi}\\mathrm{e}^{x^{2}}\\sin x\\mathrm{d}x <   0$ ，得 $I_{1} > I_{2}$",
     "由 $I_{3} - I_{2} = \\int_{2\\pi}^{3\\pi}\\mathrm{e}^{x^{2}}\\sin x\\mathrm{d}x > 0$ ，得 $I_{2} <   I_{3}$\n$$\nI _ {3} - I _ {1} = \\int_ {\\pi} ^ {3 \\pi} \\mathrm {e} ^ {x ^ {2}} \\sin x \\mathrm {d} x = \\int_ {\\pi} ^ {2 \\pi} \\mathrm {e} ^ {x ^ {2}} \\sin x \\mathrm {d} x + \\int_ {2 \\pi} ^ {3 \\pi} \\mathrm {e} ^ {x ^ {2}} \\sin x \\mathrm {d} x,\n$$",
     "而 $\\int_{2\\pi}^{3\\pi}\\mathrm{e}^{x^2}\\sin x\\mathrm{d}x = \\int_{\\pi}^{2\\pi}\\mathrm{e}^{(t + \\pi)^2}\\sin (t + \\pi)\\mathrm{d}t = -\\int_{\\pi}^{2\\pi}\\mathrm{e}^{(x + \\pi)^2}\\sin x\\mathrm{d}x,$",
     "由 $I_{3} - I_{1} = \\int_{\\pi}^{2\\pi}\\left[\\mathrm{e}^{x^{2}} - \\mathrm{e}^{(x + \\pi)^{2}}\\right]\\sin x\\mathrm{d}x > 0$ ，得 $I_{1} < I_{3}$ ，于是 $I_{2} < I_{1} < I_{3}$ ，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "积分区间可加性",
     "换元比较",
     "被积函数符号"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量组·线性相关性",
    "type": "choice",
    "question": "设 $\\pmb{\\alpha}_{1} = \\begin{pmatrix} 0 \\\\ 0 \\\\ c_{1} \\end{pmatrix}, \\pmb{\\alpha}_{2} = \\begin{pmatrix} 0 \\\\ 1 \\\\ c_{2} \\end{pmatrix}, \\pmb{\\alpha}_{3} = \\begin{pmatrix} 1 \\\\ -1 \\\\ c_{3} \\end{pmatrix}, \\pmb{\\alpha}_{4} = \\begin{pmatrix} -1 \\\\ 1 \\\\ c_{4} \\end{pmatrix}$ , 其中 $c_{1}, c_{2}, c_{3}, c_{4}$ 为任意常数, 则下列向量组线性相关的为( )",
    "options": [
     "A. $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$",
     "B. $\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{4}$",
     "C. $\\alpha_{1}, \\alpha_{3}, \\alpha_{4}$",
     "D. $\\alpha_{2}, \\alpha_{3}, \\alpha_{4}$"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】方法一 $\\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{4} = \\begin{pmatrix}0\\\\ 0\\\\ c_{3} + c_{4}\\end{pmatrix}$ ，因为 $\\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{4}$ 与 $\\pmb{\\alpha}_{1}$ 成比例，所以 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{4}$ 线性相关，故 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{3},\\pmb{\\alpha}_{4}$ 线性相关，应选(C).\n\n方法二 因为 $|\\pmb{\\alpha}_1, \\pmb{\\alpha}_3, \\pmb{\\alpha}_4| = \\left| \\begin{array}{ccc} 0 & 1 & -1 \\\\ 0 & -1 & 1 \\\\ c_1 & c_3 & c_4 \\end{array} \\right| = 0$ ，所以 $\\pmb{\\alpha}_1, \\pmb{\\alpha}_3, \\pmb{\\alpha}_4$ 线性相关，应选(C).",
    "steps": [
     "$\\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{4} = \\begin{pmatrix}0\\\\ 0\\\\ c_{3} + c_{4}\\end{pmatrix}$ ，因为 $\\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{4}$ 与 $\\pmb{\\alpha}_{1}$ 成比例，所以 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{4}$ 线性相关，故 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{3},\\pmb{\\alpha}_{4}$ 线性相关，应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "三阶行列式为零则相关",
     "含任意常数的向量组"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2012-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "特征值与特征向量·相似对角化",
    "type": "choice",
    "question": "设 $A$ 为3阶矩阵， $P$ 为3阶可逆矩阵，且 $P^{-1}AP = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$ . 若 $P = (\\alpha_{1},\\alpha_{2},\\alpha_{3})$ ， $Q = (\\alpha_{1} + \\alpha_{2},\\alpha_{2},\\alpha_{3})$ ，则 $Q^{-1}AQ = (\\quad)$",
    "options": [
     "A. $\\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 2 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$",
     "B. $\\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 2 \\end{array} \\right)$",
     "C. $\\left( \\begin{array}{lll}2 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 2 \\end{array} \\right)$",
     "D. $\\left( \\begin{array}{lll}2 & 0 & 0\\\\ 0 & 2 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 (B).\n\n【解】 由 $Q = (\\pmb{\\alpha}_1 + \\pmb{\\alpha}_2, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3) = \\pmb{P} \\begin{pmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ ,\n\n得 $Q^{-1}AQ = \\begin{pmatrix} 1 & 0 & 0\\\\ 1 & 1 & 0\\\\ 0 & 0 & 1 \\end{pmatrix} ^{-1}\\pmb{P}^{-1}\\pmb {A}\\pmb {P}\\begin{pmatrix} 1 & 0 & 0\\\\ 1 & 1 & 0\\\\ 0 & 0 & 1 \\end{pmatrix}$\n\n$$\n= \\left( \\begin{array}{c c c} 1 & 0 & 0 \\\\ - 1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right) \\left( \\begin{array}{c c c} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{array} \\right) \\left( \\begin{array}{c c c} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right) = \\left( \\begin{array}{c c c} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{array} \\right),\n$$\n\n应选(B).",
    "steps": [
     "由 $Q = (\\pmb{\\alpha}_1 + \\pmb{\\alpha}_2, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3) = \\pmb{P} \\begin{pmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ ,",
     "得 $Q^{-1}AQ = \\begin{pmatrix} 1 & 0 & 0\\\\ 1 & 1 & 0\\\\ 0 & 0 & 1 \\end{pmatrix} ^{-1}\\pmb{P}^{-1}\\pmb {A}\\pmb {P}\\begin{pmatrix} 1 & 0 & 0\\\\ 1 & 1 & 0\\\\ 0 & 0 & 1 \\end{pmatrix}$\n$$\n= \\left( \\begin{array}{c c c} 1 & 0 & 0 \\\\ - 1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right) \\left( \\begin{array}{c c c} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{array} \\right) \\left( \\begin{array}{c c c} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right) = \\left( \\begin{array}{c c c} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{array} \\right),\n$$\n应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "$Q=P\\cdot$初等矩阵",
     "同一特征值的特征向量线性组合仍为特征向量"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2012-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·独立指数分布",
    "type": "choice",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立, 且分别服从参数为 1 与参数为 4 的指数分布, 则 $P\\{X < Y\\} = (\\quad)$",
    "options": [
     "A. $\\frac{1}{5}$",
     "B. $\\frac{1}{3}$",
     "C. $\\frac{2}{3}$",
     "D. $\\frac{4}{5}$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A).\n\n【解】 $X$ 的密度函数为 $f_{X}(x) = \\left\\{ \\begin{array}{ll}\\mathrm{e}^{-x}, & x > 0,\\\\ 0, & x\\leqslant 0; \\end{array} \\right.$\n\n$Y$ 的密度函数为 $f_{Y}(y) = \\left\\{ \\begin{array}{ll}4\\mathrm{e}^{-4y}, & y > 0,\\\\ 0, & y\\leqslant 0. \\end{array} \\right.$\n\n因为 $X, Y$ 独立，所以 $X, Y$ 的联合密度为\n\n$$\nf (x  , y) = f _ {X} (x) f _ {Y} (y) = \\left\\{ \\begin{array}{l l} 4 \\mathrm {e} ^ {- (x + 4 y)}  , & x > 0, y > 0, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n于是 $P\\{X < Y\\} = \\iint_{x < y} f(x, y) \\, \\mathrm{d}x \\, \\mathrm{d}y = \\int_{0}^{+\\infty} \\mathrm{e}^{-x} \\, \\mathrm{d}x \\int_{x}^{+\\infty} 4 \\mathrm{e}^{-4y} \\, \\mathrm{d}y = \\int_{0}^{+\\infty} \\mathrm{e}^{-5x} \\, \\mathrm{d}x = \\frac{1}{5}$ ,\n\n应选(A).",
    "steps": [
     "$X$ 的密度函数为 $f_{X}(x) = \\left\\{ \\begin{array}{ll}\\mathrm{e}^{-x}, & x > 0,\\\\ 0, & x\\leqslant 0; \\end{array} \\right.$",
     "$Y$ 的密度函数为 $f_{Y}(y) = \\left\\{ \\begin{array}{ll}4\\mathrm{e}^{-4y}, & y > 0,\\\\ 0, & y\\leqslant 0. \\end{array} \\right.$",
     "因为 $X, Y$ 独立，所以 $X, Y$ 的联合密度为\n$$\nf (x  , y) = f _ {X} (x) f _ {Y} (y) = \\left\\{ \\begin{array}{l l} 4 \\mathrm {e} ^ {- (x + 4 y)}  , & x > 0, y > 0, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$",
     "于是 $P\\{X < Y\\} = \\iint_{x < y} f(x, y) \\, \\mathrm{d}x \\, \\mathrm{d}y = \\int_{0}^{+\\infty} \\mathrm{e}^{-x} \\, \\mathrm{d}x \\int_{x}^{+\\infty} 4 \\mathrm{e}^{-4y} \\, \\mathrm{d}y = \\int_{0}^{+\\infty} \\mathrm{e}^{-5x} \\, \\mathrm{d}x = \\frac{1}{5}$ ,\n应选(A).",
     "故选 A。"
    ],
    "keyPoints": [
     "联合密度",
     "二重积分求概率"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2012-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "数字特征·相关系数",
    "type": "choice",
    "question": "将长度为 $1 \\mathrm{~m}$ 的木棒随机地截成两段, 则两段长度的相关系数为 ( )",
    "options": [
     "A. 1",
     "B. $\\frac{1}{2}$",
     "C. $-\\frac{1}{2}$",
     "D. -1"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】方法一 设两段长度分别为 $X, Y$ ，则 $X + Y = 1$ 或 $Y = -X + 1$ .\n\n由 $P\\{Y = -X + 1\\} = 1$ ，得 $\\rho_{XY} = -1$ ，应选(D).\n\n方法二\n\n设两段长度为 $X, Y$ ，则 $X \\sim U(0,1)$ ，且 $Y = -X + 1$ .\n\n由 $X\\sim U(0,1)$ 得 $f_{X}(x) = \\left\\{ \\begin{array}{ll}1, & 0 <   x <   1,\\\\ 0, & \\text{其他}. \\end{array} \\right.$\n\n$$\nE (X) = \\int_ {0} ^ {1} x \\mathrm {d} x = \\frac {1}{2}, \\quad E (Y) = E (- X + 1) = - E (X) + 1 = \\frac {1}{2},\n$$\n\n$$\nE (X Y) = E [ X (- X + 1) ] = - E (X ^ {2}) + E (X) = - \\int_ {0} ^ {1} x ^ {2} \\mathrm {d} x + \\frac {1}{2} = \\frac {1}{6},\n$$\n\n则 $\\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = \\frac{1}{6} - \\frac{1}{4} = -\\frac{1}{12}$ ;\n\n由 $E(X^2) = \\int_0^1 x^2\\mathrm{d}x = \\frac{1}{3}$ 得 $D(X) = E(X^{2}) - (EX)^{2} = \\frac{1}{3} -\\frac{1}{4} = \\frac{1}{12},$\n\n[ D(Y) = D(-X + 1) = D(X) = \\frac{1}{12} ]，则 $\\rho_{XY} = \\frac{\\operatorname{Cov}(X, Y)}{\\sqrt{D(X)} \\cdot \\sqrt{D(Y)}} = -1$ ，应选(D).\n\n方法点评：本题考查两个随机变量的相关系数.相关系数的计算公式为\n\n$\\rho_{XY} = \\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{D(X)}\\cdot\\sqrt{D(Y)}}$ ，注意以下两个结论：\n\n(1) $\\rho_{XY} = -1$ 的充分必要条件为 $P\\{Y = aX + b\\} = 1 (a < 0)$ ;\n(2) $\\rho_{\\mathrm{XY}} = 1$ 的充分必要条件为 $P\\{Y = aX + b\\} = 1 (a > 0)$ .",
    "steps": [
     "设两段长度分别为 $X, Y$ ，则 $X + Y = 1$ 或 $Y = -X + 1$ .",
     "由 $P\\{Y = -X + 1\\} = 1$ ，得 $\\rho_{XY} = -1$ ，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "$Y=-X+1$ 线性关系",
     "$\\rho=-1$"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2012-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·二阶常系数线性方程",
    "type": "blank",
    "question": "若函数 $f(x)$ 满足方程 $f^{\\prime \\prime}(x) + f^{\\prime}(x) - 2f(x) = 0$ 及 $f^{\\prime \\prime}(x) + f(x) = 2\\mathrm{e}^{x}$ ，则 $f(x) = \\_ .$",
    "correctAnswer": "$\\mathrm{e}^{x}$",
    "explanation": "【答案】 $\\mathrm{e}^x$\n\n【解】由观察知 $f^{\\prime \\prime}(x) + f(x) = 2\\mathrm{e}^{x}$ 的一特解为 $f(x) = \\mathrm{e}^{x}$\n\n将其代入 $f^{\\prime \\prime}(x) + f^{\\prime}(x) - 2f(x) = 0$ 中满足，故 $f(x) = \\mathrm{e}^{x}$",
    "steps": [
     "由观察知 $f^{\\prime \\prime}(x) + f(x) = 2\\mathrm{e}^{x}$ 的一特解为 $f(x) = \\mathrm{e}^{x}$",
     "将其代入 $f^{\\prime \\prime}(x) + f^{\\prime}(x) - 2f(x) = 0$ 中满足，故 $f(x) = \\mathrm{e}^{x}$",
     "故应填 $\\mathrm{e}^{x}$。"
    ],
    "keyPoints": [
     "齐次方程通解",
     "联立确定解"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分计算",
    "type": "blank",
    "question": "$\\int_0^2 x\\sqrt{2x - x^2}\\mathrm{d}x = \\underline{\\quad}$",
    "correctAnswer": "$\\dfrac{\\pi}{2}$",
    "explanation": "【答案】 $\\frac{\\pi}{2}$ .\n\n【解】 $\\int_0^2 x\\sqrt{2x - x^2}\\mathrm{d}x = \\int_0^2 [(x - 1) + 1]\\sqrt{1 - (x - 1)^2}\\mathrm{d}(x - 1)$\n\n$$\n\\begin{array}{l} = \\int_ {- 1} ^ {1} (x + 1) \\sqrt {1 - x ^ {2}} d x = \\int_ {- 1} ^ {1} \\sqrt {1 - x ^ {2}} d x \\\\ = 2 \\int_ {0} ^ {1} \\sqrt {1 - x ^ {2}} d x = \\frac {\\pi}{2}. \\\\ \\end{array}\n$$\n\n方法点评：本题考查定积分的计算。当积分表达式中出现根号，且根号内为二次多项式，一般采用配方法，再换元。需要注意如下几个结论：\n\n(1) $\\int_{-a}^{a} f(x) \\, \\mathrm{d}x = \\int_{0}^{a} [f(x) + f(-x)] \\, \\mathrm{d}x$ ;\n(2) 含 $\\sqrt{a^2 - x^2}$ 的积分，注意使用三角代换 $x = a\\sin t$\n\n特别地，根据定积分的几何意义有 $\\int_{0}^{a}\\sqrt{a^2 - x^2}\\mathrm{d}x = \\frac{\\pi}{4} a^2.$",
    "steps": [
     "$\\int_0^2 x\\sqrt{2x - x^2}\\mathrm{d}x = \\int_0^2 [(x - 1) + 1]\\sqrt{1 - (x - 1)^2}\\mathrm{d}(x - 1)$\n$$\n\\begin{array}{l} = \\int_ {- 1} ^ {1} (x + 1) \\sqrt {1 - x ^ {2}} d x = \\int_ {- 1} ^ {1} \\sqrt {1 - x ^ {2}} d x \\\\ = 2 \\int_ {0} ^ {1} \\sqrt {1 - x ^ {2}} d x = \\frac {\\pi}{2}. \\\\ \\end{array}\n$$",
     "故应填 $\\dfrac{\\pi}{2}$。"
    ],
    "keyPoints": [
     "换元 $x-1=t$",
     "奇偶性",
     "定积分几何意义"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·梯度",
    "type": "blank",
    "question": "$\\mathbf{grad}\\left(xy + \\frac{z}{y}\\right)\\bigg|_{(2,1,1)} = \\underline{\\quad}.$",
    "correctAnswer": "$\\boldsymbol i+\\boldsymbol j+\\boldsymbol k$（即 $\\{1,1,1\\}$）",
    "explanation": "【答案】 $i + j + k$\n\n【解】 令 $f(x,y,z) = xy + \\frac{z}{y}$\n\n$$\n\\operatorname {g r a d} \\left(x y + \\frac {z}{y}\\right) = \\left\\{\\frac {\\partial f}{\\partial x}, \\frac {\\partial f}{\\partial y}, \\frac {\\partial f}{\\partial z} \\right\\} = \\left\\{y, x - \\frac {z}{y ^ {2}}, \\frac {1}{y} \\right\\},\n$$\n\n于是 $\\mathbf{grad}\\left(xy + \\frac{z}{y}\\right)\\big|_{(2,1,1)} = \\{1,1,1\\} = i + j + k.$",
    "steps": [
     "令 $f(x,y,z) = xy + \\frac{z}{y}$\n$$\n\\operatorname {g r a d} \\left(x y + \\frac {z}{y}\\right) = \\left\\{\\frac {\\partial f}{\\partial x}, \\frac {\\partial f}{\\partial y}, \\frac {\\partial f}{\\partial z} \\right\\} = \\left\\{y, x - \\frac {z}{y ^ {2}}, \\frac {1}{y} \\right\\},\n$$",
     "于是 $\\mathbf{grad}\\left(xy + \\frac{z}{y}\\right)\\big|_{(2,1,1)} = \\{1,1,1\\} = i + j + k.$",
     "故应填 $\\boldsymbol i+\\boldsymbol j+\\boldsymbol k$（即 $\\{1,1,1\\}$）。"
    ],
    "keyPoints": [
     "偏导数",
     "梯度"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第一类曲面积分",
    "type": "blank",
    "question": "设 $\\Sigma = \\{(x, y, z) \\mid x + y + z = 1, x \\geqslant 0, y \\geqslant 0, z \\geqslant 0\\}$ , 则 $\\iint_{\\Sigma} y^2 \\mathrm{d}S = \\underline{\\quad}$ .",
    "correctAnswer": "$\\dfrac{\\sqrt3}{12}$",
    "explanation": "【答案】 $\\frac{\\sqrt{3}}{12}$ .\n\n【解】令 $\\Sigma :z = 1 - x - y((x,y)\\in D)$ ，其中 $D = \\{(x,y)\\mid x + y\\leqslant 1,x\\geqslant 0,y\\geqslant 0\\}$\n\n则 $\\iint_{\\Sigma} y^2 \\, \\mathrm{d}S = \\iint_{D} y^2 \\cdot \\sqrt{1 + \\left(\\frac{\\partial z}{\\partial x}\\right)^2 + \\left(\\frac{\\partial z}{\\partial y}\\right)^2} \\, \\mathrm{d}x \\, \\mathrm{d}y$\n\n$$\n= \\sqrt {3} \\iint_ {D} y ^ {2} d x d y = \\sqrt {3} \\int_ {0} ^ {1} y ^ {2} d y \\int_ {0} ^ {1 - y} d x = \\sqrt {3} \\int_ {0} ^ {1} y ^ {2} (1 - y) d y = \\frac {\\sqrt {3}}{1 2}.\n$$",
    "steps": [
     "令 $\\Sigma :z = 1 - x - y((x,y)\\in D)$ ，其中 $D = \\{(x,y)\\mid x + y\\leqslant 1,x\\geqslant 0,y\\geqslant 0\\}$",
     "则 $\\iint_{\\Sigma} y^2 \\, \\mathrm{d}S = \\iint_{D} y^2 \\cdot \\sqrt{1 + \\left(\\frac{\\partial z}{\\partial x}\\right)^2 + \\left(\\frac{\\partial z}{\\partial y}\\right)^2} \\, \\mathrm{d}x \\, \\mathrm{d}y$\n$$\n= \\sqrt {3} \\iint_ {D} y ^ {2} d x d y = \\sqrt {3} \\int_ {0} ^ {1} y ^ {2} d y \\int_ {0} ^ {1 - y} d x = \\sqrt {3} \\int_ {0} ^ {1} y ^ {2} (1 - y) d y = \\frac {\\sqrt {3}}{1 2}.\n$$",
     "故应填 $\\dfrac{\\sqrt3}{12}$。"
    ],
    "keyPoints": [
     "曲面投影",
     "$\\mathrm dS=\\sqrt3\\,\\mathrm dx\\mathrm dy$"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "blank",
    "question": "设 $\\pmb{\\alpha}$ 为3维单位列向量， $E$ 为3阶单位矩阵，则矩阵 $E - \\alpha \\alpha^{\\mathrm{T}}$ 的秩为",
    "correctAnswer": "2",
    "explanation": "【答案】2.\n\n【解】方法一 取 $\\pmb{\\alpha} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ , 由 $\\pmb{E} - \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} = \\begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ , 得 $\\pmb{E} - \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}$ 的秩为2.\n\n方法二 令 $\\mathbf{A} = \\mathbf{E} - \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}$ ，则 $A^{2} = (E - \\alpha \\alpha^{\\mathrm{T}})(E - \\alpha \\alpha^{\\mathrm{T}}) = E - \\alpha \\alpha^{\\mathrm{T}} = A.$\n\n由 $A(E - A) = O$ ，得 $r(A) + r(E - A)\\leqslant 3.$\n\n又由 $r(\\mathbf{A}) + r(\\mathbf{E} - \\mathbf{A})\\geqslant r(\\mathbf{E}) = 3$ ，得 $r(A) + r(E - A) = 3.$\n\n而 $r(\\mathbf{E} - \\mathbf{A}) = r(\\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}) = r(\\pmb{\\alpha}) = 1$ ，所以 $r(\\mathbf{A}) = r(\\mathbf{E} - \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}) = 2.$\n\n方法点评：本题考查矩阵的秩\n\n研究由向量乘法形成的矩阵的秩时，通常使用矩阵的幂阵，本题很容易想到计算 $A^2$ 与 $\\pmb{A}$ 的关系.另外注意本题 $E - \\alpha \\alpha^{\\mathrm{T}}$ 与具体的 $\\pmb{\\alpha}$ 无关，可以采用举例法.",
    "steps": [
     "取 $\\pmb{\\alpha} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ , 由 $\\pmb{E} - \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} = \\begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ , 得 $\\pmb{E} - \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}$ 的秩为2.",
     "故应填 2。"
    ],
    "keyPoints": [
     "$\\alpha\\alpha^{\\mathrm T}$ 的特征值",
     "实对称矩阵秩等于非零特征值个数"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2012-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率·条件概率",
    "type": "blank",
    "question": "设 $A, B, C$ 是随机事件， $A$ 与 $C$ 互不相容， $P(AB) = \\frac{1}{2}, P(C) = \\frac{1}{3}$ ，则 $P(AB \\mid \\overline{C}) =$ ______.",
    "correctAnswer": "$\\dfrac34$",
    "explanation": "【答案】 $\\frac{3}{4}$ .\n\n【解】 因为 $A, C$ 互不相容，所以\n\n$$\nP (A B \\mid \\bar {C}) = \\frac {P (A B \\bar {C})}{P (\\bar {C})} = \\frac {P (A B) - P (A B C)}{1 - P (C)} = \\frac {P (A B)}{1 - P (C)} = \\frac {3}{4}.\n$$",
    "steps": [
     "因为 $A, C$ 互不相容，所以\n$$\nP (A B \\mid \\bar {C}) = \\frac {P (A B \\bar {C})}{P (\\bar {C})} = \\frac {P (A B) - P (A B C)}{1 - P (C)} = \\frac {P (A B)}{1 - P (C)} = \\frac {3}{4}.\n$$",
     "故应填 $\\dfrac34$。"
    ],
    "keyPoints": [
     "互不相容",
     "条件概率公式"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2012-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·不等式证明",
    "type": "analysis",
    "question": "证明: $x \\ln \\frac{1 + x}{1 - x} + \\cos x \\geqslant 1 + \\frac{x^2}{2} (-1 < x < 1)$ .",
    "correctAnswer": "证明见解析",
    "explanation": "【证明】 方法一 令 $f(x) = x\\ln \\frac{1 + x}{1 - x} +\\cos x - \\frac{x^2}{2} -1,$\n\n$$\nf ^ {\\prime} (x) = \\ln \\frac {1 + x}{1 - x} + \\frac {2 x}{1 - x ^ {2}} - \\sin x - x, \\quad f ^ {\\prime \\prime} (x) = \\frac {4}{(1 - x ^ {2}) ^ {2}} - 1 - \\cos x.\n$$\n\n当 $-1 < x < 1$ 时，因为 $\\frac{4}{(1 - x^2)^2} \\geqslant 4, 1 + \\cos x \\leqslant 2$ ，所以 $f''(x) > 0$ .\n\n又因为 $f^{\\prime}(0) = 0$ ，所以 $\\left\\{ \\begin{array}{ll}f^{\\prime}(x) <   0, & -1 <   x <   0,\\\\ f^{\\prime}(x) > 0, & 0 <   x <   1, \\end{array} \\right.$ 于是 $x = 0$ 为 $f(x)$ 在 $(-1,1)$ 内的最小值点，而 $f(0) = 0$ ，故当一 $1 <   x <   1$ 时， $f(x)\\geqslant 0$ ，即 $x\\ln {\\frac{1 + x}{1 - x}} + \\cos x\\geqslant 1 + \\frac{x^2}{2}$\n\n方法二 令 $f(x) = x \\ln \\frac{1 + x}{1 - x} + \\cos x - \\frac{x^2}{2} - 1$ ， $f(0) = 0$ .\n\n因为 $f(-x) = f(x)$ ，所以 $f(x)$ 为偶函数，只需要研究[0,1）内的情形.\n\n$$\nf ^ {\\prime} (x) = \\ln \\frac {1 + x}{1 - x} + \\frac {2 x}{1 - x ^ {2}} - \\sin x - x = \\ln \\frac {1 + x}{1 - x} + \\frac {1}{1 - x} - \\frac {1}{1 + x} - \\sin x - x, f ^ {\\prime} (0) = 0,\n$$\n\n$$\nf ^ {\\prime \\prime} (x) = \\frac {1}{1 + x} + \\frac {1}{1 - x} + \\frac {1}{(1 - x) ^ {2}} + \\frac {1}{(1 + x) ^ {2}} - \\cos x - 1, \\quad f ^ {\\prime \\prime} (0) = 2,\n$$\n\n$$\nf ^ {\\prime \\prime} (x) = \\frac {1}{(1 - x) ^ {2}} - \\frac {1}{(1 + x) ^ {2}} + \\frac {2}{(1 - x) ^ {3}} - \\frac {2}{(1 + x) ^ {3}} + \\sin x > 0,\n$$\n\n由 $\\left\\{ \\begin{array}{l} f^{\\prime \\prime}(0) = 2, \\\\ f^{\\prime \\prime}(x) > 0 (0 < x < 1), \\end{array} \\right.$ 得 $f^{\\prime \\prime}(x) > 2 > 0 (0 < x < 1)$ ;\n\n再由 $\\left\\{ \\begin{array}{l} f^{\\prime}(0) = 0, \\\\ f^{\\prime \\prime}(x) > 0 (0 < x < 1), \\end{array} \\right.$ 得 $f^{\\prime}(x) > 0 (0 < x < 1)$ ;\n\n由 $\\left\\{ \\begin{array}{l} f(0) = 0, \\\\ f'(x) > 0 (0 < x < 1), \\end{array} \\right.$ 得 $f(x) > 0 (0 < x < 1)$ ，\n\n故当 $-1 < x < 1$ 时， $x\\ln \\frac{1 + x}{1 - x} + \\cos x \\geqslant 1 + \\frac{x^2}{2}$ .\n\n方法点评：证明函数不等式是重要考查点，一般采用单调性进行证明，根据导数或高阶导数符号最终确定函数的单调性，根据函数在某一点的符号情况得到所证的不等式.",
    "steps": [
     "令 $f(x) = x\\ln \\frac{1 + x}{1 - x} +\\cos x - \\frac{x^2}{2} -1,$\n$$\nf ^ {\\prime} (x) = \\ln \\frac {1 + x}{1 - x} + \\frac {2 x}{1 - x ^ {2}} - \\sin x - x, \\quad f ^ {\\prime \\prime} (x) = \\frac {4}{(1 - x ^ {2}) ^ {2}} - 1 - \\cos x.\n$$",
     "当 $-1 < x < 1$ 时，因为 $\\frac{4}{(1 - x^2)^2} \\geqslant 4, 1 + \\cos x \\leqslant 2$ ，所以 $f''(x) > 0$ .",
     "又因为 $f^{\\prime}(0) = 0$ ，所以 $\\left\\{ \\begin{array}{ll}f^{\\prime}(x) <   0, & -1 <   x <   0,\\\\ f^{\\prime}(x) > 0, & 0 <   x <   1, \\end{array} \\right.$ 于是 $x = 0$ 为 $f(x)$ 在 $(-1,1)$ 内的最小值点，而 $f(0) = 0$ ，故当一 $1 <   x <   1$ 时， $f(x)\\geqslant 0$ ，即 $x\\ln {\\frac{1 + x}{1 - x}} + \\cos x\\geqslant 1 + \\frac{x^2}{2}$"
    ],
    "keyPoints": [
     "构造辅助函数",
     "奇偶性",
     "导数判单调"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·无条件极值",
    "type": "analysis",
    "question": "求函数 $f(x,y) = x\\mathrm{e}^{-\\frac{x^2 + y^2}{2}}$ 的极值",
    "correctAnswer": "极大值 $f(1,0)=\\mathrm{e}^{-\\frac12}$，极小值 $f(-1,0)=-\\mathrm{e}^{-\\frac12}$",
    "explanation": "【解】 令 $\\left\\{ \\begin{array}{l} f_{x}^{\\prime} = (1 - x^{2})\\mathrm{e}^{-\\frac{x^{2} + y^{2}}{2}} = 0, \\\\ f_{y}^{\\prime} = -xy\\mathrm{e}^{-\\frac{x^{2} + y^{2}}{2}} = 0, \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l} x = 1, \\\\ y = 0 \\end{array} \\right.$ 或 $\\left\\{ \\begin{array}{l} x = -1, \\\\ y = 0. \\end{array} \\right.$\n\n$$\nf _ {x x} ^ {\\prime \\prime} = x (x ^ {2} - 3) \\mathrm {e} ^ {- \\frac {x ^ {2} + y ^ {2}}{2}}, \\quad f _ {x y} ^ {\\prime \\prime} = y (x ^ {2} - 1) \\mathrm {e} ^ {- \\frac {x ^ {2} + y ^ {2}}{2}}, \\quad f _ {y y} ^ {\\prime \\prime} = x (y ^ {2} - 1) \\mathrm {e} ^ {- \\frac {x ^ {2} + y ^ {2}}{2}},\n$$\n\n当 $(x,y) = (1,0)$ 时，\n\n$$\nA = f _ {x x} ^ {\\prime \\prime} (1, 0) = - 2 \\mathrm {e} ^ {- \\frac {1}{2}}, \\quad B = f _ {x y} ^ {\\prime \\prime} (1, 0) = 0, \\quad C = f _ {y y} ^ {\\prime \\prime} (1, 0) = - \\mathrm {e} ^ {- \\frac {1}{2}},\n$$\n\n由 $AC - B^2 > 0$ 且 $A < 0$ ，得(1,0)为 $f(x,y)$ 的极大值点，极大值为 $f(1,0) = \\mathrm{e}^{-\\frac{1}{2}}$ 当 $(x,y) = (-1,0)$ 时，\n\n$$\nA = f _ {x x} ^ {\\prime \\prime} (- 1, 0) = 2 \\mathrm {e} ^ {- \\frac {1}{2}}, \\quad B = f _ {x y} ^ {\\prime \\prime} (- 1, 0) = 0, \\quad C = f _ {y y} ^ {\\prime \\prime} (- 1, 0) = \\mathrm {e} ^ {- \\frac {1}{2}},\n$$\n\n由 $AC - B^2 >0$ 且 $A > 0$ 得 $(-1,0)$ 为 $f(x,y)$ 的极小值点，极小值为 $f(-1,0) = -\\mathrm{e}^{-\\frac{1}{2}}.$",
    "steps": [
     "令 $\\left\\{ \\begin{array}{l} f_{x}^{\\prime} = (1 - x^{2})\\mathrm{e}^{-\\frac{x^{2} + y^{2}}{2}} = 0, \\\\ f_{y}^{\\prime} = -xy\\mathrm{e}^{-\\frac{x^{2} + y^{2}}{2}} = 0, \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l} x = 1, \\\\ y = 0 \\end{array} \\right.$ 或 $\\left\\{ \\begin{array}{l} x = -1, \\\\ y = 0. \\end{array} \\right.$\n$$\nf _ {x x} ^ {\\prime \\prime} = x (x ^ {2} - 3) \\mathrm {e} ^ {- \\frac {x ^ {2} + y ^ {2}}{2}}, \\quad f _ {x y} ^ {\\prime \\prime} = y (x ^ {2} - 1) \\mathrm {e} ^ {- \\frac {x ^ {2} + y ^ {2}}{2}}, \\quad f _ {y y} ^ {\\prime \\prime} = x (y ^ {2} - 1) \\mathrm {e} ^ {- \\frac {x ^ {2} + y ^ {2}}{2}},\n$$\n当 $(x,y) = (1,0)$ 时，\n$$\nA = f _ {x x} ^ {\\prime \\prime} (1, 0) = - 2 \\mathrm {e} ^ {- \\frac {1}{2}}, \\quad B = f _ {x y} ^ {\\prime \\prime} (1, 0) = 0, \\quad C = f _ {y y} ^ {\\prime \\prime} (1, 0) = - \\mathrm {e} ^ {- \\frac {1}{2}},\n$$",
     "由 $AC - B^2 > 0$ 且 $A < 0$ ，得(1,0)为 $f(x,y)$ 的极大值点，极大值为 $f(1,0) = \\mathrm{e}^{-\\frac{1}{2}}$ 当 $(x,y) = (-1,0)$ 时，\n$$\nA = f _ {x x} ^ {\\prime \\prime} (- 1, 0) = 2 \\mathrm {e} ^ {- \\frac {1}{2}}, \\quad B = f _ {x y} ^ {\\prime \\prime} (- 1, 0) = 0, \\quad C = f _ {y y} ^ {\\prime \\prime} (- 1, 0) = \\mathrm {e} ^ {- \\frac {1}{2}},\n$$",
     "由 $AC - B^2 >0$ 且 $A > 0$ 得 $(-1,0)$ 为 $f(x,y)$ 的极小值点，极小值为 $f(-1,0) = -\\mathrm{e}^{-\\frac{1}{2}}.$"
    ],
    "keyPoints": [
     "驻点",
     "$AC-B^2$ 判别法"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数收敛域与和函数",
    "type": "analysis",
    "question": "求幂级数 $\\sum_{n=0}^{\\infty} \\frac{4n^{2} + 4n + 3}{2n + 1} x^{2n}$ 的收敛域及和函数.",
    "correctAnswer": "收敛域 $(-1,1)$；$S(x)=\\begin{cases}\\dfrac{1+x^2}{(1-x^2)^2}+\\dfrac1x\\ln\\dfrac{1+x}{1-x},&0<|x|<1\\\\3,&x=0\\end{cases}$",
    "explanation": "【解】由 $\\lim_{n\\to \\infty}\\left|\\frac{a_{n + 1}}{a_n}\\right| = 1$ ，得级数的收敛半径为 $R = 1$\n\n当 $x = \\pm 1$ 时，由 $\\lim_{n\\to \\infty}\\frac{4n^2 + 4n + 3}{2n + 1} (\\pm 1)^{2n}\\neq 0$ ，得 $x = \\pm 1$ 时级数发散，故幂级数的收敛域为 $(-1,1)$\n\n令 $S(x) = \\sum_{n=0}^{\\infty} \\frac{4n^{2} + 4n + 3}{2n + 1} x^{2n} = \\sum_{n=0}^{\\infty} (2n + 1) x^{2n} + 2 \\sum_{n=0}^{\\infty} \\frac{x^{2n}}{2n + 1}$ ,\n\n而 $\\sum_{n=0}^{\\infty}(2n+1)x^{2n}=\\left(\\sum_{n=0}^{\\infty}x^{2n+1}\\right)'=\\left(\\frac{x}{1-x^{2}}\\right)'=\\frac{1+x^{2}}{(1-x^{2})^{2}}(-1<x<1)$ ,\n\n令 $S_{1}(x) = \\sum_{n = 0}^{\\infty}\\frac{x^{2n}}{2n + 1},S_{1}(0) = 1,$\n\n当 $0 < |x| < 1$ 时， $S_{1}(x) = \\frac{1}{x}\\sum_{n=0}^{\\infty}\\frac{x^{2n+1}}{2n+1} = \\frac{1}{x}\\int_{0}^{x}\\left(\\sum_{n=0}^{\\infty}x^{2n}\\right)\\mathrm{d}x$\n\n$$\n= \\frac {1}{x} \\int_ {0} ^ {x} \\frac {1}{1 - x ^ {2}} d x = \\frac {1}{2 x} \\ln \\frac {1 + x}{1 - x},\n$$\n\n于是 $S(x) = \\left\\{ \\begin{array}{ll}3, & x = 0,\\\\ \\frac{1 + x^2}{(1 - x^2)^2} +\\frac{1}{x}\\ln \\frac{1 + x}{1 - x}, & 0 <   |x| <   1. \\end{array} \\right.$",
    "steps": [
     "由 $\\lim_{n\\to \\infty}\\left|\\frac{a_{n + 1}}{a_n}\\right| = 1$ ，得级数的收敛半径为 $R = 1$",
     "当 $x = \\pm 1$ 时，由 $\\lim_{n\\to \\infty}\\frac{4n^2 + 4n + 3}{2n + 1} (\\pm 1)^{2n}\\neq 0$ ，得 $x = \\pm 1$ 时级数发散，故幂级数的收敛域为 $(-1,1)$",
     "令 $S(x) = \\sum_{n=0}^{\\infty} \\frac{4n^{2} + 4n + 3}{2n + 1} x^{2n} = \\sum_{n=0}^{\\infty} (2n + 1) x^{2n} + 2 \\sum_{n=0}^{\\infty} \\frac{x^{2n}}{2n + 1}$ ,",
     "而 $\\sum_{n=0}^{\\infty}(2n+1)x^{2n}=\\left(\\sum_{n=0}^{\\infty}x^{2n+1}\\right)'=\\left(\\frac{x}{1-x^{2}}\\right)'=\\frac{1+x^{2}}{(1-x^{2})^{2}}(-1<x<1)$ ,",
     "令 $S_{1}(x) = \\sum_{n = 0}^{\\infty}\\frac{x^{2n}}{2n + 1},S_{1}(0) = 1,$",
     "当 $0 < |x| < 1$ 时， $S_{1}(x) = \\frac{1}{x}\\sum_{n=0}^{\\infty}\\frac{x^{2n+1}}{2n+1} = \\frac{1}{x}\\int_{0}^{x}\\left(\\sum_{n=0}^{\\infty}x^{2n}\\right)\\mathrm{d}x$\n$$\n= \\frac {1}{x} \\int_ {0} ^ {x} \\frac {1}{1 - x ^ {2}} d x = \\frac {1}{2 x} \\ln \\frac {1 + x}{1 - x},\n$$",
     "于是 $S(x) = \\left\\{ \\begin{array}{ll}3, & x = 0,\\\\ \\frac{1 + x^2}{(1 - x^2)^2} +\\frac{1}{x}\\ln \\frac{1 + x}{1 - x}, & 0 <   |x| <   1. \\end{array} \\right.$"
    ],
    "keyPoints": [
     "比值法",
     "拆项",
     "逐项求导与积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "csgraduates 页面把 $S(0)$ 写成 1，与 TsekaLuk、lx-ruc（均为 3）及级数首项 $\\frac{3}{1}=3$ 不符，取 3。"
   },
   {
    "id": "m1-2012-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·参数方程与切线",
    "type": "analysis",
    "question": "已知曲线 $L:\\left\\{ \\begin{array}{l}x = f(t),\\\\ y = \\cos t \\end{array} \\right.$ ，其中函数 $f(t)$ 具有连续导数，且 $f(0) = 0,f^{\\prime}(t) > 0$ （ $0 <   t <   \\frac{\\pi}{2})$ 若曲线 $L$ 的切线与 $x$ 轴的交点到切点的距离恒为1,求函数 $f(t)$ 的表达式，并求以曲线 $L$ 及 $x$ 轴和 $y$ 轴为边界的区域的面积.",
    "correctAnswer": "$f(t)=\\ln(\\sec t+\\tan t)-\\sin t\\ \\left(0\\le t<\\frac\\pi2\\right)$；所求面积为 $\\dfrac\\pi4$",
    "explanation": "【解】曲线 $L$ 的切线的斜率为 $k = \\frac{\\mathrm{dy} / \\mathrm{dt}}{\\mathrm{dx} / \\mathrm{dt}} = -\\frac{\\sin t}{f'(t)}$ ，切线方程为\n\n$$\ny - \\cos t = - \\frac {\\sin t}{f ^ {\\prime} (t)} [ x - f (t) ].\n$$\n\n令 $y = 0$ ，得切线与 $x$ 轴交点的横坐标为 $x = f(t) + \\frac{\\cos t}{\\sin t} f'(t)$ ，由题意得\n\n$$\n\\cot^ {2} t \\cdot f ^ {\\prime 2} (t) + \\cos^ {2} t = 1,\n$$\n\n因为 $f^{\\prime}(t) > 0$ ，所以 $f^{\\prime}(t) = \\frac{\\sin^{2}t}{\\cos t} = \\sec t - \\cos t$\n\n于是 $f(t) = \\ln (\\sec t + \\tan t) - \\sin t + C$\n\n再由 $f(0) = 0$ 得 $C = 0$ ，故 $f(t) = \\ln (\\sec t + \\tan t) - \\sin t.$\n\n由 $f(0) = 0$ ， $\\lim_{t\\to \\frac{\\pi}{2}}f(t) = +\\infty$ 得曲线 $L$ 及 $x$ 轴及 $y$ 轴围成的无界区域的面积为\n\n$$\nA = \\int_ {0} ^ {+ \\infty} y \\mathrm {d} x = \\int_ {0} ^ {\\frac {\\pi}{2}} \\cos t \\cdot f ^ {\\prime} (t) \\mathrm {d} t = \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {2} t \\mathrm {d} t = \\frac {\\pi}{4}.\n$$",
    "steps": [
     "曲线 $L$ 的切线的斜率为 $k = \\frac{\\mathrm{dy} / \\mathrm{dt}}{\\mathrm{dx} / \\mathrm{dt}} = -\\frac{\\sin t}{f'(t)}$ ，切线方程为\n$$\ny - \\cos t = - \\frac {\\sin t}{f ^ {\\prime} (t)} [ x - f (t) ].\n$$",
     "令 $y = 0$ ，得切线与 $x$ 轴交点的横坐标为 $x = f(t) + \\frac{\\cos t}{\\sin t} f'(t)$ ，由题意得\n$$\n\\cot^ {2} t \\cdot f ^ {\\prime 2} (t) + \\cos^ {2} t = 1,\n$$",
     "因为 $f^{\\prime}(t) > 0$ ，所以 $f^{\\prime}(t) = \\frac{\\sin^{2}t}{\\cos t} = \\sec t - \\cos t$",
     "于是 $f(t) = \\ln (\\sec t + \\tan t) - \\sin t + C$",
     "再由 $f(0) = 0$ 得 $C = 0$ ，故 $f(t) = \\ln (\\sec t + \\tan t) - \\sin t.$",
     "由 $f(0) = 0$ ， $\\lim_{t\\to \\frac{\\pi}{2}}f(t) = +\\infty$ 得曲线 $L$ 及 $x$ 轴及 $y$ 轴围成的无界区域的面积为\n$$\nA = \\int_ {0} ^ {+ \\infty} y \\mathrm {d} x = \\int_ {0} ^ {\\frac {\\pi}{2}} \\cos t \\cdot f ^ {\\prime} (t) \\mathrm {d} t = \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {2} t \\mathrm {d} t = \\frac {\\pi}{4}.\n$$"
    ],
    "keyPoints": [
     "参数方程切线",
     "微分方程求 $f(t)$",
     "参数方程求面积"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·格林公式",
    "type": "analysis",
    "question": "已知 $L$ 是第一象限中从点 $(0,0)$ 沿圆周 $x^{2} + y^{2} = 2x$ 到点 $(2,0)$ , 再沿圆周 $x^{2} + y^{2} = 4$ 到点 $(0,2)$ 的曲线段, 计算曲线积分 $I = \\int_{L}3x^{2}y\\mathrm{d}x + (x^{3} + x - 2y)\\mathrm{d}y.$",
    "correctAnswer": "$I=\\dfrac\\pi2-4$",
    "explanation": "【解】补充 $L_{0}:x = 0$ （起点 $y = 2$ ，终点 $y = 0$ )，记 $L$ 与 $L_{0}$ 围成的区域为 $D$ ，由格林公式得\n\n$$\n\\begin{array}{l} I = \\oint_ {L + L _ {0}} 3 x ^ {2} y d x + (x ^ {3} + x - 2 y) d y - \\int_ {L _ {0}} 3 x ^ {2} y d x + (x ^ {3} + x - 2 y) d y \\\\ = \\iint_ {D} \\left(\\frac {\\partial Q}{\\partial x} - \\frac {\\partial P}{\\partial y}\\right) d \\sigma - \\int_ {2} ^ {0} - 2 y d y = \\iint_ {D} d x d y - \\int_ {0} ^ {2} 2 y d y = \\frac {\\pi}{2} - 4. \\\\ \\end{array}\n$$",
    "steps": [
     "补有向线段 $L_0:x=0$，从 $(0,2)$ 到 $(0,0)$，则 $L+L_0$ 为正向闭曲线，围成区域 $D$：第一象限内大圆 $x^2+y^2\\le4$ 去掉小圆 $x^2+y^2\\le2x$ 的上半部分。",
     "$P=3x^2y,\\ Q=x^3+x-2y$，$\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=3x^2+1-3x^2=1$，由格林公式 $\\oint_{L+L_0}=\\iint_D1\\,\\mathrm d\\sigma=\\pi-\\frac{\\pi}{2}=\\frac{\\pi}{2}$。",
     "在 $L_0$ 上 $x=0,\\mathrm dx=0$，$\\int_{L_0}=\\int_2^0(-2y)\\,\\mathrm dy=4$。",
     "所以 $I=\\frac{\\pi}{2}-4$。"
    ],
    "keyPoints": [
     "补线后用格林公式",
     "区域面积"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2012-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组·行列式与通解",
    "type": "analysis",
    "question": "设 $\\mathbf{A} = \\begin{pmatrix} 1 & a & 0 & 0\\\\ 0 & 1 & a & 0\\\\ 0 & 0 & 1 & a\\\\ a & 0 & 0 & 1 \\end{pmatrix},\\quad \\pmb {\\beta} = \\begin{pmatrix} 1\\\\ -1\\\\ 0\\\\ 0 \\end{pmatrix} .$\n\n（I）计算行列式 $|\\mathbf{A}|$ ；\n（Ⅱ）当实数 $a$ 为何值时，方程组 $Ax = \\beta$ 有无穷多解，并求其通解",
    "correctAnswer": "（Ⅰ）$|A|=1-a^4$；（Ⅱ）$a=-1$ 时有无穷多解，通解 $x=k(1,1,1,1)^{\\mathrm T}+(0,-1,0,0)^{\\mathrm T}$（$k$ 任意）",
    "explanation": "【解】（I）由行列式按行或列展开的性质得\n\n$$\n| \\mathbf {A} | = 1 \\times A _ {1 1} + a \\cdot A _ {4 1} = M _ {1 1} - a M _ {4 1} = 1 - a ^ {4}.\n$$\n\n（Ⅱ）若 $AX = \\beta$ 有无数个解，则 $|\\mathbf{A}| = 0$ ，即 $a = -1$ 或 $a = 1$\n\n当 $a = -1$ 时， $(\\mathbf{A}\\vdots \\mathbf{\\beta}) = \\left[ \\begin{array}{cccc}1 & -1 & 0 & 0\\\\ 0 & 1 & -1 & 0\\\\ 0 & 0 & 1 & -1\\\\ -1 & 0 & 0 & 1 \\end{array} \\right]\\rightarrow \\left[ \\begin{array}{cccc}1 & 0 & 0 & -1\\\\ 0 & 1 & 0 & -1\\\\ 0 & 0 & 1 & -1\\\\ 0 & 0 & 0 & 0 \\end{array} \\right],$\n\n因为 $r(\\mathbf{A}) = r(\\overline{\\mathbf{A}}) = 3 < 4$ ，所以方程组 $\\mathbf{AX} = \\pmb{\\beta}$ 有无数个解，通解为\n\n$\\mathbf{X} = C\\left[ \\begin{array}{l}1\\\\ 1\\\\ 1\\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{l}0\\\\ -1\\\\ 0\\\\ 0 \\end{array} \\right]$ （C为任意常数）；\n\n当 $a = 1$ 时， $(\\mathbf{A}\\vdots \\pmb {\\beta}) = \\begin{bmatrix} 1 & 1 & 0 & 0 & 1\\\\ 0 & 1 & 1 & 0 & -1\\\\ 0 & 0 & 1 & 1 & 0\\\\ 1 & 0 & 0 & 1 & 0 \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 1 & 0 & 0 & 1\\\\ 0 & 1 & 1 & 0 & -1\\\\ 0 & 0 & 1 & 1 & 0\\\\ 0 & 0 & 0 & 0 & -2 \\end{bmatrix} ,$\n\n因为 $r(\\mathbf{A})\\neq r(\\overline{\\mathbf{A}})$ ，所以方程组 $\\mathbf{AX} = \\pmb{\\beta}$ 无解\n\n方法点评：行列式虽然不是考查的重点内容，但有几种特殊行列式需要熟练掌握其计算方法：\n\n（1）三对角行列式，如本题矩阵对应的行列式，这种行列式的计算一般采用行列式按行或列的方法展开计算或找递推关系.\n\n（2）对称矩阵对应的行列式，一般采用所有行加到第一行，提取公因子，再将行列式上（下）三角化计算.\n\n非齐次线性方程组解的讨论，首先运用方程组解的理论确定解的存在性，然后利用初等行变换求方程组通解，这个方法一定要反复练习，熟能生巧.",
    "steps": [
     "（I）由行列式按行或列展开的性质得\n$$\n| \\mathbf {A} | = 1 \\times A _ {1 1} + a \\cdot A _ {4 1} = M _ {1 1} - a M _ {4 1} = 1 - a ^ {4}.\n$$",
     "（Ⅱ）若 $AX = \\beta$ 有无数个解，则 $|\\mathbf{A}| = 0$ ，即 $a = -1$ 或 $a = 1$",
     "当 $a = -1$ 时， $(\\mathbf{A}\\vdots \\mathbf{\\beta}) = \\left[ \\begin{array}{cccc}1 & -1 & 0 & 0\\\\ 0 & 1 & -1 & 0\\\\ 0 & 0 & 1 & -1\\\\ -1 & 0 & 0 & 1 \\end{array} \\right]\\rightarrow \\left[ \\begin{array}{cccc}1 & 0 & 0 & -1\\\\ 0 & 1 & 0 & -1\\\\ 0 & 0 & 1 & -1\\\\ 0 & 0 & 0 & 0 \\end{array} \\right],$",
     "因为 $r(\\mathbf{A}) = r(\\overline{\\mathbf{A}}) = 3 < 4$ ，所以方程组 $\\mathbf{AX} = \\pmb{\\beta}$ 有无数个解，通解为",
     "$\\mathbf{X} = C\\left[ \\begin{array}{l}1\\\\ 1\\\\ 1\\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{l}0\\\\ -1\\\\ 0\\\\ 0 \\end{array} \\right]$ （C为任意常数）；",
     "当 $a = 1$ 时， $(\\mathbf{A}\\vdots \\pmb {\\beta}) = \\begin{bmatrix} 1 & 1 & 0 & 0 & 1\\\\ 0 & 1 & 1 & 0 & -1\\\\ 0 & 0 & 1 & 1 & 0\\\\ 1 & 0 & 0 & 1 & 0 \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 1 & 0 & 0 & 1\\\\ 0 & 1 & 1 & 0 & -1\\\\ 0 & 0 & 1 & 1 & 0\\\\ 0 & 0 & 0 & 0 & -2 \\end{bmatrix} ,$",
     "因为 $r(\\mathbf{A})\\neq r(\\overline{\\mathbf{A}})$ ，所以方程组 $\\mathbf{AX} = \\pmb{\\beta}$ 无解"
    ],
    "keyPoints": [
     "按行展开计算行列式",
     "参数讨论",
     "通解"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2012-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型·正交变换化标准形",
    "type": "analysis",
    "question": "已知 $\\mathbf{A} = \\left( \\begin{array}{rrr}1 & 0 & 1\\\\ 0 & 1 & 1\\\\ -1 & 0 & a\\\\ 0 & a & -1 \\end{array} \\right)$ ，二次型 $f(x_{1},x_{2},x_{3}) = x^{\\mathrm{T}}(A^{\\mathrm{T}}A)x$ 的秩为2.\n\n(I) 求实数 $a$ 的值；\n（Ⅱ）求正交变换 $x = Qy$ 将二次型 $f$ 化为标准形",
    "correctAnswer": "（Ⅰ）$a=-1$；（Ⅱ）取 $Q=\\begin{pmatrix}-\\frac1{\\sqrt3}&\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\\\-\\frac1{\\sqrt3}&-\\frac1{\\sqrt2}&\\frac1{\\sqrt6}\\\\\\frac1{\\sqrt3}&0&\\frac2{\\sqrt6}\\end{pmatrix}$，在 $x=Qy$ 下 $f=2y_2^2+6y_3^2$",
    "explanation": "【解】 (I) $\\mathbf{A} = \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ -1 & 0 & a \\\\ 0 & a & -1 \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & a + 1 \\\\ 0 & 0 & -1 - a \\end{bmatrix}$ ,\n\n由 $r(\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}) = 2$ 及 $r(\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}) = r(\\mathbf{A})$ 得 $a = -1$\n\n（Ⅱ）当 $a = -1$ 时， $\\mathbf{A}^{\\mathrm{T}}\\mathbf{A} = \\begin{pmatrix} 2 & 0 & 2\\\\ 0 & 2 & 2\\\\ 2 & 2 & 4 \\end{pmatrix}$\n\n由 $|\\lambda \\pmb {E} - \\pmb{A}^{\\mathrm{T}}\\pmb {A}| = \\left| \\begin{array}{ccc}\\lambda -2 & 0 & -2\\\\ 0 & \\lambda -2 & -2\\\\ -2 & -2 & \\lambda -4 \\end{array} \\right| = \\lambda (\\lambda -2)(\\lambda -6) = 0$ ，得 $\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}$ 的特征值为 $\\lambda_1 = 0,\\lambda_2 = 2,\\lambda_3 = 6.$\n\n当 $\\lambda_{1} = 0$ 时，由 $(0E - A^{\\mathrm{T}}A)X = 0$ 即 $A^{\\mathrm{T}}AX = 0$ 得 $\\lambda_{1} = 0$ 对应的特征向量为 $\\pmb {\\xi}_1 = \\begin{pmatrix} -1\\\\ -1\\\\ 1 \\end{pmatrix}$ 当 $\\lambda_2 = 2$ 时，由 $(2E - A^{\\mathrm{T}}A)X = 0$ 得 $\\lambda_{2} = 2$ 对应的特征向量为 $\\pmb {\\xi}_2 = \\left( \\begin{array}{l}1\\\\ -1\\\\ 0 \\end{array} \\right)$\n\n当 $\\lambda_3 = 6$ 时，由 $(6\\pmb {E} - \\pmb{A}^{\\mathrm{T}}\\pmb {A})\\pmb {X} = \\pmb{0}$ 得 $\\lambda_{3} = 6$ 对应的特征向量为 $\\xi_{3} = \\left( \\begin{array}{l}1\\\\ 1\\\\ 2 \\end{array} \\right)$\n\n单位化得 $\\gamma_{1} = \\frac{1}{\\sqrt{3}}\\begin{pmatrix}-1\\\\ -1\\\\ 1\\end{pmatrix}$ ， $\\gamma_{2} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\ -1\\\\ 0\\end{pmatrix}$ ， $\\gamma_{3} = \\frac{1}{\\sqrt{6}}\\begin{pmatrix}1\\\\ 1\\\\ 2\\end{pmatrix}$ ，\n\n令 $Q = \\left[ \\begin{array}{ccc} - \\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}}\\\\ -\\frac{1}{\\sqrt{3}} & -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}}\\\\ \\frac{1}{\\sqrt{3}} & 0 & \\frac{2}{\\sqrt{6}} \\end{array} \\right]$ ，在正交变换 $X = QY$ 下，二次型 $f$ 的标准形为\n\n$$\nf = 2 y _ {2} ^ {2} + 6 y _ {3} ^ {2}.\n$$\n\n方法点评：本题综合考查了矩阵的性质、特征值与特征向量理论、正交变换法化二次型为标准形等重要知识点，综合性高、覆盖面广，且涉及的都是线性代数的重点内容，需要熟练掌握所涉及知识的理论体系的方法体系.\n\n在解读条件 $r(\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}) = 2$ 时，一般做法是，先进行矩阵的乘法，再阶梯化，根据矩阵的秩求出 $a$ ，但这样做比较费时，如果想到性质 $r(\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}) = r(\\mathbf{A})$ ，则本题运算量会大幅下降，所以熟练掌握线性代数有关方法对解题非常重要.",
    "steps": [
     "(I) $\\mathbf{A} = \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ -1 & 0 & a \\\\ 0 & a & -1 \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & a + 1 \\\\ 0 & 0 & -1 - a \\end{bmatrix}$ ,",
     "由 $r(\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}) = 2$ 及 $r(\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}) = r(\\mathbf{A})$ 得 $a = -1$\n（Ⅱ）当 $a = -1$ 时， $\\mathbf{A}^{\\mathrm{T}}\\mathbf{A} = \\begin{pmatrix} 2 & 0 & 2\\\\ 0 & 2 & 2\\\\ 2 & 2 & 4 \\end{pmatrix}$",
     "由 $|\\lambda \\pmb {E} - \\pmb{A}^{\\mathrm{T}}\\pmb {A}| = \\left| \\begin{array}{ccc}\\lambda -2 & 0 & -2\\\\ 0 & \\lambda -2 & -2\\\\ -2 & -2 & \\lambda -4 \\end{array} \\right| = \\lambda (\\lambda -2)(\\lambda -6) = 0$ ，得 $\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}$ 的特征值为 $\\lambda_1 = 0,\\lambda_2 = 2,\\lambda_3 = 6.$",
     "当 $\\lambda_{1} = 0$ 时，由 $(0E - A^{\\mathrm{T}}A)X = 0$ 即 $A^{\\mathrm{T}}AX = 0$ 得 $\\lambda_{1} = 0$ 对应的特征向量为 $\\pmb {\\xi}_1 = \\begin{pmatrix} -1\\\\ -1\\\\ 1 \\end{pmatrix}$ 当 $\\lambda_2 = 2$ 时，由 $(2E - A^{\\mathrm{T}}A)X = 0$ 得 $\\lambda_{2} = 2$ 对应的特征向量为 $\\pmb {\\xi}_2 = \\left( \\begin{array}{l}1\\\\ -1\\\\ 0 \\end{array} \\right)$",
     "当 $\\lambda_3 = 6$ 时，由 $(6\\pmb {E} - \\pmb{A}^{\\mathrm{T}}\\pmb {A})\\pmb {X} = \\pmb{0}$ 得 $\\lambda_{3} = 6$ 对应的特征向量为 $\\xi_{3} = \\left( \\begin{array}{l}1\\\\ 1\\\\ 2 \\end{array} \\right)$",
     "单位化得 $\\gamma_{1} = \\frac{1}{\\sqrt{3}}\\begin{pmatrix}-1\\\\ -1\\\\ 1\\end{pmatrix}$ ， $\\gamma_{2} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\ -1\\\\ 0\\end{pmatrix}$ ， $\\gamma_{3} = \\frac{1}{\\sqrt{6}}\\begin{pmatrix}1\\\\ 1\\\\ 2\\end{pmatrix}$ ，",
     "令 $Q = \\left[ \\begin{array}{ccc} - \\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}}\\\\ -\\frac{1}{\\sqrt{3}} & -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}}\\\\ \\frac{1}{\\sqrt{3}} & 0 & \\frac{2}{\\sqrt{6}} \\end{array} \\right]$ ，在正交变换 $X = QY$ 下，二次型 $f$ 的标准形为\n$$\nf = 2 y _ {2} ^ {2} + 6 y _ {3} ^ {2}.\n$$"
    ],
    "keyPoints": [
     "$r(A^{\\mathrm T}A)=r(A)$",
     "特征值与特征向量",
     "正交矩阵"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2012-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·二维离散型与协方差",
    "type": "analysis",
    "question": "设二维离散型随机变量 $(X,Y)$ 的概率分布为\n\n<table><tr><td>X\\Y</td><td>0</td><td>1</td><td>2</td></tr><tr><td>0</td><td>1/4</td><td>0</td><td>1/4</td></tr><tr><td>1</td><td>0</td><td>1/3</td><td>0</td></tr><tr><td>2</td><td>1/12</td><td>0</td><td>1/12</td></tr></table>\n\n(I) 求 $P\\{X = 2Y\\}$ ;\n(II) 求 $\\operatorname{Cov}(X - Y, Y)$ .",
    "correctAnswer": "（Ⅰ）$P\\{X=2Y\\}=\\dfrac14$；（Ⅱ）$\\operatorname{Cov}(X-Y,Y)=-\\dfrac23$",
    "explanation": "【解】 $(\\mathrm{I})P\\{X = 2Y\\} = P\\{X = 0,Y = 0\\} +P\\{X = 2,Y = 1\\} = \\frac{1}{4}.$\n\n（Ⅱ）由 $(X,Y)$ 的联合分布律得 $X,Y,XY$ 的分布律为\n\n$$\nX \\sim \\left( \\begin{array}{c c c} 0 & 1 & 2 \\\\ \\frac {1}{2} & \\frac {1}{3} & \\frac {1}{6} \\end{array} \\right), \\quad Y \\sim \\left( \\begin{array}{c c c} 0 & 1 & 2 \\\\ \\frac {1}{3} & \\frac {1}{3} & \\frac {1}{3} \\end{array} \\right), \\quad X Y \\sim \\left( \\begin{array}{c c c} 0 & 1 & 4 \\\\ \\frac {7}{1 2} & \\frac {1}{3} & \\frac {1}{1 2} \\end{array} \\right),\n$$\n\n于是 $E(X) = \\frac{2}{3}, E(Y) = 1, E(Y^2) = \\frac{5}{3}, D(Y) = E(Y^2) - [E(Y)]^2 = \\frac{2}{3}, E(XY) = \\frac{2}{3}$ ,\n\n$$\n\\operatorname {C o v} (X, Y) = E (X Y) - E (X) E (Y) = 0,\n$$\n\n故 $\\operatorname{Cov}(X - Y, Y) = \\operatorname{Cov}(X, Y) - D(Y) = -\\frac{2}{3}$ .",
    "steps": [
     "$(\\mathrm{I})P\\{X = 2Y\\} = P\\{X = 0,Y = 0\\} +P\\{X = 2,Y = 1\\} = \\frac{1}{4}.$",
     "（Ⅱ）由 $(X,Y)$ 的联合分布律得 $X,Y,XY$ 的分布律为\n$$\nX \\sim \\left( \\begin{array}{c c c} 0 & 1 & 2 \\\\ \\frac {1}{2} & \\frac {1}{3} & \\frac {1}{6} \\end{array} \\right), \\quad Y \\sim \\left( \\begin{array}{c c c} 0 & 1 & 2 \\\\ \\frac {1}{3} & \\frac {1}{3} & \\frac {1}{3} \\end{array} \\right), \\quad X Y \\sim \\left( \\begin{array}{c c c} 0 & 1 & 4 \\\\ \\frac {7}{1 2} & \\frac {1}{3} & \\frac {1}{1 2} \\end{array} \\right),\n$$",
     "于是 $E(X) = \\frac{2}{3}, E(Y) = 1, E(Y^2) = \\frac{5}{3}, D(Y) = E(Y^2) - [E(Y)]^2 = \\frac{2}{3}, E(XY) = \\frac{2}{3}$ ,\n$$\n\\operatorname {C o v} (X, Y) = E (X Y) - E (X) E (Y) = 0,\n$$",
     "故 $\\operatorname{Cov}(X - Y, Y) = \\operatorname{Cov}(X, Y) - D(Y) = -\\frac{2}{3}$ ."
    ],
    "keyPoints": [
     "联合分布律",
     "协方差的性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2012-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计·最大似然估计与无偏性",
    "type": "analysis",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立且分别服从正态分布 $N(\\mu, \\sigma^2)$ 与 $N(\\mu, 2\\sigma^2)$ , 其中 $\\sigma$ 是未知参数且 $\\sigma > 0$ . 记 $Z = X - Y$ .\n\n(I)求 $Z$ 的概率密度 $f(z;\\sigma^2)$\n(II) 设 $Z_{1}, Z_{2}, \\dots, Z_{n}$ 为来自总体 $Z$ 的简单随机样本，求 $\\sigma^{2}$ 的最大似然估计量 $\\widehat{\\sigma^{2}}$ ；\n(III) 证明 $\\widehat{\\sigma^2}$ 为 $\\sigma^2$ 的无偏估计量.",
    "correctAnswer": "（Ⅰ）$f(z;\\sigma^2)=\\dfrac{1}{\\sqrt{6\\pi}\\,\\sigma}\\mathrm{e}^{-\\frac{z^2}{6\\sigma^2}}$；（Ⅱ）$\\widehat{\\sigma^2}=\\dfrac{1}{3n}\\sum_{i=1}^nZ_i^2$；（Ⅲ）证明见解析",
    "explanation": "【解】（I）因为 $X, Y$ 相互独立，所以 $Z = X - Y$ 服从正态分布.\n\n因为 $E(Z) = E(X) - E(Y) = 0, D(Z) = D(X) + D(Y) = 3\\sigma^2$ ，所以 $Z \\sim N(0, 3\\sigma^2)$ ，故 $Z$ 的密度为\n\n$$\nf _ {Z} (z) = \\frac {1}{\\sqrt {6 \\pi} \\sigma} \\mathrm {e} ^ {- \\frac {z ^ {2}}{6 \\sigma^ {2}}} (- \\infty <   z <   + \\infty).\n$$\n\n（Ⅱ）似然函数为 $L = f(z_{1})f(z_{2})\\dots f(z_{n}) = (6\\pi \\sigma^{2})^{-\\frac{n}{2}}\\mathrm{e}^{-\\frac{1}{6\\sigma^{2}}\\sum_{i = 1}^{n}z_{i}^{2}},$\n\n取对数得 $\\ln L = -\\frac{n}{2}\\ln 6\\pi -\\frac{n}{2}\\ln \\sigma^2 -\\frac{1}{6\\sigma^2}\\sum_{i = 1}^{n}z_i^2,$\n\n由 $\\frac{\\mathrm{d}}{\\mathrm{d}(\\sigma^2)}\\ln L = -\\frac{n}{2\\sigma^2} +\\frac{1}{6\\sigma^4}\\sum_{i = 1}^{n}z_i^2 = 0$ ，得 $\\sigma^2 = \\frac{1}{3n}\\sum_{i = 1}^{n}z_i^2$\n\n故 $\\sigma^2$ 的最大似然估计量为 $\\hat{\\sigma}^2 = \\frac{1}{3n}\\sum_{i = 1}^{n}Z_i^2$\n\n（Ⅲ）因为 $E(\\hat{\\sigma}^2) = \\frac{1}{3n}\\sum_{i = 1}^{n}E(Z_i^2) = \\frac{1}{3} E(Z^2) = \\frac{1}{3} [D(Z) + (E(Z))^2 ] = \\sigma^2,$\n\n所以 $\\hat{\\sigma}^2 = \\frac{1}{3n}\\sum_{i = 1}^{n}Z_i^2$ 是 $\\sigma^2$ 的无偏估计量.",
    "steps": [
     "（I）因为 $X, Y$ 相互独立，所以 $Z = X - Y$ 服从正态分布.",
     "因为 $E(Z) = E(X) - E(Y) = 0, D(Z) = D(X) + D(Y) = 3\\sigma^2$ ，所以 $Z \\sim N(0, 3\\sigma^2)$ ，故 $Z$ 的密度为\n$$\nf _ {Z} (z) = \\frac {1}{\\sqrt {6 \\pi} \\sigma} \\mathrm {e} ^ {- \\frac {z ^ {2}}{6 \\sigma^ {2}}} (- \\infty <   z <   + \\infty).\n$$",
     "（Ⅱ）似然函数为 $L = f(z_{1})f(z_{2})\\dots f(z_{n}) = (6\\pi \\sigma^{2})^{-\\frac{n}{2}}\\mathrm{e}^{-\\frac{1}{6\\sigma^{2}}\\sum_{i = 1}^{n}z_{i}^{2}},$",
     "取对数得 $\\ln L = -\\frac{n}{2}\\ln 6\\pi -\\frac{n}{2}\\ln \\sigma^2 -\\frac{1}{6\\sigma^2}\\sum_{i = 1}^{n}z_i^2,$",
     "由 $\\frac{\\mathrm{d}}{\\mathrm{d}(\\sigma^2)}\\ln L = -\\frac{n}{2\\sigma^2} +\\frac{1}{6\\sigma^4}\\sum_{i = 1}^{n}z_i^2 = 0$ ，得 $\\sigma^2 = \\frac{1}{3n}\\sum_{i = 1}^{n}z_i^2$",
     "故 $\\sigma^2$ 的最大似然估计量为 $\\hat{\\sigma}^2 = \\frac{1}{3n}\\sum_{i = 1}^{n}Z_i^2$\n（Ⅲ）因为 $E(\\hat{\\sigma}^2) = \\frac{1}{3n}\\sum_{i = 1}^{n}E(Z_i^2) = \\frac{1}{3} E(Z^2) = \\frac{1}{3} [D(Z) + (E(Z))^2 ] = \\sigma^2,$",
     "所以 $\\hat{\\sigma}^2 = \\frac{1}{3n}\\sum_{i = 1}^{n}Z_i^2$ 是 $\\sigma^2$ 的无偏估计量."
    ],
    "keyPoints": [
     "独立正态之差仍为正态",
     "最大似然估计",
     "无偏性"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2011",
  "year": 2011,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2011 全国统考",
  "title": "2011 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2011 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2011年考研数学(一)真题.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数一/2011考研数一真题及解析.pdf",
   "https://www.csgraduates.com/study_methods/math/math1/2011/",
   "https://raw.githubusercontent.com/lx-ruc/kaoyanshuxue/main/feishu_part_数学一.md"
  ],
  "questions": [
   {
    "id": "m1-2011-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·拐点",
    "type": "choice",
    "question": "曲线 $y = (x - 1)(x - 2)^{2}(x - 3)^{3}(x - 4)^{4}$ 的拐点是( )",
    "options": [
     "A. $(1,0)$",
     "B. $(2,0)$",
     "C. $(3,0)$",
     "D. $(4,0)$"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】(C).\n\n【解】记 $f(x)=(x-1)(x-2)^2(x-3)^3(x-4)^4$。$x=1,2,3,4$ 分别是 $f(x)=0$ 的 1、2、3、4 重根。若 $x_0$ 是 $k$ 重根，则 $f(x_0)=f'(x_0)=\\cdots=f^{(k-1)}(x_0)=0$，$f^{(k)}(x_0)\\neq0$。\n\n$x=3$ 是 3 重根：$f''(3)=0$ 而 $f'''(3)\\neq0$，所以 $f''(x)$ 在 $x=3$ 两侧变号，$(3,0)$ 是拐点。\n\n$x=2$ 是 2 重根：$f''(2)\\neq0$，不是拐点；$x=4$ 是 4 重根：$f''(4)=f'''(4)=0,\\ f^{(4)}(4)\\neq0$，$f''$ 在 $x=4$ 两侧不变号，是极值点而非拐点；$x=1$ 是单根，直接计算得 $f''(1)=6264\\neq0$，也不是拐点。\n\n故应选 (C)。（sympy 验算：$f''(3)=0$，$f'''(3)=12\\neq0$，$f''(1)=6264$，$f''(2)=-32$，$f''(4)=0$。）",
    "steps": [
     "$x=1,2,3,4$ 依次是 $f(x)=0$ 的 1、2、3、4 重根，$k$ 重根处前 $k-1$ 阶导数为 0、第 $k$ 阶导数非 0。",
     "$x=3$ 为 3 重根：$f''(3)=0,\\ f'''(3)\\neq0$，$f''$ 在 $x=3$ 两侧变号，$(3,0)$ 是拐点。",
     "$x=2$ 处 $f''(2)\\neq0$；$x=4$ 处 $f''$ 不变号（偶数重根，为极值点）；$x=1$ 处 $f''(1)\\neq0$，均非拐点。",
     "故选 C。"
    ],
    "keyPoints": [
     "根的重数与导数",
     "拐点判别"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数收敛域",
    "type": "choice",
    "question": "设数列 $\\{a_{n}\\}$ 单调减少, $\\lim_{n\\to \\infty}a_n = 0, S_n = \\sum_{k = 1}^{n}a_k(n = 1,2,\\dots)$ 无界, 则幂级数 $\\sum_{n = 1}^{\\infty}a_n(x - 1)^n$ 的收敛域为（）",
    "options": [
     "A. $(-1, 1]$",
     "B. $[-1, 1)$",
     "C. $[0,2)$",
     "D. $(0,2]$"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】因为 $S_{n} = a_{1} + a_{2} + \\dots +a_{n}$ 无界，所以 $\\lim_{n\\to \\infty}S_n$ 不存在，\n\n于是级数 $\\sum_{n=1}^{\\infty} a_n$ 发散，即级数 $\\sum_{n=1}^{\\infty} a_n x^n$ 在 $x = 1$ 处发散；\n\n因为 $\\{a_{n}\\}$ 单调递减且 $\\lim_{n\\to \\infty}a_n = 0$ ，所以由莱布尼茨审敛法得 $\\sum_{n = 1}^{\\infty}(-1)^n a_n$ 收敛，\n\n即级数 $\\sum_{n=1}^{\\infty} a_n x^n$ 在 $x = -1$ 处收敛，从而级数 $\\sum_{n=1}^{\\infty} a_n x^n$ 的收敛半径为 $R = 1$ ，且收敛域为 $[-1,1)$ ，故级数 $\\sum_{n=1}^{\\infty} a_n (x - 1)^n$ 的收敛域为 $-1 \\leqslant x - 1 < 1$ ，即 $[0,2)$ ，应选(C).",
    "steps": [
     "因为 $S_{n} = a_{1} + a_{2} + \\dots +a_{n}$ 无界，所以 $\\lim_{n\\to \\infty}S_n$ 不存在，",
     "于是级数 $\\sum_{n=1}^{\\infty} a_n$ 发散，即级数 $\\sum_{n=1}^{\\infty} a_n x^n$ 在 $x = 1$ 处发散；",
     "因为 $\\{a_{n}\\}$ 单调递减且 $\\lim_{n\\to \\infty}a_n = 0$ ，所以由莱布尼茨审敛法得 $\\sum_{n = 1}^{\\infty}(-1)^n a_n$ 收敛，",
     "即级数 $\\sum_{n=1}^{\\infty} a_n x^n$ 在 $x = -1$ 处收敛，从而级数 $\\sum_{n=1}^{\\infty} a_n x^n$ 的收敛半径为 $R = 1$ ，且收敛域为 $[-1,1)$ ，故级数 $\\sum_{n=1}^{\\infty} a_n (x - 1)^n$ 的收敛域为 $-1 \\leqslant x - 1 < 1$ ，即 $[0,2)$ ，应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "阿贝尔定理",
     "莱布尼茨判别法",
     "收敛半径"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·极值的充分条件",
    "type": "choice",
    "question": "设函数 $f(x)$ 具有二阶连续导数, 且 $f(x) > 0$ , $f'(0) = 0$ , 则函数 $z = f(x) \\ln f(y)$ 在点 $(0,0)$ 处取得极小值的一个充分条件是( )",
    "options": [
     "A. $f(0) > 1$ , $f''(0) > 0$",
     "B. $f(0) > 1$ , $f''(0) < 0$",
     "C. $f(0) < 1$ , $f''(0) > 0$",
     "D. $f(0) < 1, f''(0) < 0$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A）.\n\n【解】 $\\begin{array}{l}\\left\\{\\frac{\\partial z}{\\partial x} = f^{\\prime}(x)\\ln f(y),\\right.\\\\ \\left\\{\\frac{\\partial z}{\\partial y} = \\frac{f(x)f^{\\prime}(y)}{f(y)},\\right. \\end{array}$\n\n显然 $\\frac{\\partial z}{\\partial x}\\bigg|_{(0,0)} = 0,\\frac{\\partial z}{\\partial y}\\bigg|_{(0,0)} = 0$ ，即（0，0）为函数 $z = f(x)\\ln f(y)$ 的驻点.\n\n$$\nA = \\frac {\\partial^ {2} z}{\\partial x ^ {2}} \\Bigg | _ {(0, 0)} = f ^ {\\prime \\prime} (0) \\ln f (0), \\quad B = \\frac {\\partial^ {2} z}{\\partial x \\partial y} \\Bigg | _ {(0, 0)} = 0, \\quad C = \\frac {\\partial^ {2} z}{\\partial y ^ {2}} \\Bigg | _ {(0, 0)} = f ^ {\\prime \\prime} (0),\n$$\n\n$AC - B^{2} = f^{\\prime \\prime 2}(0)\\ln f(0)$ ，则（0，0）为 $z = f(x)\\ln f(y)$ 的极小值点的一个充分条件为 $f(0) > 1,f''(0) > 0$ ，应选(A).",
    "steps": [
     "$\\begin{array}{l}\\left\\{\\frac{\\partial z}{\\partial x} = f^{\\prime}(x)\\ln f(y),\\right.\\\\ \\left\\{\\frac{\\partial z}{\\partial y} = \\frac{f(x)f^{\\prime}(y)}{f(y)},\\right. \\end{array}$",
     "显然 $\\frac{\\partial z}{\\partial x}\\bigg|_{(0,0)} = 0,\\frac{\\partial z}{\\partial y}\\bigg|_{(0,0)} = 0$ ，即（0，0）为函数 $z = f(x)\\ln f(y)$ 的驻点.\n$$\nA = \\frac {\\partial^ {2} z}{\\partial x ^ {2}} \\Bigg | _ {(0, 0)} = f ^ {\\prime \\prime} (0) \\ln f (0), \\quad B = \\frac {\\partial^ {2} z}{\\partial x \\partial y} \\Bigg | _ {(0, 0)} = 0, \\quad C = \\frac {\\partial^ {2} z}{\\partial y ^ {2}} \\Bigg | _ {(0, 0)} = f ^ {\\prime \\prime} (0),\n$$",
     "$AC - B^{2} = f^{\\prime \\prime 2}(0)\\ln f(0)$ ，则（0，0）为 $z = f(x)\\ln f(y)$ 的极小值点的一个充分条件为 $f(0) > 1,f''(0) > 0$ ，应选(A).",
     "故选 A。"
    ],
    "keyPoints": [
     "二阶偏导数",
     "$AC-B^2>0$ 且 $A>0$"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分比较大小",
    "type": "choice",
    "question": "设 $I = \\int_{0}^{\\frac{\\pi}{4}} \\ln (\\sin x) \\, \\mathrm{d}x, J = \\int_{0}^{\\frac{\\pi}{4}} \\ln (\\cot x) \\, \\mathrm{d}x, K = \\int_{0}^{\\frac{\\pi}{4}} \\ln (\\cos x) \\, \\mathrm{d}x$ ，则 $I, J, K$ 的大小关系为（ ）",
    "options": [
     "A. $I < J < K$",
     "B. $I < K < J$",
     "C. $J < I < K$",
     "D. $K < J < I$"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 （B）.\n\n【解】当 $0 < x < \\frac{\\pi}{4}$ 时，由 $\\sin x < \\cos x < \\cot x$ 得 $\\ln \\sin x < \\ln \\cos x < \\ln \\cot x$ ，从而 $\\int_{0}^{\\frac{\\pi}{4}} \\ln \\sin x \\, \\mathrm{d}x < \\int_{0}^{\\frac{\\pi}{4}} \\ln \\cos x \\, \\mathrm{d}x < \\int_{0}^{\\frac{\\pi}{4}} \\ln \\cot x \\, \\mathrm{d}x$ ，即 $I < K < J$ ，应选(B).\n\n方法点评：\n\n（1）积分限相同的几个定积分比较大小，一般比较其被积函数即可；\n(2）本题中 $\\int_0^{\\frac{\\pi}{4}}\\ln \\sin x\\mathrm{d}x$ 与 $\\int_0^{\\frac{\\pi}{4}}\\ln \\cot x\\mathrm{d}x$ 都是反常积分， $x = 0$ 为其瑕点，\n\n$$\n\\int_ {0} ^ {\\frac {\\pi}{4}} \\ln \\sin x \\mathrm {d} x = x \\ln \\sin x \\left| _ {0} ^ {\\frac {\\pi}{4}} - \\int_ {0} ^ {\\frac {\\pi}{4}} \\frac {x \\cos x}{\\sin x} \\mathrm {d} x, \\right.\n$$\n\n因为 $\\lim_{x\\to 0^{+}}x\\ln{\\sin{x}} = \\lim_{x\\to 0^{+}}{\\frac{x}{\\sin{x}}}\\cdot \\sin{x}\\ln{\\sin{x}}\\xrightarrow{t = \\sin{x}}\\lim_{t\\to 0^{+}}{\\frac{\\ln{t}}{\\frac{1}{t}}} = 0,$\n\n又 $\\int_0^{\\frac{\\pi}{4}}\\frac{x\\cos x}{\\sin x}\\mathrm{d}x$ 为正常积分，\n\n所以 $\\int_0^{\\frac{\\pi}{4}}\\ln \\sin x\\mathrm{d}x$ 收敛.\n\n$\\int_0^{\\frac{\\pi}{4}}\\ln \\cot x\\mathrm{d}x = \\int_0^{\\frac{\\pi}{4}}\\ln \\cos x\\mathrm{d}x - \\int_0^{\\frac{\\pi}{4}}\\ln \\sin x\\mathrm{d}x$ ，因为 $\\int_0^{\\frac{\\pi}{4}}\\ln \\cos x\\mathrm{d}x$ 为正常积分，所以 $\\int_0^{\\frac{\\pi}{4}}\\ln \\cot x\\mathrm{d}x$ 收敛，故本题按正常积分比较大小的方法比较.",
    "steps": [
     "当 $0 < x < \\frac{\\pi}{4}$ 时，由 $\\sin x < \\cos x < \\cot x$ 得 $\\ln \\sin x < \\ln \\cos x < \\ln \\cot x$ ，从而 $\\int_{0}^{\\frac{\\pi}{4}} \\ln \\sin x \\, \\mathrm{d}x < \\int_{0}^{\\frac{\\pi}{4}} \\ln \\cos x \\, \\mathrm{d}x < \\int_{0}^{\\frac{\\pi}{4}} \\ln \\cot x \\, \\mathrm{d}x$ ，即 $I < K < J$ ，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "被积函数比较",
     "对数函数单调性"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·初等矩阵",
    "type": "choice",
    "question": "设 $\\mathbf{A}$ 为3阶矩阵, 将 $\\mathbf{A}$ 的第2列加到第1列得矩阵 $\\mathbf{B}$ , 再交换 $\\mathbf{B}$ 的第2行与第3行得单位矩阵. 记 $\\mathbf{P}_1 = \\begin{pmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}, \\mathbf{P}_2 = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 1 & 0 \\end{pmatrix}$ , 则 $\\mathbf{A} = (\\quad)$",
    "options": [
     "A. $P_{1} P_{2}$",
     "B. $P_{1}^{-1} P_{2}$",
     "C. $P_{2} P_{1}$",
     "D. $P_{2}P_{1}^{-1}$"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】 由题意得 $\\pmb {B} = \\pmb {A}\\left( \\begin{array}{lll}1 & 0 & 0\\\\ 1 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right),\\pmb {E} = \\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 0 & 1\\\\ 0 & 1 & 0 \\end{array} \\right)\\pmb{B}$ ，即 $E = P_{2}AP_{1}$\n\n从而 $\\mathbf{A} = \\mathbf{P}_2^{-1}\\mathbf{P}_1^{-1}$ ，再由 $\\pmb{P}_2^{-1} = \\pmb{P}_2$ 得 $A = P_{2}P_{1}^{-1}$ ，应选(D).\n\n方法点评：矩阵的初等变换分为初等行变换和初等列变换.其中初等行（列）变换包含：\n\n（1）对调两行（列）；\n（2）某行（列）的非零常数倍；\n（3）某行（列）的倍数加到另一行（列）\n\n初等矩阵有三种，即\n\n(1) $\\pmb{E}_{ij}$ ——对调 $\\pmb{E}$ 的 $i, j$ 行（列）；\n(2) $\\mathbf{E}_i(c)(c\\neq 0)$ —— $\\mathbf{E}$ 的 $i$ 行（列） $c$ 倍；\n(3) $\\pmb{E}_{ij}(k)$ —— $\\pmb{E}$ 的第 $j$ 行 $k$ 倍加到第 $i$ 行或 $\\pmb{E}$ 的第 $i$ 列 $k$ 倍加到第 $j$ 列.\n\n矩阵的左边乘三个初等矩阵相当于进行三种初等行变换，矩阵的右边乘三个初等矩阵相当于进行三种初等列变换，另外： $E_{ij}^{-1} = E_{ij}$ ， $\\pmb{E}_i^{-1}(c) = \\pmb {E}_i\\left(\\frac{1}{c}\\right)$ ， $E_{ij}^{-1}(k) = E_{ij}(-k)$",
    "steps": [
     "由题意得 $\\pmb {B} = \\pmb {A}\\left( \\begin{array}{lll}1 & 0 & 0\\\\ 1 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right),\\pmb {E} = \\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 0 & 1\\\\ 0 & 1 & 0 \\end{array} \\right)\\pmb{B}$ ，即 $E = P_{2}AP_{1}$",
     "从而 $\\mathbf{A} = \\mathbf{P}_2^{-1}\\mathbf{P}_1^{-1}$ ，再由 $\\pmb{P}_2^{-1} = \\pmb{P}_2$ 得 $A = P_{2}P_{1}^{-1}$ ，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "初等变换与初等矩阵",
     "左行右列"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2011-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组·基础解系与伴随矩阵",
    "type": "choice",
    "question": "设 $A = (\\alpha_{1}, \\alpha_{2}, \\alpha_{3}, \\alpha_{4})$ 是 4 阶矩阵, $A^{*}$ 为 $A$ 的伴随矩阵. 若 $(1,0,1,0)^{\\mathrm{T}}$ 是方程组 $Ax = 0$ 的一个基础解系, 则 $A^{*}x = 0$ 的基础解系可为 ( )",
    "options": [
     "A. $\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{3}$",
     "B. $\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{2}$",
     "C. $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}$",
     "D. $\\alpha_{2}, \\alpha_{3}, \\alpha_{4}$"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】因为 $AX = 0$ 的基础解系含一个线性无关的解向量，所以 $r(A) = 3$ ，于是 $r(\\mathbf{A}^{*}) = 1$ 齐次线性方程组 $\\mathbf{A}^{*}\\mathbf{X} = \\mathbf{0}$ 的基础解系含3个线性无关的解向量，排除（A），（B）；\n\n由 $A^{*}A = |A|E = 0$ ，得 $\\alpha_{1},\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 为 $A^{*}X = 0$ 的一组解.\n\n由 $(1,0,1,0)^{\\mathrm{T}}$ 为方程组 $AX = 0$ 的解，得 $\\mathbf{A}\\begin{bmatrix} 1\\\\ 0\\\\ 1\\\\ 0 \\end{bmatrix} = (\\pmb {\\alpha}_1,\\pmb {\\alpha}_2,\\pmb {\\alpha}_3,\\pmb {\\alpha}_4)\\begin{bmatrix} 1\\\\ 0\\\\ 1\\\\ 0 \\end{bmatrix} = \\mathbf{0}$ ，即 $\\pmb {\\alpha}_1 + \\pmb {\\alpha}_3 = \\pmb {0}$\n\n或 $\\alpha_{1} = -\\alpha_{3}$ ，从而 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性相关，于是 $\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 线性无关，故 $\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 为方程组 $A^{*}X = 0$ 的一个基础解系，应选(D).\n\n方法点评：本题是一道综合考查齐次线性方程组系数矩阵的秩与基础解系的关系及向量组相关性概念，需要熟练掌握如下重要知识点：\n\n(1) $r(\\mathbf{A}^{*}) = \\left\\{ \\begin{array}{ll}n, & r(\\mathbf{A}) = n,\\\\ 1, & r(\\mathbf{A}) = n - 1,\\\\ 0, & r(\\mathbf{A}) <   n - 1; \\end{array} \\right.$\n\n（2）对齐次线性方程组 $AX = 0$ ，其基础解系所含的线性无关解向量的个数为 $n - r(A)$\n（3）若 $AB = O$ ，则矩阵 $\\pmb{B}$ 的列向量为方程组 $AX = 0$ 的解；\n（4）向量组中，若一个向量可由其余向量线性表示，则该向量组一定线性相关.",
    "steps": [
     "因为 $AX = 0$ 的基础解系含一个线性无关的解向量，所以 $r(A) = 3$ ，于是 $r(\\mathbf{A}^{*}) = 1$ 齐次线性方程组 $\\mathbf{A}^{*}\\mathbf{X} = \\mathbf{0}$ 的基础解系含3个线性无关的解向量，排除（A），（B）；",
     "由 $A^{*}A = |A|E = 0$ ，得 $\\alpha_{1},\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 为 $A^{*}X = 0$ 的一组解.",
     "由 $(1,0,1,0)^{\\mathrm{T}}$ 为方程组 $AX = 0$ 的解，得 $\\mathbf{A}\\begin{bmatrix} 1\\\\ 0\\\\ 1\\\\ 0 \\end{bmatrix} = (\\pmb {\\alpha}_1,\\pmb {\\alpha}_2,\\pmb {\\alpha}_3,\\pmb {\\alpha}_4)\\begin{bmatrix} 1\\\\ 0\\\\ 1\\\\ 0 \\end{bmatrix} = \\mathbf{0}$ ，即 $\\pmb {\\alpha}_1 + \\pmb {\\alpha}_3 = \\pmb {0}$",
     "或 $\\alpha_{1} = -\\alpha_{3}$ ，从而 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性相关，于是 $\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 线性无关，故 $\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 为方程组 $A^{*}X = 0$ 的一个基础解系，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "$r(A^*)$ 与 $r(A)$ 的关系",
     "$A^*A=|A|E$",
     "线性无关的列"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2011-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布·概率密度的判定",
    "type": "choice",
    "question": "设 $F_{1}(x)$ 与 $F_{2}(x)$ 为两个分布函数, 其相应的概率密度 $f_{1}(x)$ 与 $f_{2}(x)$ 是连续函数, 则必为概率密度的是 ( )",
    "options": [
     "A. $f_{1}(x)f_{2}(x)$",
     "B. $2f_{2}(x)F_{1}(x)$",
     "C. $f_{1}(x)F_{2}(x)$",
     "D. $f_{1}(x)F_{2}(x) + f_{2}(x)F_{1}(x)$"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】方法一 由 $F_{1}^{\\prime}(x) = f_{1}(x)$ ， $F_{2}^{\\prime}(x) = f_{2}(x)$ 得\n\n$$\nf _ {1} (x) F _ {2} (x) + f _ {2} (x) F _ {1} (x) = \\left[ F _ {1} (x) F _ {2} (x) \\right] ^ {\\prime},\n$$\n\n再由 $F_{1}(-\\infty) = F_{2}(-\\infty) = 0$ ， $F_{1}(+\\infty) = F_{2}(+\\infty) = 1$ 得\n\n$$\n\\int_ {- \\infty} ^ {+ \\infty} [ f _ {1} (x) F _ {2} (x) + f _ {2} (x) F _ {1} (x) ] d x = F _ {1} (x) F _ {2} (x) \\Big | _ {- \\infty} ^ {+ \\infty} = 1,\n$$\n\n又 $f_{1}(x)F_{2}(x) + f_{2}(x)F_{1}(x)\\geqslant 0$ ，故 $f_{1}(x)F_{2}(x) + f_{2}(x)F_{1}(x)$ 为某个随机变量的密度函数，应选(D).\n\n方法二 取 $f_{1}(x) = \\begin{cases} \\mathrm{e}^{-x}, & x > 0, \\\\ 0, & x \\leqslant 0, \\end{cases} \\quad f_{2}(x) = \\begin{cases} 2\\mathrm{e}^{-2x}, & x > 0, \\\\ 0, & x \\leqslant 0, \\end{cases}$ 显然 $f_{1}(x), f_{2}(x)$ 分别为参数为1和2的指数分布的密度函数， $f_{1}(x)f_{2}(x) = \\begin{cases} 2\\mathrm{e}^{-3x}, & x > 0, \\\\ 0, & x \\leqslant 0. \\end{cases}$\n\n因为 $\\int_{-\\infty}^{+\\infty}f_1(x)f_2(x)\\mathrm{d}x = 2\\int_0^{+\\infty}\\mathrm{e}^{-3x}\\mathrm{d}x = \\frac{2}{3}\\neq 1$ ，所以 $f_{1}(x)f_{2}(x)$ 不是概率密度，（A）不对；取 $f_{1}(x) = \\left\\{ \\begin{array}{ll}\\mathrm{e}^{-x}, & x > 0,\\\\ 0, & x\\leqslant 0, \\end{array} \\right.$ $f_{2}(x) = \\left\\{ \\begin{array}{ll}2\\mathrm{e}^{-2x}, & x > 0,\\\\ 0, & x\\leqslant 0, \\end{array} \\right.$ 则 $F_{1}(x) = \\left\\{ \\begin{array}{ll}1 - \\mathrm{e}^{-x}, & x\\geqslant 0,\\\\ 0, & x <   0, \\end{array} \\right.$ （20于是 $2f_{2}(x)F_{1}(x) = \\left\\{ \\begin{array}{ll}4(\\mathrm{e}^{-2x} - \\mathrm{e}^{-3x}), & x > 0,\\\\ 0, & x <   0, \\end{array} \\right.$\n\n因为 $\\int_{-\\infty}^{+\\infty}2f_2(x)F_1(x)\\mathrm{d}x = 4\\int_{0}^{+\\infty}(\\mathrm{e}^{-2x} - \\mathrm{e}^{-3x})\\mathrm{d}x = \\frac{2}{3}\\neq 1$ ，所以 $2f_{2}(x)F_{1}(x)$ 不是概率密度，（B）不对；\n\n取 $f_{1}(x) = \\left\\{ \\begin{array}{ll}\\mathrm{e}^{-x}, & x > 0,\\\\ 0, & x\\leqslant 0, \\end{array} \\right.$ $f_{2}(x) = \\left\\{ \\begin{array}{ll}2\\mathrm{e}^{-2x}, & x > 0,\\\\ 0, & x\\leqslant 0, \\end{array} \\right.$ $F_{2}(x) = \\left\\{ \\begin{array}{ll}1 - \\mathrm{e}^{-2x}, & x > 0,\\\\ 0, & x\\leqslant 0, \\end{array} \\right.$\n\n$f_{1}(x)F_{2}(x) = \\left\\{ \\begin{array}{ll}\\mathrm{e}^{-x} - \\mathrm{e}^{-3x}, & x > 0,\\\\ 0, & x\\leqslant 0, \\end{array} \\right.$ 因为 $\\int_{-\\infty}^{+\\infty}f_1(x)F_2(x)\\mathrm{d}x = \\int_0^{+\\infty}(\\mathrm{e}^{-x} - \\mathrm{e}^{-3x})\\mathrm{d}x = \\frac{2}{3}\\neq 1,$ 所以 $f_{1}(x)F_{2}(x)$ 不是概率密度，(C）不对，应选(D).",
    "steps": [
     "由 $F_{1}^{\\prime}(x) = f_{1}(x)$ ， $F_{2}^{\\prime}(x) = f_{2}(x)$ 得\n$$\nf _ {1} (x) F _ {2} (x) + f _ {2} (x) F _ {1} (x) = \\left[ F _ {1} (x) F _ {2} (x) \\right] ^ {\\prime},\n$$",
     "再由 $F_{1}(-\\infty) = F_{2}(-\\infty) = 0$ ， $F_{1}(+\\infty) = F_{2}(+\\infty) = 1$ 得\n$$\n\\int_ {- \\infty} ^ {+ \\infty} [ f _ {1} (x) F _ {2} (x) + f _ {2} (x) F _ {1} (x) ] d x = F _ {1} (x) F _ {2} (x) \\Big | _ {- \\infty} ^ {+ \\infty} = 1,\n$$",
     "又 $f_{1}(x)F_{2}(x) + f_{2}(x)F_{1}(x)\\geqslant 0$ ，故 $f_{1}(x)F_{2}(x) + f_{2}(x)F_{1}(x)$ 为某个随机变量的密度函数，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "非负性与规范性",
     "$[F_1F_2]'=f_1F_2+f_2F_1$"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2011-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "数字特征·最大最小值的期望",
    "type": "choice",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立, 且 $E(X)$ 与 $E(Y)$ 存在, 记 $U = \\max \\{X, Y\\}$ , $V = \\min \\{X, Y\\}$ , 则 $E(UV) = (\\quad)$",
    "options": [
     "A. $E(U)\\cdot E(V)$",
     "B. $E(X)\\cdot E(Y)$",
     "C. $E(U)\\cdot E(Y)$",
     "D. $E(X)\\cdot E(V)$"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 (B).\n\n【解】 因为 $UV = XY$ ，所以 $E(UV) = E(XY)$\n\n又因为 $X, Y$ 独立，所以 $E(UV) = E(XY) = E(X)E(Y)$ ，应选(B).",
    "steps": [
     "因为 $UV = XY$ ，所以 $E(UV) = E(XY)$",
     "又因为 $X, Y$ 独立，所以 $E(UV) = E(XY) = E(X)E(Y)$ ，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "$\\max\\{X,Y\\}\\min\\{X,Y\\}=XY$",
     "独立性"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2011-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·弧长",
    "type": "blank",
    "question": "曲线 $y = \\int_{0}^{x} \\tan t \\, \\mathrm{d}t \\left( 0 \\leqslant x \\leqslant \\frac{\\pi}{4} \\right)$ 的弧长 $s =$ ______.",
    "correctAnswer": "$\\ln(1+\\sqrt2)$",
    "explanation": "【答案】 $\\ln (1 + \\sqrt{2})$\n\n【解】由 $\\mathrm{ds} = \\sqrt{1 + \\left(\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\right)^2}\\mathrm{dx} = \\sqrt{1 + \\tan^2x}\\mathrm{dx} = \\sec x\\mathrm{dx},$\n\n得 $s = \\int_{0}^{\\frac{\\pi}{4}}\\sqrt{1 + \\left(\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\right)^{2}}\\mathrm{d}x = \\int_{0}^{\\frac{\\pi}{4}}\\sec x\\mathrm{d}x = \\ln (\\sec x + \\tan x)\\Bigg{|}_{0}^{\\frac{\\pi}{4}} = \\ln (1 + \\sqrt{2}).$\n\n方法点评：本题考查变积分限函数求导、弧微分的公式、定积分的计算.\n\n需要熟练掌握曲线的弧长计算公式：\n\n(1) 若 $L: y = f(x) (a \\leqslant x \\leqslant b)$ , 则 $\\mathrm{d}s = \\sqrt{1 + f'^2(x)} \\, \\mathrm{d}x$ , $s = \\int_{a}^{b} \\sqrt{1 + f'^2(x)} \\, \\mathrm{d}x$ ;\n(2) 若 $L: \\left\\{ \\begin{array}{l} x = \\varphi(t), \\\\ y = \\psi(t) \\end{array} \\right.$ ( $\\alpha \\leqslant t \\leqslant \\beta$ ), 则 $\\mathrm{ds} = \\sqrt{\\varphi'^2(t) + \\psi'^2(t)} \\, \\mathrm{d}t$ , $s = \\int_{\\alpha}^{\\beta} \\sqrt{\\varphi'^2(t) + \\psi'^2(t)} \\, \\mathrm{d}t$ ;\n（3）若 $L: r = r(\\theta) (\\alpha \\leqslant \\theta \\leqslant \\beta)$ ，则 $\\mathrm{d}s = \\sqrt{r'^2(\\theta) + r^2(\\theta)}\\mathrm{d}\\theta, s = \\int_{\\alpha}^{\\beta} \\sqrt{r'^2(\\theta) + r^2(\\theta)}\\mathrm{d}\\theta.$",
    "steps": [
     "由 $\\mathrm{ds} = \\sqrt{1 + \\left(\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\right)^2}\\mathrm{dx} = \\sqrt{1 + \\tan^2x}\\mathrm{dx} = \\sec x\\mathrm{dx},$",
     "得 $s = \\int_{0}^{\\frac{\\pi}{4}}\\sqrt{1 + \\left(\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\right)^{2}}\\mathrm{d}x = \\int_{0}^{\\frac{\\pi}{4}}\\sec x\\mathrm{d}x = \\ln (\\sec x + \\tan x)\\Bigg{|}_{0}^{\\frac{\\pi}{4}} = \\ln (1 + \\sqrt{2}).$",
     "故应填 $\\ln(1+\\sqrt2)$。"
    ],
    "keyPoints": [
     "弧长公式",
     "$\\int\\sec x\\,\\mathrm dx$"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·一阶线性方程",
    "type": "blank",
    "question": "微分方程 $y' + y = \\mathrm{e}^{-x} \\cos x$ 满足条件 $y(0) = 0$ 的解为 $y =$ ______.",
    "correctAnswer": "$y=\\mathrm{e}^{-x}\\sin x$",
    "explanation": "【答案】 $\\mathrm{e}^{-x}\\sin x$\n\n【解】 方法一 由 $y^\\prime +y = \\mathrm{e}^{-x}\\cos x$ ，得\n\n$$\ny = \\left(\\int \\mathrm {e} ^ {- x} \\cos x \\cdot \\mathrm {e} ^ {\\int \\mathrm {d} x} \\mathrm {d} x + C\\right) \\mathrm {e} ^ {- \\int \\mathrm {d} x} = (\\sin x + C) \\mathrm {e} ^ {- x} = C \\mathrm {e} ^ {- x} + \\mathrm {e} ^ {- x} \\sin x,\n$$\n\n因为 $y(0) = 0$ ，所以 $C = 0$ ，于是 $y = \\mathrm{e}^{-x}\\sin x$\n\n方法二 $y^{\\prime} + y = 0$ 的通解为 $y = Ce^{-\\int \\mathrm{d}x} = Ce^{-x}$\n\n令原方程的通解为 $y = C(x)\\mathrm{e}^{-x}$ ，代入原方程得 $C^\\prime (x)\\mathrm{e}^{-x} = \\mathrm{e}^{-x}\\cos x$\n\n解得 $C(x) = \\sin x + C$ ，即原方程的通解为 $y = (\\sin x + C)\\mathrm{e}^{-x}$\n\n由 $y(0) = 0$ 得 $C = 0$ ，故原方程满足初始条件的特解为 $y = \\mathrm{e}^{-x}\\sin x$",
    "steps": [
     "由 $y^\\prime +y = \\mathrm{e}^{-x}\\cos x$ ，得\n$$\ny = \\left(\\int \\mathrm {e} ^ {- x} \\cos x \\cdot \\mathrm {e} ^ {\\int \\mathrm {d} x} \\mathrm {d} x + C\\right) \\mathrm {e} ^ {- \\int \\mathrm {d} x} = (\\sin x + C) \\mathrm {e} ^ {- x} = C \\mathrm {e} ^ {- x} + \\mathrm {e} ^ {- x} \\sin x,\n$$",
     "因为 $y(0) = 0$ ，所以 $C = 0$ ，于是 $y = \\mathrm{e}^{-x}\\sin x$",
     "故应填 $y=\\mathrm{e}^{-x}\\sin x$。"
    ],
    "keyPoints": [
     "一阶线性方程通解公式",
     "初值条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·变限积分的偏导数",
    "type": "blank",
    "question": "设函数 $F(x, y) = \\int_{0}^{xy} \\frac{\\sin t}{1 + t^2} \\mathrm{d}t$ ，则 $\\left. \\frac{\\partial^2 F}{\\partial x^2} \\right|_{\\substack{x = 0 \\\\ y = 2}} =$ ________.",
    "correctAnswer": "4",
    "explanation": "【答案】4.\n\n【解】 $\\frac{\\partial F}{\\partial x} = \\frac{y \\sin xy}{1 + (xy)^2}, \\quad \\frac{\\partial^2 F}{\\partial x^2} = y \\cdot \\frac{y(1 + x^2y^2) \\cos xy - 2xy^2 \\sin xy}{(1 + x^2y^2)^2},$\n\n则 $\\frac{\\partial^2F}{\\partial x^2}\\Big|_{\\substack{x = 0\\\\ y = 2}} = 4.$",
    "steps": [
     "$\\frac{\\partial F}{\\partial x} = \\frac{y \\sin xy}{1 + (xy)^2}, \\quad \\frac{\\partial^2 F}{\\partial x^2} = y \\cdot \\frac{y(1 + x^2y^2) \\cos xy - 2xy^2 \\sin xy}{(1 + x^2y^2)^2},$",
     "则 $\\frac{\\partial^2F}{\\partial x^2}\\Big|_{\\substack{x = 0\\\\ y = 2}} = 4.$",
     "故应填 4。"
    ],
    "keyPoints": [
     "变限积分求导",
     "二阶偏导"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "csgraduates 页面答案写作 0，与 TsekaLuk、fjh1997（【答案】4）、lx-ruc（=4）及 sympy 验算均不符，判为其页面错误，取 4。"
   },
   {
    "id": "m1-2011-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·斯托克斯公式",
    "type": "blank",
    "question": "设 $L$ 是柱面 $x^{2} + y^{2} = 1$ 与平面 $z = x + y$ 的交线, 从 $z$ 轴正向往 $z$ 轴负向看去为逆时针方向, 则曲线积分 $\\oint_{L} x z \\mathrm{~d} x + x \\mathrm{~d} y + \\frac{y^{2}}{2} \\mathrm{~d} z = \\_$ .",
    "correctAnswer": "$\\pi$",
    "explanation": "【答案】 $\\pi$\n\n【解】方法一 设 $L$ 所在的截面为 $\\Sigma$ ，按右手法则， $\\Sigma$ 的法向量指向上侧，\n\n$\\Sigma$ 的法向量为 $\\pmb{n} = (-1, -1, 1)$ ，方向余弦为 $\\cos \\alpha = -\\frac{1}{\\sqrt{3}}$ ， $\\cos \\beta = -\\frac{1}{\\sqrt{3}}$ ， $\\cos \\gamma = \\frac{1}{\\sqrt{3}}$\n\n$$\n\\begin{array}{l} \\oint_ {L} x z \\mathrm {d} x + x \\mathrm {d} y + \\frac {y ^ {2}}{2} \\mathrm {d} z = \\iint_ {\\Sigma} \\left| \\begin{array}{c c c} \\cos \\alpha & \\cos \\beta & \\cos \\gamma \\\\ \\frac {\\partial}{\\partial x} & \\frac {\\partial}{\\partial y} & \\frac {\\partial}{\\partial z} \\\\ x z & x & \\frac {y ^ {2}}{2} \\end{array} \\right| \\mathrm {d} S = \\frac {1}{\\sqrt {3}} \\iint_ {\\Sigma} \\left| \\begin{array}{c c c} - 1 & - 1 & 1 \\\\ \\frac {\\partial}{\\partial x} & \\frac {\\partial}{\\partial y} & \\frac {\\partial}{\\partial z} \\\\ x z & x & \\frac {y ^ {2}}{2} \\end{array} \\right| \\mathrm {d} S \\\\ = \\frac {1}{\\sqrt {3}} \\iint_ {\\Sigma} (- x - y + 1) d S = \\frac {1}{\\sqrt {3}} \\iint_ {D} \\sqrt {3} (- x - y + 1) d x d y \\\\ = \\iint_ {D} (- x - y + 1) d x d y = \\iint_ {D} d x d y = \\pi . \\\\ \\end{array}\n$$\n\n方法二 令 $L: \\begin{cases} x = \\cos t, \\\\ y = \\sin t, \\\\ z = \\sin t + \\cos t \\end{cases}$ （起点 $t = 0$ ，终点 $t = 2\\pi$ ），则\n\n$$\n\\begin{array}{l} \\oint_ {L} x z \\mathrm {d} x + x \\mathrm {d} y + \\frac {y ^ {2}}{2} \\mathrm {d} z \\\\ = \\int_ {0} ^ {2 \\pi} \\cos t (\\sin t + \\cos t) (- \\sin t) d t + \\cos^ {2} t d t + \\frac {1}{2} \\sin^ {2} t (\\cos t - \\sin t) d t \\\\ = \\int_ {0} ^ {2 \\pi} \\left(- \\frac {1}{2} \\sin^ {2} t \\cos t - \\sin t \\cos^ {2} t + \\cos^ {2} t - \\frac {1}{2} \\sin^ {3} t\\right) d t \\\\ = \\int_ {- \\pi} ^ {\\pi} \\left(- \\frac {1}{2} \\sin^ {2} t \\cos t - \\sin t \\cos^ {2} t + \\cos^ {2} t - \\frac {1}{2} \\sin^ {3} t\\right) d t \\\\ = \\int_ {- \\pi} ^ {\\pi} \\left(- \\frac {1}{2} \\sin^ {2} t \\cos t + \\cos^ {2} t\\right) d t = - \\int_ {0} ^ {\\pi} \\sin^ {2} t \\cos t d t + 2 \\int_ {0} ^ {\\pi} \\cos^ {2} t d t \\\\ = 2 \\int_ {0} ^ {\\pi} \\cos^ {2} t \\mathrm {d} t = 4 I _ {2} = 4 \\times \\frac {1}{2} \\times \\frac {\\pi}{2} = \\pi . \\\\ \\end{array}\n$$\n\n方法点评：本题考查三维空间对坐标的曲线积分的计算.\n\n三维空间对坐标的曲线积分 $\\int_{L} P \\mathrm{d}x + Q \\mathrm{d}y + R \\mathrm{d}z$ 常用的计算方法有：\n\n方法一 定积分法\n\n设 $L:\\left\\{ \\begin{array}{l}x = \\varphi (t),\\\\ y = \\psi (t),(\\text{起点} t = \\alpha ,\\text{终点} t = \\beta),\\\\ z = \\omega (t) \\end{array} \\right.$ 则\n\n$$\n\\int_ {L} P \\mathrm {d} x + Q \\mathrm {d} y + R \\mathrm {d} z = \\int_ {\\alpha} ^ {\\beta} \\left[ P \\varphi^ {\\prime} (t) + Q \\psi^ {\\prime} (t) + R \\omega^ {\\prime} (t) \\right] \\mathrm {d} t.\n$$\n\n方法二 斯托克斯公式\n\n$$\n\\oint_ {L} P \\mathrm {d} x + Q \\mathrm {d} y + R \\mathrm {d} z = \\iint_ {\\Sigma} \\left| \\begin{array}{c c c} \\cos \\alpha & \\cos \\beta & \\cos \\gamma \\\\ \\frac {\\partial}{\\partial x} & \\frac {\\partial}{\\partial y} & \\frac {\\partial}{\\partial z} \\\\ P & Q & R \\end{array} \\right| \\mathrm {d} S,\n$$\n\n其中 $\\cos \\alpha, \\cos \\beta, \\cos \\gamma$ 为曲面 $\\Sigma$ 的法向量的方向余弦.",
    "steps": [
     "设 $L$ 所在的截面为 $\\Sigma$ ，按右手法则， $\\Sigma$ 的法向量指向上侧，",
     "$\\Sigma$ 的法向量为 $\\pmb{n} = (-1, -1, 1)$ ，方向余弦为 $\\cos \\alpha = -\\frac{1}{\\sqrt{3}}$ ， $\\cos \\beta = -\\frac{1}{\\sqrt{3}}$ ， $\\cos \\gamma = \\frac{1}{\\sqrt{3}}$\n$$\n\\begin{array}{l} \\oint_ {L} x z \\mathrm {d} x + x \\mathrm {d} y + \\frac {y ^ {2}}{2} \\mathrm {d} z = \\iint_ {\\Sigma} \\left| \\begin{array}{c c c} \\cos \\alpha & \\cos \\beta & \\cos \\gamma \\\\ \\frac {\\partial}{\\partial x} & \\frac {\\partial}{\\partial y} & \\frac {\\partial}{\\partial z} \\\\ x z & x & \\frac {y ^ {2}}{2} \\end{array} \\right| \\mathrm {d} S = \\frac {1}{\\sqrt {3}} \\iint_ {\\Sigma} \\left| \\begin{array}{c c c} - 1 & - 1 & 1 \\\\ \\frac {\\partial}{\\partial x} & \\frac {\\partial}{\\partial y} & \\frac {\\partial}{\\partial z} \\\\ x z & x & \\frac {y ^ {2}}{2} \\end{array} \\right| \\mathrm {d} S \\\\ = \\frac {1}{\\sqrt {3}} \\iint_ {\\Sigma} (- x - y + 1) d S = \\frac {1}{\\sqrt {3}} \\iint_ {D} \\sqrt {3} (- x - y + 1) d x d y \\\\ = \\iint_ {D} (- x - y + 1) d x d y = \\iint_ {D} d x d y = \\pi . \\\\ \\end{array}\n$$",
     "故应填 $\\pi$。"
    ],
    "keyPoints": [
     "斯托克斯公式",
     "参数化计算曲线积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型·正交变换与特征值",
    "type": "blank",
    "question": "若二次曲面的方程 $x^{2} + 3y^{2} + z^{2} + 2axy + 2xz + 2yz = 4$ 经正交变换化为 $y_{1}^{2} + 4z_{1}^{2} = 4$ , 则 $a = \\_$ .",
    "correctAnswer": "1",
    "explanation": "【答案】 1.\n\n【解】 令 $\\mathbf{A} = \\begin{pmatrix} 1 & a & 1 \\\\ a & 3 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}, \\mathbf{X} = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$ ，则二次曲面表示为 $\\mathbf{X}^{\\mathrm{T}}\\mathbf{A}\\mathbf{X} = 4$\n\n因为 $X^T A X = 4$ 经过正交变换化为 $y_{1}^{2} + 4y_{2}^{2} = 4$ ，所以 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = 0, \\lambda_2 = 1, \\lambda_3 = 4$ 于是 $r(A) = 2$\n\n而 $\\mathbf{A} = \\begin{pmatrix} 1 & a & 1 \\\\ a & 3 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & a & 1 \\\\ a & 3 & 1 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & a - 1 & 0 \\\\ 0 & 3 - a & 1 - a \\end{pmatrix}$ , 故 $a = 1$ .",
    "steps": [
     "令 $\\mathbf{A} = \\begin{pmatrix} 1 & a & 1 \\\\ a & 3 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}, \\mathbf{X} = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$ ，则二次曲面表示为 $\\mathbf{X}^{\\mathrm{T}}\\mathbf{A}\\mathbf{X} = 4$",
     "因为 $X^T A X = 4$ 经过正交变换化为 $y_{1}^{2} + 4y_{2}^{2} = 4$ ，所以 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = 0, \\lambda_2 = 1, \\lambda_3 = 4$ 于是 $r(A) = 2$",
     "而 $\\mathbf{A} = \\begin{pmatrix} 1 & a & 1 \\\\ a & 3 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & a & 1 \\\\ a & 3 & 1 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & a - 1 & 0 \\\\ 0 & 3 - a & 1 - a \\end{pmatrix}$ , 故 $a = 1$ .",
     "故应填 1。"
    ],
    "keyPoints": [
     "正交变换保持特征值",
     "行列式为 0（有零特征值）"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2011-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "数字特征·二维正态分布",
    "type": "blank",
    "question": "设二维随机变量 $(X, Y)$ 服从正态分布 $N(\\mu, \\mu; \\sigma^2, \\sigma^2; 0)$ , 则 $E(XY^2) =$ ________.",
    "correctAnswer": "$\\mu\\sigma^2+\\mu^3$",
    "explanation": "【答案】 $\\mu \\sigma^2 +\\mu^3$\n\n【解】因为 $(X,Y)\\sim N(\\mu ,\\mu ;\\sigma^2,\\sigma^2;0)$ ，所以 $X\\sim N(\\mu ,\\sigma^2),Y\\sim N(\\mu ,\\sigma^2).$\n\n又因为 $\\rho = 0$ ，所以 $X,Y$ 相互独立，于是\n\n$$\nE \\left(X Y ^ {2}\\right) = E (X) \\cdot E \\left(Y ^ {2}\\right) = \\mu \\left\\{D (Y) + [ E (Y) ] ^ {2} \\right\\} = \\mu \\sigma^ {2} + \\mu^ {3}.\n$$",
    "steps": [
     "因为 $(X,Y)\\sim N(\\mu ,\\mu ;\\sigma^2,\\sigma^2;0)$ ，所以 $X\\sim N(\\mu ,\\sigma^2),Y\\sim N(\\mu ,\\sigma^2).$",
     "又因为 $\\rho = 0$ ，所以 $X,Y$ 相互独立，于是\n$$\nE \\left(X Y ^ {2}\\right) = E (X) \\cdot E \\left(Y ^ {2}\\right) = \\mu \\left\\{D (Y) + [ E (Y) ] ^ {2} \\right\\} = \\mu \\sigma^ {2} + \\mu^ {3}.\n$$",
     "故应填 $\\mu\\sigma^2+\\mu^3$。"
    ],
    "keyPoints": [
     "$\\rho=0$ 时二维正态分量独立",
     "$E(Y^2)=DY+(EY)^2$"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2011-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数与极限·幂指函数极限",
    "type": "analysis",
    "question": "求极限 $\\lim_{x\\to 0}\\left[\\frac{\\ln(1 + x)}{x}\\right]^{\\frac{1}{\\mathrm{e}^x - 1}}.$",
    "correctAnswer": "$\\mathrm{e}^{-\\frac12}$",
    "explanation": "这是 $1^\\infty$ 型极限，化为 $\\mathrm e^{\\lim(\\cdot)}$ 后用泰勒展开处理。\n\n由 $\\ln(1+x)=x-\\frac{x^2}{2}+o(x^2)$ 得 $\\frac{\\ln(1+x)}{x}-1=-\\frac{x}{2}+o(x)$。\n\n于是 $\\lim\\limits_{x\\to0}\\left[\\frac{\\ln(1+x)}{x}\\right]^{\\frac{1}{\\mathrm e^x-1}}=\\exp\\left\\{\\lim\\limits_{x\\to0}\\frac{1}{\\mathrm e^x-1}\\ln\\frac{\\ln(1+x)}{x}\\right\\}$，而 $\\ln\\frac{\\ln(1+x)}{x}\\sim\\frac{\\ln(1+x)}{x}-1\\sim-\\frac{x}{2}$，$\\mathrm e^x-1\\sim x$，所以指数的极限为 $-\\frac12$。\n\n故原式 $=\\mathrm e^{-\\frac12}=\\frac{1}{\\sqrt{\\mathrm e}}$（sympy 验算一致）。",
    "steps": [
     "识别为 $1^\\infty$ 型，写成 $\\exp\\left\\{\\lim\\limits_{x\\to0}\\frac{1}{\\mathrm e^x-1}\\ln\\frac{\\ln(1+x)}{x}\\right\\}$。",
     "由 $\\ln(1+x)=x-\\frac{x^2}{2}+o(x^2)$ 得 $\\frac{\\ln(1+x)}{x}=1-\\frac{x}{2}+o(x)$，故 $\\ln\\frac{\\ln(1+x)}{x}\\sim-\\frac{x}{2}$。",
     "又 $\\mathrm e^x-1\\sim x$，指数极限为 $\\lim\\limits_{x\\to0}\\frac{-x/2}{x}=-\\frac12$。",
     "所以极限为 $\\mathrm e^{-\\frac12}$。"
    ],
    "keyPoints": [
     "$1^\\infty$ 型",
     "取对数",
     "泰勒展开"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-16",
    "paperQuestionNumber": 16,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·复合函数二阶偏导",
    "type": "analysis",
    "question": "设函数 $z = f(xy, yg(x))$ ，其中函数 $f$ 具有二阶连续偏导数，函数 $g(x)$ 可导，且在 $x = 1$ 处取得极值 $g(1) = 1$ . 求 $\\frac{\\partial^2 z}{\\partial x \\partial y} \\Big|_{\\substack{x = 1 \\\\ y = 1}}$ .",
    "correctAnswer": "$\\left.\\dfrac{\\partial^2 z}{\\partial x\\partial y}\\right|_{(1,1)}=f'_1(1,1)+f''_{11}(1,1)+f''_{12}(1,1)$",
    "explanation": "【解】 方法一 由题意得 $g^{\\prime}(1) = 0$\n\n$$\n\\begin{array}{l} \\frac {\\partial z}{\\partial x} = y f _ {1} ^ {\\prime} + y f _ {2} ^ {\\prime} \\cdot g ^ {\\prime} (x), \\\\ \\frac {\\partial^ {2} z}{\\partial x \\partial y} = f _ {1} ^ {\\prime} + y [ x f _ {1 1} ^ {\\prime \\prime} + f _ {1 2} ^ {\\prime \\prime} \\cdot g (x) ] + f _ {2} ^ {\\prime} \\cdot g ^ {\\prime} (x) + y g ^ {\\prime} (x) [ x f _ {2 1} ^ {\\prime \\prime} + f _ {2 2} ^ {\\prime \\prime} \\cdot g (x) ], \\\\ \\end{array}\n$$\n\n将 $x = 1, g(1) = 1, g'(1) = 0$ 代入，得 $\\left.\\frac{\\partial^2 z}{\\partial x \\partial y}\\right|_{(1,1)} = f_1'(1,1) + f_{11}''(1,1) + f_{12}''(1,1)$ .\n\n方法二 由题意得 $g^{\\prime}(1) = 0, \\frac{\\partial z}{\\partial x} = y f_{1}^{\\prime} + y f_{2}^{\\prime} \\cdot g^{\\prime}(x)$ , 将 $x = 1$ 代入得\n\n$$\n\\begin{array}{l} \\left. \\frac {\\partial z}{\\partial x} \\right| _ {x = 1} = y f _ {1} ^ {\\prime} (y, y), \\\\ \\left. \\frac {\\partial^ {2} z}{\\partial x \\partial y} \\right| _ {(1, 1)} = \\frac {\\mathrm {d}}{\\mathrm {d} y} [ y f _ {1} ^ {\\prime} (y, y) ] \\Bigg | _ {y = 1} = f _ {1} ^ {\\prime} (1, 1) + f _ {1 1} ^ {\\prime \\prime} (1, 1) + f _ {1 2} ^ {\\prime \\prime} (1, 1). \\\\ \\end{array}\n$$",
    "steps": [
     "由题意得 $g^{\\prime}(1) = 0$\n$$\n\\begin{array}{l} \\frac {\\partial z}{\\partial x} = y f _ {1} ^ {\\prime} + y f _ {2} ^ {\\prime} \\cdot g ^ {\\prime} (x), \\\\ \\frac {\\partial^ {2} z}{\\partial x \\partial y} = f _ {1} ^ {\\prime} + y [ x f _ {1 1} ^ {\\prime \\prime} + f _ {1 2} ^ {\\prime \\prime} \\cdot g (x) ] + f _ {2} ^ {\\prime} \\cdot g ^ {\\prime} (x) + y g ^ {\\prime} (x) [ x f _ {2 1} ^ {\\prime \\prime} + f _ {2 2} ^ {\\prime \\prime} \\cdot g (x) ], \\\\ \\end{array}\n$$",
     "将 $x = 1, g(1) = 1, g'(1) = 0$ 代入，得 $\\left.\\frac{\\partial^2 z}{\\partial x \\partial y}\\right|_{(1,1)} = f_1'(1,1) + f_{11}''(1,1) + f_{12}''(1,1)$ ."
    ],
    "keyPoints": [
     "多元复合求导",
     "极值点处 $g'(1)=0$"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·方程根的个数",
    "type": "analysis",
    "question": "求方程 $k\\arctan x - x = 0$ 不同实根的个数, 其中 $k$ 为参数.",
    "correctAnswer": "当 $k\\le1$ 时方程只有 1 个实根（$x=0$）；当 $k>1$ 时方程有 3 个不同实根",
    "explanation": "【解】令 $f(x) = k\\arctan x - x$ ，显然 $f(x)$ 在 $(- \\infty, + \\infty)$ 内为奇函数，且 $f(0) = 0$ ，现研究 $f(x)$ 在 $(0, + \\infty)$ 内零点个数.\n\n$$\nf ^ {\\prime} (x) = \\frac {k}{1 + x ^ {2}} - 1 = \\frac {k - 1 - x ^ {2}}{1 + x ^ {2}},\n$$\n\n当 $k \\leqslant 1$ 时，因为 $f^{\\prime}(x) < 0$ ，所以 $f(x)$ 在 $(0, +\\infty)$ 内单调减少，从而当 $x \\in (0, +\\infty)$ 时， $f(x) < f(0) = 0$ ，即 $f(x)$ 在 $(0, +\\infty)$ 内无零点，\n\n故方程 $k\\arctan x - x = 0$ 在 $(-\\infty, +\\infty)$ 内只有唯一的实根 $x = 0$\n\n当 $k > 1$ 时，由 $f^{\\prime}(x) = 0$ 得 $x = \\sqrt{k - 1}$\n\n当 $x \\in (0, \\sqrt{k - 1})$ 时， $f'(x) > 0$ ；当 $x \\in (\\sqrt{k - 1}, +\\infty)$ 时， $f'(x) < 0$ ，则 $x = \\sqrt{k - 1}$ 为 $f(x)$ 在 $(0, +\\infty)$ 内的最大值点，最大值 $M = f(\\sqrt{k - 1}) > f(0) = 0$\n\n因为 $\\lim_{x\\to +\\infty}f(x) = -\\infty$ ，所以 $f(x)$ 在 $(0, + \\infty)$ 内有且仅有一个零点，从而当 $k > 1$ 时，方程 $k\\arctan x - x = 0$ 有且仅有三个实根，其中一个根位于 $(- \\infty ,0)$ 内，一个根为 $x = 0$ 一个根位于 $(0, + \\infty)$ 内.",
    "steps": [
     "令 $f(x) = k\\arctan x - x$ ，显然 $f(x)$ 在 $(- \\infty, + \\infty)$ 内为奇函数，且 $f(0) = 0$ ，现研究 $f(x)$ 在 $(0, + \\infty)$ 内零点个数.\n$$\nf ^ {\\prime} (x) = \\frac {k}{1 + x ^ {2}} - 1 = \\frac {k - 1 - x ^ {2}}{1 + x ^ {2}},\n$$",
     "当 $k \\leqslant 1$ 时，因为 $f^{\\prime}(x) < 0$ ，所以 $f(x)$ 在 $(0, +\\infty)$ 内单调减少，从而当 $x \\in (0, +\\infty)$ 时， $f(x) < f(0) = 0$ ，即 $f(x)$ 在 $(0, +\\infty)$ 内无零点，",
     "故方程 $k\\arctan x - x = 0$ 在 $(-\\infty, +\\infty)$ 内只有唯一的实根 $x = 0$",
     "当 $k > 1$ 时，由 $f^{\\prime}(x) = 0$ 得 $x = \\sqrt{k - 1}$",
     "当 $x \\in (0, \\sqrt{k - 1})$ 时， $f'(x) > 0$ ；当 $x \\in (\\sqrt{k - 1}, +\\infty)$ 时， $f'(x) < 0$ ，则 $x = \\sqrt{k - 1}$ 为 $f(x)$ 在 $(0, +\\infty)$ 内的最大值点，最大值 $M = f(\\sqrt{k - 1}) > f(0) = 0$",
     "因为 $\\lim_{x\\to +\\infty}f(x) = -\\infty$ ，所以 $f(x)$ 在 $(0, + \\infty)$ 内有且仅有一个零点，从而当 $k > 1$ 时，方程 $k\\arctan x - x = 0$ 有且仅有三个实根，其中一个根位于 $(- \\infty ,0)$ 内，一个根为 $x = 0$ 一个根位于 $(0, + \\infty)$ 内."
    ],
    "keyPoints": [
     "奇函数对称性",
     "单调性分析",
     "零点定理"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "csgraduates 页面答案写“$k>1$ 时有 2 个实根”，与 TsekaLuk 解析、fjh1997、lx-ruc（均为 3 个）不符；$f(x)=k\\arctan x-x$ 为奇函数且 $k>1$ 时在 $(0,+\\infty)$ 内恰有一个零点，加上 $x=0$ 与对称的负根共 3 个，取 3 个。"
   },
   {
    "id": "m1-2011-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·数列极限与不等式",
    "type": "analysis",
    "question": "( I ) 证明: 对任意的正整数 $n$ , 都有 $\\frac{1}{n + 1} < \\ln \\left(1 + \\frac{1}{n}\\right) < \\frac{1}{n}$ 成立;\n（Ⅱ）设 $a_{n} = 1 + \\frac{1}{2} +\\dots +\\frac{1}{n} -\\ln n(n = 1,2,\\dots)$ ，证明数列 $\\{a_n\\}$ 收敛.",
    "correctAnswer": "证明见解析",
    "explanation": "【证明】（I）方法一 单调性\n\n令 $f(x) = \\ln (1 + x) - \\frac{x}{1 + x},\\quad f(0) = 0,$\n\n$$\nf ^ {\\prime} (x) = \\frac {1}{1 + x} - \\frac {1}{(1 + x) ^ {2}} > 0 (x > 0),\n$$\n\n由 $\\left\\{ \\begin{array}{l} f(0) = 0, \\\\ f'(x) > 0 (x > 0), \\end{array} \\right.$ 得 $f(x) > 0 (x > 0)$ ，即当 $x > 0$ 时， $\\frac{x}{1 + x} < \\ln (1 + x)$ ；\n\n令 $g(x) = x - \\ln (1 + x)$ ， $g(0) = 0$ ， $g'(x) = 1 - \\frac{1}{1 + x} > 0 (x > 0)$ ，\n\n由 $\\left\\{ \\begin{array}{l} g(0) = 0, \\\\ g'(x) > 0 (x > 0) \\end{array} \\right.$ 得 $g(x) > 0 (x > 0)$ ，即当 $x > 0$ 时， $\\ln (1 + x) < x$\n\n于是当 $x > 0$ 时， $\\frac{x}{1 + x} < \\ln (1 + x) < x$ ，取 $x = \\frac{1}{n}$ ，则有 $\\frac{1}{n + 1} < \\ln \\left(1 + \\frac{1}{n}\\right) < \\frac{1}{n}$\n\n方法二 中值定理\n\n令 $f(t) = \\ln (1 + t)(t > 0)$ ， $f(0) = 0$ ， $f'(t) = \\frac{1}{1 + t}$ .\n\n由拉格朗日中值定理，存在 $\\xi \\in \\left(0, \\frac{1}{n}\\right)$ ，使得 $f\\left(\\frac{1}{n}\\right) - f(0) = \\frac{f'(\\xi)}{n}$ ，即\n\n$$\n\\ln \\left(1 + \\frac {1}{n}\\right) = \\frac {1}{n (1 + \\xi)},\n$$\n\n因为 $\\frac{1}{1 + \\frac{1}{n}} < \\frac{1}{1 + \\xi} < \\frac{1}{1 + 0}$ , 即 $\\frac{n}{n + 1} < \\frac{1}{1 + \\xi} < 1$ , 所以 $\\frac{1}{n + 1} < \\ln \\left(1 + \\frac{1}{n}\\right) < \\frac{1}{n}$ .\n\n方法三 因为当 $x \\in [n, n + 1]$ 时， $\\frac{1}{n + 1} \\leqslant \\frac{1}{x} \\leqslant \\frac{1}{n}$ 且不恒等，\n\n所以 $\\int_{n}^{n + 1}\\frac{1}{n + 1}\\mathrm{d}x <   \\int_{n}^{n + 1}\\frac{1}{x}\\mathrm{d}x <   \\int_{n}^{n + 1}\\frac{1}{n}\\mathrm{d}x$ ，即 $\\frac{1}{n + 1} <  \\ln (n + 1) - \\ln n <   \\frac{1}{n}$ 整理得\n\n$$\n\\frac {1}{n + 1} <   \\ln \\left(1 + \\frac {1}{n}\\right) <   \\frac {1}{n}.\n$$\n\n（Ⅱ）由（I）得 $a_{n + 1} - a_n = \\frac{1}{n + 1} -\\ln \\left(1 + \\frac{1}{n}\\right) <   0$ ，则 $\\{a_{n}\\}$ 单调减少.\n\n因为 $a_{n} = 1 + \\frac{1}{2} +\\dots +\\frac{1}{n} -\\ln n$\n\n$$\n> \\ln (1 + 1) + \\ln \\left(1 + \\frac {1}{2}\\right) + \\dots + \\ln \\left(1 + \\frac {1}{n}\\right) - \\ln n = \\ln (n + 1) - \\ln n > 0,\n$$\n\n所以 $\\{a_{n}\\}$ 单调减少且有下界，故 $\\{a_{n}\\}$ 收敛\n\n方法点评：在本题基础上需要掌握不等式证明中使用的放缩法：",
    "steps": [
     "（I）单调性：令 $f(x) = \\ln (1 + x) - \\frac{x}{1 + x},\\quad f(0) = 0,$\n$$\nf ^ {\\prime} (x) = \\frac {1}{1 + x} - \\frac {1}{(1 + x) ^ {2}} > 0 (x > 0),\n$$",
     "由 $\\left\\{ \\begin{array}{l} f(0) = 0, \\\\ f'(x) > 0 (x > 0), \\end{array} \\right.$ 得 $f(x) > 0 (x > 0)$ ，即当 $x > 0$ 时， $\\frac{x}{1 + x} < \\ln (1 + x)$ ；",
     "令 $g(x) = x - \\ln (1 + x)$ ， $g(0) = 0$ ， $g'(x) = 1 - \\frac{1}{1 + x} > 0 (x > 0)$ ，\n由 $\\left\\{ \\begin{array}{l} g(0) = 0, \\\\ g'(x) > 0 (x > 0) \\end{array} \\right.$ 得 $g(x) > 0 (x > 0)$ ，即当 $x > 0$ 时， $\\ln (1 + x) < x$",
     "于是当 $x > 0$ 时， $\\frac{x}{1 + x} < \\ln (1 + x) < x$ ，取 $x = \\frac{1}{n}$ ，则有 $\\frac{1}{n + 1} < \\ln \\left(1 + \\frac{1}{n}\\right) < \\frac{1}{n}$",
     "（Ⅱ）由（I）得 $a_{n + 1} - a_n = \\frac{1}{n + 1} -\\ln \\left(1 + \\frac{1}{n}\\right) <   0$ ，则 $\\{a_{n}\\}$ 单调减少.",
     "因为 $a_{n} = 1 + \\frac{1}{2} +\\dots +\\frac{1}{n} -\\ln n$\n$$\n> \\ln (1 + 1) + \\ln \\left(1 + \\frac {1}{2}\\right) + \\dots + \\ln \\left(1 + \\frac {1}{n}\\right) - \\ln n = \\ln (n + 1) - \\ln n > 0,\n$$",
     "所以 $\\{a_{n}\\}$ 单调减少且有下界，故 $\\{a_{n}\\}$ 收敛"
    ],
    "keyPoints": [
     "拉格朗日中值定理证明不等式",
     "单调有界准则"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-19",
    "paperQuestionNumber": 19,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·二重积分的分部积分",
    "type": "analysis",
    "question": "已知函数 $f(x,y)$ 具有二阶连续偏导数，且 $f(1,y) = 0$ ， $f(x,1) = 0$ ， $\\iint_{D} f(x,y) \\, \\mathrm{d}x \\, \\mathrm{d}y = a$ ，其中 $D = \\{(x,y) \\mid 0 \\leqslant x \\leqslant 1, 0 \\leqslant y \\leqslant 1\\}$ ，计算二重积分 $I = \\iint_{D} xy f_{xy}''(x,y) \\, \\mathrm{d}x \\, \\mathrm{d}y$ .",
    "correctAnswer": "$I=a$",
    "explanation": "【解】 $I = \\int_{0}^{1}x\\mathrm{d}x\\int_{0}^{1}yf_{xy}^{\\prime \\prime}(x,y)\\mathrm{d}y = \\int_{0}^{1}x\\mathrm{d}x\\int_{0}^{1}y\\mathrm{d}f_{x}^{\\prime}(x,y),$\n\n由 $\\int_0^1 y\\mathrm{d}f_x'(x,y) = yf_x'(x,y)\\Big|_0^1 -\\int_0^1 f_x'(x,y)\\mathrm{d}y = f_x'(x,1) - \\int_0^1 f_x'(x,y)\\mathrm{d}y,$\n\n得 $I = \\int_{0}^{1}x f^{\\prime}_{x}(x,1)\\mathrm{d}x - \\int_{0}^{1}x\\mathrm{d}x\\int_{0}^{1}f^{\\prime}_{x}(x,y)\\mathrm{d}y = \\int_{0}^{1}x\\mathrm{d}f(x,1) - \\int_{0}^{1}x\\mathrm{d}x\\int_{0}^{1}f^{\\prime}_{x}(x,y)\\mathrm{d}y,$\n\n由 $f(x,1) = 0$ 得\n\n$$\nI = - \\int_ {0} ^ {1} x \\mathrm {d} x \\int_ {0} ^ {1} f _ {x} ^ {\\prime} (x, y) \\mathrm {d} y = - \\int_ {0} ^ {1} \\mathrm {d} y \\int_ {0} ^ {1} x f _ {x} ^ {\\prime} (x, y) \\mathrm {d} x,\n$$\n\n$$\n\\int_ {0} ^ {1} x f _ {x} ^ {\\prime} (x, y) \\mathrm {d} x = \\int_ {0} ^ {1} x \\mathrm {d} f (x, y) = x f (x, y) | _ {0} ^ {1} - \\int_ {0} ^ {1} f (x, y) \\mathrm {d} x = f (1, y) - \\int_ {0} ^ {1} f (x, y) \\mathrm {d} x,\n$$\n\n由 $f(1,y) = 0$ 得 $\\int_0^1 xf'_x(x,y)\\mathrm{d}x = -\\int_0^1 f(x,y)\\mathrm{d}x,$\n\n故 $I = \\int_{0}^{1}\\mathrm{d}y\\int_{0}^{1}f(x,y)\\mathrm{d}x = \\iint_{D}f(x,y)\\mathrm{d}x\\mathrm{d}y = a.$\n\n方法点评：本题主要考查二重积分转化为累次积分及改变累次积分的积分次序，抽象函数的定积分的分部积分法.",
    "steps": [
     "$I = \\int_{0}^{1}x\\mathrm{d}x\\int_{0}^{1}yf_{xy}^{\\prime \\prime}(x,y)\\mathrm{d}y = \\int_{0}^{1}x\\mathrm{d}x\\int_{0}^{1}y\\mathrm{d}f_{x}^{\\prime}(x,y),$",
     "由 $\\int_0^1 y\\mathrm{d}f_x'(x,y) = yf_x'(x,y)\\Big|_0^1 -\\int_0^1 f_x'(x,y)\\mathrm{d}y = f_x'(x,1) - \\int_0^1 f_x'(x,y)\\mathrm{d}y,$",
     "得 $I = \\int_{0}^{1}x f^{\\prime}_{x}(x,1)\\mathrm{d}x - \\int_{0}^{1}x\\mathrm{d}x\\int_{0}^{1}f^{\\prime}_{x}(x,y)\\mathrm{d}y = \\int_{0}^{1}x\\mathrm{d}f(x,1) - \\int_{0}^{1}x\\mathrm{d}x\\int_{0}^{1}f^{\\prime}_{x}(x,y)\\mathrm{d}y,$\n由 $f(x,1) = 0$ 得\n$$\nI = - \\int_ {0} ^ {1} x \\mathrm {d} x \\int_ {0} ^ {1} f _ {x} ^ {\\prime} (x, y) \\mathrm {d} y = - \\int_ {0} ^ {1} \\mathrm {d} y \\int_ {0} ^ {1} x f _ {x} ^ {\\prime} (x, y) \\mathrm {d} x,\n$$\n$$\n\\int_ {0} ^ {1} x f _ {x} ^ {\\prime} (x, y) \\mathrm {d} x = \\int_ {0} ^ {1} x \\mathrm {d} f (x, y) = x f (x, y) | _ {0} ^ {1} - \\int_ {0} ^ {1} f (x, y) \\mathrm {d} x = f (1, y) - \\int_ {0} ^ {1} f (x, y) \\mathrm {d} x,\n$$",
     "由 $f(1,y) = 0$ 得 $\\int_0^1 xf'_x(x,y)\\mathrm{d}x = -\\int_0^1 f(x,y)\\mathrm{d}x,$",
     "故 $I = \\int_{0}^{1}\\mathrm{d}y\\int_{0}^{1}f(x,y)\\mathrm{d}x = \\iint_{D}f(x,y)\\mathrm{d}x\\mathrm{d}y = a.$"
    ],
    "keyPoints": [
     "化为累次积分",
     "分部积分",
     "利用 $f(1,y)=f(x,1)=0$"
    ],
    "difficulty": "困难",
    "tags": [
     "2011真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2011-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量组·线性表示",
    "type": "analysis",
    "question": "设向量组 $\\pmb{\\alpha}_{1} = (1,0,1)^{\\mathrm{T}},\\pmb{\\alpha}_{2} = (0,1,1)^{\\mathrm{T}},\\pmb{\\alpha}_{3} = (1,3,5)^{\\mathrm{T}}$ 不能由向量组 $\\pmb{\\beta}_{1} = (1,1,1)^{\\mathrm{T}},$ $\\pmb {\\beta}_2 = (1,2,3)^{\\mathrm{T}},\\pmb {\\beta}_3 = (3,4,a)^{\\mathrm{T}}$ 线性表示.\n\n(I)求 $a$ 的值；\n（Ⅱ）将 $\\beta_{1},\\beta_{2},\\beta_{3}$ 用 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性表示",
    "correctAnswer": "（Ⅰ）$a=5$；（Ⅱ）$\\beta_1=2\\alpha_1+4\\alpha_2-\\alpha_3$，$\\beta_2=\\alpha_1+2\\alpha_2$，$\\beta_3=5\\alpha_1+10\\alpha_2-2\\alpha_3$",
    "explanation": "【解】（I）方法一 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}$ 为3个3维向量，因为 $|\\pmb{\\alpha}_1,\\pmb{\\alpha}_2,\\pmb{\\alpha}_3| = \\begin{vmatrix} 1 & 0 & 1\\\\ 0 & 1 & 3\\\\ 1 & 1 & 5 \\end{vmatrix} = 1\\neq 0,$\n\n所以 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性无关.因为 $\\beta_{1},\\beta_{2},\\beta_{3}$ 一定可由 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性表示，而 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 不能由 $\\beta_{1},\\beta_{2},\\beta_{3}$ 线性表示，所以 $\\beta_{1},\\beta_{2},\\beta_{3}$ 的秩小于 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 的秩，\n\n从而 $|\\pmb{\\beta}_1, \\pmb{\\beta}_2, \\pmb{\\beta}_3| = \\left| \\begin{array}{ccc} 1 & 1 & 3 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & a \\end{array} \\right| = \\left| \\begin{array}{ccc} 1 & 1 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 2 & a - 3 \\end{array} \\right| = a - 5 = 0$ ，故 $a = 5$ .\n\n方法二 $\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3},\\pmb{\\alpha}_{i}(i = 1,2,3)$ 为4个3维向量，则 $\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3},\\pmb{\\alpha}_{i}(i = 1,2,3)$ 一定线性相关.\n\n若 $\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3}$ 线性无关，而 $\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3},\\pmb{\\alpha}_{i}(i = 1,2,3)$ 线性相关，则 $\\pmb{\\alpha}_{i}(i = 1,2,3)$ 可由向量组 $\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3}$ 线性表示，矛盾，于是 $|\\pmb{\\beta}_{1},\\pmb{\\beta}_{2},\\pmb{\\beta}_{3}| = 0$\n\n由 $|\\pmb{\\beta}_1, \\pmb{\\beta}_2, \\pmb{\\beta}_3| = \\left| \\begin{array}{lll} 1 & 1 & 3 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & a \\end{array} \\right| = a - 5 = 0$ ，得 $a = 5$ .\n\n（Ⅱ）将矩阵 $(\\alpha_{1},\\alpha_{2},\\alpha_{3},\\beta_{1},\\beta_{2},\\beta_{3})$ 进行初等行变换得\n\n$$\n\\left(\\boldsymbol {\\alpha} _ {1}, \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\beta} _ {1}, \\boldsymbol {\\beta} _ {2}, \\boldsymbol {\\beta} _ {3}\\right) = \\left(\\begin{array}{c c c c c c}1&0&1&1&1&3\\\\0&1&3&1&2&4\\\\1&1&5&1&3&5\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c c c}1&0&0&2&1&5\\\\0&1&0&4&2&1 0\\\\0&0&1&- 1&0&- 2\\end{array}\\right),\n$$\n\n于是 $\\begin{cases} \\pmb{\\beta}_{1} = 2\\pmb{\\alpha}_{1} + 4\\pmb{\\alpha}_{2} - \\pmb{\\alpha}_{3}, \\\\ \\pmb{\\beta}_{2} = \\pmb{\\alpha}_{1} + 2\\pmb{\\alpha}_{2} + 0\\pmb{\\alpha}_{3}, \\\\ \\pmb{\\beta}_{3} = 5\\pmb{\\alpha}_{1} + 10\\pmb{\\alpha}_{2} - 2\\pmb{\\alpha}_{3}. \\end{cases}$\n\n方法点评：本题使用向量组的如下性质：\n\n（1）若一个向量组的向量个数大于向量的维数，则该向量组一定线性相关；\n（2）若一个向量组的个数与维数相等，则该向量组线性相关的充分必要条件是该向量组构成的行列式为零；\n（3）若向量组 $\\mathbf{A}$ 可由向量组 $\\pmb{B}$ 线性表示，但向量组 $\\pmb{B}$ 不可由向量组 $\\mathbf{A}$ 线性表示，则向量组 $\\mathbf{A}$ 的秩小于向量组 $\\pmb{B}$ 的秩.",
    "steps": [
     "（I）$\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}$ 为3个3维向量，因为 $|\\pmb{\\alpha}_1,\\pmb{\\alpha}_2,\\pmb{\\alpha}_3| = \\begin{vmatrix} 1 & 0 & 1\\\\ 0 & 1 & 3\\\\ 1 & 1 & 5 \\end{vmatrix} = 1\\neq 0,$",
     "所以 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性无关.因为 $\\beta_{1},\\beta_{2},\\beta_{3}$ 一定可由 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性表示，而 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 不能由 $\\beta_{1},\\beta_{2},\\beta_{3}$ 线性表示，所以 $\\beta_{1},\\beta_{2},\\beta_{3}$ 的秩小于 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 的秩，",
     "从而 $|\\pmb{\\beta}_1, \\pmb{\\beta}_2, \\pmb{\\beta}_3| = \\left| \\begin{array}{ccc} 1 & 1 & 3 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & a \\end{array} \\right| = \\left| \\begin{array}{ccc} 1 & 1 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 2 & a - 3 \\end{array} \\right| = a - 5 = 0$ ，故 $a = 5$ .",
     "（Ⅱ）将矩阵 $(\\alpha_{1},\\alpha_{2},\\alpha_{3},\\beta_{1},\\beta_{2},\\beta_{3})$ 进行初等行变换得\n$$\n\\left(\\boldsymbol {\\alpha} _ {1}, \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\beta} _ {1}, \\boldsymbol {\\beta} _ {2}, \\boldsymbol {\\beta} _ {3}\\right) = \\left(\\begin{array}{c c c c c c}1&0&1&1&1&3\\\\0&1&3&1&2&4\\\\1&1&5&1&3&5\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c c c}1&0&0&2&1&5\\\\0&1&0&4&2&1 0\\\\0&0&1&- 1&0&- 2\\end{array}\\right),\n$$",
     "于是 $\\begin{cases} \\pmb{\\beta}_{1} = 2\\pmb{\\alpha}_{1} + 4\\pmb{\\alpha}_{2} - \\pmb{\\alpha}_{3}, \\\\ \\pmb{\\beta}_{2} = \\pmb{\\alpha}_{1} + 2\\pmb{\\alpha}_{2} + 0\\pmb{\\alpha}_{3}, \\\\ \\pmb{\\beta}_{3} = 5\\pmb{\\alpha}_{1} + 10\\pmb{\\alpha}_{2} - 2\\pmb{\\alpha}_{3}. \\end{cases}$"
    ],
    "keyPoints": [
     "不能线性表示则 $r(\\beta_1,\\beta_2,\\beta_3)<3$",
     "矩阵方程求表示系数"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2011-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "特征值与特征向量·实对称矩阵",
    "type": "analysis",
    "question": "设 $A$ 为3阶实对称矩阵， $A$ 的秩为2，且\n\n$$\n\\boldsymbol {A} \\left( \\begin{array}{c c} 1 & 1 \\\\ 0 & 0 \\\\ - 1 & 1 \\end{array} \\right) = \\left( \\begin{array}{c c} - 1 & 1 \\\\ 0 & 0 \\\\ 1 & 1 \\end{array} \\right).\n$$\n\n(I)求 $\\mathbf{A}$ 的所有特征值与特征向量；\n（Ⅱ）求矩阵 $A$",
    "correctAnswer": "（Ⅰ）特征值 $-1,1,0$，对应特征向量分别为 $k_1(1,0,-1)^{\\mathrm T},k_2(1,0,1)^{\\mathrm T},k_3(0,1,0)^{\\mathrm T}$（$k_i\\ne0$）；（Ⅱ）$A=\\begin{pmatrix}0&0&1\\\\0&0&0\\\\1&0&0\\end{pmatrix}$",
    "explanation": "【解】（I）由 $r(\\mathbf{A}) = 2 < 3$ ，得 $\\left|\\mathbf{A}\\right| = 0$ ，于是 $\\lambda_{1} = 0$ 为 $\\mathbf{A}$ 的一个特征值.\n\n又由已知条件，得 $A\\left( \\begin{array}{l}1\\\\ 0\\\\ -1 \\end{array} \\right) = -\\left( \\begin{array}{l}1\\\\ 0\\\\ -1 \\end{array} \\right),A\\left( \\begin{array}{l}1\\\\ 0\\\\ 1 \\end{array} \\right) = \\left( \\begin{array}{l}1\\\\ 0\\\\ 1 \\end{array} \\right)$ 根据特征值与特征向量的定义得 $\\lambda_{2} = -1$ 为 $\\mathbf{A}$ 的特征值，其对应的特征向量为 $\\xi_{2} = \\left( \\begin{array}{l}1\\\\ 0\\\\ -1 \\end{array} \\right)$\n\n$\\lambda_{3} = 1$ 为 $\\mathbf{A}$ 的特征值，其对应的特征向量为 $\\xi_{3} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ .\n\n令 $\\xi_{1} = \\begin{pmatrix} x_{1}\\\\ x_{2}\\\\ x_{3} \\end{pmatrix}$ 为 $\\lambda_1 = 0$ 对应的一个特征向量，由实对称矩阵不同特征值对应的特征向量正\n\n交得 $\\left\\{ \\begin{array}{l} \\xi_1^{\\mathrm{T}} \\xi_2 = 0, \\\\ \\xi_1^{\\mathrm{T}} \\xi_3 = 0, \\end{array} \\right.$ 即 $\\left\\{ \\begin{array}{l} x_1 - x_3 = 0, \\\\ x_1 + x_3 = 0, \\end{array} \\right.$ 基础解系为 $\\xi_1 = \\begin{pmatrix}0\\\\ 1\\\\ 0\\end{pmatrix}$ , 即 $\\xi_1 = \\begin{pmatrix}0\\\\ 1\\\\ 0\\end{pmatrix}$ 为 $\\lambda_1 = 0$ 对应的一个特征向量. 故 $A$ 的特征值为 $\\lambda_1 = 0, \\lambda_2 = -1, \\lambda_3 = 1$ , 其对应的所有特征向量为 $C_1 \\xi_1, C_2 \\xi_2, C_3 \\xi_3 (C_1, C_2, C_3$ 为不为零的任意常数).\n\n（Ⅱ）方法一 令 $P = (\\xi_{1},\\xi_{2},\\xi_{3}) = \\begin{pmatrix} 0 & 1 & 1\\\\ 1 & 0 & 0\\\\ 0 & -1 & 1 \\end{pmatrix}$ ，由 $P^{-1}AP = \\begin{pmatrix} 0 & 0 & 0\\\\ 0 & -1 & 0\\\\ 0 & 0 & 1 \\end{pmatrix}$ ，得\n\n$$\n\\mathbf {A} = \\mathbf {P} \\left( \\begin{array}{c c c} 0 & 0 & 0 \\\\ 0 & - 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right) \\mathbf {P} ^ {- 1} = \\left( \\begin{array}{c c c} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 1 & 0 & 0 \\end{array} \\right).\n$$\n\n方法二 由 $A(\\xi_1, \\xi_2, \\xi_3) = (A\\xi_1, A\\xi_2, A\\xi_3) = (0, -\\xi_2, \\xi_3)$ ，得\n\n$$\n\\mathbf {A} = (\\mathbf {0}, - \\xi_ {2}, \\xi_ {3}) (\\xi_ {1}, \\xi_ {2}, \\xi_ {3}) ^ {- 1} = \\left( \\begin{array}{c c c} 0 & - 1 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 1 & 1 \\end{array} \\right) \\left( \\begin{array}{c c c} 0 & 1 & 1 \\\\ 1 & 0 & 0 \\\\ 0 & - 1 & 1 \\end{array} \\right) ^ {- 1} = \\left( \\begin{array}{c c c} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 1 & 0 & 0 \\end{array} \\right).\n$$\n\n方法点评：本题注重考查特征值与特征向量的定义，很多考生忽视了定义而不知道本题所给已知条件如何解读。事实上求特征值常用方法有：\n\n（1）公式法，即由 $|\\lambda E - A| = 0$ 求出特征值；\n\n（2）定义法，即令 $AX = \\lambda X$ ，根据矩阵的关系式，求出矩阵 $\\mathbf{A}$ 的特征值；\n\n（3）关联矩阵法，即找矩阵 $\\pmb{B}$ ，使得 $P^{-1}AP = B$ ，即 $\\mathbf{A}\\sim \\mathbf{B}$ ，从而 $|\\lambda E - A| = |\\lambda E - B|$ ，于是求出 $\\mathbf{A}$ 的特征值.\n\n求特征向量常用方法有：\n\n（1）设 $\\lambda_0$ 为 $\\mathbf{A}$ 的特征值，则属于 $\\lambda_0$ 的特征向量为 $(\\lambda_0 E - A) X = 0$ 的非零解；\n\n（2）定义法，满足 $AX = \\lambda_0X$ 的非零 $X$ 即为 $\\lambda_0$ 对应的特征向量；\n\n（3）利用矩阵关系求特征向量，如 $A^{-1}\\pmb {\\alpha} = \\lambda_0\\pmb{\\alpha}$ ，则 $\\pmb{\\alpha}$ 为 $\\mathbf{A}$ 的属于特征值 $\\frac{1}{\\lambda_0}$ 的特征向量.",
    "steps": [
     "（I）由 $r(\\mathbf{A}) = 2 < 3$ ，得 $\\left|\\mathbf{A}\\right| = 0$ ，于是 $\\lambda_{1} = 0$ 为 $\\mathbf{A}$ 的一个特征值.",
     "又由已知条件，得 $A\\left( \\begin{array}{l}1\\\\ 0\\\\ -1 \\end{array} \\right) = -\\left( \\begin{array}{l}1\\\\ 0\\\\ -1 \\end{array} \\right),A\\left( \\begin{array}{l}1\\\\ 0\\\\ 1 \\end{array} \\right) = \\left( \\begin{array}{l}1\\\\ 0\\\\ 1 \\end{array} \\right)$ 根据特征值与特征向量的定义得 $\\lambda_{2} = -1$ 为 $\\mathbf{A}$ 的特征值，其对应的特征向量为 $\\xi_{2} = \\left( \\begin{array}{l}1\\\\ 0\\\\ -1 \\end{array} \\right)$",
     "$\\lambda_{3} = 1$ 为 $\\mathbf{A}$ 的特征值，其对应的特征向量为 $\\xi_{3} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ .",
     "令 $\\xi_{1} = \\begin{pmatrix} x_{1}\\\\ x_{2}\\\\ x_{3} \\end{pmatrix}$ 为 $\\lambda_1 = 0$ 对应的一个特征向量，由实对称矩阵不同特征值对应的特征向量正",
     "交得 $\\left\\{ \\begin{array}{l} \\xi_1^{\\mathrm{T}} \\xi_2 = 0, \\\\ \\xi_1^{\\mathrm{T}} \\xi_3 = 0, \\end{array} \\right.$ 即 $\\left\\{ \\begin{array}{l} x_1 - x_3 = 0, \\\\ x_1 + x_3 = 0, \\end{array} \\right.$ 基础解系为 $\\xi_1 = \\begin{pmatrix}0\\\\ 1\\\\ 0\\end{pmatrix}$ , 即 $\\xi_1 = \\begin{pmatrix}0\\\\ 1\\\\ 0\\end{pmatrix}$ 为 $\\lambda_1 = 0$ 对应的一个特征向量. 故 $A$ 的特征值为 $\\lambda_1 = 0, \\lambda_2 = -1, \\lambda_3 = 1$ , 其对应的所有特征向量为 $C_1 \\xi_1, C_2 \\xi_2, C_3 \\xi_3 (C_1, C_2, C_3$ 为不为零的任意常数).",
     "（Ⅱ）令 $P = (\\xi_{1},\\xi_{2},\\xi_{3}) = \\begin{pmatrix} 0 & 1 & 1\\\\ 1 & 0 & 0\\\\ 0 & -1 & 1 \\end{pmatrix}$ ，由 $P^{-1}AP = \\begin{pmatrix} 0 & 0 & 0\\\\ 0 & -1 & 0\\\\ 0 & 0 & 1 \\end{pmatrix}$ ，得\n$$\n\\mathbf {A} = \\mathbf {P} \\left( \\begin{array}{c c c} 0 & 0 & 0 \\\\ 0 & - 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right) \\mathbf {P} ^ {- 1} = \\left( \\begin{array}{c c c} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 1 & 0 & 0 \\end{array} \\right).\n$$"
    ],
    "keyPoints": [
     "由 $A\\alpha=\\lambda\\alpha$ 读出特征值",
     "实对称矩阵特征向量正交",
     "秩与零特征值"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2011-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·二维离散型分布与相关系数",
    "type": "analysis",
    "question": "设随机变量 $X$ 与 $Y$ 的概率分布分别为\n\n<table><tr><td>X</td><td>0</td><td>1</td></tr><tr><td>P</td><td>1/3</td><td>2/3</td></tr></table>\n\n<table><tr><td>Y</td><td>-1</td><td>0</td><td>1</td></tr><tr><td>P</td><td>1/3</td><td>1/3</td><td>1/3</td></tr></table>\n\n且 $P\\{X^2 = Y^2\\} = 1$\n\n(I) 求二维随机变量 $(X, Y)$ 的概率分布；\n（Ⅱ）求 $Z = XY$ 的概率分布；\n(III) 求 $X$ 与 $Y$ 的相关系数 $\\rho_{XY}$ .",
    "correctAnswer": "（Ⅰ）$P\\{X=0,Y=0\\}=P\\{X=1,Y=-1\\}=P\\{X=1,Y=1\\}=\\frac13$，其余为 0；（Ⅱ）$Z=XY$ 取 $-1,0,1$ 的概率各为 $\\frac13$；（Ⅲ）$\\rho_{XY}=0$",
    "explanation": "【解】（I）由 $P\\{X^2 = Y^2\\} = 1$ ，得 $P\\{X^2 \\neq Y^2\\} = 0$\n\n于是 $P\\{X = 0,Y = -1\\} = P\\{X = 0,Y = 1\\} = P\\{X = 1,Y = 0\\} = 0$\n\n故 $(X,Y)$ 的联合分布律为\n\n<table><tr><td rowspan=\"2\">X</td><td colspan=\"3\">Y</td></tr><tr><td>-1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>1/3</td><td>0</td></tr><tr><td>1</td><td>1/3</td><td>0</td><td>1/3</td></tr></table>\n\n（Ⅱ） $Z = XY$ 的可能取值为 $-1,0,1$ ，且\n\n$$\nP \\{Z = - 1 \\} = P \\{X = 1, Y = - 1 \\} = \\frac {1}{3},\n$$\n\n$$\n\\begin{array}{l} P \\{Z = 0 \\} = P \\{X = 0, Y = - 1 \\} + P \\{X = 0, Y = 0 \\} + \\\\ P \\{X = 0, Y = 1 \\} + P \\{X = 1, Y = 0 \\} \\\\ = \\frac {1}{3}, \\\\ \\end{array}\n$$\n\n$P\\{Z = 1\\} = 1 - P\\{Z = -1\\} - P\\{Z = 0\\} = \\frac{1}{3}$ , 则 $Z$ 的分布律为 $Z \\sim \\left( \\begin{array}{ccc} -1 & 0 & 1 \\\\ \\frac{1}{3} & \\frac{1}{3} & \\frac{1}{3} \\end{array} \\right)$ .\n\n（Ⅲ）由 $E(X) = \\frac{2}{3}, E(Y) = 0, E(XY) = E(Z) = 0,$\n\n得 $\\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0$ ，于是 $\\rho_{XY} = 0$",
    "steps": [
     "（I）由 $P\\{X^2 = Y^2\\} = 1$ ，得 $P\\{X^2 \\neq Y^2\\} = 0$",
     "于是 $P\\{X = 0,Y = -1\\} = P\\{X = 0,Y = 1\\} = P\\{X = 1,Y = 0\\} = 0$\n故 $(X,Y)$ 的联合分布律为",
     "<table><tr><td rowspan=\"2\">X</td><td colspan=\"3\">Y</td></tr><tr><td>-1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>1/3</td><td>0</td></tr><tr><td>1</td><td>1/3</td><td>0</td><td>1/3</td></tr></table>",
     "（Ⅱ） $Z = XY$ 的可能取值为 $-1,0,1$ ，且\n$$\nP \\{Z = - 1 \\} = P \\{X = 1, Y = - 1 \\} = \\frac {1}{3},\n$$\n$$\n\\begin{array}{l} P \\{Z = 0 \\} = P \\{X = 0, Y = - 1 \\} + P \\{X = 0, Y = 0 \\} + \\\\ P \\{X = 0, Y = 1 \\} + P \\{X = 1, Y = 0 \\} \\\\ = \\frac {1}{3}, \\\\ \\end{array}\n$$",
     "$P\\{Z = 1\\} = 1 - P\\{Z = -1\\} - P\\{Z = 0\\} = \\frac{1}{3}$ , 则 $Z$ 的分布律为 $Z \\sim \\left( \\begin{array}{ccc} -1 & 0 & 1 \\\\ \\frac{1}{3} & \\frac{1}{3} & \\frac{1}{3} \\end{array} \\right)$ .",
     "（Ⅲ）由 $E(X) = \\frac{2}{3}, E(Y) = 0, E(XY) = E(Z) = 0,$",
     "得 $\\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0$ ，于是 $\\rho_{XY} = 0$"
    ],
    "keyPoints": [
     "由 $P\\{X^2=Y^2\\}=1$ 定联合分布",
     "函数的分布",
     "协方差与相关系数"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2011-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计·最大似然估计及其数字特征",
    "type": "analysis",
    "question": "设 $X_{1}, X_{2}, \\dots, X_{n}$ 为来自正态总体 $N(\\mu_0, \\sigma^2)$ 的简单随机样本，其中 $\\mu_0$ 已知， $\\sigma^2 > 0$ 未知， $\\overline{X}$ 和 $S^2$ 分别表示样本均值和样本方差.\n\n(I) 求参数 $\\sigma^2$ 的最大似然估计 $\\widehat{\\sigma^2}$ ;\n(II) 计算 $E(\\widehat{\\sigma^2})$ 和 $D(\\widehat{\\sigma^2})$ .",
    "correctAnswer": "（Ⅰ）$\\widehat{\\sigma^2}=\\dfrac1n\\sum_{i=1}^n(X_i-\\mu_0)^2$；（Ⅱ）$E(\\widehat{\\sigma^2})=\\sigma^2$，$D(\\widehat{\\sigma^2})=\\dfrac{2\\sigma^4}{n}$",
    "explanation": "【解】（I）似然函数为 $L(\\sigma^2) = f(x_1)f(x_2)\\dots f(x_n) = (2\\pi \\sigma^2)^{-\\frac{n}{2}}\\mathrm{e}^{-\\frac{1}{2\\sigma^2}\\sum_{i = 1}^{n}(x_i - \\mu_0)^2},$\n\n取对数得 $\\ln L(\\sigma^2) = -\\frac{n}{2}\\ln 2\\pi -\\frac{n}{2}\\ln \\sigma^2 -\\frac{1}{2\\sigma^2}\\sum_{i = 1}^{n}(x_i - \\mu_0)^2,$\n\n由 $\\frac{\\mathrm{d}}{\\mathrm{d}(\\sigma^2)}\\ln L(\\sigma^2) = -\\frac{n}{2\\sigma^2} +\\frac{1}{2\\sigma^4}\\sum_{i = 1}^{n}(x_i - \\mu_0)^2 = 0$ ，得 $\\sigma^2 = \\frac{1}{n}\\sum_{i = 1}^{n}(x_i - \\mu_0)^2$ 故 $\\sigma^2$ 的最大似然估计量为 $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum_{i = 1}^{n}(X_i - \\mu_0)^2.$\n\n（Ⅱ）方法一 $E(\\hat{\\sigma}^2) = \\frac{1}{n}\\sum_{i = 1}^{n}E(X_i - \\mu_0)^2 = E(X - \\mu_0)^2$\n\n$$\n\\begin{array}{l} = D \\left(X - \\mu_ {0}\\right) + \\left[ E \\left(X - \\mu_ {0}\\right) \\right] ^ {2} = D (X) = \\sigma^ {2}, \\\\ D \\left(\\hat {\\sigma} ^ {2}\\right) = \\frac {1}{n ^ {2}} \\sum_ {i = 1} ^ {n} D \\left(X _ {i} - \\mu_ {0}\\right) ^ {2} = \\frac {1}{n} D \\left(X - \\mu_ {0}\\right) ^ {2} = \\frac {\\sigma^ {4}}{n} D \\left(\\frac {X - \\mu_ {0}}{\\sigma}\\right) ^ {2}, \\\\ \\end{array}\n$$\n\n因为 $\\frac{X - \\mu_0}{\\sigma} \\sim N(0,1)$ ，所以 $\\left(\\frac{X - \\mu_0}{\\sigma}\\right)^2 \\sim \\chi^2(1)$ ，于是 $D\\left(\\frac{X - \\mu_0}{\\sigma}\\right)^2 = 2$ 故 $D(\\hat{\\sigma}^2) = \\frac{2\\sigma^4}{n}$ .\n\n方法二 因为 $\\sum_{i=1}^{n}\\left(\\frac{X_i - \\mu_0}{\\sigma}\\right)^2 \\sim \\chi^2(n)$ ，所以 $\\sum_{i=1}^{n}D\\left(\\frac{X_i - \\mu_0}{\\sigma}\\right)^2 = 2n$\n\n$$\nD \\left(\\hat {\\sigma} ^ {2}\\right) = D \\left[ \\frac {\\sigma^ {2}}{n} \\sum_ {i = 1} ^ {n} \\left(\\frac {X _ {i} - \\mu_ {0}}{\\sigma}\\right) ^ {2} \\right] = \\frac {\\sigma^ {4}}{n ^ {2}} \\sum_ {i = 1} ^ {n} D \\left(\\frac {X _ {i} - \\mu_ {0}}{\\sigma}\\right) ^ {2} = \\frac {2 \\sigma^ {4}}{n}.\n$$",
    "steps": [
     "（I）似然函数为 $L(\\sigma^2) = f(x_1)f(x_2)\\dots f(x_n) = (2\\pi \\sigma^2)^{-\\frac{n}{2}}\\mathrm{e}^{-\\frac{1}{2\\sigma^2}\\sum_{i = 1}^{n}(x_i - \\mu_0)^2},$",
     "取对数得 $\\ln L(\\sigma^2) = -\\frac{n}{2}\\ln 2\\pi -\\frac{n}{2}\\ln \\sigma^2 -\\frac{1}{2\\sigma^2}\\sum_{i = 1}^{n}(x_i - \\mu_0)^2,$",
     "由 $\\frac{\\mathrm{d}}{\\mathrm{d}(\\sigma^2)}\\ln L(\\sigma^2) = -\\frac{n}{2\\sigma^2} +\\frac{1}{2\\sigma^4}\\sum_{i = 1}^{n}(x_i - \\mu_0)^2 = 0$ ，得 $\\sigma^2 = \\frac{1}{n}\\sum_{i = 1}^{n}(x_i - \\mu_0)^2$ 故 $\\sigma^2$ 的最大似然估计量为 $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum_{i = 1}^{n}(X_i - \\mu_0)^2.$",
     "（Ⅱ）$E(\\hat{\\sigma}^2) = \\frac{1}{n}\\sum_{i = 1}^{n}E(X_i - \\mu_0)^2 = E(X - \\mu_0)^2$\n$$\n\\begin{array}{l} = D \\left(X - \\mu_ {0}\\right) + \\left[ E \\left(X - \\mu_ {0}\\right) \\right] ^ {2} = D (X) = \\sigma^ {2}, \\\\ D \\left(\\hat {\\sigma} ^ {2}\\right) = \\frac {1}{n ^ {2}} \\sum_ {i = 1} ^ {n} D \\left(X _ {i} - \\mu_ {0}\\right) ^ {2} = \\frac {1}{n} D \\left(X - \\mu_ {0}\\right) ^ {2} = \\frac {\\sigma^ {4}}{n} D \\left(\\frac {X - \\mu_ {0}}{\\sigma}\\right) ^ {2}, \\\\ \\end{array}\n$$",
     "因为 $\\frac{X - \\mu_0}{\\sigma} \\sim N(0,1)$ ，所以 $\\left(\\frac{X - \\mu_0}{\\sigma}\\right)^2 \\sim \\chi^2(1)$ ，于是 $D\\left(\\frac{X - \\mu_0}{\\sigma}\\right)^2 = 2$ 故 $D(\\hat{\\sigma}^2) = \\frac{2\\sigma^4}{n}$ ."
    ],
    "keyPoints": [
     "最大似然估计",
     "$\\chi^2$ 分布的期望与方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2010",
  "year": 2010,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2010 全国统考",
  "title": "2010 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2010 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2010年考研数学(一)真题.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数一/2010考研数一真题及解析.pdf",
   "https://www.csgraduates.com/study_methods/math/math1/2010/",
   "https://raw.githubusercontent.com/lx-ruc/kaoyanshuxue/main/feishu_part_数学一.md"
  ],
  "questions": [
   {
    "id": "m1-2010-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数与极限·$1^\\infty$ 型极限",
    "type": "choice",
    "question": "极限 $\\lim_{x \\to \\infty} \\left[\\frac{x^2}{(x - a)(x + b)}\\right]^x = (\\quad)$",
    "options": [
     "A. 1",
     "B. $\\mathrm{e}$",
     "C. $\\mathrm{e}^{a - b}$",
     "D. $\\mathrm{e}^{b - a}$"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】 $\\lim_{x\\to \\infty}\\left[\\frac{x^2}{(x - a)(x + b)}\\right]^x = \\lim_{x\\to \\infty}\\left\\{\\left[1 + \\frac{(a - b)x + ab}{(x - a)(x + b)}\\right]^{\\frac{(x - a)(x + b)}{(a - b)x + ab}}\\right\\}^{\\frac{x[(a - b)x + ab]}{(x - a)(x + b)}} = \\mathrm{e}^{a - b},$\n\n应选(C).",
    "steps": [
     "$\\lim_{x\\to \\infty}\\left[\\frac{x^2}{(x - a)(x + b)}\\right]^x = \\lim_{x\\to \\infty}\\left\\{\\left[1 + \\frac{(a - b)x + ab}{(x - a)(x + b)}\\right]^{\\frac{(x - a)(x + b)}{(a - b)x + ab}}\\right\\}^{\\frac{x[(a - b)x + ab]}{(x - a)(x + b)}} = \\mathrm{e}^{a - b},$\n应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "$1^\\infty$ 型",
     "重要极限"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·隐函数求偏导",
    "type": "choice",
    "question": "设函数 $z = z(x, y)$ 由方程 $F\\left(\\frac{y}{x}, \\frac{z}{x}\\right) = 0$ 确定，其中 $F$ 为可微函数，且 $F_{2}^{\\prime} \\neq 0$ ，则 $x \\frac{\\partial z}{\\partial x} + y \\frac{\\partial z}{\\partial y} =$ （）",
    "options": [
     "A. $x$",
     "B. $z$",
     "C. $-x$",
     "D. $-z$"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 (B).\n\n【解】 方法一 复合函数求导法则\n\n$F\\left(\\frac{y}{x}, \\frac{z}{x}\\right) = 0$ 两边对 $x$ 求偏导，得 $-\\frac{y}{x^2} F_1' + \\frac{x \\frac{\\partial z}{\\partial x} - z}{x^2} F_2' = 0$ ，解得 $\\frac{\\partial z}{\\partial x} = \\frac{1}{x F_2'} (y F_1' + z F_2')$\n\n$F\\left(\\frac{y}{x}, \\frac{z}{x}\\right) = 0$ 两边对 $y$ 求偏导，得 $\\frac{1}{x} F_{1}' + \\frac{1}{x} F_{2}' \\frac{\\partial z}{\\partial y} = 0$ ，解得 $\\frac{\\partial z}{\\partial y} = -\\frac{F_{1}'}{F_{2}'}.$\n\n于是 $x\\frac{\\partial z}{\\partial x} +y\\frac{\\partial z}{\\partial y} = \\frac{1}{F_2'} (yF_1' + zF_2') - \\frac{yF_1'}{F_2'} = z$ ，应选(B).\n\n方法二 公式法\n\n令 $G(x,y,z) = F\\left(\\frac{y}{x},\\frac{z}{x}\\right)$\n\n由 $G_{x}^{\\prime} = -\\frac{y}{x^{2}} F_{1}^{\\prime} - \\frac{z}{x^{2}} F_{2}^{\\prime}$ ， $G_{y}^{\\prime} = \\frac{1}{x} F_{1}^{\\prime}$ ， $G_{z}^{\\prime} = \\frac{1}{x} F_{2}^{\\prime}$ ，得\n\n$$\n\\frac {\\partial z}{\\partial x} = - \\frac {G _ {x} ^ {\\prime}}{G _ {z} ^ {\\prime}} = \\frac {\\frac {y}{x ^ {2}} F _ {1} ^ {\\prime} + \\frac {z}{x ^ {2}} F _ {2} ^ {\\prime}}{\\frac {1}{x} F _ {2} ^ {\\prime}} = \\frac {1}{x F _ {2} ^ {\\prime}} (y F _ {1} ^ {\\prime} + z F _ {2} ^ {\\prime}), \\quad \\frac {\\partial z}{\\partial y} = - \\frac {G _ {y} ^ {\\prime}}{G _ {z} ^ {\\prime}} = - \\frac {\\frac {1}{x} F _ {1} ^ {\\prime}}{\\frac {1}{x} F _ {2} ^ {\\prime}} = - \\frac {F _ {1} ^ {\\prime}}{F _ {2} ^ {\\prime}},\n$$\n\n于是 $x\\frac{\\partial z}{\\partial x} +y\\frac{\\partial z}{\\partial y} = \\frac{1}{F_2'} (yF_1' + zF_2') - \\frac{yF_1'}{F_2'} = z$ ，应选(B).\n\n方法三 全微分法\n\n$F\\left(\\frac{y}{x}, \\frac{z}{x}\\right) = 0$ 两边求全微分，得 $F_{1}^{\\prime} \\mathrm{d}\\left(\\frac{y}{x}\\right) + F_{2}^{\\prime} \\mathrm{d}\\left(\\frac{z}{x}\\right) = 0$ ，整理得\n\n$$\nF _ {1} ^ {\\prime} \\cdot \\frac {x \\mathrm {d} y - y \\mathrm {d} x}{x ^ {2}} + F _ {2} ^ {\\prime} \\cdot \\frac {x \\mathrm {d} z - z \\mathrm {d} x}{x ^ {2}} = 0,\n$$\n\n从而有 $\\mathrm{d}z = \\frac{1}{xF_2'} (yF_1' + zF_2')\\mathrm{d}x - \\frac{F_1'}{F_2'}\\mathrm{d}y,$\n\n于是 $\\frac{\\partial z}{\\partial x} = \\frac{1}{xF_2'} (yF_1' + zF_2')$ ， $\\frac{\\partial z}{\\partial y} = -\\frac{F_1'}{F_2'}$\n\n故 $x\\frac{\\partial z}{\\partial x} +y\\frac{\\partial z}{\\partial y} = \\frac{1}{F_2'} (yF_1' + zF_2') - \\frac{yF_1'}{F_2'} = z$ ，应选(B).",
    "steps": [
     "复合函数求导法则：$F\\left(\\frac{y}{x}, \\frac{z}{x}\\right) = 0$ 两边对 $x$ 求偏导，得 $-\\frac{y}{x^2} F_1' + \\frac{x \\frac{\\partial z}{\\partial x} - z}{x^2} F_2' = 0$ ，解得 $\\frac{\\partial z}{\\partial x} = \\frac{1}{x F_2'} (y F_1' + z F_2')$",
     "$F\\left(\\frac{y}{x}, \\frac{z}{x}\\right) = 0$ 两边对 $y$ 求偏导，得 $\\frac{1}{x} F_{1}' + \\frac{1}{x} F_{2}' \\frac{\\partial z}{\\partial y} = 0$ ，解得 $\\frac{\\partial z}{\\partial y} = -\\frac{F_{1}'}{F_{2}'}.$",
     "于是 $x\\frac{\\partial z}{\\partial x} +y\\frac{\\partial z}{\\partial y} = \\frac{1}{F_2'} (yF_1' + zF_2') - \\frac{yF_1'}{F_2'} = z$ ，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "隐函数求导公式",
     "全微分形式不变性"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·反常积分敛散性",
    "type": "choice",
    "question": "设 $m, n$ 均是正整数，则反常积分 $\\int_{0}^{1} \\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}} \\mathrm{d}x$ 的收敛性（ ）",
    "options": [
     "A. 仅与 $m$ 的取值有关",
     "B. 仅与 $n$ 的取值有关",
     "C. 与 $m, n$ 的取值都有关",
     "D. 与 $m,n$ 的取值都无关"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】 $x = 0$ 及 $x = 1$ 为反常积分 $\\int_0^1\\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}}\\mathrm{d}x$ 的瑕点，\n\n$$\n\\int_ {0} ^ {1} \\frac {\\sqrt [ m ]{\\ln^ {2} (1 - x)}}{\\sqrt [ n ]{x}} d x = \\int_ {0} ^ {\\frac {1}{2}} \\frac {\\sqrt [ m ]{\\ln^ {2} (1 - x)}}{\\sqrt [ n ]{x}} d x + \\int_ {\\frac {1}{2}} ^ {1} \\frac {\\sqrt [ m ]{\\ln^ {2} (1 - x)}}{\\sqrt [ n ]{x}} d x,\n$$\n\n因为 $\\lim_{x\\to 0^{+}}x^{\\frac{1}{n} -\\frac{2}{m}}\\cdot \\frac{\\sqrt[m]{\\ln^{2}(1 - x)}}{\\sqrt[n]{x}} = 1$ 且 $\\alpha = \\frac{1}{n} -\\frac{2}{m} <  1$ ，所以 $\\int_0^{\\frac{1}{2}}\\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}}\\mathrm{d}x$ 收敛；\n\n又因为 $\\lim_{x\\to 1^{-}}(1 - x)^{\\frac{1}{2}}\\cdot \\frac{\\sqrt[m]{\\ln^{2}(1 - x)}}{\\sqrt[n]{x}} = \\lim_{x\\to 1^{-}}\\sqrt{1 - x}\\cdot \\ln^{\\frac{2}{m}}(1 - x)$\n\n$$\n\\underline {{\\underline {{1 - x = t}}}} \\lim  _ {t \\rightarrow 0 ^ {+}} \\frac {\\ln^ {\\frac {2}{m}} t}{t ^ {- \\frac {1}{2}}} = \\left(\\lim  _ {t \\rightarrow 0 ^ {+}} \\frac {\\ln t}{t ^ {- \\frac {m}{4}}}\\right) ^ {\\frac {2}{m}} = \\left(- \\frac {4}{m} \\lim  _ {t \\rightarrow 0 ^ {+}} \\frac {\\frac {1}{t}}{t ^ {- \\frac {m}{4} - 1}}\\right) ^ {\\frac {2}{m}} = 0\n$$\n\n且 $\\alpha = \\frac{1}{2} < 1$ ，所以 $\\int_{\\frac{1}{2}}^{1}\\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}}\\mathrm{d}x$ 收敛，故 $\\int_0^1\\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}}\\mathrm{d}x$ 收敛，应选(D).\n\n方法点评：对积分区间有限但函数有无穷间断点的反常积分的敛散性判断通常有定义法和判别法.\n\n（1）设 $f(x)\\in C(a,b]$ ，且 $f(x)$ 在 $x = a$ 的右邻域内无界.\n\n定义法：对任意的 $\\varepsilon >0$ ，若 $\\lim_{\\varepsilon \\to 0^{+}}\\int_{a + \\varepsilon}^{b}f(x)\\mathrm{d}x$ 存在，则称反常积分 $\\int_{a}^{b}f(x)\\mathrm{d}x$ 收敛，否则称为发散.\n\n判别法：设 $\\lim_{x\\to a^{+}}(x - a)^{k}f(x) = A(\\neq \\infty)$ ，则当 $0 < k < 1, 0 \\leqslant A < +\\infty$ 时，反常积分 $\\int_{a}^{b}f(x)\\mathrm{d}x$ 收敛；当 $k \\geqslant 1, 0 < A \\leqslant +\\infty$ 时，反常积分 $\\int_{a}^{b}f(x)\\mathrm{d}x$ 发散.\n\n（2）设 $f(x)\\in C[a,b)$ ，且 $f(x)$ 在 $x = b$ 的左邻域内无界.\n\n定义法：对任意的 $\\varepsilon >0$ ，若 $\\lim_{\\varepsilon \\to 0^{+}}\\int_{a}^{b - \\varepsilon}f(x)\\mathrm{d}x$ 存在，则称反常积分 $\\int_{a}^{b}f(x)\\mathrm{d}x$ 收敛，否则称为发散.\n\n判别法：设 $\\lim_{x\\to b^{-}}(b - x)^{k}f(x) = A(\\neq \\infty)$ ，则当 $0 < k < 1, 0 \\leqslant A < +\\infty$ 时，反常积分 $\\int_{a}^{b}f(x)\\mathrm{d}x$ 收敛；当 $k \\geqslant 1, 0 < A \\leqslant +\\infty$ 时，反常积分 $\\int_{a}^{b}f(x)\\mathrm{d}x$ 发散.",
    "steps": [
     "$x = 0$ 及 $x = 1$ 为反常积分 $\\int_0^1\\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}}\\mathrm{d}x$ 的瑕点，\n$$\n\\int_ {0} ^ {1} \\frac {\\sqrt [ m ]{\\ln^ {2} (1 - x)}}{\\sqrt [ n ]{x}} d x = \\int_ {0} ^ {\\frac {1}{2}} \\frac {\\sqrt [ m ]{\\ln^ {2} (1 - x)}}{\\sqrt [ n ]{x}} d x + \\int_ {\\frac {1}{2}} ^ {1} \\frac {\\sqrt [ m ]{\\ln^ {2} (1 - x)}}{\\sqrt [ n ]{x}} d x,\n$$",
     "因为 $\\lim_{x\\to 0^{+}}x^{\\frac{1}{n} -\\frac{2}{m}}\\cdot \\frac{\\sqrt[m]{\\ln^{2}(1 - x)}}{\\sqrt[n]{x}} = 1$ 且 $\\alpha = \\frac{1}{n} -\\frac{2}{m} <  1$ ，所以 $\\int_0^{\\frac{1}{2}}\\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}}\\mathrm{d}x$ 收敛；",
     "又因为 $\\lim_{x\\to 1^{-}}(1 - x)^{\\frac{1}{2}}\\cdot \\frac{\\sqrt[m]{\\ln^{2}(1 - x)}}{\\sqrt[n]{x}} = \\lim_{x\\to 1^{-}}\\sqrt{1 - x}\\cdot \\ln^{\\frac{2}{m}}(1 - x)$\n$$\n\\underline {{\\underline {{1 - x = t}}}} \\lim  _ {t \\rightarrow 0 ^ {+}} \\frac {\\ln^ {\\frac {2}{m}} t}{t ^ {- \\frac {1}{2}}} = \\left(\\lim  _ {t \\rightarrow 0 ^ {+}} \\frac {\\ln t}{t ^ {- \\frac {m}{4}}}\\right) ^ {\\frac {2}{m}} = \\left(- \\frac {4}{m} \\lim  _ {t \\rightarrow 0 ^ {+}} \\frac {\\frac {1}{t}}{t ^ {- \\frac {m}{4} - 1}}\\right) ^ {\\frac {2}{m}} = 0\n$$",
     "且 $\\alpha = \\frac{1}{2} < 1$ ，所以 $\\int_{\\frac{1}{2}}^{1}\\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}}\\mathrm{d}x$ 收敛，故 $\\int_0^1\\frac{\\sqrt[m]{\\ln^2(1 - x)}}{\\sqrt[n]{x}}\\mathrm{d}x$ 收敛，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "瑕积分",
     "比较判别法（$p$ 积分）",
     "对数与幂函数的阶"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·二重积分定义（定积分定义的推广）",
    "type": "choice",
    "question": "$\\lim_{n\\to \\infty}\\sum_{i = 1}^{n}\\sum_{j = 1}^{n}\\frac{n}{(n + i)(n^2 + j^2)} = (\\quad)$",
    "options": [
     "A. $\\int_0^1\\mathrm{d}x\\int_0^x\\frac{1}{(1 + x)(1 + y^2)}\\mathrm{d}y$",
     "B. $\\int_0^1\\mathrm{d}x\\int_0^x\\frac{1}{(1 + x)(1 + y)}\\mathrm{d}y$",
     "C. $\\int_0^1\\mathrm{d}x\\int_0^1\\frac{1}{(1 + x)(1 + y)}\\mathrm{d}y$",
     "D. $\\int_0^1\\mathrm{d}x\\int_0^1\\frac{1}{(1 + x)(1 + y^2)}\\mathrm{d}y$"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】取 $D = \\{(x,y) \\mid 0 \\leqslant x \\leqslant 1, 0 \\leqslant y \\leqslant 1\\}$ , $f(x,y) = \\frac{1}{(1 + x)(1 + y^2)}$\n\n由 $\\sum_{i=1}^{n}\\sum_{j=1}^{n}\\frac{n}{(n+i)(n^2+j^2)}=\\frac{1}{n^2}\\sum_{i=1}^{n}\\sum_{j=1}^{n}\\frac{1}{\\left(1+\\frac{i}{n}\\right)\\left[1+\\left(\\frac{j}{n}\\right)^2\\right]}$ , 根据二重积分的定义, 得\n\n$$\n\\lim  _ {n \\rightarrow \\infty} \\sum_ {i = 1} ^ {n} \\sum_ {j = 1} ^ {n} \\frac {n}{(n + i) (n ^ {2} + j ^ {2})} = \\iint_ {D} f (x, y) d x d y = \\int_ {0} ^ {1} d x \\int_ {0} ^ {1} \\frac {1}{(1 + x) (1 + y ^ {2})} d y,\n$$\n\n应选(D).\n\n方法点评：用定积分、重积分等的定义求极限是极限计算的一种重要类型，重点考查定积分定义求极限.\n\n（1）定积分的定义求极限： $\\lim_{n\\to \\infty}\\frac{1}{n}\\sum_{i = 1}^{n}f\\left(\\frac{i}{n}\\right) = \\int_{0}^{1}f(x)\\mathrm{d}x.$",
    "steps": [
     "取 $D = \\{(x,y) \\mid 0 \\leqslant x \\leqslant 1, 0 \\leqslant y \\leqslant 1\\}$ , $f(x,y) = \\frac{1}{(1 + x)(1 + y^2)}$",
     "由 $\\sum_{i=1}^{n}\\sum_{j=1}^{n}\\frac{n}{(n+i)(n^2+j^2)}=\\frac{1}{n^2}\\sum_{i=1}^{n}\\sum_{j=1}^{n}\\frac{1}{\\left(1+\\frac{i}{n}\\right)\\left[1+\\left(\\frac{j}{n}\\right)^2\\right]}$ , 根据二重积分的定义, 得\n$$\n\\lim  _ {n \\rightarrow \\infty} \\sum_ {i = 1} ^ {n} \\sum_ {j = 1} ^ {n} \\frac {n}{(n + i) (n ^ {2} + j ^ {2})} = \\iint_ {D} f (x, y) d x d y = \\int_ {0} ^ {1} d x \\int_ {0} ^ {1} \\frac {1}{(1 + x) (1 + y ^ {2})} d y,\n$$\n应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "和式极限化为二重积分",
     "积分区域 $[0,1]^2$"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "choice",
    "question": "设 $A$ 为 $m \\times n$ 矩阵, $B$ 为 $n \\times m$ 矩阵, $E$ 为 $m$ 阶单位矩阵, 若 $AB = E$ , 则( )",
    "options": [
     "A. 秩 $r(\\mathbf{A}) = m$ ，秩 $r(\\mathbf{B}) = m$",
     "B. 秩 $r(\\mathbf{A}) = m$ ，秩 $r(\\mathbf{B}) = n$",
     "C. 秩 $r(\\mathbf{A}) = n$ ，秩 $r(\\mathbf{B}) = m$",
     "D. 秩 $r(\\mathbf{A}) = n$ ，秩 $r(\\mathbf{B}) = n$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A）.\n\n【解】 $r(\\mathbf{AB}) = r(\\mathbf{E}) = m$\n\n因为 $r(\\mathbf{AB}) \\leqslant r(\\mathbf{A})$ 且 $r(\\mathbf{AB}) \\leqslant r(\\mathbf{B})$ ，所以 $r(\\mathbf{A}) \\geqslant m, r(\\mathbf{B}) \\geqslant m$ .\n\n又显然 $r(\\mathbf{A})\\leqslant m,r(\\mathbf{B})\\leqslant m$ ，故 $r(A) = r(B) = m$ ，应选（A）.\n\n方法点评：本题使用矩阵秩的两个性质：\n\n(1) $r(\\mathbf{AB}) \\leqslant \\min \\{r(\\mathbf{A}), r(\\mathbf{B})\\}$ , 研究矩阵秩的时候, 如果出现矩阵的积, 使用此性质;\n（2）设 $\\mathbf{A}$ 为 $m\\times n$ 矩阵，则 $r(A)\\leqslant \\min \\{m,n\\}$",
    "steps": [
     "$r(\\mathbf{AB}) = r(\\mathbf{E}) = m$",
     "因为 $r(\\mathbf{AB}) \\leqslant r(\\mathbf{A})$ 且 $r(\\mathbf{AB}) \\leqslant r(\\mathbf{B})$ ，所以 $r(\\mathbf{A}) \\geqslant m, r(\\mathbf{B}) \\geqslant m$ .",
     "又显然 $r(\\mathbf{A})\\leqslant m,r(\\mathbf{B})\\leqslant m$ ，故 $r(A) = r(B) = m$ ，应选（A）.",
     "故选 A。"
    ],
    "keyPoints": [
     "$r(AB)\\le\\min\\{r(A),r(B)\\}$",
     "秩不超过行数列数"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2010-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "特征值与特征向量·实对称矩阵相似对角化",
    "type": "choice",
    "question": "设 $A$ 为4阶实对称矩阵，且 $A^2 + A = O$ . 若 $A$ 的秩为3，则 $A$ 相似于（）",
    "options": [
     "A. $\\begin{pmatrix}1&&&\\\\&1&&\\\\&&1&\\\\&&&0\\end{pmatrix}$",
     "B. $\\begin{pmatrix}1&&&\\\\&1&&\\\\&&-1&\\\\&&&0\\end{pmatrix}$",
     "C. $\\begin{pmatrix}1&&&\\\\&-1&&\\\\&&-1&\\\\&&&0\\end{pmatrix}$",
     "D. $\\begin{pmatrix}-1&&&\\\\&-1&&\\\\&&-1&\\\\&&&0\\end{pmatrix}$"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】令 $AX = \\lambda X(X\\neq 0)$ ，由 $(A^2 +A)X = (\\lambda^2 +\\lambda)X = 0$ 且 $X\\neq 0$ 得 $\\lambda^2 +\\lambda = 0$ ，于是 $\\lambda = 0$ 或 $\\lambda = -1.$ 因为 $\\mathbf{A}$ 可对角化且 $r(A) = 3$ ，所以 $\\lambda = -1$ 为三重特征值，\n\n故 $\\mathbf{A}\\sim \\left( \\begin{array}{rrr} - 1 & & \\\\ & -1 & \\\\ & & -1 \\end{array} \\right),$ 应选(D).",
    "steps": [
     "令 $AX = \\lambda X(X\\neq 0)$ ，由 $(A^2 +A)X = (\\lambda^2 +\\lambda)X = 0$ 且 $X\\neq 0$ 得 $\\lambda^2 +\\lambda = 0$ ，于是 $\\lambda = 0$ 或 $\\lambda = -1.$ 因为 $\\mathbf{A}$ 可对角化且 $r(A) = 3$ ，所以 $\\lambda = -1$ 为三重特征值，",
     "故 $\\mathbf{A}\\sim \\left( \\begin{array}{rrr} - 1 & & \\\\ & -1 & \\\\ & & -1 \\end{array} \\right),$ 应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "矩阵多项式零化特征值",
     "实对称矩阵可对角化",
     "秩等于非零特征值个数"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2010-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布·分布函数",
    "type": "choice",
    "question": "设随机变量 $X$ 的分布函数 $F(x) = \\left\\{ \\begin{array}{ll} 0, & x < 0, \\\\ \\frac{1}{2}, & 0 \\leqslant x < 1, \\\\ 1 - \\mathrm{e}^{-x}, & x \\geqslant 1, \\end{array} \\right.$ 则 $P\\{X = 1\\} = (\\quad)$",
    "options": [
     "A. 0",
     "B. $\\frac{1}{2}$",
     "C. $\\frac{1}{2} - \\mathrm{e}^{-1}$",
     "D. $1 - \\mathrm{e}^{-1}$"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】 $P\\{X = 1\\} = P\\{X \\leqslant 1\\} - P\\{X < 1\\} = F(1) - F(1 - 0) = 1 - \\mathrm{e}^{-1} - \\frac{1}{2} = \\frac{1}{2} - \\mathrm{e}^{-1},$\n\n应选(C).\n\n方法点评：本题需要熟练掌握随机变量分布函数的性质，\n\n设 $X$ 为随机变量， $F(x)$ 具有如下四个特征：\n\n(1) $0 \\leqslant F(x) \\leqslant 1$\n(2) $F(x)$ 单调不减；\n(3) $F(x)$ 右连续；\n(4) $F(-\\infty) = 0$ ， $F(+\\infty) = 1$\n\n反之，若 $F(x)$ 具有 $(1) \\sim (4)$ 的特征，则 $F(x)$ 为分布函数.\n\n另外，若 $F(x)$ 为分布函数，则\n\n(1) $P\\{X < a\\} = F(a - 0)$\n(2) $P\\{X = a\\} = P\\{X \\leqslant a\\} - \\{X < a\\} = F(a) - F(a - 0)$ ;\n(3) $P\\{a < X \\leqslant b\\} = P\\{X \\leqslant b\\} - P\\{X \\leqslant a\\} = F(b) - F(a)$ ;\n(4) $P\\{a < X < b\\} = P\\{X < b\\} - P\\{X \\leqslant a\\} = F(b - 0) - F(a)$ .",
    "steps": [
     "$P\\{X = 1\\} = P\\{X \\leqslant 1\\} - P\\{X < 1\\} = F(1) - F(1 - 0) = 1 - \\mathrm{e}^{-1} - \\frac{1}{2} = \\frac{1}{2} - \\mathrm{e}^{-1},$\n应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "$P\\{X=a\\}=F(a)-F(a-0)$"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2010-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布·概率密度的性质",
    "type": "choice",
    "question": "设 $f_{1}(x)$ 为标准正态分布的概率密度, $f_{2}(x)$ 为 $[-1,3]$ 上均匀分布的概率密度, 若\n\n$$\nf (x) = \\left\\{ \\begin{array}{l l} a f _ {1} (x), & x \\leqslant 0, \\\\ b f _ {2} (x), & x > 0 \\end{array} \\right. (a > 0, b > 0)\n$$\n\n为概率密度, 则 $a, b$ 应满足( )",
    "options": [
     "A. $2a + 3b = 4$",
     "B. $3a + 2b = 4$",
     "C. $a + b = 1$",
     "D. $a + b = 2$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A）.\n\n【解】 $f_{1}(x) = \\frac{1}{\\sqrt{2\\pi}}\\mathrm{e}^{-\\frac{x^{2}}{2}}(-\\infty < x < + \\infty),\\quad f_{2}(x) = \\left\\{ \\begin{array}{ll}\\frac{1}{4}, & -1\\leqslant x\\leqslant 3,\\\\ 0, & \\text{其他}. \\end{array} \\right.$\n\n因为 $f(x)$ 为概率密度函数，所以 $\\int_{-\\infty}^{+\\infty} f(x) \\, \\mathrm{d}x = 1$\n\n而 $\\int_{-\\infty}^{+\\infty}f(x)\\mathrm{d}x = a\\int_{-\\infty}^{0}f_{1}(x)\\mathrm{d}x + b\\int_{0}^{+\\infty}f_{2}(x)\\mathrm{d}x = \\frac{a}{2} +b\\int_{0}^{3}\\frac{1}{4}\\mathrm{d}x = \\frac{a}{2} +\\frac{3}{4} b,$\n\n所以 $\\frac{a}{2} +\\frac{3}{4} b = 1$ ，即 $2a + 3b = 4$ ，应选（A）.",
    "steps": [
     "$f_{1}(x) = \\frac{1}{\\sqrt{2\\pi}}\\mathrm{e}^{-\\frac{x^{2}}{2}}(-\\infty < x < + \\infty),\\quad f_{2}(x) = \\left\\{ \\begin{array}{ll}\\frac{1}{4}, & -1\\leqslant x\\leqslant 3,\\\\ 0, & \\text{其他}. \\end{array} \\right.$",
     "因为 $f(x)$ 为概率密度函数，所以 $\\int_{-\\infty}^{+\\infty} f(x) \\, \\mathrm{d}x = 1$",
     "而 $\\int_{-\\infty}^{+\\infty}f(x)\\mathrm{d}x = a\\int_{-\\infty}^{0}f_{1}(x)\\mathrm{d}x + b\\int_{0}^{+\\infty}f_{2}(x)\\mathrm{d}x = \\frac{a}{2} +b\\int_{0}^{3}\\frac{1}{4}\\mathrm{d}x = \\frac{a}{2} +\\frac{3}{4} b,$",
     "所以 $\\frac{a}{2} +\\frac{3}{4} b = 1$ ，即 $2a + 3b = 4$ ，应选（A）.",
     "故选 A。"
    ],
    "keyPoints": [
     "规范性",
     "$\\Phi(0)=\\frac12$",
     "均匀分布"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2010-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·参数方程二阶导数",
    "type": "blank",
    "question": "设 $\\left\\{ \\begin{array}{l} x = \\mathrm{e}^{-t}, \\\\ y = \\int_{0}^{t} \\ln (1 + u^{2}) \\, \\mathrm{d}u, \\end{array} \\right.$ 则 $\\left. \\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} \\right|_{t=0} = \\_$ .",
    "correctAnswer": "0",
    "explanation": "【答案】0.\n\n【解】 $\\frac{\\mathrm{dy}}{\\mathrm{dx}} = \\frac{\\mathrm{dy} / \\mathrm{dt}}{\\mathrm{dx} / \\mathrm{dt}} = -\\mathrm{e}^{t}\\ln (1 + t^{2}),$\n\n$$\n\\begin{array}{l} \\frac {\\mathrm {d} ^ {2} y}{\\mathrm {d} x ^ {2}} = \\frac {\\mathrm {d} \\left(\\frac {\\mathrm {d} y}{\\mathrm {d} x}\\right) / \\mathrm {d} t}{\\mathrm {d} x / \\mathrm {d} t} = - \\left[ \\mathrm {e} ^ {t} \\ln (1 + t ^ {2}) + \\mathrm {e} ^ {t} \\frac {2 t}{1 + t ^ {2}} \\right] \\cdot (- \\mathrm {e} ^ {t}) \\\\ = \\mathrm {e} ^ {2 t} \\left[ \\ln (1 + t ^ {2}) + \\frac {2 t}{1 + t ^ {2}} \\right], \\\\ \\end{array}\n$$\n\n于是 $\\left.\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{t = 0} = 0.$",
    "steps": [
     "$\\frac{\\mathrm{dy}}{\\mathrm{dx}} = \\frac{\\mathrm{dy} / \\mathrm{dt}}{\\mathrm{dx} / \\mathrm{dt}} = -\\mathrm{e}^{t}\\ln (1 + t^{2}),$\n$$\n\\begin{array}{l} \\frac {\\mathrm {d} ^ {2} y}{\\mathrm {d} x ^ {2}} = \\frac {\\mathrm {d} \\left(\\frac {\\mathrm {d} y}{\\mathrm {d} x}\\right) / \\mathrm {d} t}{\\mathrm {d} x / \\mathrm {d} t} = - \\left[ \\mathrm {e} ^ {t} \\ln (1 + t ^ {2}) + \\mathrm {e} ^ {t} \\frac {2 t}{1 + t ^ {2}} \\right] \\cdot (- \\mathrm {e} ^ {t}) \\\\ = \\mathrm {e} ^ {2 t} \\left[ \\ln (1 + t ^ {2}) + \\frac {2 t}{1 + t ^ {2}} \\right], \\\\ \\end{array}\n$$",
     "于是 $\\left.\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{t = 0} = 0.$",
     "故应填 0。"
    ],
    "keyPoints": [
     "参数方程求导",
     "变限积分求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分换元与分部",
    "type": "blank",
    "question": "$\\int_{0}^{\\pi^{2}} \\sqrt{x} \\cos \\sqrt{x} \\mathrm{d}x = \\underline{\\quad}$ .",
    "correctAnswer": "$-4\\pi$",
    "explanation": "【答案】 $-4\\pi$\n\n【解】 $\\int_0^{\\pi^2}\\sqrt{x}\\cos \\sqrt{x}\\mathrm{d}x\\stackrel {x = t^2}{= 2\\int_0^\\pi t^2\\cos t\\mathrm{d}t} = 2\\int_0^\\pi t^2\\mathrm{d}(\\sin t)$\n\n$$\n\\begin{array}{l} = 2 t ^ {2} \\sin t \\left| _ {0} ^ {\\pi} - 4 \\int_ {0} ^ {\\pi} t \\sin t d t = - 4 \\int_ {0} ^ {\\pi} t \\sin t d t \\right. \\\\ = - 2 \\pi \\int_ {0} ^ {\\pi} \\sin t d t = - 4 \\pi \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin t d t = - 4 \\pi . \\\\ \\end{array}\n$$\n\n方法点评：本题考查定积分计算的方法和性质，\n\n定积分计算主要使用两大工具，即定积分的性质及积分法。本题使用三角函数定积分性质，三角函数定积分的性质总结如下：\n\n(1) $\\int_{0}^{\\frac{\\pi}{2}} f(\\sin x) \\, \\mathrm{d}x = \\int_{0}^{\\frac{\\pi}{2}} f(\\cos x) \\, \\mathrm{d}x$ ，特别地，\n\n$$\nI _ {n} = \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {n} x \\mathrm {d} x = \\int_ {0} ^ {\\frac {\\pi}{2}} \\cos^ {n} x \\mathrm {d} x  , \\text {且}   I _ {n} = \\frac {n - 1}{n} I _ {n - 2}  , I _ {0} = \\frac {\\pi}{2}  , I _ {1} = 1.\n$$\n\n(2) $\\int_{0}^{\\pi} f(\\sin x) \\, \\mathrm{d}x = 2\\int_{0}^{\\frac{\\pi}{2}} f(\\sin x) \\, \\mathrm{d}x$ ，或 $\\int_{0}^{\\frac{\\pi}{2}} f(\\sin x) \\, \\mathrm{d}x = \\int_{\\frac{\\pi}{2}}^{\\pi} f(\\sin x) \\, \\mathrm{d}x$ .\n(3) $\\int_{0}^{\\pi} f(|\\cos x|) \\mathrm{d}x = 2 \\int_{0}^{\\frac{\\pi}{2}} f(\\cos x) \\mathrm{d}x.$\n(4) $\\int_{0}^{\\pi} x f(\\sin x) \\, \\mathrm{d}x = \\frac{\\pi}{2} \\int_{0}^{\\pi} f(\\sin x) \\, \\mathrm{d}x.$",
    "steps": [
     "$\\int_0^{\\pi^2}\\sqrt{x}\\cos \\sqrt{x}\\mathrm{d}x\\stackrel {x = t^2}{= 2\\int_0^\\pi t^2\\cos t\\mathrm{d}t} = 2\\int_0^\\pi t^2\\mathrm{d}(\\sin t)$\n$$\n\\begin{array}{l} = 2 t ^ {2} \\sin t \\left| _ {0} ^ {\\pi} - 4 \\int_ {0} ^ {\\pi} t \\sin t d t = - 4 \\int_ {0} ^ {\\pi} t \\sin t d t \\right. \\\\ = - 2 \\pi \\int_ {0} ^ {\\pi} \\sin t d t = - 4 \\pi \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin t d t = - 4 \\pi . \\\\ \\end{array}\n$$",
     "故应填 $-4\\pi$。"
    ],
    "keyPoints": [
     "换元 $t=\\sqrt x$",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "blank",
    "question": "已知曲线 $L$ 的方程为 $y = 1 - |x|(x\\in [-1,1])$ ，起点是 $(-1,0)$ ，终点为 $(1,0)$ ，则曲线积分 $\\int_{L}xy\\mathrm{d}x + x^{2}\\mathrm{d}y = \\underline{\\quad}$",
    "correctAnswer": "0",
    "explanation": "【答案】0.\n\n【解】方法一 补充 $L_{1}:y = 0$ （起点 $(1,0)$ ，终点 $(-1,0))$ ，由格林公式\n\n$$\n\\int_ {L} x y \\mathrm {d} x + x ^ {2} \\mathrm {d} y = \\oint_ {L + L _ {1}} x y \\mathrm {d} x + x ^ {2} \\mathrm {d} y - \\int_ {L _ {1}} x y \\mathrm {d} x + x ^ {2} \\mathrm {d} y,\n$$\n\n而 $\\oint_{L + L_1}xy\\mathrm{d}x + x^2\\mathrm{d}y = \\iint_Dx\\mathrm{d}x\\mathrm{d}y = \\int_0^1\\mathrm{d}y\\int_{y - 1}^{1 - y}x\\mathrm{d}x = 0,$\n\n$$\n\\int_ {L _ {1}} x y \\mathrm {d} x + x ^ {2} \\mathrm {d} y = \\int_ {L _ {1}} x y \\mathrm {d} x = 0,\n$$\n\n所以原式 $= 0$\n\n方法二 $\\int_{L} xy \\, \\mathrm{d}x + x^2 \\, \\mathrm{d}y = \\int_{-1}^{0} [x(1 + x) + x^2] \\, \\mathrm{d}x + \\int_{0}^{1} [x(1 - x) - x^2] \\, \\mathrm{d}x = 0.$",
    "steps": [
     "补充 $L_{1}:y = 0$ （起点 $(1,0)$ ，终点 $(-1,0))$ ，由格林公式\n$$\n\\int_ {L} x y \\mathrm {d} x + x ^ {2} \\mathrm {d} y = \\oint_ {L + L _ {1}} x y \\mathrm {d} x + x ^ {2} \\mathrm {d} y - \\int_ {L _ {1}} x y \\mathrm {d} x + x ^ {2} \\mathrm {d} y,\n$$",
     "而 $\\oint_{L + L_1}xy\\mathrm{d}x + x^2\\mathrm{d}y = \\iint_Dx\\mathrm{d}x\\mathrm{d}y = \\int_0^1\\mathrm{d}y\\int_{y - 1}^{1 - y}x\\mathrm{d}x = 0,$\n$$\n\\int_ {L _ {1}} x y \\mathrm {d} x + x ^ {2} \\mathrm {d} y = \\int_ {L _ {1}} x y \\mathrm {d} x = 0,\n$$\n所以原式 $= 0$",
     "故应填 0。"
    ],
    "keyPoints": [
     "分段参数化",
     "格林公式补线"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·三重积分的应用（形心）",
    "type": "blank",
    "question": "设 $\\Omega = \\{(x, y, z) \\mid x^2 + y^2 \\leqslant z \\leqslant 1\\}$ , 则 $\\Omega$ 的形心的竖坐标 $\\bar{z} = \\_$ .",
    "correctAnswer": "$\\dfrac{2}{3}$",
    "explanation": "【答案】 $\\frac{2}{3}$ .\n\n【解】 方法一 $\\overline{z} = \\frac{\\iiint_{\\Omega} z \\mathrm{d}v}{\\iiint_{\\Omega} \\mathrm{d}v}$ ，而 $\\iiint_{\\Omega} z \\mathrm{d}v = \\int_{0}^{1} z \\mathrm{d}z \\iint_{x^2 + y^2 \\leqslant z} \\mathrm{d}x \\mathrm{d}y = \\pi \\int_{0}^{1} z^2 \\mathrm{d}z = \\frac{\\pi}{3}$\n\n$$\n\\iiint_ {\\Omega} \\mathrm {d} v = \\int_ {0} ^ {1} \\mathrm {d} z \\iint_ {x ^ {2} + y ^ {2} \\leqslant z} \\mathrm {d} x \\mathrm {d} y = \\pi \\int_ {0} ^ {1} z \\mathrm {d} z = \\frac {\\pi}{2}, \\text {所 以} \\overline {{z}} = \\frac {2}{3}.\n$$\n\n方法二 $\\overline{z} = \\frac{\\iiint_{\\Omega} z \\mathrm{~d} v}{\\iiint_{\\Omega} \\mathrm{~d} v}$ ,\n\n由 $\\Omega = \\{(x,y,z)\\mid (x,y)\\in D_{xy},x^2 +y^2\\leqslant z\\leqslant 1\\}$ ，其中 $D_{xy} = \\{(x,y)|x^2 +y^2\\leqslant 1\\}$ 得\n\n$$\n\\begin{array}{l} \\iiint_ {\\Omega} \\mathrm {d} v = \\iint_ {D _ {x y}} \\mathrm {d} x \\mathrm {d} y \\int_ {x ^ {2} + y ^ {2}} ^ {1} \\mathrm {d} z = \\iint_ {D _ {x y}} (1 - x ^ {2} - y ^ {2}) \\mathrm {d} x \\mathrm {d} y \\\\ = \\int_ {0} ^ {2 \\pi} d \\theta \\int_ {0} ^ {1} r (1 - r ^ {2}) d r = 2 \\pi \\int_ {0} ^ {1} (r - r ^ {3}) d r = 2 \\pi \\left(\\frac {1}{2} - \\frac {1}{4}\\right) = \\frac {\\pi}{2}; \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} \\iiint_ {\\Omega} z \\mathrm {d} v = \\iint_ {D _ {x y}} \\mathrm {d} x \\mathrm {d} y \\int_ {x ^ {2} + y ^ {2}} ^ {1} z \\mathrm {d} z = \\frac {1}{2} \\iint_ {D _ {x y}} [ 1 - (x ^ {2} + y ^ {2}) ^ {2} ] \\mathrm {d} x \\mathrm {d} y \\\\ = \\frac {1}{2} \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {1} r (1 - r ^ {4}) \\mathrm {d} r = \\pi \\int_ {0} ^ {1} (r - r ^ {5}) \\mathrm {d} r = \\pi \\left(\\frac {1}{2} - \\frac {1}{6}\\right) = \\frac {\\pi}{3}, \\\\ \\end{array}\n$$\n\n故 $\\overline{z} = \\frac{2}{3}$\n\n方法点评：形心的计算是重积分及线和面积分的物理应用之一.\n\n（1）设 $D$ 为平面有限区域，其面密度为 $\\rho (x,y)$ ，则\n\n$$\n\\bar {x} = \\frac {\\iint_ {D} x \\rho (x , y) \\mathrm {d} \\sigma}{\\iint_ {D} \\rho (x , y) \\mathrm {d} \\sigma}, \\quad \\bar {y} = \\frac {\\iint_ {D} y \\rho (x , y) \\mathrm {d} \\sigma}{\\iint_ {D} \\rho (x , y) \\mathrm {d} \\sigma}.\n$$\n\n（2）设 $\\Omega$ 为空间有限区域，其体密度为 $\\rho (x,y,z)$ ，则\n\n$$\n\\bar {x} = \\frac {\\iiint_ {\\Omega} x \\rho (x , y , z) \\mathrm {d} v}{\\iiint_ {\\Omega} \\rho (x , y , z) \\mathrm {d} v}, \\quad \\bar {y} = \\frac {\\iiint_ {\\Omega} y \\rho (x , y , z) \\mathrm {d} v}{\\iiint_ {\\Omega} \\rho (x , y , z) \\mathrm {d} v}, \\quad \\bar {z} = \\frac {\\iiint_ {\\Omega} z \\rho (x , y , z) \\mathrm {d} v}{\\iiint_ {\\Omega} \\rho (x , y , z) \\mathrm {d} v}.\n$$\n\n（3）设 $L$ 为平面有限曲线段，其线密度为 $\\rho (x,y)$ ，则\n\n$$\n\\bar {x} = \\frac {\\int_ {L} x \\rho (x , y) \\mathrm {d} s}{\\int_ {L} \\rho (x , y) \\mathrm {d} s}, \\quad \\bar {y} = \\frac {\\int_ {L} y \\rho (x , y) \\mathrm {d} s}{\\int_ {L} \\rho (x , y) \\mathrm {d} s}.\n$$\n\n（4）设 $\\Sigma$ 为空间有限曲面，其面密度为 $\\rho (x,y,z)$ ，则\n\n$$\n\\bar {x} = \\frac {\\iint_ {\\Sigma} x \\rho (x , y , z) \\mathrm {d} S}{\\iint_ {\\Sigma} \\rho (x , y , z) \\mathrm {d} S}, \\quad \\bar {y} = \\frac {\\iint_ {\\Sigma} y \\rho (x , y , z) \\mathrm {d} S}{\\iint_ {\\Sigma} \\rho (x , y , z) \\mathrm {d} S}, \\quad \\bar {z} = \\frac {\\iint_ {\\Sigma} z \\rho (x , y , z) \\mathrm {d} S}{\\iint_ {\\Sigma} \\rho (x , y , z) \\mathrm {d} S}.\n$$",
    "steps": [
     "$\\overline{z} = \\frac{\\iiint_{\\Omega} z \\mathrm{d}v}{\\iiint_{\\Omega} \\mathrm{d}v}$ ，而 $\\iiint_{\\Omega} z \\mathrm{d}v = \\int_{0}^{1} z \\mathrm{d}z \\iint_{x^2 + y^2 \\leqslant z} \\mathrm{d}x \\mathrm{d}y = \\pi \\int_{0}^{1} z^2 \\mathrm{d}z = \\frac{\\pi}{3}$\n$$\n\\iiint_ {\\Omega} \\mathrm {d} v = \\int_ {0} ^ {1} \\mathrm {d} z \\iint_ {x ^ {2} + y ^ {2} \\leqslant z} \\mathrm {d} x \\mathrm {d} y = \\pi \\int_ {0} ^ {1} z \\mathrm {d} z = \\frac {\\pi}{2}, \\text {所 以} \\overline {{z}} = \\frac {2}{3}.\n$$",
     "故应填 $\\dfrac{2}{3}$。"
    ],
    "keyPoints": [
     "形心公式",
     "截面法"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量组·向量组的秩",
    "type": "blank",
    "question": "设 $\\pmb{\\alpha}_{1} = (1,2, - 1,0)^{\\mathrm{T}},\\pmb{\\alpha}_{2} = (1,1,0,2)^{\\mathrm{T}},\\pmb{\\alpha}_{3} = (2,1,1,a)^{\\mathrm{T}}$ 若由 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}$ 生成的向量空间的维数为2，则 $a =$",
    "correctAnswer": "6",
    "explanation": "【答案】 6.\n\n【解】 $(\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}) = \\begin{bmatrix} 1 & 1 & 2\\\\ 2 & 1 & 1\\\\ -1 & 0 & 1\\\\ 0 & 2 & a \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 1 & 2\\\\ 0 & -1 & -3\\\\ 0 & 1 & 3\\\\ 0 & 2 & a \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 1 & 2\\\\ 0 & 1 & 3\\\\ 0 & 0 & 0\\\\ 0 & 0 & a - 6 \\end{bmatrix}$\n\n因为由 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 组成的向量组的秩为2，所以 $a = 6$\n\n方法点评：向量组的秩与向量组所构成的矩阵的秩相等，因为向量组 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 的秩为2，所以其构成的矩阵的秩为2，经过初等行变换阶梯化后应为2个非零行，故可求出 $a$",
    "steps": [
     "$(\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}) = \\begin{bmatrix} 1 & 1 & 2\\\\ 2 & 1 & 1\\\\ -1 & 0 & 1\\\\ 0 & 2 & a \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 1 & 2\\\\ 0 & -1 & -3\\\\ 0 & 1 & 3\\\\ 0 & 2 & a \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 1 & 2\\\\ 0 & 1 & 3\\\\ 0 & 0 & 0\\\\ 0 & 0 & a - 6 \\end{bmatrix}$",
     "因为由 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 组成的向量组的秩为2，所以 $a = 6$",
     "故应填 6。"
    ],
    "keyPoints": [
     "生成空间维数等于向量组的秩",
     "初等行变换"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2010-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "数字特征·泊松分布",
    "type": "blank",
    "question": "设随机变量 $X$ 的概率分布为 $P\\{X = k\\} = \\frac{C}{k!}, k = 0,1,2,\\dots,$ 则 $E(X^2) = \\_$",
    "correctAnswer": "2",
    "explanation": "【答案】2.\n\n【解】方法一 由概率的归一性得 $1 = \\sum_{k=0}^{\\infty} \\frac{C}{k!} = C \\sum_{k=0}^{\\infty} \\frac{1}{k!} = C \\mathrm{e}$ , 则 $C = \\frac{1}{\\mathrm{e}}$\n\n由 $P\\{X = k\\} = \\frac{1}{k!}\\mathrm{e}^{-1}(k = 0,1,2,\\dots)$ 得 $X\\sim P(1)$\n\n于是 $E(X) = D(X) = 1$ ，故 $E(X^2) = D(X) + (EX)^2 = 2.$\n\n方法二 由 $\\sum_{k=0}^{\\infty} \\frac{C}{k!} = C \\sum_{k=0}^{\\infty} \\frac{1}{k!} = C \\mathrm{e} = 1$ 得 $C = \\frac{1}{\\mathrm{e}}$\n\n则 $E(X^{2}) = \\frac{1}{\\mathrm{e}}\\sum_{k = 0}^{\\infty}\\frac{k^{2}}{k!} = \\frac{1}{\\mathrm{e}}\\sum_{k = 1}^{\\infty}\\frac{k^{2}}{k!} = \\frac{1}{\\mathrm{e}}\\sum_{k = 1}^{\\infty}\\frac{k}{(k - 1)!} = \\frac{1}{\\mathrm{e}}\\sum_{k = 1}^{\\infty}\\frac{(k - 1) + 1}{(k - 1)!}$\n\n$$\n\\begin{array}{l} = \\frac {1}{\\mathrm {e}} \\sum_ {k = 1} ^ {\\infty} \\frac {k - 1}{(k - 1) !} + \\frac {1}{\\mathrm {e}} \\sum_ {k = 1} ^ {\\infty} \\frac {1}{(k - 1) !} = \\frac {1}{\\mathrm {e}} \\sum_ {k = 2} ^ {\\infty} \\frac {1}{(k - 2) !} + \\frac {1}{\\mathrm {e}} \\sum_ {k = 1} ^ {\\infty} \\frac {1}{(k - 1) !} \\\\ = 2. \\\\ \\end{array}\n$$\n\n方法点评：随机变量的分布中若含有待定参数，则可以利用概率的归一性求出参数值.",
    "steps": [
     "由概率的归一性得 $1 = \\sum_{k=0}^{\\infty} \\frac{C}{k!} = C \\sum_{k=0}^{\\infty} \\frac{1}{k!} = C \\mathrm{e}$ , 则 $C = \\frac{1}{\\mathrm{e}}$",
     "由 $P\\{X = k\\} = \\frac{1}{k!}\\mathrm{e}^{-1}(k = 0,1,2,\\dots)$ 得 $X\\sim P(1)$",
     "于是 $E(X) = D(X) = 1$ ，故 $E(X^2) = D(X) + (EX)^2 = 2.$",
     "故应填 2。"
    ],
    "keyPoints": [
     "规范性求 $C$",
     "泊松分布",
     "$E(X^2)=DX+(EX)^2$"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2010-15",
    "paperQuestionNumber": 15,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·二阶常系数非齐次线性方程",
    "type": "analysis",
    "question": "求微分方程 $y^{\\prime \\prime} - 3y^{\\prime} + 2y = 2x\\mathrm{e}^{x}$ 的通解",
    "correctAnswer": "$y=C_1\\mathrm{e}^{x}+C_2\\mathrm{e}^{2x}-x(x+2)\\mathrm{e}^{x}$（$C_1,C_2$ 为任意常数）",
    "explanation": "【解】 微分方程 $y^{\\prime \\prime} - 3y^{\\prime} + 2y = 0$ 的特征方程为 $\\lambda^2 - 3\\lambda + 2 = 0$\n\n特征值为 $\\lambda_{1} = 1, \\lambda_{2} = 2$ ，则方程 $y^{\\prime \\prime} - 3y^{\\prime} + 2y = 0$ 的通解为 $y = C_1\\mathrm{e}^x +C_2\\mathrm{e}^{2x}$\n\n令原方程的特解为 $y_0(x) = x(ax + b)\\mathrm{e}^x = (ax^2 +bx)\\mathrm{e}^x$ ，代入原方程得 $a = -1,b = -2$ 于是原方程的通解为 $y = C_{1}\\mathrm{e}^{x} + C_{2}\\mathrm{e}^{2x} - (x^{2} + 2x)\\mathrm{e}^{x}(C_{1},C_{2}$ 为任意常数).\n\n方法点评：求解二阶非齐次线性微分方程是常考的考点. 求解过程分两步：\n\n第一步，求齐次线性微分方程的特征值，并求出齐次线性微分方程的通解；\n\n第二步，按 $f(x)$ 的具体形式假设特解，代入原方程求出原方程的特解，齐次线性微分方程的通解与非齐次线性微分方程的特解之和即非齐次线性微分方程的通解.",
    "steps": [
     "微分方程 $y^{\\prime \\prime} - 3y^{\\prime} + 2y = 0$ 的特征方程为 $\\lambda^2 - 3\\lambda + 2 = 0$",
     "特征值为 $\\lambda_{1} = 1, \\lambda_{2} = 2$ ，则方程 $y^{\\prime \\prime} - 3y^{\\prime} + 2y = 0$ 的通解为 $y = C_1\\mathrm{e}^x +C_2\\mathrm{e}^{2x}$",
     "令原方程的特解为 $y_0(x) = x(ax + b)\\mathrm{e}^x = (ax^2 +bx)\\mathrm{e}^x$ ，代入原方程得 $a = -1,b = -2$ 于是原方程的通解为 $y = C_{1}\\mathrm{e}^{x} + C_{2}\\mathrm{e}^{2x} - (x^{2} + 2x)\\mathrm{e}^{x}(C_{1},C_{2}$ 为任意常数)."
    ],
    "keyPoints": [
     "特征方程",
     "特解形式 $x(ax+b)\\mathrm e^x$"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-16",
    "paperQuestionNumber": 16,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·单调性与极值",
    "type": "analysis",
    "question": "求函数 $f(x) = \\int_{1}^{x^2}(x^2 -t)\\mathrm{e}^{-t^2}\\mathrm{d}t$ 的单调区间与极值",
    "correctAnswer": "单调减区间 $(-\\infty,-1)$、$(0,1)$，单调增区间 $(-1,0)$、$(1,+\\infty)$；极小值 $f(\\pm1)=0$，极大值 $f(0)=\\dfrac12(1-\\mathrm{e}^{-1})$",
    "explanation": "【解】 $f(x) = \\int_{1}^{x^2}(x^2 - t)\\mathrm{e}^{-t^2}\\mathrm{d}t = x^2\\int_{1}^{x^2}\\mathrm{e}^{-t^2}\\mathrm{d}t - \\int_{1}^{x^2}t\\mathrm{e}^{-t^2}\\mathrm{d}t,$\n\n令 $f^{\\prime}(x) = 2x\\int_{1}^{x^{2}}\\mathrm{e}^{-t^{2}}\\mathrm{d}t = 0$ ，得 $x = -1,x = 0,x = 1.$\n\n$f^{\\prime \\prime}(x) = 2\\int_{1}^{x^{2}}\\mathrm{e}^{-t^{2}}\\mathrm{d}t + 4x^{2}\\mathrm{e}^{-x^{4}}$ ，因为 $f''(\\pm 1) = \\frac{4}{\\mathrm{e}} >0,f''(0) = -2\\int_0^1\\mathrm{e}^{-t^2}\\mathrm{d}t <   0$ ，所以 $x = -1,x = 1$ 为 $f(x)$ 的极小值点，极小值为 $f(\\pm 1) = 0,x = 0$ 为 $f(x)$ 的极大值点，极大值为 $f(0) = \\int_0^1 te^{-t^2}\\mathrm{d}t = \\frac{1}{2}\\left(1 - \\frac{1}{\\mathrm{e}}\\right).$\n\n$f(x)$ 在 $(- \\infty, -1]$ 及 $[0, 1]$ 上单调减少， $f(x)$ 在 $[-1, 0]$ 及 $[1, +\\infty)$ 上单调增加.\n\n方法点评：一元函数的单调性与极值是同一个问题的两个方面.\n\n求一元函数的极值步骤为：\n\n（1）求函数的定义域；\n（2）求函数的驻点及不可导点；\n（3）运用第一充分条件或第二充分条件判断所找到的点是否为极值点.",
    "steps": [
     "$f(x) = \\int_{1}^{x^2}(x^2 - t)\\mathrm{e}^{-t^2}\\mathrm{d}t = x^2\\int_{1}^{x^2}\\mathrm{e}^{-t^2}\\mathrm{d}t - \\int_{1}^{x^2}t\\mathrm{e}^{-t^2}\\mathrm{d}t,$",
     "令 $f^{\\prime}(x) = 2x\\int_{1}^{x^{2}}\\mathrm{e}^{-t^{2}}\\mathrm{d}t = 0$ ，得 $x = -1,x = 0,x = 1.$",
     "$f^{\\prime \\prime}(x) = 2\\int_{1}^{x^{2}}\\mathrm{e}^{-t^{2}}\\mathrm{d}t + 4x^{2}\\mathrm{e}^{-x^{4}}$ ，因为 $f''(\\pm 1) = \\frac{4}{\\mathrm{e}} >0,f''(0) = -2\\int_0^1\\mathrm{e}^{-t^2}\\mathrm{d}t <   0$ ，所以 $x = -1,x = 1$ 为 $f(x)$ 的极小值点，极小值为 $f(\\pm 1) = 0,x = 0$ 为 $f(x)$ 的极大值点，极大值为 $f(0) = \\int_0^1 te^{-t^2}\\mathrm{d}t = \\frac{1}{2}\\left(1 - \\frac{1}{\\mathrm{e}}\\right).$",
     "$f(x)$ 在 $(- \\infty, -1]$ 及 $[0, 1]$ 上单调减少， $f(x)$ 在 $[-1, 0]$ 及 $[1, +\\infty)$ 上单调增加."
    ],
    "keyPoints": [
     "变限积分求导",
     "驻点",
     "极值判别"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分比较与极限",
    "type": "analysis",
    "question": "(I) 比较 $\\int_{0}^{1} |\\ln t| [\\ln (1 + t)]^{n} \\mathrm{d}t$ 与 $\\int_{0}^{1} t^{n} |\\ln t| \\mathrm{d}t (n = 1,2,\\dots)$ 的大小，说明理由；\n（Ⅱ）记 $u_{n} = \\int_{0}^{1}|\\ln t|[\\ln (1 + t)]^{n}\\mathrm{d}t(n = 1,2,\\dots)$ ，求极限 $\\lim_{n\\to \\infty}u_n$",
    "correctAnswer": "（Ⅰ）$\\int_0^1|\\ln t|[\\ln(1+t)]^n\\mathrm dt\\le\\int_0^1t^n|\\ln t|\\mathrm dt$；（Ⅱ）$\\lim_{n\\to\\infty}u_n=0$",
    "explanation": "【解】（I）因为当 $0 \\leqslant t \\leqslant 1$ 时， $\\ln (1 + t) \\leqslant t$\n\n所以 $\\left|\\ln t\\right|\\left[\\ln (1 + t)\\right]^n\\leqslant t^n\\left|\\ln t\\right|$ ，于是 $\\int_0^1 |\\ln t|[\\ln (1 + t)]^n\\mathrm{d}t\\leqslant \\int_0^1 t^n |\\ln t|\\mathrm{d}t.$\n\n（Ⅱ）因为 $0 \\leqslant \\int_{0}^{1} |\\ln t| [\\ln (1 + t)]^{n} \\mathrm{d}t \\leqslant \\int_{0}^{1} t^{n} |\\ln t| \\mathrm{d}t$\n\n而 $\\int_0^1 t^n |\\ln t|\\mathrm{d}t = -\\frac{1}{n + 1}\\int_0^1\\ln t\\mathrm{d}(t^{n + 1}) = -\\frac{1}{n + 1}\\left[t^{n + 1}\\ln t\\Big|_0^1 -\\int_0^1 t^n\\mathrm{d}t\\right]$\n\n$$\n= - \\frac {1}{n + 1} t ^ {n + 1} \\ln t \\left| _ {0} ^ {1} + \\frac {1}{(n + 1) ^ {2}}, \\right.\n$$\n\n因为 $\\lim_{t\\to 0^{+}}t^{n + 1}\\ln t = \\lim_{t\\to 0^{+}}\\frac{\\ln t}{\\frac{1}{t^{n + 1}}} = \\lim_{t\\to 0^{+}}\\frac{\\frac{1}{t}}{-\\frac{n + 1}{t^{n + 2}}} = -\\frac{1}{n + 1}\\lim_{t\\to 0^{+}}t^{n + 1} = 0,$\n\n所以 $\\int_0^1 t^n |\\ln t|\\mathrm{d}t = \\frac{1}{(n + 1)^2}$ ，从而 $0\\leqslant \\int_0^1 |\\ln t|[\\ln (1 + t)]^n\\mathrm{d}t\\leqslant \\frac{1}{(n + 1)^2},$\n\n由迫敛定理得 $\\lim_{n\\to \\infty}\\int_{0}^{1}|\\ln t|[\\ln (1 + t)]^{n}\\mathrm{d}t = 0.$",
    "steps": [
     "（I）因为当 $0 \\leqslant t \\leqslant 1$ 时， $\\ln (1 + t) \\leqslant t$",
     "所以 $\\left|\\ln t\\right|\\left[\\ln (1 + t)\\right]^n\\leqslant t^n\\left|\\ln t\\right|$ ，于是 $\\int_0^1 |\\ln t|[\\ln (1 + t)]^n\\mathrm{d}t\\leqslant \\int_0^1 t^n |\\ln t|\\mathrm{d}t.$",
     "（Ⅱ）因为 $0 \\leqslant \\int_{0}^{1} |\\ln t| [\\ln (1 + t)]^{n} \\mathrm{d}t \\leqslant \\int_{0}^{1} t^{n} |\\ln t| \\mathrm{d}t$",
     "而 $\\int_0^1 t^n |\\ln t|\\mathrm{d}t = -\\frac{1}{n + 1}\\int_0^1\\ln t\\mathrm{d}(t^{n + 1}) = -\\frac{1}{n + 1}\\left[t^{n + 1}\\ln t\\Big|_0^1 -\\int_0^1 t^n\\mathrm{d}t\\right]$\n$$\n= - \\frac {1}{n + 1} t ^ {n + 1} \\ln t \\left| _ {0} ^ {1} + \\frac {1}{(n + 1) ^ {2}}, \\right.\n$$",
     "因为 $\\lim_{t\\to 0^{+}}t^{n + 1}\\ln t = \\lim_{t\\to 0^{+}}\\frac{\\ln t}{\\frac{1}{t^{n + 1}}} = \\lim_{t\\to 0^{+}}\\frac{\\frac{1}{t}}{-\\frac{n + 1}{t^{n + 2}}} = -\\frac{1}{n + 1}\\lim_{t\\to 0^{+}}t^{n + 1} = 0,$",
     "所以 $\\int_0^1 t^n |\\ln t|\\mathrm{d}t = \\frac{1}{(n + 1)^2}$ ，从而 $0\\leqslant \\int_0^1 |\\ln t|[\\ln (1 + t)]^n\\mathrm{d}t\\leqslant \\frac{1}{(n + 1)^2},$",
     "由迫敛定理得 $\\lim_{n\\to \\infty}\\int_{0}^{1}|\\ln t|[\\ln (1 + t)]^{n}\\mathrm{d}t = 0.$"
    ],
    "keyPoints": [
     "$\\ln(1+t)\\le t$",
     "积分保号性",
     "夹逼准则"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数收敛域与和函数",
    "type": "analysis",
    "question": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{2n-1} x^{2n}$ 的收敛域及和函数.",
    "correctAnswer": "收敛域 $[-1,1]$，和函数 $S(x)=x\\arctan x$",
    "explanation": "【解】 由 $\\lim_{n\\to \\infty}\\left|\\frac{u_{n + 1}}{u_n}\\right| = 1$ ，得幂级数 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n}$ 的收敛半径为 $R = 1$\n\n当 $x = \\pm 1$ 时， $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n} = \\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1}$ ，由交错级数审敛法得 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1}$ 收敛，故幂级数 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n}$ 的收敛域为[一1,1].\n\n令 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n} = S(x)$\n\n则 $S(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{2n-1} x^{2n} = x \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{2n-1} x^{2n-1} = x S_1(x)$ ,\n\n其中 $S_{1}(x) = \\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n - 1}.$\n\n而 $S_{1}^{\\prime}(x) = \\sum_{n = 1}^{\\infty}(-1)^{n - 1}x^{2n - 2} = \\frac{1}{1 + x^{2}},\\quad S_{1}(0) = 0,$\n\n所以 $S_{1}(x) = \\int_{0}^{x} S_{1}'(x) \\mathrm{d}x = \\arctan x$ ，故 $S(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{2n-1} x^{2n} = x S_{1}(x) = x \\arctan x$ .",
    "steps": [
     "由 $\\lim_{n\\to \\infty}\\left|\\frac{u_{n + 1}}{u_n}\\right| = 1$ ，得幂级数 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n}$ 的收敛半径为 $R = 1$",
     "当 $x = \\pm 1$ 时， $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n} = \\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1}$ ，由交错级数审敛法得 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1}$ 收敛，故幂级数 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n}$ 的收敛域为[一1,1].",
     "令 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n} = S(x)$",
     "则 $S(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{2n-1} x^{2n} = x \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{2n-1} x^{2n-1} = x S_1(x)$ ,",
     "其中 $S_{1}(x) = \\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{2n - 1} x^{2n - 1}.$",
     "而 $S_{1}^{\\prime}(x) = \\sum_{n = 1}^{\\infty}(-1)^{n - 1}x^{2n - 2} = \\frac{1}{1 + x^{2}},\\quad S_{1}(0) = 0,$",
     "所以 $S_{1}(x) = \\int_{0}^{x} S_{1}'(x) \\mathrm{d}x = \\arctan x$ ，故 $S(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{2n-1} x^{2n} = x S_{1}(x) = x \\arctan x$ ."
    ],
    "keyPoints": [
     "比值法求收敛半径",
     "端点判别",
     "逐项求导积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第一类曲面积分与切平面",
    "type": "analysis",
    "question": "设 $P$ 为椭球面 $S: x^2 + y^2 + z^2 - yz = 1$ 上的动点, 若 $S$ 在点 $P$ 处的切平面与 $xOy$ 面垂直, 求点 $P$ 的轨迹 $C$ , 并计算曲面积分 $I = \\iint_{\\Sigma} \\frac{(x + \\sqrt{3})|y - 2z|}{\\sqrt{4 + y^2 + z^2 - 4yz}} \\, \\mathrm{d}S$ , 其中 $\\Sigma$ 是椭球面 $S$ 位于曲线 $C$ 上方的部分.",
    "correctAnswer": "轨迹 $C:\\begin{cases}x^2+y^2+z^2-yz=1\\\\y=2z\\end{cases}$；$I=2\\pi$",
    "explanation": "【解】令 $P$ 的坐标为 $(x, y, z)$ ，由 $S: x^2 + y^2 + z^2 - yz - 1 = 0$ ，得 $S$ 在点 $P$ 处切平面的法向量为 $\\pmb{n} = \\{2x, 2y - z, 2z - y\\}$ .\n\n因为 $S$ 在点 $P$ 处的切平面与 $xOy$ 平面垂直，所以有 $y = 2z$ ，注意到 $P\\in S$\n\n所以 $P$ 点的轨迹方程为 $C: \\left\\{ \\begin{array}{l} x^2 + y^2 + z^2 - yz = 1, \\\\ y = 2z. \\end{array} \\right.$\n\n$$\nI = \\iint_ {\\Sigma} \\frac {(x + \\sqrt {3}) | y - 2 z |}{\\sqrt {4 + y ^ {2} + z ^ {2} - 4 y z}} d S = \\iint_ {\\Sigma} \\frac {(x + \\sqrt {3}) (2 z - y)}{\\sqrt {4 + y ^ {2} + z ^ {2} - 4 y z}} d S,\n$$\n\n将 $S$ 向 $xOy$ 平面投影，得投影区域为 $D_{xy}$ ： $x^{2} + \\frac{y^2}{4}\\leq 1,$\n\n$x^{2} + y^{2} + z^{2} - yz - 1 = 0$ 两边对 $x$ 求导，得 $2x + 2z\\frac{\\partial z}{\\partial x} -y\\frac{\\partial z}{\\partial x} = 0$ ，解得 $\\frac{\\partial z}{\\partial x} = \\frac{2x}{y - 2z}$\n\n$x^{2} + y^{2} + z^{2} - yz - 1 = 0$ 两边对 $y$ 求导，得 $2y + 2z\\frac{\\partial z}{\\partial y} -z - y\\frac{\\partial z}{\\partial y} = 0$ ，解得 $\\frac{\\partial z}{\\partial y} = \\frac{z - 2y}{2z - y}$\n\n$$\n\\mathrm {d} S = \\sqrt {1 + \\left(\\frac {\\partial z}{\\partial x}\\right) ^ {2} + \\left(\\frac {\\partial z}{\\partial y}\\right) ^ {2}} \\mathrm {d} x \\mathrm {d} y = \\frac {1}{2 z - y} \\sqrt {4 x ^ {2} + 5 y ^ {2} + 5 z ^ {2} - 8 y z} \\mathrm {d} x \\mathrm {d} y\n$$\n\n$$\n= \\frac {1}{2 z - y} \\sqrt {4 + y ^ {2} + z ^ {2} - 4 y z} d x d y,\n$$\n\n于是 $I = \\iint_{\\Sigma} \\frac{(x + \\sqrt{3})|y - 2z|}{\\sqrt{4 + y^2 + z^2 - 4yz}} \\, \\mathrm{d}S = \\iint_{D_{xy}} (x + \\sqrt{3}) \\, \\mathrm{d}x \\, \\mathrm{d}y$\n\n$$\n= \\sqrt {3} \\iint_ {D _ {x y}} \\mathrm {d} x \\mathrm {d} y = \\sqrt {3} \\times \\pi \\times 1 \\times \\frac {2}{\\sqrt {3}} = 2 \\pi .\n$$",
    "steps": [
     "令 $P$ 的坐标为 $(x, y, z)$ ，由 $S: x^2 + y^2 + z^2 - yz - 1 = 0$ ，得 $S$ 在点 $P$ 处切平面的法向量为 $\\pmb{n} = \\{2x, 2y - z, 2z - y\\}$ .",
     "因为 $S$ 在点 $P$ 处的切平面与 $xOy$ 平面垂直，所以有 $y = 2z$ ，注意到 $P\\in S$",
     "所以 $P$ 点的轨迹方程为 $C: \\left\\{ \\begin{array}{l} x^2 + y^2 + z^2 - yz = 1, \\\\ y = 2z. \\end{array} \\right.$\n$$\nI = \\iint_ {\\Sigma} \\frac {(x + \\sqrt {3}) | y - 2 z |}{\\sqrt {4 + y ^ {2} + z ^ {2} - 4 y z}} d S = \\iint_ {\\Sigma} \\frac {(x + \\sqrt {3}) (2 z - y)}{\\sqrt {4 + y ^ {2} + z ^ {2} - 4 y z}} d S,\n$$",
     "将 $S$ 向 $xOy$ 平面投影，得投影区域为 $D_{xy}$ ： $x^{2} + \\frac{y^2}{4}\\leq 1,$",
     "$x^{2} + y^{2} + z^{2} - yz - 1 = 0$ 两边对 $x$ 求导，得 $2x + 2z\\frac{\\partial z}{\\partial x} -y\\frac{\\partial z}{\\partial x} = 0$ ，解得 $\\frac{\\partial z}{\\partial x} = \\frac{2x}{y - 2z}$",
     "$x^{2} + y^{2} + z^{2} - yz - 1 = 0$ 两边对 $y$ 求导，得 $2y + 2z\\frac{\\partial z}{\\partial y} -z - y\\frac{\\partial z}{\\partial y} = 0$ ，解得 $\\frac{\\partial z}{\\partial y} = \\frac{z - 2y}{2z - y}$\n$$\n\\mathrm {d} S = \\sqrt {1 + \\left(\\frac {\\partial z}{\\partial x}\\right) ^ {2} + \\left(\\frac {\\partial z}{\\partial y}\\right) ^ {2}} \\mathrm {d} x \\mathrm {d} y = \\frac {1}{2 z - y} \\sqrt {4 x ^ {2} + 5 y ^ {2} + 5 z ^ {2} - 8 y z} \\mathrm {d} x \\mathrm {d} y\n$$\n$$\n= \\frac {1}{2 z - y} \\sqrt {4 + y ^ {2} + z ^ {2} - 4 y z} d x d y,\n$$",
     "于是 $I = \\iint_{\\Sigma} \\frac{(x + \\sqrt{3})|y - 2z|}{\\sqrt{4 + y^2 + z^2 - 4yz}} \\, \\mathrm{d}S = \\iint_{D_{xy}} (x + \\sqrt{3}) \\, \\mathrm{d}x \\, \\mathrm{d}y$\n$$\n= \\sqrt {3} \\iint_ {D _ {x y}} \\mathrm {d} x \\mathrm {d} y = \\sqrt {3} \\times \\pi \\times 1 \\times \\frac {2}{\\sqrt {3}} = 2 \\pi .\n$$"
    ],
    "keyPoints": [
     "切平面法向量",
     "投影法计算曲面积分",
     "对称性"
    ],
    "difficulty": "困难",
    "tags": [
     "2010真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2010-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组·解的判定与通解",
    "type": "analysis",
    "question": "设 $A = \\begin{pmatrix} \\lambda & 1 & 1 \\\\ 0 & \\lambda - 1 & 0 \\\\ 1 & 1 & \\lambda \\end{pmatrix}, b = \\begin{pmatrix} a \\\\ 1 \\\\ 1 \\end{pmatrix}$ . 已知线性方程组 $Ax = b$ 存在2个不同的解.\n\n(I)求 $\\lambda ,a$\n（Ⅱ）求方程组 $Ax = b$ 的通解",
    "correctAnswer": "（Ⅰ）$\\lambda=-1,a=-2$；（Ⅱ）$x=\\left(\\frac32,-\\frac12,0\\right)^{\\mathrm T}+k(1,0,1)^{\\mathrm T}$（$k$ 任意）",
    "explanation": "【解】（I）因为线性方程组 $AX = b$ 存在两个不同解，所以 $r(A) < 3$ ，即 $|\\mathbf{A}| = 0$ ，解得 $\\lambda = -1$ 或 $\\lambda = 1$\n\n当 $\\lambda = -1$ 时， $\\overline{\\mathbf{A}} = \\left( \\begin{array}{rrr} - 1 & 1 & 1 \\\\ 0 & -2 & 0 \\\\ 1 & 1 & -1 \\end{array} \\right) \\rightarrow \\left( \\begin{array}{rrr} 1 & 1 & -1 \\\\ 0 & 2 & 0 \\\\ 0 & 2 & 0 \\end{array} \\right) \\rightarrow \\left( \\begin{array}{rrr} 1 & 1 & -1 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 0 \\end{array} \\right) \\rightarrow \\left( \\begin{array}{rrr} 1 & 1 & -1 \\\\ 0 & -1 & -1 \\\\ 0 & 0 & a + 2 \\end{array} \\right)$ ，\n\n因为 $r(\\mathbf{A}) = r(\\overline{\\mathbf{A}}) < 3$ ，所以 $a = -2$\n\n当 $\\lambda = 1$ 时， $\\overline{\\mathbf{A}} = \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & 0 & 0 \\\\ 1 & 1 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ ，\n\n显然 $r(\\mathbf{A})\\neq r(\\overline{\\mathbf{A}})$ ，所以 $\\lambda \\neq 1$ ，故 $\\lambda = -1,a = -2$\n\n（Ⅱ）由 $\\overline{A}\\rightarrow \\left( \\begin{array}{lll}1 & 1 & -1\\\\ 0 & 2 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left[ \\begin{array}{ccc}1 & 0 & -1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right]$ ，得方程组 $AX = b$ 的通解为\n\n$\\mathbf{X} = k\\left( \\begin{array}{l}1\\\\ 0\\\\ 1 \\end{array} \\right) + \\left[ \\begin{array}{l}\\frac{3}{2}\\\\ -\\frac{1}{2}\\\\ 0 \\end{array} \\right](k$ 为任意常数）.",
    "steps": [
     "（I）因为线性方程组 $AX = b$ 存在两个不同解，所以 $r(A) < 3$ ，即 $|\\mathbf{A}| = 0$ ，解得 $\\lambda = -1$ 或 $\\lambda = 1$",
     "当 $\\lambda = -1$ 时， $\\overline{\\mathbf{A}} = \\left( \\begin{array}{rrr} - 1 & 1 & 1 \\\\ 0 & -2 & 0 \\\\ 1 & 1 & -1 \\end{array} \\right) \\rightarrow \\left( \\begin{array}{rrr} 1 & 1 & -1 \\\\ 0 & 2 & 0 \\\\ 0 & 2 & 0 \\end{array} \\right) \\rightarrow \\left( \\begin{array}{rrr} 1 & 1 & -1 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 0 \\end{array} \\right) \\rightarrow \\left( \\begin{array}{rrr} 1 & 1 & -1 \\\\ 0 & -1 & -1 \\\\ 0 & 0 & a + 2 \\end{array} \\right)$ ，",
     "因为 $r(\\mathbf{A}) = r(\\overline{\\mathbf{A}}) < 3$ ，所以 $a = -2$",
     "当 $\\lambda = 1$ 时， $\\overline{\\mathbf{A}} = \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & 0 & 0 \\\\ 1 & 1 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ ，",
     "显然 $r(\\mathbf{A})\\neq r(\\overline{\\mathbf{A}})$ ，所以 $\\lambda \\neq 1$ ，故 $\\lambda = -1,a = -2$",
     "（Ⅱ）由 $\\overline{A}\\rightarrow \\left( \\begin{array}{lll}1 & 1 & -1\\\\ 0 & 2 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left[ \\begin{array}{ccc}1 & 0 & -1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right]$ ，得方程组 $AX = b$ 的通解为",
     "$\\mathbf{X} = k\\left( \\begin{array}{l}1\\\\ 0\\\\ 1 \\end{array} \\right) + \\left[ \\begin{array}{l}\\frac{3}{2}\\\\ -\\frac{1}{2}\\\\ 0 \\end{array} \\right](k$ 为任意常数）."
    ],
    "keyPoints": [
     "有两个不同解则 $r(A)=r(\\bar A)<3$",
     "参数讨论",
     "通解结构"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2010-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型·正交变换与正定矩阵",
    "type": "analysis",
    "question": "已知二次型 $f(x_{1},x_{2},x_{3}) = x^{\\mathrm{T}}Ax$ 在正交变换 $\\pmb {x} = \\pmb {Q}\\pmb{y}$ 下的标准形为 $y_1^2 +y_2^2$ ，且 $\\pmb{Q}$ 的第三列为 $\\left(\\frac{\\sqrt{2}}{2},0,\\frac{\\sqrt{2}}{2}\\right)^{\\mathrm{T}}$\n\n(I) 求矩阵 $A$ ；\n（Ⅱ）证明 $A + E$ 为正定矩阵，其中 $\\pmb{E}$ 为3阶单位矩阵",
    "correctAnswer": "（Ⅰ）$A=\\begin{pmatrix}\\frac12&0&-\\frac12\\\\0&1&0\\\\-\\frac12&0&\\frac12\\end{pmatrix}$；（Ⅱ）$A+E$ 的特征值为 $2,2,1$ 均大于 0，故正定",
    "explanation": "【解】（I）因为二次型 $f(x_{1},x_{2},x_{3}) = \\mathbf{X}^{\\mathrm{T}}\\mathbf{A}\\mathbf{X}$ 在正交变换 $\\pmb {X} = \\pmb {Q}\\pmb{Y}$ 下的标准形为\n\n$y_{1}^{2} + y_{2}^{2}$ ，所以 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = \\lambda_2 = 1, \\lambda_3 = 0, Q$ 的第3列为 $\\left(\\frac{\\sqrt{2}}{2}, 0, \\frac{\\sqrt{2}}{2}\\right)^{\\mathrm{T}}$ 所以 $\\lambda_3 = 0$ 对应的特征向量为 $\\xi_{3} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ .\n\n因为 $\\mathbf{A}$ 为实对称矩阵，所以 $\\mathbf{A}$ 的不同特征值对应的特征向量正交，令 $\\lambda_{1} = \\lambda_{2} = 1$ 对应的特征向量为 $\\pmb {\\xi} = \\begin{pmatrix} x_1\\\\ x_2\\\\ x_3 \\end{pmatrix}$\n\n由 $x_{1} + x_{3} = 0$ 得 $\\lambda_1 = \\lambda_2 = 1$ 对应的线性无关的特征向量为 $\\pmb{\\xi}_{1} = \\begin{pmatrix} 0\\\\ 1\\\\ 0 \\end{pmatrix},\\pmb{\\xi}_{2} = \\begin{pmatrix} -1\\\\ 0\\\\ 1 \\end{pmatrix}.$\n\n令 $\\pmb{\\gamma}_{1} = \\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\pmb{\\gamma}_{2} = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\pmb{\\gamma}_{3} = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ , 则 $Q = (\\pmb{\\gamma}_{1}, \\pmb{\\gamma}_{2}, \\pmb{\\gamma}_{3})$\n\n由 $\\pmb{Q}^{\\mathrm{T}}\\pmb {A}\\pmb {Q} = \\left( \\begin{array}{lll}1 & & \\\\ & 1 & \\\\ & & 0 \\end{array} \\right)$ ，得 $\\mathbf{A} = \\left[ \\begin{array}{ccc}\\frac{1}{2} & 0 & -\\frac{1}{2}\\\\ 0 & 1 & 0\\\\ -\\frac{1}{2} & 0 & \\frac{1}{2} \\end{array} \\right].$\n\n（Ⅱ）因为 $\\mathbf{A} + \\mathbf{E} = \\begin{bmatrix} \\frac{3}{2} & 0 & -\\frac{1}{2}\\\\ 0 & 2 & 0\\\\ -\\frac{1}{2} & 0 & \\frac{3}{2} \\end{bmatrix}$ 是实对称矩阵，且 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = \\lambda_2 = 1,\\lambda_3 = 0$\n\n所以 $A + E$ 的特征值为 $\\lambda_1 = \\lambda_2 = 2, \\lambda_3 = 1$ ，因为其特征值都大于零，所以 $A + E$ 为正定矩阵.\n\n方法点评：本题需要掌握如下几个结论：\n\n（1）二次型经过正交变换化为标准形时，其标准形的系数即特征值；\n（2）设 $\\mathbf{A}$ 为实对称矩阵，存在正交矩阵 $Q$ 使得 $Q^{\\mathrm{T}}AQ$ 为对角矩阵，则 $Q$ 的列为矩阵 $\\mathbf{A}$ 的特征向量.\n（3）实对称矩阵不同特征值对应的特征向量正交；\n（4）由矩阵的特征值与特征向量可反推得矩阵 $\\mathbf{A}$\n（5）判断实对称矩阵为正定矩阵可以通过定义法、特征值法、顺序主子式法等方法，本题通过特征值法证明矩阵正定.",
    "steps": [
     "（I）因为二次型 $f(x_{1},x_{2},x_{3}) = \\mathbf{X}^{\\mathrm{T}}\\mathbf{A}\\mathbf{X}$ 在正交变换 $\\pmb {X} = \\pmb {Q}\\pmb{Y}$ 下的标准形为",
     "$y_{1}^{2} + y_{2}^{2}$ ，所以 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = \\lambda_2 = 1, \\lambda_3 = 0, Q$ 的第3列为 $\\left(\\frac{\\sqrt{2}}{2}, 0, \\frac{\\sqrt{2}}{2}\\right)^{\\mathrm{T}}$ 所以 $\\lambda_3 = 0$ 对应的特征向量为 $\\xi_{3} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ .",
     "因为 $\\mathbf{A}$ 为实对称矩阵，所以 $\\mathbf{A}$ 的不同特征值对应的特征向量正交，令 $\\lambda_{1} = \\lambda_{2} = 1$ 对应的特征向量为 $\\pmb {\\xi} = \\begin{pmatrix} x_1\\\\ x_2\\\\ x_3 \\end{pmatrix}$",
     "由 $x_{1} + x_{3} = 0$ 得 $\\lambda_1 = \\lambda_2 = 1$ 对应的线性无关的特征向量为 $\\pmb{\\xi}_{1} = \\begin{pmatrix} 0\\\\ 1\\\\ 0 \\end{pmatrix},\\pmb{\\xi}_{2} = \\begin{pmatrix} -1\\\\ 0\\\\ 1 \\end{pmatrix}.$",
     "令 $\\pmb{\\gamma}_{1} = \\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\pmb{\\gamma}_{2} = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\pmb{\\gamma}_{3} = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ , 则 $Q = (\\pmb{\\gamma}_{1}, \\pmb{\\gamma}_{2}, \\pmb{\\gamma}_{3})$",
     "由 $\\pmb{Q}^{\\mathrm{T}}\\pmb {A}\\pmb {Q} = \\left( \\begin{array}{lll}1 & & \\\\ & 1 & \\\\ & & 0 \\end{array} \\right)$ ，得 $\\mathbf{A} = \\left[ \\begin{array}{ccc}\\frac{1}{2} & 0 & -\\frac{1}{2}\\\\ 0 & 1 & 0\\\\ -\\frac{1}{2} & 0 & \\frac{1}{2} \\end{array} \\right].$",
     "（Ⅱ）因为 $\\mathbf{A} + \\mathbf{E} = \\begin{bmatrix} \\frac{3}{2} & 0 & -\\frac{1}{2}\\\\ 0 & 2 & 0\\\\ -\\frac{1}{2} & 0 & \\frac{3}{2} \\end{bmatrix}$ 是实对称矩阵，且 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = \\lambda_2 = 1,\\lambda_3 = 0$\n所以 $A + E$ 的特征值为 $\\lambda_1 = \\lambda_2 = 2, \\lambda_3 = 1$ ，因为其特征值都大于零，所以 $A + E$ 为正定矩阵."
    ],
    "keyPoints": [
     "正交矩阵列为特征向量",
     "由特征值特征向量求矩阵",
     "正定的特征值判别"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2010-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·条件概率密度",
    "type": "analysis",
    "question": "设二维随机变量 $(X, Y)$ 的概率密度为\n\n$$\nf (x, y) = A \\mathrm {e} ^ {- 2 x ^ {2} + 2 x y - y ^ {2}}, - \\infty <   x <   + \\infty , - \\infty <   y <   + \\infty ,\n$$\n\n求常数 $A$ 及条件概率密度 $f_{Y|X}(y|x)$",
    "correctAnswer": "$A=\\dfrac1\\pi$；$f_{Y|X}(y|x)=\\dfrac{1}{\\sqrt\\pi}\\mathrm{e}^{-(x-y)^2}$（$-\\infty<x,y<+\\infty$）",
    "explanation": "【解】 方法一 由归一性，得 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\mathrm{d}x\\mathrm{d}y = 1,$\n\n而 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\mathrm{d}x\\mathrm{d}y = A\\int_{-\\infty}^{+\\infty}\\mathrm{d}x\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-2x^2 +2xy - y^2}\\mathrm{d}y = A\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-x^2}\\mathrm{d}x\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-(y - x)^2}\\mathrm{d}(y - x),$\n\n又 $\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-(y - x)^2}\\mathrm{d}(y - x) = 2\\int_0^{+\\infty}\\mathrm{e}^{-x^2}\\mathrm{d}x\\frac{x^2 = t}{\\int_0^{+\\infty}t^{-\\frac{1}{2}}\\mathrm{e}^{-t}\\mathrm{d}t} = \\Gamma \\left(\\frac{1}{2}\\right) = \\sqrt{\\pi},$\n\n所以 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\mathrm{d}x\\mathrm{d}y = A\\sqrt{\\pi}\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-x^2}\\mathrm{d}x = A\\pi$ ，于是 $A = \\frac{1}{\\pi}$\n\n方法二 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\mathrm{d}x\\mathrm{d}y = A\\int_{-\\infty}^{+\\infty}\\mathrm{d}x\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-2x^2 +2xy - y^2}\\mathrm{d}y = A\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-x^2}\\mathrm{d}x\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-(y - x)^2}\\mathrm{d}(y - x)$\n\n$$\n= A \\int_ {- \\infty} ^ {+ \\infty} \\mathrm {e} ^ {- x ^ {2}} \\mathrm {d} x \\int_ {- \\infty} ^ {+ \\infty} \\mathrm {e} ^ {- y ^ {2}} \\mathrm {d} y = A \\iint_ {D} \\mathrm {e} ^ {- x ^ {2} - y ^ {2}} \\mathrm {d} x \\mathrm {d} y,\n$$\n\n其中 $D$ 为 $xOy$ 平面，\n\n而 $A\\iint_{D}\\mathrm{e}^{-x^2 -y^2}\\mathrm{d}x\\mathrm{d}y = A\\int_{0}^{2\\pi}\\mathrm{d}\\theta \\int_{0}^{+\\infty}r\\mathrm{e}^{-r^2}\\mathrm{d}r = \\pi A\\int_{0}^{+\\infty}\\mathrm{e}^{-r^2}\\mathrm{d}(r^2) = \\pi A\\Gamma (1) = \\pi A$\n\n由归一性得 $A = \\frac{1}{\\pi}$\n\n$$\nf _ {Y \\mid X} (y \\mid x) = \\frac {f (x , y)}{f _ {X} (x)},\n$$\n\n而 $f_{X}(x) = \\int_{-\\infty}^{+\\infty} f(x, y) \\mathrm{d}y = \\frac{1}{\\pi} \\mathrm{e}^{-x^2} \\int_{-\\infty}^{+\\infty} \\mathrm{e}^{-(y - x)^2} \\mathrm{d}y = \\frac{1}{\\sqrt{\\pi}} \\mathrm{e}^{-x^2}$ ,\n\n所以 $f_{Y|X}(y|x) = \\frac{f(x,y)}{f_X(x)} = \\frac{1}{\\sqrt{\\pi}}\\mathrm{e}^{-(x - y)^2}, - \\infty <  x <   + \\infty , - \\infty <  y <   + \\infty .$\n\n方法点评：二维连续型随机变量的联合密度、边缘密度及条件密度关系如下：设 $(X,Y)$ 的联合密度函数为 $f(x,y)$ ，则\n\n（1）边缘密度函数\n\n$$\nf _ {X} (x) = \\int_ {- \\infty} ^ {+ \\infty} f (x, y) d y, \\quad f _ {Y} (y) = \\int_ {- \\infty} ^ {+ \\infty} f (x, y) d x,\n$$\n\n若 $X, Y$ 独立，则 $f(x, y) = f_{X}(x)f_{Y}(y)$ .\n\n（2）条件密度\n\n在 $X = x$ 的条件下， $Y$ 的条件密度为 $f_{Y|X}(y|x)$ ，且 $f_{Y|X}(y|x) = \\frac{f(x,y)}{f_X(x)}$ ；在 $Y = y$ 的条件下， $X$ 的条件密度为 $f_{X|Y}(x|y)$ ，且 $f_{X|Y}(x|y) = \\frac{f(x,y)}{f_Y(y)}$ .",
    "steps": [
     "由归一性，得 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\mathrm{d}x\\mathrm{d}y = 1,$",
     "而 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\mathrm{d}x\\mathrm{d}y = A\\int_{-\\infty}^{+\\infty}\\mathrm{d}x\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-2x^2 +2xy - y^2}\\mathrm{d}y = A\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-x^2}\\mathrm{d}x\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-(y - x)^2}\\mathrm{d}(y - x),$",
     "又 $\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-(y - x)^2}\\mathrm{d}(y - x) = 2\\int_0^{+\\infty}\\mathrm{e}^{-x^2}\\mathrm{d}x\\frac{x^2 = t}{\\int_0^{+\\infty}t^{-\\frac{1}{2}}\\mathrm{e}^{-t}\\mathrm{d}t} = \\Gamma \\left(\\frac{1}{2}\\right) = \\sqrt{\\pi},$",
     "所以 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\mathrm{d}x\\mathrm{d}y = A\\sqrt{\\pi}\\int_{-\\infty}^{+\\infty}\\mathrm{e}^{-x^2}\\mathrm{d}x = A\\pi$ ，于是 $A = \\frac{1}{\\pi}$"
    ],
    "keyPoints": [
     "配方化为正态密度",
     "边缘密度",
     "条件密度"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2010-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计·无偏估计与方差",
    "type": "analysis",
    "question": "设总体 $X$ 的概率分布为\n\n<table><tr><td>X</td><td>1</td><td>2</td><td>3</td></tr><tr><td>P</td><td>1-θ</td><td>θ-θ2</td><td>θ2</td></tr></table>\n\n其中参数 $\\theta \\in (0,1)$ 未知. 以 $N_{i}$ 表示来自总体 $X$ 的简单随机样本(样本容量为 $n$ ) 中等于 $i$ 的个数 $(i = 1,2,3)$ . 试求常数 $a_{1}, a_{2}, a_{3}$ , 使 $T = \\sum_{i=1}^{3} a_{i} N_{i}$ 为 $\\theta$ 的无偏估计量, 并求 $T$ 的方差.",
    "correctAnswer": "$a_1=0,\\ a_2=a_3=\\dfrac1n$；$D(T)=\\dfrac{\\theta(1-\\theta)}{n}$",
    "explanation": "【解】 显然 $N_{1}\\sim B(n,1 - \\theta)$ ， $N_{2}\\sim B(n,\\theta -\\theta^{2})$ ， $N_{3}\\sim B(n,\\theta^{2})$\n\n$$\nE \\left(N _ {1}\\right) = n (1 - \\theta), \\quad E \\left(N _ {2}\\right) = n \\left(\\theta - \\theta^ {2}\\right), \\quad E \\left(N _ {3}\\right) = n \\theta^ {2},\n$$\n\n由 $E(T) = a_{1}E(N_{1}) + a_{2}E(N_{2}) + a_{3}E(N_{3})$\n\n$= a_{1}n(1 - \\theta) + a_{2}n(\\theta -\\theta^{2}) + a_{3}n\\theta^{2} = \\theta$ ，得\n\n$$\na _ {1} = 0, \\quad a _ {2} = \\frac {1}{n}, \\quad a _ {3} = \\frac {1}{n}.\n$$\n\n因为 $N_{1} + N_{2} + N_{3} = n$ ，所以 $T = \\frac{1}{n} (N_2 + N_3) = 1 - \\frac{1}{n} N_1$\n\n故 $D(T) = \\frac{1}{n^2} D(N_1) = \\frac{\\theta(1 - \\theta)}{n}$ .",
    "steps": [
     "显然 $N_{1}\\sim B(n,1 - \\theta)$ ， $N_{2}\\sim B(n,\\theta -\\theta^{2})$ ， $N_{3}\\sim B(n,\\theta^{2})$\n$$\nE \\left(N _ {1}\\right) = n (1 - \\theta), \\quad E \\left(N _ {2}\\right) = n \\left(\\theta - \\theta^ {2}\\right), \\quad E \\left(N _ {3}\\right) = n \\theta^ {2},\n$$",
     "由 $E(T) = a_{1}E(N_{1}) + a_{2}E(N_{2}) + a_{3}E(N_{3})$",
     "$= a_{1}n(1 - \\theta) + a_{2}n(\\theta -\\theta^{2}) + a_{3}n\\theta^{2} = \\theta$ ，得\n$$\na _ {1} = 0, \\quad a _ {2} = \\frac {1}{n}, \\quad a _ {3} = \\frac {1}{n}.\n$$",
     "因为 $N_{1} + N_{2} + N_{3} = n$ ，所以 $T = \\frac{1}{n} (N_2 + N_3) = 1 - \\frac{1}{n} N_1$",
     "故 $D(T) = \\frac{1}{n^2} D(N_1) = \\frac{\\theta(1 - \\theta)}{n}$ ."
    ],
    "keyPoints": [
     "$N_i$ 服从二项分布",
     "无偏性",
     "方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2009",
  "year": 2009,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2009 全国统考",
  "title": "2009 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2009 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2009年考研数学(一)真题.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数一/2009考研数一真题及解析.pdf",
   "https://www.csgraduates.com/study_methods/math/math1/2009/",
   "https://raw.githubusercontent.com/lx-ruc/kaoyanshuxue/main/feishu_part_数学一.md"
  ],
  "questions": [
   {
    "id": "m1-2009-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数与极限·无穷小的比较",
    "type": "choice",
    "question": "当 $x \\to 0$ 时, $f(x) = x - \\sin ax$ 与 $g(x) = x^2 \\ln (1 - bx)$ 是等价无穷小量, 则( )",
    "options": [
     "A. $a = 1, b = -\\frac{1}{6}$",
     "B. $a = 1, b = \\frac{1}{6}$",
     "C. $a = -1, b = -\\frac{1}{6}$",
     "D. $a = -1, b = \\frac{1}{6}$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A）.\n\n【解】方法一 $g(x) = x^{2}\\ln (1 - bx)\\sim -bx^{3},$\n\n$$\nf (x) = x - \\sin a x = (1 - a) x + \\frac {a ^ {3}}{3 !} x ^ {3} + o \\left(x ^ {3}\\right),\n$$\n\n由 $f(x)\\sim g(x)$ ，得 $a = 1,b = -\\frac{1}{6}$ ，应选(A).\n\n方法二 由 $\\lim_{x\\to 0}\\frac{f(x)}{g(x)} = \\lim_{x\\to 0}\\frac{x - \\sin ax}{x^2\\ln(1 - bx)} = -\\frac{1}{b}\\lim_{x\\to 0}\\frac{x - \\sin ax}{x^3} = -\\frac{1}{b}\\lim_{x\\to 0}\\frac{1 - a\\cos ax}{3x^2} = 1,$\n\n得 $a = 1$\n\n再由 $\\lim_{x\\to 0}\\frac{f(x)}{g(x)} = -\\frac{1}{b}\\lim_{x\\to 0}\\frac{1 - \\cos x}{3x^2} = -\\frac{1}{6b} = 1$ ，得 $b = -\\frac{1}{6}$ ，应选(A).\n\n方法三 $g(x)\\sim -bx^3$ ，显然 $a = 1$ ，且 $f(x) = x - \\sin x\\sim \\frac{1}{6} x^3$\n\n再由 $f(x)\\sim g(x)$ 得 $b = -\\frac{1}{6}$ ，应选(A).",
    "steps": [
     "$g(x) = x^{2}\\ln (1 - bx)\\sim -bx^{3},$\n$$\nf (x) = x - \\sin a x = (1 - a) x + \\frac {a ^ {3}}{3 !} x ^ {3} + o \\left(x ^ {3}\\right),\n$$",
     "由 $f(x)\\sim g(x)$ ，得 $a = 1,b = -\\frac{1}{6}$ ，应选(A).",
     "故选 A。"
    ],
    "keyPoints": [
     "泰勒展开",
     "等价无穷小确定参数"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·二重积分的对称性",
    "type": "choice",
    "question": "如图，正方形 $\\{(x,y)\\mid |x|\\leqslant 1,|y|\\leqslant 1\\}$ 被其对角线划分为四个区域 $D_{k}(k = 1,2,3,4),I_{k} = \\iint_{D_{k}}y\\cos x\\mathrm{d}x\\mathrm{d}y$ ，则 $\\max_{1\\leqslant k\\leqslant 4}\\left\\{I_k\\right\\} = (\\quad)$\n\n【图】图示为正方形 $\\{(x,y)\\mid |x|\\le1,|y|\\le1\\}$ 及其两条对角线 $y=x$、$y=-x$，四个三角形区域中：$D_1$ 在上方（含 $y$ 轴正半轴，顶边 $y=1$），$D_2$ 在左方（含 $x$ 轴负半轴），$D_3$ 在下方（含 $y$ 轴负半轴），$D_4$ 在右方（含 $x$ 轴正半轴）。",
    "options": [
     "A. $I_{1}$",
     "B. $I_{2}$",
     "C. $I_{3}$",
     "D. $I_{4}$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A）.\n\n【解】 由 $I_{1} = \\iint_{D_{1}}y\\cos x\\mathrm{d}x\\mathrm{d}y = 2\\int_{0}^{1}\\cos x\\mathrm{d}x\\int_{x}^{1}y\\mathrm{d}y$\n\n$$\n= \\int_ {0} ^ {1} (1 - x ^ {2}) \\cos x \\mathrm {d} x > 0,\n$$\n\n$$\n\\begin{array}{l} I _ {2} = \\iint_ {D _ {2}} y \\cos x \\mathrm {d} x \\mathrm {d} y = 0, \\\\ I _ {3} = \\iint_ {D _ {3}} y \\cos x d x d y = 2 \\int_ {0} ^ {1} \\cos x d x \\int_ {- 1} ^ {- x} y d y = \\int_ {0} ^ {1} (x ^ {2} - 1) \\cos x d x <   0, \\\\ I _ {4} = \\iint_ {D _ {4}} y \\cos x \\mathrm {d} x \\mathrm {d} y = 0 \\text {, 应 选 (A)}. \\\\ \\end{array}\n$$\n\n方法点评：二重积分的对称性是考查的一个重点，关于对称性有：\n\n（1）设 $D$ 关于 $y$ 轴对称，位于 $y$ 轴右侧的部分为 $D_{1}$ ，则\n\n当 $f(-x,y) = -f(x,y)$ 时 $\\iint_{D} f(x,y) \\, \\mathrm{d}\\sigma = 0$ ;\n\n当 $f(-x,y) = f(x,y)$ 时 $\\iint_{D}f(x,y)\\mathrm{d}\\sigma = 2\\iint_{D_1}f(x,y)\\mathrm{d}\\sigma .$\n\n（2）设 $D$ 关于 $\\mathcal{X}$ 轴对称，位于 $\\mathcal{X}$ 轴上侧的部分为 $D_{1}$ ，则\n\n当 $f(x, -y) = -f(x, y)$ 时 $\\iint_{D} f(x, y) \\mathrm{d}\\sigma = 0$ ;\n\n当 $f(x, -y) = f(x, y)$ 时 $\\iint_{D} f(x, y) \\mathrm{d}\\sigma = 2\\iint_{D_1} f(x, y) \\mathrm{d}\\sigma.$\n\n(3) 当 $D$ 关于 $y = x$ 对称时, $\\iint_{D} f(x, y) \\, \\mathrm{d}x \\, \\mathrm{d}y = \\iint_{D} f(y, x) \\, \\mathrm{d}x \\, \\mathrm{d}y$ .",
    "steps": [
     "由 $I_{1} = \\iint_{D_{1}}y\\cos x\\mathrm{d}x\\mathrm{d}y = 2\\int_{0}^{1}\\cos x\\mathrm{d}x\\int_{x}^{1}y\\mathrm{d}y$\n$$\n= \\int_ {0} ^ {1} (1 - x ^ {2}) \\cos x \\mathrm {d} x > 0,\n$$\n$$\n\\begin{array}{l} I _ {2} = \\iint_ {D _ {2}} y \\cos x \\mathrm {d} x \\mathrm {d} y = 0, \\\\ I _ {3} = \\iint_ {D _ {3}} y \\cos x d x d y = 2 \\int_ {0} ^ {1} \\cos x d x \\int_ {- 1} ^ {- x} y d y = \\int_ {0} ^ {1} (x ^ {2} - 1) \\cos x d x <   0, \\\\ I _ {4} = \\iint_ {D _ {4}} y \\cos x \\mathrm {d} x \\mathrm {d} y = 0 \\text {, 应 选 (A)}. \\\\ \\end{array}\n$$",
     "故选 A。"
    ],
    "keyPoints": [
     "积分区域对称性",
     "被积函数奇偶性"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m1-2009-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·变限积分函数的图形",
    "type": "choice",
    "question": "设函数 $y = f(x)$ 在区间 $[-1, 3]$ 上的图形如右图所示，则函数 $F(x) = \\int_{0}^{x} f(t) \\mathrm{d}t$ 的图形为（ ）\n\n【图】题图为 $y=f(x)$ 在 $[-1,3]$ 上的图形：在 $[-1,0)$ 上 $f(x)\\equiv1$（水平线段，在 $(0,1)$ 处为空心点）；在 $[0,2]$ 上是一条从 $(0,-1)$ 出发单调上升、经过 $(1,0)$、到达 $(2,2)$ 的连续曲线（先凹后凸）；在 $(2,3]$ 上 $f(x)\\equiv0$（$x$ 轴上的粗线段，$x=2$ 处为空心点）。四个选项均为 $F(x)$ 在 $[-1,3]$ 上的图形：（A）在 $[-1,0]$ 上是从 $(-1,1)$ 下降到原点的线段，$[0,2]$ 上曲线先降后升、在 $x=1$ 附近取负的最小值、$x=2$ 处为正值，$[2,3]$ 上为水平线段；（B）在 $[-1,0]$ 上是从 $(-1,-1)$ 上升到原点的线段，$[0,2]$ 上曲线先降后升、在 $x=2$ 处陡升，$(2,3]$ 上图形落在 $x$ 轴上（$x=2$ 处为空心点，不连续）；（C）在 $[-1,0]$ 上是从 $(-1,0)$ 上升到 $(0,1)$ 的线段，$[0,2]$ 上曲线从 1 下降、在 $x=1$ 附近取正的最小值后上升，$[2,3]$ 上为水平线段；（D）在 $[-1,0]$ 上是从 $(-1,-1)$ 上升到原点的线段，$[0,2]$ 上曲线先降后升、在 $x=1$ 附近取负的最小值、在 $x=2$ 处为正值，$[2,3]$ 上为水平线段（整体连续）。",
    "options": [
     "A. 见【图】中选项（A）的描述",
     "B. 见【图】中选项（B）的描述",
     "C. 见【图】中选项（C）的描述",
     "D. 见【图】中选项（D）的描述"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】当 $-1\\leqslant x <   0$ 时， $f(x) = 1$ ，则 $F(x) = \\int_0^x f(t)\\mathrm{d}t = x$ ，排除（A），（C）；\n\n因为 $f(x)$ 在 $[-1,3]$ 上只有两个第一类间断点，所以 $F(x)$ 为连续函数，排除(B)，应选(D).\n\n方法点评：本题考查定积分的几何意义、变积分限的函数与可积. 这类问题需要注意如下几点：\n\n(1) 若 $f(x)$ 连续, 则 $F(x) = \\int_{a}^{x} f(t) \\mathrm{d}t$ 可导;\n\n(2) 若 $f(x)$ 只有有限个第一类间断点, 则 $f(x)$ 可积, 且 $F(x) = \\int_{a}^{x} f(t) \\mathrm{d}t$ 连续, 在 $f(x)$ 的第一类间断点处 $F(x)$ 不可导.",
    "steps": [
     "当 $-1\\leqslant x <   0$ 时， $f(x) = 1$ ，则 $F(x) = \\int_0^x f(t)\\mathrm{d}t = x$ ，排除（A），（C）；",
     "因为 $f(x)$ 在 $[-1,3]$ 上只有两个第一类间断点，所以 $F(x)$ 为连续函数，排除(B)，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "变限积分的连续性",
     "$F'(x)=f(x)$ 与单调性",
     "定积分几何意义"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m1-2009-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·常数项级数敛散性",
    "type": "choice",
    "question": "设有两个数列 $\\{a_{n}\\}, \\{b_{n}\\}$ , 若 $\\lim_{n\\to \\infty}a_n = 0$ , 则( )",
    "options": [
     "A. 当 $\\sum_{n=1}^{\\infty} b_{n}$ 收敛时, $\\sum_{n=1}^{\\infty} a_{n} b_{n}$ 收敛",
     "B. 当 $\\sum_{n=1}^{\\infty} b_n$ 发散时, $\\sum_{n=1}^{\\infty} a_n b_n$ 发散",
     "C. 当 $\\sum_{n=1}^{\\infty} |b_n|$ 收敛时， $\\sum_{n=1}^{\\infty} a_n^2 b_n^2$ 收敛",
     "D. 当 $\\sum_{n=1}^{\\infty} |b_n|$ 发散时, $\\sum_{n=1}^{\\infty} a_n^2 b_n^2$ 发散"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】方法一 因为 $\\lim_{n\\to \\infty}a_n = 0$ ，所以存在 $M > 0$ ，使得 $\\left|a_{n}\\right|\\leqslant M$ ；由级数 $\\sum_{n = 1}^{\\infty}\\left|b_n\\right|$ 收敛得 $\\lim_{n\\to \\infty}|b_n| = 0$\n\n由极限的定义，对 $\\varepsilon = 1$ ，存在 $N > 0$ ，当 $n > N$ 时， $|b_n| < 1$ ，从而 $b_n^2 \\leqslant |b_n|$ ，于是当 $n > N$ 时， $a_n^2 b_n^2 \\leqslant M^2 |b_n|$\n\n因为 $\\sum_{n=1}^{\\infty} M^{2} |b_{n}|$ 收敛，所以由正项级数比较审敛法得 $\\sum_{n=1}^{\\infty} a_{n}^{2} b_{n}^{2}$ 收敛，应选(C).\n\n方法二 取 $a_{n} = \\frac{(-1)^{n}}{\\sqrt{n}}, b_{n} = \\frac{(-1)^{n}}{\\sqrt{n}}$ 显然 $\\lim_{n\\to \\infty}a_n = 0$ 且级数 $\\sum_{n = 1}^{\\infty}b_n$ 收敛，但 $\\sum_{n = 1}^{\\infty}a_nb_n = \\sum_{n = 1}^{\\infty}\\frac{1}{n}$ 发散，排除（A）；\n\n取 $a_{n} = \\frac{1}{n}, b_{n} = \\frac{1}{n}$ ，显然 $\\lim_{n\\to \\infty}a_n = 0$ 且 $\\sum_{n = 1}^{\\infty}b_n$ 发散，但 $\\sum_{n = 1}^{\\infty}a_nb_n = \\sum_{n = 1}^{\\infty}\\frac{1}{n^2}$ 收敛，排除(B)；\n\n取 $a_{n} = \\frac{1}{\\sqrt{n}}, b_{n} = \\frac{1}{\\sqrt{n}}$ ，显然 $\\lim_{n \\to \\infty} a_{n} = 0$ 且 $\\sum_{n=1}^{\\infty} b_{n}$ 发散，但 $\\sum_{n=1}^{\\infty} a_{n}^{2} b_{n}^{2} = \\sum_{n=1}^{\\infty} \\frac{1}{n^{2}}$ 收敛，排除(D)，应选(C).",
    "steps": [
     "因为 $\\lim_{n\\to \\infty}a_n = 0$ ，所以存在 $M > 0$ ，使得 $\\left|a_{n}\\right|\\leqslant M$ ；由级数 $\\sum_{n = 1}^{\\infty}\\left|b_n\\right|$ 收敛得 $\\lim_{n\\to \\infty}|b_n| = 0$",
     "由极限的定义，对 $\\varepsilon = 1$ ，存在 $N > 0$ ，当 $n > N$ 时， $|b_n| < 1$ ，从而 $b_n^2 \\leqslant |b_n|$ ，于是当 $n > N$ 时， $a_n^2 b_n^2 \\leqslant M^2 |b_n|$",
     "因为 $\\sum_{n=1}^{\\infty} M^{2} |b_{n}|$ 收敛，所以由正项级数比较审敛法得 $\\sum_{n=1}^{\\infty} a_{n}^{2} b_{n}^{2}$ 收敛，应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "有界数列乘绝对收敛级数",
     "比较判别法",
     "反例"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量空间·过渡矩阵",
    "type": "choice",
    "question": "设 $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$ 是 3 维向量空间 $\\mathbf{R}^{3}$ 的一组基, 则由基 $\\alpha_{1}, \\frac{1}{2} \\alpha_{2}, \\frac{1}{3} \\alpha_{3}$ 到基 $\\alpha_{1} + \\alpha_{2}, \\alpha_{2} + \\alpha_{3}, \\alpha_{3} + \\alpha_{1}$ 的过渡矩阵为 ( )",
    "options": [
     "A. $\\left( \\begin{array}{lll}1 & 0 & 1\\\\ 2 & 2 & 0\\\\ 0 & 3 & 3 \\end{array} \\right)$",
     "B. $\\left( \\begin{array}{lll}1 & 2 & 0\\\\ 0 & 2 & 3\\\\ 1 & 0 & 3 \\end{array} \\right)$",
     "C. $\\left( \\begin{array}{ccc} \\frac{1}{2} & \\frac{1}{4} & -\\frac{1}{6} \\\\ -\\frac{1}{2} & \\frac{1}{4} & \\frac{1}{6} \\\\ \\frac{1}{2} & -\\frac{1}{4} & \\frac{1}{6} \\end{array} \\right)$",
     "D. $\\left( \\begin{array}{ccc} \\frac{1}{2} & -\\frac{1}{2} & \\frac{1}{2} \\\\ \\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4} \\\\ -\\frac{1}{6} & \\frac{1}{6} & \\frac{1}{6} \\end{array} \\right)$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 (A).\n\n【解】 令 $\\mathbf{A} = (\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3)$ ，\n\n由 $\\left(\\pmb{\\alpha}_{1},\\frac{1}{2}\\pmb{\\alpha}_{2},\\frac{1}{3}\\pmb{\\alpha}_{3}\\right) = \\pmb{A}\\left[ \\begin{array}{ccc}1 & 0 & 0\\\\ 0 & \\frac{1}{2} & 0\\\\ 0 & 0 & \\frac{1}{3} \\end{array} \\right]$ 得 $A = \\left(\\pmb {\\alpha}_1,\\frac{1}{2}\\pmb {\\alpha}_2,\\frac{1}{3}\\pmb {\\alpha}_3\\right)\\left( \\begin{array}{ccc}1 & 0 & 0\\\\ 0 & 2 & 0\\\\ 0 & 0 & 3 \\end{array} \\right),$\n\n又由 $(\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{2} + \\pmb{\\alpha}_{3}, \\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{1}) = \\mathbf{A}\\left( \\begin{array}{lll} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{array} \\right)$ ，得\n\n$$\n\\begin{array}{l} \\left(\\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {2} + \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {3} + \\boldsymbol {\\alpha} _ {1}\\right) = \\left(\\boldsymbol {\\alpha} _ {1}, \\frac {1}{2} \\boldsymbol {\\alpha} _ {2}, \\frac {1}{3} \\boldsymbol {\\alpha} _ {3}\\right) \\left( \\begin{array}{l l l} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{array} \\right) \\left( \\begin{array}{l l l} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{array} \\right) \\\\ = \\left(\\boldsymbol {\\alpha} _ {1}, \\frac {1}{2} \\boldsymbol {\\alpha} _ {2}, \\frac {1}{3} \\boldsymbol {\\alpha} _ {3}\\right) \\left( \\begin{array}{l l l} 1 & 0 & 1 \\\\ 2 & 2 & 0 \\\\ 0 & 3 & 3 \\end{array} \\right), \\\\ \\end{array}\n$$\n\n即从 $\\pmb{\\alpha}_{1},\\frac{1}{2}\\pmb{\\alpha}_{2},\\frac{1}{3}\\pmb{\\alpha}_{3}$ 到 $\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2},\\pmb{\\alpha}_{2} + \\pmb{\\alpha}_{3},\\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{1}$ 的过渡矩阵为 $\\begin{pmatrix} 1 & 0 & 1 \\\\ 2 & 2 & 0 \\\\ 0 & 3 & 3 \\end{pmatrix}$ ，应选(A).\n\n方法点评：本题考查向量空间两组基之间的过渡矩阵. $n$ 维向量空间有如下三个概念是数学一考生需要掌握的内容：\n\n设 $\\mathbf{R}^n$ 为 $n$ 维向量空间，则\n\n（1）设 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{n}$ 为 $n$ 个 $n$ 维线性无关的向量组，称 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\dots ,\\pmb{\\alpha}_{n}$ 为 $\\mathbf{R}^n$ 的一组基；\n（2）设 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{n}$ 与 $\\beta_{1},\\beta_{2},\\dots ,\\beta_{n}$ 为 $\\mathbf{R}^n$ 的两组基，若 $(\\pmb {\\beta}_1,\\pmb {\\beta}_2,\\dots ,\\pmb {\\beta}_n) = (\\pmb {\\alpha}_1,\\pmb {\\alpha}_2,\\dots ,\\pmb {\\alpha}_n)\\pmb {Q}$ 则称矩阵 $Q$ 为从基 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{n}$ 到基 $\\beta_1,\\beta_2,\\dots ,\\beta_n$ 的过渡矩阵；\n（3）设 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{n}$ 为 $\\mathbf{R}^n$ 的一组基， $\\pmb {\\alpha}\\in \\mathbb{R}^{n}$ ，若 $\\pmb {\\alpha} = a_{1}\\pmb{\\alpha}_{1} + a_{2}\\pmb{\\alpha}_{2} + \\dots +a_{n}\\pmb{\\alpha}_{n}$ ，称 $\\{a_1,a_2,\\dots ,a_n\\}$ 为向量 $\\pmb{\\alpha}$ 在基 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{n}$ 下的坐标.",
    "steps": [
     "令 $\\mathbf{A} = (\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3)$ ，",
     "由 $\\left(\\pmb{\\alpha}_{1},\\frac{1}{2}\\pmb{\\alpha}_{2},\\frac{1}{3}\\pmb{\\alpha}_{3}\\right) = \\pmb{A}\\left[ \\begin{array}{ccc}1 & 0 & 0\\\\ 0 & \\frac{1}{2} & 0\\\\ 0 & 0 & \\frac{1}{3} \\end{array} \\right]$ 得 $A = \\left(\\pmb {\\alpha}_1,\\frac{1}{2}\\pmb {\\alpha}_2,\\frac{1}{3}\\pmb {\\alpha}_3\\right)\\left( \\begin{array}{ccc}1 & 0 & 0\\\\ 0 & 2 & 0\\\\ 0 & 0 & 3 \\end{array} \\right),$",
     "又由 $(\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{2} + \\pmb{\\alpha}_{3}, \\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{1}) = \\mathbf{A}\\left( \\begin{array}{lll} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{array} \\right)$ ，得\n$$\n\\begin{array}{l} \\left(\\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {2} + \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {3} + \\boldsymbol {\\alpha} _ {1}\\right) = \\left(\\boldsymbol {\\alpha} _ {1}, \\frac {1}{2} \\boldsymbol {\\alpha} _ {2}, \\frac {1}{3} \\boldsymbol {\\alpha} _ {3}\\right) \\left( \\begin{array}{l l l} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{array} \\right) \\left( \\begin{array}{l l l} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{array} \\right) \\\\ = \\left(\\boldsymbol {\\alpha} _ {1}, \\frac {1}{2} \\boldsymbol {\\alpha} _ {2}, \\frac {1}{3} \\boldsymbol {\\alpha} _ {3}\\right) \\left( \\begin{array}{l l l} 1 & 0 & 1 \\\\ 2 & 2 & 0 \\\\ 0 & 3 & 3 \\end{array} \\right), \\\\ \\end{array}\n$$",
     "即从 $\\pmb{\\alpha}_{1},\\frac{1}{2}\\pmb{\\alpha}_{2},\\frac{1}{3}\\pmb{\\alpha}_{3}$ 到 $\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2},\\pmb{\\alpha}_{2} + \\pmb{\\alpha}_{3},\\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{1}$ 的过渡矩阵为 $\\begin{pmatrix} 1 & 0 & 1 \\\\ 2 & 2 & 0 \\\\ 0 & 3 & 3 \\end{pmatrix}$ ，应选(A).",
     "故选 A。"
    ],
    "keyPoints": [
     "过渡矩阵定义",
     "矩阵乘法"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2009-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·伴随矩阵与分块矩阵",
    "type": "choice",
    "question": "设 $A, B$ 均为 2 阶矩阵， $A^{*}, B^{*}$ 分别为 $A, B$ 的伴随矩阵，若 $|A| = 2, |B| = 3$ ，则分块矩阵 $\\left( \\begin{array}{cc} O & A \\\\ B & O \\end{array} \\right)$ 的伴随矩阵为（ ）",
    "options": [
     "A. $\\left( \\begin{array}{cc} \\boldsymbol{O} & 3\\boldsymbol{B}^* \\\\ 2\\boldsymbol{A}^* & \\boldsymbol{O} \\end{array} \\right)$",
     "B. $\\left( \\begin{array}{cc} \\boldsymbol{O} & 2\\boldsymbol{B}^* \\\\ 3\\boldsymbol{A}^* & \\boldsymbol{O} \\end{array} \\right)$",
     "C. $\\left( \\begin{array}{cc} \\boldsymbol{O} & 3\\boldsymbol{A}^* \\\\ 2\\boldsymbol{B}^* & \\boldsymbol{O} \\end{array} \\right)$",
     "D. $\\left( \\begin{array}{cc} \\boldsymbol{O} & 2\\boldsymbol{A}^* \\\\ 3\\boldsymbol{B}^* & \\boldsymbol{O} \\end{array} \\right)$"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 (B).\n\n【解】 $\\left| \\begin{array}{ll}O & A\\\\ B & O \\end{array} \\right| = (-1)^{2\\times 2}\\left|A\\right|\\cdot \\left|B\\right| = 6$ ，则\n\n$$\n\\left( \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right) ^ {*} = \\left| \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right| \\left( \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right) ^ {- 1} = 6 \\left( \\begin{array}{l l} \\mathbf {O} & \\mathbf {B} ^ {- 1} \\\\ \\mathbf {A} ^ {- 1} & \\mathbf {O} \\end{array} \\right) = \\left( \\begin{array}{l l} \\mathbf {O} & 6 \\mathbf {B} ^ {- 1} \\\\ 6 \\mathbf {A} ^ {- 1} & \\mathbf {O} \\end{array} \\right) = \\left( \\begin{array}{l l} \\mathbf {O} & 2 \\mathbf {B} ^ {*} \\\\ 3 \\mathbf {A} ^ {*} & \\mathbf {O} \\end{array} \\right),\n$$\n\n应选(B).\n\n方法点评：本题需要熟练掌握如下知识点：\n\n（1）设 $\\mathbf{A},\\mathbf{B}$ 分别为 $m$ 阶和 $n$ 阶矩阵，则 $\\left| \\begin{array}{ll}\\mathbf{O} & \\mathbf{A}\\\\ \\mathbf{B} & \\mathbf{O} \\end{array} \\right| = (-1)^{mn}\\left|\\mathbf{A}\\right|\\cdot \\left|\\mathbf{B}\\right|$\n（2）设 $\\mathbf{A}$ 可逆，则 $A^{*} = |A|A^{-1}$\n(3) $\\left( \\begin{array}{ll} \\mathbf{O} & \\mathbf{A} \\\\ \\mathbf{B} & \\mathbf{O} \\end{array} \\right)^{-1} = \\left( \\begin{array}{ll} \\mathbf{O} & \\mathbf{B}^{-1} \\\\ \\mathbf{A}^{-1} & \\mathbf{O} \\end{array} \\right)$ .\n\n更一般地有：设 $\\mathbf{A},\\mathbf{B}$ 为 $m,n$ 阶可逆矩阵，且 $|\\mathbf{A}| = a,|\\mathbf{B}| = b$ ，则\n\n$$\n\\begin{array}{l} \\left( \\begin{array}{c c} \\mathbf {A} & \\mathbf {O} \\\\ \\mathbf {O} & \\mathbf {B} \\end{array} \\right) ^ {*} = \\left| \\begin{array}{c c} \\mathbf {A} & \\mathbf {O} \\\\ \\mathbf {O} & \\mathbf {B} \\end{array} \\right| \\left( \\begin{array}{c c} \\mathbf {A} & \\mathbf {O} \\\\ \\mathbf {O} & \\mathbf {B} \\end{array} \\right) ^ {- 1} = a b \\left( \\begin{array}{c c} \\mathbf {A} ^ {- 1} & \\mathbf {O} \\\\ \\mathbf {O} & \\mathbf {B} ^ {- 1} \\end{array} \\right) = \\left( \\begin{array}{c c} a b \\mathbf {A} ^ {- 1} & \\mathbf {O} \\\\ \\mathbf {O} & a b \\mathbf {B} ^ {- 1} \\end{array} \\right) = \\left( \\begin{array}{c c} b \\mathbf {A} ^ {*} & \\mathbf {O} \\\\ \\mathbf {O} & a \\mathbf {B} ^ {*} \\end{array} \\right); \\\\ \\left( \\begin{array}{c c} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right) ^ {*} = \\left| \\begin{array}{c c} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right| \\left( \\begin{array}{c c} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right) ^ {- 1} = (- 1) ^ {m n} a b \\left( \\begin{array}{c c} \\mathbf {O} & \\mathbf {B} ^ {- 1} \\\\ \\mathbf {A} ^ {- 1} & \\mathbf {O} \\end{array} \\right) = (- 1) ^ {m n} \\left( \\begin{array}{c c} \\mathbf {O} & a \\mathbf {B} ^ {*} \\\\ b \\mathbf {A} ^ {*} & \\mathbf {O} \\end{array} \\right). \\\\ \\end{array}\n$$",
    "steps": [
     "$\\left| \\begin{array}{ll}O & A\\\\ B & O \\end{array} \\right| = (-1)^{2\\times 2}\\left|A\\right|\\cdot \\left|B\\right| = 6$ ，则\n$$\n\\left( \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right) ^ {*} = \\left| \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right| \\left( \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right) ^ {- 1} = 6 \\left( \\begin{array}{l l} \\mathbf {O} & \\mathbf {B} ^ {- 1} \\\\ \\mathbf {A} ^ {- 1} & \\mathbf {O} \\end{array} \\right) = \\left( \\begin{array}{l l} \\mathbf {O} & 6 \\mathbf {B} ^ {- 1} \\\\ 6 \\mathbf {A} ^ {- 1} & \\mathbf {O} \\end{array} \\right) = \\left( \\begin{array}{l l} \\mathbf {O} & 2 \\mathbf {B} ^ {*} \\\\ 3 \\mathbf {A} ^ {*} & \\mathbf {O} \\end{array} \\right),\n$$\n应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "$C^*=|C|C^{-1}$",
     "分块矩阵求逆",
     "分块行列式"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2009-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "数字特征·期望",
    "type": "choice",
    "question": "设随机变量 $X$ 的分布函数为 $F(x) = 0.3\\Phi(x) + 0.7\\Phi\\left(\\frac{x - 1}{2}\\right)$ , 其中 $\\Phi(x)$ 为标准正态分布的分布函数, 则 $E(X) = (\\quad)$",
    "options": [
     "A. 0",
     "B. 0.3",
     "C. 0.7",
     "D. 1"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】 $f(x) = 0.3\\varphi (x) + 0.35\\varphi \\left(\\frac{x - 1}{2}\\right),$\n\n$$\n\\begin{array}{l} E (X) = 0. 3 \\int_ {- \\infty} ^ {+ \\infty} x \\varphi (x) d x + 0. 3 5 \\int_ {- \\infty} ^ {+ \\infty} x \\varphi \\left(\\frac {x - 1}{2}\\right) d x = 1. 4 \\int_ {- \\infty} ^ {+ \\infty} \\frac {(x - 1) + 1}{2} \\varphi \\left(\\frac {x - 1}{2}\\right) d \\left(\\frac {x - 1}{2}\\right) \\\\ = 1. 4 \\int_ {- \\infty} ^ {+ \\infty} \\frac {x - 1}{2} \\varphi \\left(\\frac {x - 1}{2}\\right) d \\left(\\frac {x - 1}{2}\\right) + 0. 7 \\int_ {- \\infty} ^ {+ \\infty} \\varphi \\left(\\frac {x - 1}{2}\\right) d \\left(\\frac {x - 1}{2}\\right) \\\\ = 1. 4 \\int_ {- \\infty} ^ {+ \\infty} x \\varphi (x) d x + 0. 7 \\int_ {- \\infty} ^ {+ \\infty} \\varphi (x) d x = 0. 7, \\\\ \\end{array}\n$$\n\n应选(C).",
    "steps": [
     "$f(x) = 0.3\\varphi (x) + 0.35\\varphi \\left(\\frac{x - 1}{2}\\right),$\n$$\n\\begin{array}{l} E (X) = 0. 3 \\int_ {- \\infty} ^ {+ \\infty} x \\varphi (x) d x + 0. 3 5 \\int_ {- \\infty} ^ {+ \\infty} x \\varphi \\left(\\frac {x - 1}{2}\\right) d x = 1. 4 \\int_ {- \\infty} ^ {+ \\infty} \\frac {(x - 1) + 1}{2} \\varphi \\left(\\frac {x - 1}{2}\\right) d \\left(\\frac {x - 1}{2}\\right) \\\\ = 1. 4 \\int_ {- \\infty} ^ {+ \\infty} \\frac {x - 1}{2} \\varphi \\left(\\frac {x - 1}{2}\\right) d \\left(\\frac {x - 1}{2}\\right) + 0. 7 \\int_ {- \\infty} ^ {+ \\infty} \\varphi \\left(\\frac {x - 1}{2}\\right) d \\left(\\frac {x - 1}{2}\\right) \\\\ = 1. 4 \\int_ {- \\infty} ^ {+ \\infty} x \\varphi (x) d x + 0. 7 \\int_ {- \\infty} ^ {+ \\infty} \\varphi (x) d x = 0. 7, \\\\ \\end{array}\n$$\n应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "分布函数求导得密度",
     "正态分布期望"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2009-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·函数的分布",
    "type": "choice",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立, 且 $X$ 服从标准正态分布 $N(0,1)$ , $Y$ 的概率分布为 $P\\{Y = 0\\} = P\\{Y = 1\\} = \\frac{1}{2}$ . 记 $F_Z(z)$ 为随机变量 $Z = XY$ 的分布函数, 则函数 $F_Z(z)$ 的间断点个数为( )",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 (B).\n\n【解】 $F_{Z}(z) = P\\{Z \\leqslant z\\} = P\\{XY \\leqslant z\\}$\n\n$$\n\\begin{array}{l} = P \\{Y = 0 \\} P \\{X Y \\leqslant z \\mid Y = 0 \\} + P \\{Y = 1 \\} P \\{X Y \\leqslant z \\mid Y = 1 \\} \\\\ = P \\{Y = 0 \\} P \\{z \\geqslant 0 \\} + P \\{Y = 1 \\} P \\{X \\leqslant z \\} = \\frac {1}{2} P \\{z \\geqslant 0 \\} + \\frac {1}{2} P \\{X \\leqslant z \\}, \\\\ \\end{array}\n$$\n\n当 $z < 0$ 时， $F_{Z}(z) = \\frac{1}{2}\\Phi(z)$\n\n当 $z \\geqslant 0$ 时， $F_{Z}(z) = \\frac{1}{2} + \\frac{1}{2}\\Phi(z)$ ，\n\n即 $F_{Z}(z) = \\left\\{ \\begin{array}{ll} \\frac{1}{2}\\Phi (z), & z < 0,\\\\ \\frac{1}{2} +\\frac{1}{2}\\Phi (z), & z\\geqslant 0, \\end{array} \\right.$ 显然 $F_{Z}(z)$ 只有一个间断点，应选(B).\n\n方法点评：设 $(X,Y)$ 为二维随机变量，其中 $X$ 为连续型随机变量， $Y$ 为非连续型随机变量， $Z = \\varphi(X,Y)$ 为二维随机变量 $(X,Y)$ 的函数，求 $Z = \\varphi(X,Y)$ 的分布函数时，一定要根据 $Y$ 形成的完备组使用全概率公式.",
    "steps": [
     "$F_{Z}(z) = P\\{Z \\leqslant z\\} = P\\{XY \\leqslant z\\}$\n$$\n\\begin{array}{l} = P \\{Y = 0 \\} P \\{X Y \\leqslant z \\mid Y = 0 \\} + P \\{Y = 1 \\} P \\{X Y \\leqslant z \\mid Y = 1 \\} \\\\ = P \\{Y = 0 \\} P \\{z \\geqslant 0 \\} + P \\{Y = 1 \\} P \\{X \\leqslant z \\} = \\frac {1}{2} P \\{z \\geqslant 0 \\} + \\frac {1}{2} P \\{X \\leqslant z \\}, \\\\ \\end{array}\n$$",
     "当 $z < 0$ 时， $F_{Z}(z) = \\frac{1}{2}\\Phi(z)$",
     "当 $z \\geqslant 0$ 时， $F_{Z}(z) = \\frac{1}{2} + \\frac{1}{2}\\Phi(z)$ ，",
     "即 $F_{Z}(z) = \\left\\{ \\begin{array}{ll} \\frac{1}{2}\\Phi (z), & z < 0,\\\\ \\frac{1}{2} +\\frac{1}{2}\\Phi (z), & z\\geqslant 0, \\end{array} \\right.$ 显然 $F_{Z}(z)$ 只有一个间断点，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "全概率公式",
     "分布函数的间断点"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2009-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·二阶混合偏导",
    "type": "blank",
    "question": "设函数 $f(u, v)$ 具有二阶连续偏导数， $z = f(x, xy)$ ，则 $\\frac{\\partial^2 z}{\\partial x \\partial y} =$ ______.",
    "correctAnswer": "$xf''_{12}+f'_2+xyf''_{22}$",
    "explanation": "【答案】 $x f_{12}^{\\prime \\prime} + f_{2}^{\\prime} + x y f_{22}^{\\prime \\prime}$ .\n\n【解】方法一 由 $\\frac{\\partial z}{\\partial x} = f_1' + yf_2'$ ，得 $\\frac{\\partial^2z}{\\partial x\\partial y} = xf_{12}'' + f_2' + xyf_{22}''$\n\n方法二 $z = f(x,xy)$ 两边求微分，得\n\n$$\n\\mathrm {d} z = f _ {1} ^ {\\prime} \\mathrm {d} x + f _ {2} ^ {\\prime} \\mathrm {d} (x y) = f _ {1} ^ {\\prime} \\mathrm {d} x + f _ {2} ^ {\\prime} (y \\mathrm {d} x + x \\mathrm {d} y) = \\left(f _ {1} ^ {\\prime} + y f _ {2} ^ {\\prime}\\right) \\mathrm {d} x + x f _ {2} ^ {\\prime} \\mathrm {d} y,\n$$\n\n于是 $\\frac{\\partial z}{\\partial x} = f_1' + yf_2'$ ，故 $\\frac{\\partial^2z}{\\partial x\\partial y} = xf_{12}'' + f_2' + xyf_{22}''$",
    "steps": [
     "由 $\\frac{\\partial z}{\\partial x} = f_1' + yf_2'$ ，得 $\\frac{\\partial^2z}{\\partial x\\partial y} = xf_{12}'' + f_2' + xyf_{22}''$",
     "故应填 $xf''_{12}+f'_2+xyf''_{22}$。"
    ],
    "keyPoints": [
     "复合函数求偏导",
     "二阶混合偏导"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·二阶常系数非齐次线性方程",
    "type": "blank",
    "question": "若二阶常系数线性齐次微分方程 $y'' + ay' + by = 0$ 的通解为 $y = (C_1 + C_2x)\\mathrm{e}^x$ ，则非齐次方程 $y'' + ay' + by = x$ 满足条件 $y(0) = 2, y'(0) = 0$ 的解为 $y =$ ______.",
    "correctAnswer": "$y=-x\\mathrm{e}^{x}+x+2$",
    "explanation": "【答案】 $x\\left(1 - \\mathrm{e}^{x}\\right) + 2.$\n\n【解】因为 $y^{\\prime \\prime} + ay^{\\prime} + by = 0$ 的通解为 $y = (C_1 + C_2x)\\mathrm{e}^x$ ，所以特征方程为 $\\lambda^2 +a\\lambda +b = 0$ 特征值为 $\\lambda_{1} = \\lambda_{2} = 1$ ，于是 $a = -(\\lambda_1 + \\lambda_2) = -2$ ， $b = \\lambda_{1}\\lambda_{2} = 1$\n\n显然微分方程 $y^{\\prime \\prime} - 2y^{\\prime} + y = x$ 的一个特解为 $y_0 = x + 2$ ，其通解为\n\n$$\ny = \\left(C _ {1} + C _ {2} x\\right) \\mathrm {e} ^ {x} + x + 2,\n$$\n\n由 $y(0) = 2, y'(0) = 0$ ，得 $C_1 = 0, C_2 = -1$ ，故满足条件的特解为 $y = x(1 - \\mathrm{e}^x) + 2.$",
    "steps": [
     "因为 $y^{\\prime \\prime} + ay^{\\prime} + by = 0$ 的通解为 $y = (C_1 + C_2x)\\mathrm{e}^x$ ，所以特征方程为 $\\lambda^2 +a\\lambda +b = 0$ 特征值为 $\\lambda_{1} = \\lambda_{2} = 1$ ，于是 $a = -(\\lambda_1 + \\lambda_2) = -2$ ， $b = \\lambda_{1}\\lambda_{2} = 1$",
     "显然微分方程 $y^{\\prime \\prime} - 2y^{\\prime} + y = x$ 的一个特解为 $y_0 = x + 2$ ，其通解为\n$$\ny = \\left(C _ {1} + C _ {2} x\\right) \\mathrm {e} ^ {x} + x + 2,\n$$",
     "由 $y(0) = 2, y'(0) = 0$ ，得 $C_1 = 0, C_2 = -1$ ，故满足条件的特解为 $y = x(1 - \\mathrm{e}^x) + 2.$",
     "故应填 $y=-x\\mathrm{e}^{x}+x+2$。"
    ],
    "keyPoints": [
     "由通解确定 $a,b$",
     "待定系数法",
     "初值条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第一类曲线积分",
    "type": "blank",
    "question": "已知曲线 $L:y = x^{2}\\left(0\\leqslant x\\leqslant \\sqrt{2}\\right)$ ，则 $\\int_{L}x\\mathrm{d}s =$",
    "correctAnswer": "$\\dfrac{13}{6}$",
    "explanation": "【答案】 $\\frac{13}{6}$ .\n\n【解】 由 $\\mathrm{ds} = \\sqrt{1 + y^{\\prime 2}}\\mathrm{dx} = \\sqrt{1 + 4x^2}\\mathrm{dx}$ ，得\n\n$$\n\\int_ {L} x \\mathrm {d} s = \\int_ {0} ^ {\\sqrt {2}} x \\sqrt {1 + 4 x ^ {2}} \\mathrm {d} x = \\frac {1}{8} \\int_ {0} ^ {\\sqrt {2}} (1 + 4 x ^ {2}) ^ {\\frac {1}{2}} \\mathrm {d} (1 + 4 x ^ {2}) = \\frac {1}{1 2} (1 + 4 x ^ {2}) ^ {\\frac {3}{2}} \\Bigg | _ {0} ^ {\\sqrt {2}} = \\frac {1 3}{6}.\n$$",
    "steps": [
     "由 $\\mathrm{ds} = \\sqrt{1 + y^{\\prime 2}}\\mathrm{dx} = \\sqrt{1 + 4x^2}\\mathrm{dx}$ ，得\n$$\n\\int_ {L} x \\mathrm {d} s = \\int_ {0} ^ {\\sqrt {2}} x \\sqrt {1 + 4 x ^ {2}} \\mathrm {d} x = \\frac {1}{8} \\int_ {0} ^ {\\sqrt {2}} (1 + 4 x ^ {2}) ^ {\\frac {1}{2}} \\mathrm {d} (1 + 4 x ^ {2}) = \\frac {1}{1 2} (1 + 4 x ^ {2}) ^ {\\frac {3}{2}} \\Bigg | _ {0} ^ {\\sqrt {2}} = \\frac {1 3}{6}.\n$$",
     "故应填 $\\dfrac{13}{6}$。"
    ],
    "keyPoints": [
     "弧微分",
     "凑微分"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·三重积分",
    "type": "blank",
    "question": "设 $\\Omega = \\{(x, y, z) \\mid x^2 + y^2 + z^2 \\leqslant 1\\}$ , 则 $\\iiint_{\\Omega} z^2 \\mathrm{d}x \\mathrm{d}y \\mathrm{d}z = \\_$ .",
    "correctAnswer": "$\\dfrac{4\\pi}{15}$",
    "explanation": "【答案】 $\\frac{4}{15}\\pi$ .\n\n【解】方法一 由对称性，得 $\\iiint_{\\Omega} z^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z = \\iiint_{\\Omega} x^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z = \\iiint_{\\Omega} y^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z$\n\n于是 $\\iiint_{\\Omega} z^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z = \\frac{1}{3} \\iiint_{\\Omega} (x^2 + y^2 + z^2) \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z$\n\n$$\n= \\frac {1}{3} \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {\\pi} \\mathrm {d} \\varphi \\int_ {0} ^ {1} r ^ {4} \\sin \\varphi \\mathrm {d} r = \\frac {2 \\pi}{1 5} \\int_ {0} ^ {\\pi} \\sin \\varphi \\mathrm {d} \\varphi = \\frac {4 \\pi}{1 5} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin \\varphi \\mathrm {d} \\varphi = \\frac {4 \\pi}{1 5}.\n$$\n\n方法二 $\\Omega = \\{(x,y,z) \\mid (x,y) \\in D_z, -1 \\leqslant z \\leqslant 1\\}$ ，其中 $D_z: x^2 + y^2 \\leqslant 1 - z^2$\n\n则 $\\iiint_{\\Omega} z^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z = \\int_{-1}^{1} z^2 \\, \\mathrm{d}z \\iint_{D_z} \\, \\mathrm{d}x \\, \\mathrm{d}y = \\pi \\int_{-1}^{1} z^2 (1 - z^2) \\, \\mathrm{d}z$\n\n$$\n= 2 \\pi \\int_ {0} ^ {1} \\left(z ^ {2} - z ^ {4}\\right) d z = 2 \\pi \\left(\\frac {1}{3} - \\frac {1}{5}\\right) = \\frac {4 \\pi}{1 5}.\n$$\n\n方法点评：本题考查三重积分的对称性与三重积分的球面坐标法.\n\n三重积分计算过程中需要注意使用对称性，具体对称性质为：\n\n（1）若 $\\Omega$ 关于 $xOy$ 面对称，且位于 $xOy$ 面上方的部分为 $\\Omega_{1}$\n\n若 $f(x,y, - z) = -f(x,y,z)$ ，则 $\\iiint_{\\Omega}f(x,y,z)\\mathrm{d}v = 0;$\n\n若 $f(x,y, - z) = f(x,y,z)$ ，则 $\\iiint_{\\Omega}f(x,y,z)\\mathrm{d}v = 2\\iiint_{\\Omega_1}f(x,y,z)\\mathrm{d}v.$\n\n关于其他几个平面对称有同样的结论.\n\n(2) 若 $\\Omega$ 关于三个坐标面都对称, 则有 $\\iiint_{\\Omega} x^2 \\mathrm{d}v = \\iiint_{\\Omega} y^2 \\mathrm{d}v = \\iiint_{\\Omega} z^2 \\mathrm{d}v.$",
    "steps": [
     "由对称性，得 $\\iiint_{\\Omega} z^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z = \\iiint_{\\Omega} x^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z = \\iiint_{\\Omega} y^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z$",
     "于是 $\\iiint_{\\Omega} z^2 \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z = \\frac{1}{3} \\iiint_{\\Omega} (x^2 + y^2 + z^2) \\, \\mathrm{d}x \\, \\mathrm{d}y \\, \\mathrm{d}z$\n$$\n= \\frac {1}{3} \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {\\pi} \\mathrm {d} \\varphi \\int_ {0} ^ {1} r ^ {4} \\sin \\varphi \\mathrm {d} r = \\frac {2 \\pi}{1 5} \\int_ {0} ^ {\\pi} \\sin \\varphi \\mathrm {d} \\varphi = \\frac {4 \\pi}{1 5} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin \\varphi \\mathrm {d} \\varphi = \\frac {4 \\pi}{1 5}.\n$$",
     "故应填 $\\dfrac{4\\pi}{15}$。"
    ],
    "keyPoints": [
     "轮换对称性",
     "球坐标"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "特征值与特征向量·秩一矩阵",
    "type": "blank",
    "question": "若3维列向量 $\\alpha ,\\beta$ 满足 $\\pmb{\\alpha}^{\\mathrm{T}}\\pmb {\\beta} = 2$ ，其中 $\\pmb{\\alpha}^{\\mathrm{T}}$ 为 $\\pmb{\\alpha}$ 的转置，则矩阵 $\\beta \\alpha^{\\mathrm{T}}$ 的非零特征值为",
    "correctAnswer": "2",
    "explanation": "【答案】2.\n\n【解】 令 $A = \\pmb{\\beta}\\pmb{\\alpha}^{\\mathrm{T}}$ ，则 $A^2 = \\pmb {\\beta}\\pmb{\\alpha}^{\\mathrm{T}}\\cdot \\pmb {\\beta}\\pmb{\\alpha}^{\\mathrm{T}} = 2\\pmb {\\beta}\\pmb{\\alpha}^{\\mathrm{T}} = 2\\pmb{A}$\n\n令 $AX = \\lambda X(X\\neq 0)$ ，由 $A^2 = 2A$ ，得 $\\lambda^2 X = 2\\lambda X$ 或 $(\\lambda^2 -2\\lambda)\\pmb {X} = \\mathbf{0}$\n\n因为 $X \\neq 0$ ，所以 $\\lambda^2 - 2\\lambda = 0$ ，故 $\\pmb{\\beta} \\pmb{\\alpha}^{\\mathrm{T}}$ 的非零特征值为2.\n\n方法点评：设 $\\pmb{\\alpha} = \\begin{bmatrix} a_1 \\\\ a_2 \\\\ \\vdots \\\\ a_n \\end{bmatrix}$ ， $\\pmb{\\beta} = \\begin{bmatrix} b_1 \\\\ b_2 \\\\ \\vdots \\\\ b_n \\end{bmatrix}$ ，且 $(\\pmb{\\alpha}, \\pmb{\\beta}) = k (\\neq 0)$ 。\n\n若 $\\mathbf{A} = \\pmb{\\alpha}\\pmb{\\beta}^{\\mathrm{T}} = \\begin{bmatrix} a_{1}b_{1} & a_{1}b_{2} & \\dots & a_{1}b_{n}\\\\ a_{2}b_{1} & a_{2}b_{2} & \\dots & a_{2}b_{n}\\\\ \\vdots & \\vdots & & \\vdots \\\\ a_{n}b_{1} & a_{n}b_{2} & \\dots & a_{n}b_{n} \\end{bmatrix}$ ，设 $\\mathbf{A}$ 的特征值为 $\\lambda_1,\\lambda_2,\\dots ,\\lambda_n$ ，则有：\n\n(1) $\\mathbf{A}$ 的特征值只能是0与 $k$\n（2）因为 $\\lambda_1 + \\lambda_2 + \\dots +\\lambda_n = \\operatorname {tr}\\mathbf{A} = (\\pmb {\\alpha},\\pmb {\\beta}) = k$ ，所以 $\\lambda_{1} = \\lambda_{2} = \\dots = \\lambda_{n - 1} = 0,\\lambda_{n} = k.$",
    "steps": [
     "令 $A = \\pmb{\\beta}\\pmb{\\alpha}^{\\mathrm{T}}$ ，则 $A^2 = \\pmb {\\beta}\\pmb{\\alpha}^{\\mathrm{T}}\\cdot \\pmb {\\beta}\\pmb{\\alpha}^{\\mathrm{T}} = 2\\pmb {\\beta}\\pmb{\\alpha}^{\\mathrm{T}} = 2\\pmb{A}$",
     "令 $AX = \\lambda X(X\\neq 0)$ ，由 $A^2 = 2A$ ，得 $\\lambda^2 X = 2\\lambda X$ 或 $(\\lambda^2 -2\\lambda)\\pmb {X} = \\mathbf{0}$",
     "因为 $X \\neq 0$ ，所以 $\\lambda^2 - 2\\lambda = 0$ ，故 $\\pmb{\\beta} \\pmb{\\alpha}^{\\mathrm{T}}$ 的非零特征值为2.",
     "故应填 2。"
    ],
    "keyPoints": [
     "秩一矩阵特征值",
     "迹"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2009-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计·无偏估计",
    "type": "blank",
    "question": "设 $X_{1}, X_{2}, \\dots, X_{m}$ 为来自二项分布总体 $B(n, p)$ 的简单随机样本， $\\overline{X}$ 和 $S^{2}$ 分别为样本均值和样本方差，若 $\\overline{X} + kS^{2}$ 为 $np^{2}$ 的无偏估计量，则 $k =$",
    "correctAnswer": "$-1$",
    "explanation": "【答案】 -1.\n\n【解】因为 $X_{i}\\sim B(n,p)(i = 1,2,\\dots ,m)$ ，所以\n\n$$\nE (\\bar {X}) = E \\left(X _ {1}\\right) = n p, \\quad E \\left(S ^ {2}\\right) = D \\left(X _ {1}\\right) = n p (1 - p),\n$$\n\n于是 $E(\\overline{X} + kS^2) = np + knp(1 - p)$ .\n\n因为 $\\overline{X} + kS^2$ 为 $np^2$ 的无偏估计量，所以 $np + knp(1 - p) = np^2$ ，故 $k = -1$ .",
    "steps": [
     "因为 $X_{i}\\sim B(n,p)(i = 1,2,\\dots ,m)$ ，所以\n$$\nE (\\bar {X}) = E \\left(X _ {1}\\right) = n p, \\quad E \\left(S ^ {2}\\right) = D \\left(X _ {1}\\right) = n p (1 - p),\n$$",
     "于是 $E(\\overline{X} + kS^2) = np + knp(1 - p)$ .",
     "因为 $\\overline{X} + kS^2$ 为 $np^2$ 的无偏估计量，所以 $np + knp(1 - p) = np^2$ ，故 $k = -1$ .",
     "故应填 $-1$。"
    ],
    "keyPoints": [
     "$E(\\overline X)=EX$",
     "$E(S^2)=DX$",
     "二项分布期望方差"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2009-15",
    "paperQuestionNumber": 15,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·无条件极值",
    "type": "analysis",
    "question": "求二元函数 $f(x, y) = x^{2}(2 + y^{2}) + y \\ln y$ 的极值.",
    "correctAnswer": "极小值 $f\\left(0,\\dfrac{1}{\\mathrm e}\\right)=-\\dfrac{1}{\\mathrm e}$，无极大值",
    "explanation": "【解】 $f_{x}^{\\prime}(x,y) = 2x(2 + y^{2})$ ， $f_{y}^{\\prime}(x,y) = 2x^{2}y + \\ln y + 1.$\n\n令 $\\left\\{ \\begin{array}{l} f_{x}^{\\prime}(x, y) = 2x(2 + y^{2}) = 0, \\\\ f_{y}^{\\prime}(x, y) = 2x^{2}y + \\ln y + 1 = 0, \\end{array} \\right.$ 解得唯一驻点 $\\left(0, \\frac{1}{\\mathrm{e}}\\right)$ .\n\n因为 $A = f_{xx}^{\\prime \\prime}\\left(0,\\frac{1}{\\mathrm{e}}\\right) = 2(2 + y^{2})\\Bigg|_{(0,\\frac{1}{e})} = 2\\left(2 + \\frac{1}{\\mathrm{e}^{2}}\\right),$\n\n$$\nB = f _ {x y} ^ {\\prime \\prime} \\left(0, \\frac {1}{\\mathrm {e}}\\right) = 4 x y \\Big | _ {(0, \\frac {1}{\\mathrm {e}})} = 0, \\quad C = f _ {y y} ^ {\\prime \\prime} \\left(0, \\frac {1}{\\mathrm {e}}\\right) = \\left(2 x ^ {2} + \\frac {1}{y}\\right) \\Big | _ {(0, \\frac {1}{\\mathrm {e}})} = \\mathrm {e},\n$$\n\n所以 $B^{2} - AC = -2\\mathrm{e}\\left(2 + \\frac{1}{\\mathrm{e}^{2}}\\right) < 0$ ，又 $A > 0$ ，于是 $\\left(0, \\frac{1}{\\mathrm{e}}\\right)$ 是 $f(x, y)$ 的极小值点，极小值为 $f\\left(0, \\frac{1}{\\mathrm{e}}\\right) = -\\frac{1}{\\mathrm{e}}$ .\n\n方法点评：本题需要熟练掌握二元函数无条件极值步骤：\n\n（1）确定二元函数 $f(x,y)$ 的定义域 $D$ （开区域）；\n（2）由 $\\left\\{ \\begin{array}{l} \\frac{\\partial f}{\\partial x} = 0, \\\\ \\frac{\\partial f}{\\partial y} = 0, \\end{array} \\right.$ 求出函数 $f(x,y)$ 的驻点；\n(3) 若 $(x_0, y_0)$ 为一个驻点，求出 $A = f_{xx}^{\\prime \\prime}(x_0, y_0), B = f_{xy}^{\\prime \\prime}(x_0, y_0), C = f_{yy}^{\\prime \\prime}(x_0, y_0)$ ，\n\n当 $AC - B^2 > 0$ 时， $(x_0, y_0)$ 为 $f(x, y)$ 的极值点，其中当 $A > 0$ 时， $(x_0, y_0)$ 为极小值点；当 $A < 0$ 时， $(x_0, y_0)$ 为极大值点.\n\n当 $AC - B^2 < 0$ 时， $(x_0,y_0)$ 不是极值点.",
    "steps": [
     "$f_{x}^{\\prime}(x,y) = 2x(2 + y^{2})$ ， $f_{y}^{\\prime}(x,y) = 2x^{2}y + \\ln y + 1.$",
     "令 $\\left\\{ \\begin{array}{l} f_{x}^{\\prime}(x, y) = 2x(2 + y^{2}) = 0, \\\\ f_{y}^{\\prime}(x, y) = 2x^{2}y + \\ln y + 1 = 0, \\end{array} \\right.$ 解得唯一驻点 $\\left(0, \\frac{1}{\\mathrm{e}}\\right)$ .",
     "因为 $A = f_{xx}^{\\prime \\prime}\\left(0,\\frac{1}{\\mathrm{e}}\\right) = 2(2 + y^{2})\\Bigg|_{(0,\\frac{1}{e})} = 2\\left(2 + \\frac{1}{\\mathrm{e}^{2}}\\right),$\n$$\nB = f _ {x y} ^ {\\prime \\prime} \\left(0, \\frac {1}{\\mathrm {e}}\\right) = 4 x y \\Big | _ {(0, \\frac {1}{\\mathrm {e}})} = 0, \\quad C = f _ {y y} ^ {\\prime \\prime} \\left(0, \\frac {1}{\\mathrm {e}}\\right) = \\left(2 x ^ {2} + \\frac {1}{y}\\right) \\Big | _ {(0, \\frac {1}{\\mathrm {e}})} = \\mathrm {e},\n$$",
     "所以 $B^{2} - AC = -2\\mathrm{e}\\left(2 + \\frac{1}{\\mathrm{e}^{2}}\\right) < 0$ ，又 $A > 0$ ，于是 $\\left(0, \\frac{1}{\\mathrm{e}}\\right)$ 是 $f(x, y)$ 的极小值点，极小值为 $f\\left(0, \\frac{1}{\\mathrm{e}}\\right) = -\\frac{1}{\\mathrm{e}}$ ."
    ],
    "keyPoints": [
     "驻点",
     "$AC-B^2$ 判别法"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-16",
    "paperQuestionNumber": 16,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·数项级数求和",
    "type": "analysis",
    "question": "设 $a_{n}$ 为曲线 $y = x^{n}$ 与 $y = x^{n + 1}(n = 1,2,\\dots)$ 所围成区域的面积，记 $S_{1} = \\sum_{n = 1}^{\\infty}a_{n},S_{2} = \\sum_{n = 1}^{\\infty}a_{2n - 1}$ 求 $S_{1}$ 与 $S_{2}$ 的值.",
    "correctAnswer": "$S_1=\\dfrac12$，$S_2=1-\\ln2$",
    "explanation": "【解】由 $\\left\\{ \\begin{array}{l} y = x^n, \\\\ y = x^{n+1} \\end{array} \\right.$ 得曲线 $y = x^n$ 与 $y = x^{n+1}$ 的交点为 $(0,0)$ 与 $(1,1)$ ,\n\n由题意得 $a_{n} = \\int_{0}^{1}(x^{n} - x^{n + 1})\\mathrm{d}x = \\frac{1}{n + 1} -\\frac{1}{n + 2}.$\n\n$$\nS _ {1} = \\sum_ {n = 1} ^ {\\infty} a _ {n} = \\sum_ {n = 1} ^ {\\infty} \\left(\\frac {1}{n + 1} - \\frac {1}{n + 2}\\right),\n$$\n\n其部分和为 $S_{n}^{(1)} = \\left(\\frac{1}{2} -\\frac{1}{3}\\right) + \\left(\\frac{1}{3} -\\frac{1}{4}\\right) + \\dots +\\left(\\frac{1}{n + 1} -\\frac{1}{n + 2}\\right) = \\frac{1}{2} -\\frac{1}{n + 2},$\n\n由 $\\lim_{n\\to \\infty}S_n^{(1)} = \\frac{1}{2}$ 得 $S_{1} = \\frac{1}{2}$\n\n$$\nS _ {2} = \\sum_ {n = 1} ^ {\\infty} a _ {2 n - 1} = \\sum_ {n = 1} ^ {\\infty} \\left(\\frac {1}{2 n} - \\frac {1}{2 n + 1}\\right) = 1 + \\sum_ {n = 1} ^ {\\infty} \\frac {(- 1) ^ {n}}{n},\n$$\n\n令 $S(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n} x^n$ ，则\n\n$$\nS (x) = \\sum_ {n = 1} ^ {\\infty} \\frac {(- x) ^ {n}}{n} = - \\ln [ 1 - (- x) ] = - \\ln (1 + x) (- 1 <   x \\leqslant 1),\n$$\n\n故 $S_{2} = 1 + S(1) = 1 - \\ln 2$\n\n方法点评：本题需要熟练掌握微分与积分的几何应用及应用幂级数的和求常数项级数的和的方法.",
    "steps": [
     "由 $\\left\\{ \\begin{array}{l} y = x^n, \\\\ y = x^{n+1} \\end{array} \\right.$ 得曲线 $y = x^n$ 与 $y = x^{n+1}$ 的交点为 $(0,0)$ 与 $(1,1)$ ,",
     "由题意得 $a_{n} = \\int_{0}^{1}(x^{n} - x^{n + 1})\\mathrm{d}x = \\frac{1}{n + 1} -\\frac{1}{n + 2}.$\n$$\nS _ {1} = \\sum_ {n = 1} ^ {\\infty} a _ {n} = \\sum_ {n = 1} ^ {\\infty} \\left(\\frac {1}{n + 1} - \\frac {1}{n + 2}\\right),\n$$",
     "其部分和为 $S_{n}^{(1)} = \\left(\\frac{1}{2} -\\frac{1}{3}\\right) + \\left(\\frac{1}{3} -\\frac{1}{4}\\right) + \\dots +\\left(\\frac{1}{n + 1} -\\frac{1}{n + 2}\\right) = \\frac{1}{2} -\\frac{1}{n + 2},$",
     "由 $\\lim_{n\\to \\infty}S_n^{(1)} = \\frac{1}{2}$ 得 $S_{1} = \\frac{1}{2}$\n$$\nS _ {2} = \\sum_ {n = 1} ^ {\\infty} a _ {2 n - 1} = \\sum_ {n = 1} ^ {\\infty} \\left(\\frac {1}{2 n} - \\frac {1}{2 n + 1}\\right) = 1 + \\sum_ {n = 1} ^ {\\infty} \\frac {(- 1) ^ {n}}{n},\n$$",
     "令 $S(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n} x^n$ ，则\n$$\nS (x) = \\sum_ {n = 1} ^ {\\infty} \\frac {(- x) ^ {n}}{n} = - \\ln [ 1 - (- x) ] = - \\ln (1 + x) (- 1 <   x \\leqslant 1),\n$$",
     "故 $S_{2} = 1 + S(1) = 1 - \\ln 2$"
    ],
    "keyPoints": [
     "定积分求面积",
     "裂项求和",
     "$\\ln(1+x)$ 展开"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-17",
    "paperQuestionNumber": 17,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "空间解析几何·旋转曲面与体积",
    "type": "analysis",
    "question": "椭球面 $S_{1}$ 是椭圆 $\\frac{x^2}{4} +\\frac{y^2}{3} = 1$ 绕 $x$ 轴旋转而成，圆锥面 $S_{2}$ 是由过点(4,0)且与椭圆 $\\frac{x^2}{4} +\\frac{y^2}{3} = 1$ 相切的直线绕 $x$ 轴旋转而成.\n\n(I) 求 $S_{1}$ 及 $S_{2}$ 的方程；\n（Ⅱ）求 $S_{1}$ 与 $S_{2}$ 之间的立体的体积",
    "correctAnswer": "（Ⅰ）$S_1:\\dfrac{x^2}{4}+\\dfrac{y^2+z^2}{3}=1$，$S_2:(x-4)^2=4(y^2+z^2)$；（Ⅱ）体积 $V=\\pi$",
    "explanation": "【解】（I）方法一 椭球面 $S_{1}$ 的方程为 $\\frac{x^2}{4} +\\frac{y^2 + z^2}{3} = 1.$\n\n设切点为 $(x_0, y_0)$ ，则 $\\frac{x^2}{4} + \\frac{y^2}{3} = 1$ 在 $(x_0, y_0)$ 处的切线方程为 $\\frac{x_0x}{4} + \\frac{y_0y}{3} = 1$ .\n\n将 $x = 4, y = 0$ 代入切线方程得 $x_0 = 1$ ，从而 $y_0 = \\pm \\frac{\\sqrt{3}}{2}\\sqrt{4 - x_0^2} = \\pm \\frac{3}{2}$ .\n\n所以切线方程为 $\\frac{x}{4} \\pm \\frac{y}{2} = 1$ ，从而圆锥面 $S_{2}$ 的方程为 $\\left(\\frac{x}{4} - 1\\right)^{2} = \\frac{y^{2} + z^{2}}{4}$ ，即\n\n$$\n(x - 4) ^ {2} - 4 y ^ {2} - 4 z ^ {2} = 0.\n$$\n\n方法二 椭球面 $S_{1}$ 的方程为 $S_{1}:\\frac{x^{2}}{4} +\\frac{y^{2}}{3} +\\frac{z^{2}}{3} = 1.$\n\n从点（4，0）作椭圆 $\\frac{x^2}{4} +\\frac{y^2}{3} = 1$ 的切线，并设切点为 $(a,b)$\n\n$\\frac{x^2}{4} + \\frac{y^2}{3} = 1$ 两边对 $x$ 求导得 $\\frac{x}{2} + \\frac{2y}{3} \\cdot \\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ ，解得 $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = -\\frac{3x}{4y}$\n\n切线的斜率为 $k = -\\frac{3a}{4b}$ 又 $k = \\frac{b - 0}{a - 4}$\n\n由 $\\left\\{ \\begin{array}{l} \\frac{a^2}{4} + \\frac{b^2}{3} = 1, \\\\ -\\frac{3a}{4b} = \\frac{b - 0}{a - 4} \\end{array} \\right.$ 得 $a = 1, b = \\pm \\frac{3}{2}$ , 从而 $k = \\pm \\frac{1}{2}$ , 切线方程为 $y = \\pm \\frac{1}{2}(x - 4)$ ,\n\n圆锥面 $S_{2}$ 的方程为 $S_{2}:y^{2} + z^{2} = \\frac{1}{4} (x - 4)^{2}$ ，或 $(x - 4)^{2} = 4y^{2} + 4z^{2}$\n\n（Ⅱ）方法一 $S_{1}$ 与 $S_{2}$ 之间的体积等于一个底面半径为 $\\frac{3}{2}$ ，高为3的锥体体积 $\\frac{9}{4}\\pi$ 与部分椭球体体积 $V$ 之差，其中 $V = \\frac{3\\pi}{4}\\int_{1}^{2}(4 - x^2)\\mathrm{d}x = \\frac{5}{4}\\pi$ ，故所求体积为 $\\frac{9}{4}\\pi -\\frac{5}{4}\\pi = \\pi$\n\n方法二 所求的体积为 $V = V_{1} - V_{2}$\n\n其中 $V_{1} = \\pi \\int_{1}^{4}\\frac{1}{4} (x - 4)^{2}\\mathrm{d}x = \\frac{\\pi}{12} (x - 4)^{3}\\Bigg|_{1}^{4} = \\frac{9\\pi}{4},$\n\n$$\nV _ {2} = \\pi \\int_ {1} ^ {2} 3 \\left(1 - \\frac {x ^ {2}}{4}\\right) d x = \\frac {3 \\pi}{4} \\int_ {1} ^ {2} (4 - x ^ {2}) d x = \\frac {5 \\pi}{4},\n$$\n\n故 $V = \\frac{9\\pi}{4} -\\frac{5\\pi}{4} = \\pi .$\n\n方法点评：本题需要熟练掌握空间解析几何的方法及定积分的几何应用.",
    "steps": [
     "（I）椭球面 $S_{1}$ 的方程为 $\\frac{x^2}{4} +\\frac{y^2 + z^2}{3} = 1.$",
     "设切点为 $(x_0, y_0)$ ，则 $\\frac{x^2}{4} + \\frac{y^2}{3} = 1$ 在 $(x_0, y_0)$ 处的切线方程为 $\\frac{x_0x}{4} + \\frac{y_0y}{3} = 1$ .",
     "将 $x = 4, y = 0$ 代入切线方程得 $x_0 = 1$ ，从而 $y_0 = \\pm \\frac{\\sqrt{3}}{2}\\sqrt{4 - x_0^2} = \\pm \\frac{3}{2}$ .",
     "所以切线方程为 $\\frac{x}{4} \\pm \\frac{y}{2} = 1$ ，从而圆锥面 $S_{2}$ 的方程为 $\\left(\\frac{x}{4} - 1\\right)^{2} = \\frac{y^{2} + z^{2}}{4}$ ，即\n$$\n(x - 4) ^ {2} - 4 y ^ {2} - 4 z ^ {2} = 0.\n$$",
     "（Ⅱ）方法一 $S_{1}$ 与 $S_{2}$ 之间的体积等于一个底面半径为 $\\frac{3}{2}$ ，高为3的锥体体积 $\\frac{9}{4}\\pi$ 与部分椭球体体积 $V$ 之差，其中 $V = \\frac{3\\pi}{4}\\int_{1}^{2}(4 - x^2)\\mathrm{d}x = \\frac{5}{4}\\pi$ ，故所求体积为 $\\frac{9}{4}\\pi -\\frac{5}{4}\\pi = \\pi$"
    ],
    "keyPoints": [
     "旋转曲面方程",
     "椭圆切线",
     "旋转体体积"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-18",
    "paperQuestionNumber": 18,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·拉格朗日中值定理",
    "type": "analysis",
    "question": "(I) 证明拉格朗日中值定理: 若函数 $f(x)$ 在 $[a, b]$ 上连续, 在 $(a, b)$ 内可导, 则存在 $\\xi \\in (a, b)$ , 使得 $f(b) - f(a) = f'(\\xi)(b - a)$ .\n(II) 证明: 若函数 $f(x)$ 在 $x = 0$ 处连续, 在 $(0, \\delta)$ ( $\\delta > 0$ ) 内可导, 且 $\\lim_{x \\to 0^{+}} f'(x) = A$ , 则 $f'_+(0)$ 存在, 且 $f'_+(0) = A$ .",
    "correctAnswer": "证明见解析",
    "explanation": "【证明】（I）令 $\\varphi (x) = f(x) - f(a) - \\frac{f(b) - f(a)}{b - a} (x - a)$ ，显然 $\\varphi (x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导.\n\n又 $\\varphi(a) = \\varphi(b) = 0$ ，所以由罗尔定理，存在 $\\xi \\in (a, b)$ ，使得 $\\varphi'(\\xi) = 0$\n\n而 $\\varphi^{\\prime}(x) = f^{\\prime}(x) - \\frac{f(b) - f(a)}{b - a}$ ，所以 $f^{\\prime}(\\xi) - \\frac{f(b) - f(a)}{b - a} = 0$ ，即\n\n$$\nf (b) - f (a) = f ^ {\\prime} (\\xi) (b - a).\n$$\n\n（Ⅱ）取 $x\\in (0,\\delta)$ ，因为 $f(x)$ 在 $[0,\\delta ]$ 上连续，在 $(0,\\delta)$ 内可导，所以由拉格朗日中值定理，存在 $\\xi \\in (0,x)$ ，使得 $f(x) - f(0) = f^{\\prime}(\\xi)x$ ，即 $\\frac{f(x) - f(0)}{x} = f^{\\prime}(\\xi)$ ，两边取极限得\n\n$$\n\\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {f (x) - f (0)}{x} = \\lim  _ {x \\rightarrow 0 ^ {+}} f ^ {\\prime} (\\xi).\n$$\n\n因为 $\\lim_{x\\to 0^{+}}f^{\\prime}(x) = A$ ，所以 $\\lim_{x\\to 0^{+}}f^{\\prime}(\\xi) = \\lim_{\\xi \\to 0^{+}}f^{\\prime}(\\xi) = A.$\n\n于是 $\\lim_{x\\to 0^{+}}\\frac{f(x) - f(0)}{x} = \\lim_{x\\to 0^{+}}f^{\\prime}(\\xi) = A$ ，即 $f_{+}^{\\prime}(0) = A$",
    "steps": [
     "（I）令 $\\varphi (x) = f(x) - f(a) - \\frac{f(b) - f(a)}{b - a} (x - a)$ ，显然 $\\varphi (x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导.",
     "又 $\\varphi(a) = \\varphi(b) = 0$ ，所以由罗尔定理，存在 $\\xi \\in (a, b)$ ，使得 $\\varphi'(\\xi) = 0$",
     "而 $\\varphi^{\\prime}(x) = f^{\\prime}(x) - \\frac{f(b) - f(a)}{b - a}$ ，所以 $f^{\\prime}(\\xi) - \\frac{f(b) - f(a)}{b - a} = 0$ ，即\n$$\nf (b) - f (a) = f ^ {\\prime} (\\xi) (b - a).\n$$",
     "（Ⅱ）取 $x\\in (0,\\delta)$ ，因为 $f(x)$ 在 $[0,\\delta ]$ 上连续，在 $(0,\\delta)$ 内可导，所以由拉格朗日中值定理，存在 $\\xi \\in (0,x)$ ，使得 $f(x) - f(0) = f^{\\prime}(\\xi)x$ ，即 $\\frac{f(x) - f(0)}{x} = f^{\\prime}(\\xi)$ ，两边取极限得\n$$\n\\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {f (x) - f (0)}{x} = \\lim  _ {x \\rightarrow 0 ^ {+}} f ^ {\\prime} (\\xi).\n$$",
     "因为 $\\lim_{x\\to 0^{+}}f^{\\prime}(x) = A$ ，所以 $\\lim_{x\\to 0^{+}}f^{\\prime}(\\xi) = \\lim_{\\xi \\to 0^{+}}f^{\\prime}(\\xi) = A.$",
     "于是 $\\lim_{x\\to 0^{+}}\\frac{f(x) - f(0)}{x} = \\lim_{x\\to 0^{+}}f^{\\prime}(\\xi) = A$ ，即 $f_{+}^{\\prime}(0) = A$"
    ],
    "keyPoints": [
     "构造辅助函数",
     "罗尔定理",
     "单侧导数定义"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-19",
    "paperQuestionNumber": 19,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·高斯公式（挖去奇点）",
    "type": "analysis",
    "question": "计算曲面积分 $I = \\iint_{\\Sigma} \\frac{x \\, \\mathrm{d}y \\, \\mathrm{d}z + y \\, \\mathrm{d}z \\, \\mathrm{d}x + z \\, \\mathrm{d}x \\, \\mathrm{d}y}{(x^2 + y^2 + z^2)^{\\frac{3}{2}}}$ , 其中 $\\Sigma$ 是曲面 $2x^2 + 2y^2 + z^2 = 4$ 的外侧.",
    "correctAnswer": "$I=4\\pi$",
    "explanation": "【解】 $P = \\frac{x}{\\left(x^{2} + y^{2} + z^{2}\\right)^{\\frac{3}{2}}},\\quad Q = \\frac{y}{\\left(x^{2} + y^{2} + z^{2}\\right)^{\\frac{3}{2}}},\\quad R = \\frac{z}{\\left(x^{2} + y^{2} + z^{2}\\right)^{\\frac{3}{2}}},$\n\n$$\n\\frac {\\partial P}{\\partial x} = \\frac {(x ^ {2} + y ^ {2} + z ^ {2}) ^ {\\frac {3}{2}} - x \\cdot \\frac {3}{2} (x ^ {2} + y ^ {2} + z ^ {2}) ^ {\\frac {1}{2}} \\cdot 2 x}{(x ^ {2} + y ^ {2} + z ^ {2}) ^ {3}} = \\frac {y ^ {2} + z ^ {2} - 2 x ^ {2}}{(x ^ {2} + y ^ {2} + z ^ {2}) ^ {\\frac {5}{2}}},\n$$\n\n$$\n\\frac {\\partial Q}{\\partial y} = \\frac {x ^ {2} + z ^ {2} - 2 y ^ {2}}{\\left(x ^ {2} + y ^ {2} + z ^ {2}\\right) ^ {\\frac {5}{2}}}, \\quad \\frac {\\partial R}{\\partial z} = \\frac {x ^ {2} + y ^ {2} - 2 z ^ {2}}{\\left(x ^ {2} + y ^ {2} + z ^ {2}\\right) ^ {\\frac {5}{2}}}.\n$$\n\n令 $\\Sigma_0: x^2 + y^2 + z^2 = 1$ ，取外侧，且设 $\\Sigma$ 与 $\\Sigma_0^-$ 围成的区域为 $\\Omega$ ，\n\n由高斯公式得\n\n$$\n\\iint_ {\\Sigma + \\Sigma_ {0} ^ {-}} \\frac {x d y d z + y d z d x + z d x d y}{(x ^ {2} + y ^ {2} + z ^ {2}) ^ {\\frac {3}{2}}} = \\iiint_ {\\Omega} \\left(\\frac {\\partial P}{\\partial x} + \\frac {\\partial Q}{\\partial y} + \\frac {\\partial R}{\\partial z}\\right) d v = 0,\n$$\n\n故 $\\iint_{\\Sigma} \\frac{x \\, \\mathrm{d}y \\, \\mathrm{d}z + y \\, \\mathrm{d}z \\, \\mathrm{d}x + z \\, \\mathrm{d}x \\, \\mathrm{d}y}{(x^2 + y^2 + z^2)^{\\frac{3}{2}}} = \\iint_{\\Sigma_0} \\frac{x \\, \\mathrm{d}y \\, \\mathrm{d}z + y \\, \\mathrm{d}z \\, \\mathrm{d}x + z \\, \\mathrm{d}x \\, \\mathrm{d}y}{(x^2 + y^2 + z^2)^{\\frac{3}{2}}}$\n\n$$\n\\begin{array}{l} = \\iint_ {\\Sigma_ {0}} x \\mathrm {d} y \\mathrm {d} z + y \\mathrm {d} z \\mathrm {d} x + z \\mathrm {d} x \\mathrm {d} y \\\\ = 3 \\iiint_ {x ^ {2} + y ^ {2} + z ^ {2} \\leqslant 1} \\mathrm {d} v = 4 \\pi . \\\\ \\end{array}\n$$\n\n方法点评：计算对坐标的曲面积分时，先可以考虑有无项可以代替。若 $P, Q, R$ 连续可偏导，则可以考虑使用高斯公式，若曲面不封闭可以补充曲面。",
    "steps": [
     "$P = \\frac{x}{\\left(x^{2} + y^{2} + z^{2}\\right)^{\\frac{3}{2}}},\\quad Q = \\frac{y}{\\left(x^{2} + y^{2} + z^{2}\\right)^{\\frac{3}{2}}},\\quad R = \\frac{z}{\\left(x^{2} + y^{2} + z^{2}\\right)^{\\frac{3}{2}}},$\n$$\n\\frac {\\partial P}{\\partial x} = \\frac {(x ^ {2} + y ^ {2} + z ^ {2}) ^ {\\frac {3}{2}} - x \\cdot \\frac {3}{2} (x ^ {2} + y ^ {2} + z ^ {2}) ^ {\\frac {1}{2}} \\cdot 2 x}{(x ^ {2} + y ^ {2} + z ^ {2}) ^ {3}} = \\frac {y ^ {2} + z ^ {2} - 2 x ^ {2}}{(x ^ {2} + y ^ {2} + z ^ {2}) ^ {\\frac {5}{2}}},\n$$\n$$\n\\frac {\\partial Q}{\\partial y} = \\frac {x ^ {2} + z ^ {2} - 2 y ^ {2}}{\\left(x ^ {2} + y ^ {2} + z ^ {2}\\right) ^ {\\frac {5}{2}}}, \\quad \\frac {\\partial R}{\\partial z} = \\frac {x ^ {2} + y ^ {2} - 2 z ^ {2}}{\\left(x ^ {2} + y ^ {2} + z ^ {2}\\right) ^ {\\frac {5}{2}}}.\n$$",
     "令 $\\Sigma_0: x^2 + y^2 + z^2 = 1$ ，取外侧，且设 $\\Sigma$ 与 $\\Sigma_0^-$ 围成的区域为 $\\Omega$ ，\n由高斯公式得\n$$\n\\iint_ {\\Sigma + \\Sigma_ {0} ^ {-}} \\frac {x d y d z + y d z d x + z d x d y}{(x ^ {2} + y ^ {2} + z ^ {2}) ^ {\\frac {3}{2}}} = \\iiint_ {\\Omega} \\left(\\frac {\\partial P}{\\partial x} + \\frac {\\partial Q}{\\partial y} + \\frac {\\partial R}{\\partial z}\\right) d v = 0,\n$$",
     "故 $\\iint_{\\Sigma} \\frac{x \\, \\mathrm{d}y \\, \\mathrm{d}z + y \\, \\mathrm{d}z \\, \\mathrm{d}x + z \\, \\mathrm{d}x \\, \\mathrm{d}y}{(x^2 + y^2 + z^2)^{\\frac{3}{2}}} = \\iint_{\\Sigma_0} \\frac{x \\, \\mathrm{d}y \\, \\mathrm{d}z + y \\, \\mathrm{d}z \\, \\mathrm{d}x + z \\, \\mathrm{d}x \\, \\mathrm{d}y}{(x^2 + y^2 + z^2)^{\\frac{3}{2}}}$\n$$\n\\begin{array}{l} = \\iint_ {\\Sigma_ {0}} x \\mathrm {d} y \\mathrm {d} z + y \\mathrm {d} z \\mathrm {d} x + z \\mathrm {d} x \\mathrm {d} y \\\\ = 3 \\iiint_ {x ^ {2} + y ^ {2} + z ^ {2} \\leqslant 1} \\mathrm {d} v = 4 \\pi . \\\\ \\end{array}\n$$"
    ],
    "keyPoints": [
     "高斯公式",
     "奇点处理：取小球面",
     "$\\mathrm{div}=0$"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2009-20",
    "paperQuestionNumber": 20,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组·非齐次方程组与线性无关",
    "type": "analysis",
    "question": "设 $A = \\left( \\begin{array}{rrr}1 & -1 & -1\\\\ -1 & 1 & 1\\\\ 0 & -4 & -2 \\end{array} \\right),\\pmb{\\xi}_1 = \\left( \\begin{array}{r} - 1\\\\ 1\\\\ -2 \\end{array} \\right).$\n\n(I) 求满足 $A \\pmb{\\xi}_{2} = \\pmb{\\xi}_{1}, A^{2} \\pmb{\\xi}_{3} = \\pmb{\\xi}_{1}$ 的所有向量 $\\pmb{\\xi}_{2}, \\pmb{\\xi}_{3}$ ;\n（Ⅱ）对（I）中的任意向量 $\\pmb{\\xi}_2,\\pmb{\\xi}_3$ ，证明 $\\pmb{\\xi}_1,\\pmb{\\xi}_2,\\pmb{\\xi}_3$ 线性无关",
    "correctAnswer": "（Ⅰ）$\\xi_2=k_1\\left(\\frac12,-\\frac12,1\\right)^{\\mathrm T}+\\left(-\\frac12,\\frac12,0\\right)^{\\mathrm T}$；$\\xi_3=k_2(-1,1,0)^{\\mathrm T}+k_3(0,0,1)^{\\mathrm T}+\\left(-\\frac12,0,0\\right)^{\\mathrm T}$（$k_1,k_2,k_3$ 任意）；（Ⅱ）证明见解析",
    "explanation": "【解】\n(I) 由 $(\\mathbf{A} \\mid \\pmb{\\xi}_1) = \\left(\\begin{array}{ccc|c} 1 & -1 & -1 & -1 \\\\ -1 & 1 & 1 & 1 \\\\ 0 & -4 & -2 & -2 \\end{array}\\right) \\rightarrow \\left(\\begin{array}{ccc|c} 1 & -1 & -1 & -1 \\\\ 0 & 1 & \\frac{1}{2} & \\frac{1}{2} \\\\ 0 & 0 & 0 & 0 \\end{array}\\right) \\rightarrow \\left(\\begin{array}{ccc|c} 1 & 0 & -\\frac{1}{2} & -\\frac{1}{2} \\\\ 0 & 1 & \\frac{1}{2} & \\frac{1}{2} \\\\ 0 & 0 & 0 & 0 \\end{array}\\right)$\n\n得 $\\xi_{2} = k_{1}\\left[ \\begin{array}{c} \\frac{1}{2}\\\\ -\\frac{1}{2}\\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{c} - \\frac{1}{2}\\\\ \\frac{1}{2}\\\\ 0 \\end{array} \\right] = \\left[ \\begin{array}{c} \\frac{1}{2} k_{1} - \\frac{1}{2}\\\\ -\\frac{1}{2} k_{1} + \\frac{1}{2}\\\\ k_{1} \\end{array} \\right](k_{1}$ 为任意常数）.\n\n$$\n\\boldsymbol {A} ^ {2} = \\left( \\begin{array}{c c c} 1 & - 1 & - 1 \\\\ - 1 & 1 & 1 \\\\ 0 & - 4 & - 2 \\end{array} \\right) \\left( \\begin{array}{c c c} 1 & - 1 & - 1 \\\\ - 1 & 1 & 1 \\\\ 0 & - 4 & - 2 \\end{array} \\right) = \\left( \\begin{array}{c c c} 2 & 2 & 0 \\\\ - 2 & - 2 & 0 \\\\ 4 & 4 & 0 \\end{array} \\right),\n$$\n\n由 $(A^2\\mid \\pmb {\\xi}_1) = \\left( \\begin{array}{ccc|c}2 & 2 & 0 & -1\\\\ -2 & -2 & 0 & 1\\\\ 4 & 4 & 0 & -2 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{ccc|c}1 & 1 & 0 & -\\frac{1}{2}\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 0 & 0 \\end{array} \\right)$ 得\n\n$\\pmb{\\xi}_{3} = k_{2}\\begin{pmatrix}-1\\\\ 1\\\\ 0\\end{pmatrix} + k_{3}\\begin{pmatrix}0\\\\ 0\\\\ 1\\end{pmatrix} + \\left[ \\begin{array}{c} - \\frac{1}{2}\\\\ 0\\\\ 0 \\end{array} \\right] = \\left[ \\begin{array}{c} - k_{2} - \\frac{1}{2}\\\\ k_{2}\\\\ k_{3} \\end{array} \\right](k_{2},k_{3}$ 为任意常数）.\n\n（Ⅱ）方法一\n\n由 $|\\pmb{\\xi}_1, \\pmb{\\xi}_2, \\pmb{\\xi}_3| = \\left| \\begin{array}{ccc} -1 & \\frac{1}{2}k_1 - \\frac{1}{2} & -k_2 - \\frac{1}{2} \\\\ 1 & -\\frac{1}{2}k_1 + \\frac{1}{2} & k_2 \\\\ -2 & k_1 & k_3 \\end{array} \\right| = \\left| \\begin{array}{ccc} 0 & 0 & -\\frac{1}{2} \\\\ 1 & -\\frac{1}{2}k_1 + \\frac{1}{2} & k_2 \\\\ -2 & k_1 & k_3 \\end{array} \\right|$\n\n$$\n= - \\frac {1}{2} \\neq 0,\n$$\n\n得 $\\xi_{1},\\xi_{2},\\xi_{3}$ 线性无关.\n\n方法二\n\n设\n\n$$\nk _ {1} \\xi_ {1} + k _ {2} \\xi_ {2} + k _ {3} \\xi_ {3} = 0 \\tag {①}\n$$\n\n① 两边左乘 $\\mathbf{A}$ 得 $k_{1} \\mathbf{A} \\pmb{\\xi}_{1} + k_{2} \\mathbf{A} \\pmb{\\xi}_{2} + k_{3} \\mathbf{A} \\pmb{\\xi}_{3} = \\mathbf{0}$ ，由 $\\mathbf{A} \\pmb{\\xi}_{1} = \\mathbf{0}$ 得\n\n$$\nk _ {2} \\boldsymbol {\\xi} _ {1} + k _ {3} \\mathbf {A} \\boldsymbol {\\xi} _ {3} = \\mathbf {0} \\tag {②}\n$$\n\n② 两边左乘 $\\mathbf{A}$ 得 $k_{3} \\mathbf{A}^{2} \\pmb{\\xi}_{3} = \\mathbf{0}$ ，即 $k_{3} \\pmb{\\xi}_{1} = \\mathbf{0}$ .\n\n由 $\\xi_{1} \\neq 0$ 得 $k_{3} = 0$ ，代入 ② 得 $k_{2} = 0$ ，再代入 ① 得 $k_{1} = 0$\n\n故 $\\xi_1, \\xi_2, \\xi_3$ 线性无关.\n\n方法点评：本题第一问考查非齐次线性方程组，属于基础知识范畴.\n\n第二问考查向量组的无关性，判断向量组线性相关性一般有如下重要思路：\n\n（1）利用向量组相关性定义证明；\n\n(2) 利用向量组相关性性质证明. 本题向量组的个数与向量组的维数相等, 则向量组线性无关的充分必要条件是该向量组构成的行列式不等于零.",
    "steps": [
     "(I) 由 $(\\mathbf{A} \\mid \\pmb{\\xi}_1) = \\left(\\begin{array}{ccc|c} 1 & -1 & -1 & -1 \\\\ -1 & 1 & 1 & 1 \\\\ 0 & -4 & -2 & -2 \\end{array}\\right) \\rightarrow \\left(\\begin{array}{ccc|c} 1 & -1 & -1 & -1 \\\\ 0 & 1 & \\frac{1}{2} & \\frac{1}{2} \\\\ 0 & 0 & 0 & 0 \\end{array}\\right) \\rightarrow \\left(\\begin{array}{ccc|c} 1 & 0 & -\\frac{1}{2} & -\\frac{1}{2} \\\\ 0 & 1 & \\frac{1}{2} & \\frac{1}{2} \\\\ 0 & 0 & 0 & 0 \\end{array}\\right)$",
     "得 $\\xi_{2} = k_{1}\\left[ \\begin{array}{c} \\frac{1}{2}\\\\ -\\frac{1}{2}\\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{c} - \\frac{1}{2}\\\\ \\frac{1}{2}\\\\ 0 \\end{array} \\right] = \\left[ \\begin{array}{c} \\frac{1}{2} k_{1} - \\frac{1}{2}\\\\ -\\frac{1}{2} k_{1} + \\frac{1}{2}\\\\ k_{1} \\end{array} \\right](k_{1}$ 为任意常数）.\n$$\n\\boldsymbol {A} ^ {2} = \\left( \\begin{array}{c c c} 1 & - 1 & - 1 \\\\ - 1 & 1 & 1 \\\\ 0 & - 4 & - 2 \\end{array} \\right) \\left( \\begin{array}{c c c} 1 & - 1 & - 1 \\\\ - 1 & 1 & 1 \\\\ 0 & - 4 & - 2 \\end{array} \\right) = \\left( \\begin{array}{c c c} 2 & 2 & 0 \\\\ - 2 & - 2 & 0 \\\\ 4 & 4 & 0 \\end{array} \\right),\n$$",
     "由 $(A^2\\mid \\pmb {\\xi}_1) = \\left( \\begin{array}{ccc|c}2 & 2 & 0 & -1\\\\ -2 & -2 & 0 & 1\\\\ 4 & 4 & 0 & -2 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{ccc|c}1 & 1 & 0 & -\\frac{1}{2}\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 0 & 0 \\end{array} \\right)$ 得",
     "$\\pmb{\\xi}_{3} = k_{2}\\begin{pmatrix}-1\\\\ 1\\\\ 0\\end{pmatrix} + k_{3}\\begin{pmatrix}0\\\\ 0\\\\ 1\\end{pmatrix} + \\left[ \\begin{array}{c} - \\frac{1}{2}\\\\ 0\\\\ 0 \\end{array} \\right] = \\left[ \\begin{array}{c} - k_{2} - \\frac{1}{2}\\\\ k_{2}\\\\ k_{3} \\end{array} \\right](k_{2},k_{3}$ 为任意常数）.",
     "（Ⅱ）由 $|\\pmb{\\xi}_1, \\pmb{\\xi}_2, \\pmb{\\xi}_3| = \\left| \\begin{array}{ccc} -1 & \\frac{1}{2}k_1 - \\frac{1}{2} & -k_2 - \\frac{1}{2} \\\\ 1 & -\\frac{1}{2}k_1 + \\frac{1}{2} & k_2 \\\\ -2 & k_1 & k_3 \\end{array} \\right| = \\left| \\begin{array}{ccc} 0 & 0 & -\\frac{1}{2} \\\\ 1 & -\\frac{1}{2}k_1 + \\frac{1}{2} & k_2 \\\\ -2 & k_1 & k_3 \\end{array} \\right|$\n$$\n= - \\frac {1}{2} \\neq 0,\n$$",
     "得 $\\xi_{1},\\xi_{2},\\xi_{3}$ 线性无关."
    ],
    "keyPoints": [
     "非齐次方程组通解",
     "线性无关的证明"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2009-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型·特征值与规范形",
    "type": "analysis",
    "question": "设二次型 $f(x_{1},x_{2},x_{3}) = ax_{1}^{2} + ax_{2}^{2} + (a - 1)x_{3}^{2} + 2x_{1}x_{3} - 2x_{2}x_{3}.$\n\n（I）求二次型 $f$ 的矩阵的所有特征值；\n（Ⅱ）若二次型 $f$ 的规范形为 $y_{1}^{2} + y_{2}^{2}$ ，求 $a$ 的值",
    "correctAnswer": "（Ⅰ）特征值 $a,\\ a-2,\\ a+1$；（Ⅱ）$a=2$",
    "explanation": "【解】（I）二次型的矩阵 $\\mathbf{A} = \\begin{pmatrix} a & 0 & 1 \\\\ 0 & a & -1 \\\\ 1 & -1 & a - 1 \\end{pmatrix}$ ,\n\n由 $|\\lambda \\pmb {E} - \\pmb {A}| = \\left| \\begin{array}{ccc}\\lambda -a & 0 & -1\\\\ 0 & \\lambda -a & 1\\\\ -1 & 1 & \\lambda -a + 1 \\end{array} \\right| = (\\lambda -a)[\\lambda -(a + 1)][\\lambda -(a - 2)] = 0,$\n\n得 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = a, \\lambda_2 = a + 1, \\lambda_3 = a - 2$ .\n\n（Ⅱ）方法一 由于 $f$ 的规范形为 $y_{1}^{2} + y_{2}^{2}$ ，所以 $\\mathbf{A}$ 合同于 $\\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)$ ，其秩为2，于是 $|\\mathbf{A}| = \\lambda_1\\lambda_2\\lambda_3 = 0$ ，故 $a = 0$ 或 $a = -1$ 或 $a = 2$\n\n当 $a = 0$ 时， $\\lambda_1 = 0,\\lambda_2 = 1,\\lambda_3 = -2$ ，此时 $f$ 的规范形为 $y_{1}^{2} - y_{2}^{2}$ ，不合题意；\n\n当 $a = -1$ 时， $\\lambda_1 = -1, \\lambda_2 = 0, \\lambda_3 = -3$ ，此时 $f$ 的规范形为 $-y_1^2 - y_2^2$ ，不合题意；\n\n当 $a = 2$ 时， $\\lambda_1 = 2,\\lambda_2 = 3,\\lambda_3 = 0$ ，此时 $f$ 的规范形为 $y_{1}^{2} + y_{2}^{2}$\n\n综上可知， $a = 2$\n\n方法二 由于 $f$ 的规范形为 $y_1^2 + y_2^2$ , 所以 $\\mathbf{A}$ 的特征值有 2 个为正数, 1 个为零, 因为 $a - 2 < a < a + 1$ , 所以 $a = 2$ .",
    "steps": [
     "（I）二次型的矩阵 $\\mathbf{A} = \\begin{pmatrix} a & 0 & 1 \\\\ 0 & a & -1 \\\\ 1 & -1 & a - 1 \\end{pmatrix}$ ,",
     "由 $|\\lambda \\pmb {E} - \\pmb {A}| = \\left| \\begin{array}{ccc}\\lambda -a & 0 & -1\\\\ 0 & \\lambda -a & 1\\\\ -1 & 1 & \\lambda -a + 1 \\end{array} \\right| = (\\lambda -a)[\\lambda -(a + 1)][\\lambda -(a - 2)] = 0,$",
     "得 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = a, \\lambda_2 = a + 1, \\lambda_3 = a - 2$ .",
     "（Ⅱ）由于 $f$ 的规范形为 $y_{1}^{2} + y_{2}^{2}$ ，所以 $\\mathbf{A}$ 合同于 $\\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0 \\end{array} \\right)$ ，其秩为2，于是 $|\\mathbf{A}| = \\lambda_1\\lambda_2\\lambda_3 = 0$ ，故 $a = 0$ 或 $a = -1$ 或 $a = 2$",
     "当 $a = 0$ 时， $\\lambda_1 = 0,\\lambda_2 = 1,\\lambda_3 = -2$ ，此时 $f$ 的规范形为 $y_{1}^{2} - y_{2}^{2}$ ，不合题意；",
     "当 $a = -1$ 时， $\\lambda_1 = -1, \\lambda_2 = 0, \\lambda_3 = -3$ ，此时 $f$ 的规范形为 $-y_1^2 - y_2^2$ ，不合题意；",
     "当 $a = 2$ 时， $\\lambda_1 = 2,\\lambda_2 = 3,\\lambda_3 = 0$ ，此时 $f$ 的规范形为 $y_{1}^{2} + y_{2}^{2}$\n综上可知， $a = 2$"
    ],
    "keyPoints": [
     "二次型矩阵",
     "特征多项式",
     "规范形与惯性指数"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2009-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·二维离散型分布",
    "type": "analysis",
    "question": "袋中有 1 个红球、2 个黑球与 3 个白球. 现有放回地从袋中取两次, 每次取一个球. 以 $X, Y, Z$ 分别表示两次取球所取得的红球、黑球与白球的个数.\n\n(I) 求 $P\\{X = 1 \\mid Z = 0\\}$ ;\n（Ⅱ）求二维随机变量 $(X,Y)$ 的概率分布",
    "correctAnswer": "（Ⅰ）$\\dfrac49$；（Ⅱ）$P\\{X=0,Y=0\\}=\\frac14,P\\{X=0,Y=1\\}=\\frac13,P\\{X=0,Y=2\\}=\\frac19,P\\{X=1,Y=0\\}=\\frac16,P\\{X=1,Y=1\\}=\\frac19,P\\{X=2,Y=0\\}=\\frac1{36}$，其余为 0",
    "explanation": "【解】（I） $P\\{X = 1 \\mid Z = 0\\} = \\frac{P\\{X = 1, Z = 0\\}}{P\\{Z = 0\\}} = \\frac{\\frac{\\mathrm{C}_2^1 \\times \\mathrm{C}_2^1}{6 \\times 6}}{\\left(\\frac{1}{2}\\right)^2} = \\frac{4}{9}.$\n\n（Ⅱ）由题意知 $(X,Y)$ 的可能取值为 $(0,0),(0,1),(0,2),(1,0),(1,1),(2,0),(2,1),(2,2)$ .\n\n$$\nP \\{X = 0, Y = 0 \\} = \\frac {3 ^ {2}}{6 ^ {2}} = \\frac {1}{4}, \\quad P \\{X = 0, Y = 1 \\} = \\frac {\\mathrm {C} _ {2} ^ {1} \\times \\mathrm {C} _ {2} ^ {1} \\times \\mathrm {C} _ {3} ^ {1}}{6 ^ {2}} = \\frac {1}{3},\n$$\n\n$$\nP \\{X = 0, Y = 2 \\} = \\frac {2 ^ {2}}{6 ^ {2}} = \\frac {1}{9}, \\quad P \\{X = 1, Y = 0 \\} = \\frac {\\mathrm {C} _ {2} ^ {1} \\times \\mathrm {C} _ {3} ^ {1}}{6 ^ {2}} = \\frac {1}{6},\n$$\n\n$$\nP \\{X = 1, Y = 1 \\} = \\frac {C _ {2} ^ {1} \\times C _ {2} ^ {1}}{6 ^ {2}} = \\frac {1}{9}, \\quad P \\{X = 1, Y = 2 \\} = 0,\n$$\n\n$$\nP \\{X = 2, Y = 0 \\} = \\frac {1 \\times 1}{6 ^ {2}} = \\frac {1}{3 6},\n$$\n\n$$\nP \\{X = 2, Y = 1 \\} = 0, \\quad P \\{X = 2, Y = 2 \\} = 0,\n$$\n\n<table><tr><td rowspan=\"2\">X</td><td colspan=\"3\">Y</td></tr><tr><td>0</td><td>1</td><td>2</td></tr><tr><td>0</td><td>1/4</td><td>1/3</td><td>1/9</td></tr><tr><td>1</td><td>1/6</td><td>1/9</td><td>0</td></tr><tr><td>2</td><td>1/36</td><td>0</td><td>0</td></tr></table>\n\n方法点评：求二维离散型随机变量 $(X,Y)$ 的联合分布，首先求 $(X,Y)$ 的可能取值，再求可能取值的概率.",
    "steps": [
     "（I） $P\\{X = 1 \\mid Z = 0\\} = \\frac{P\\{X = 1, Z = 0\\}}{P\\{Z = 0\\}} = \\frac{\\frac{\\mathrm{C}_2^1 \\times \\mathrm{C}_2^1}{6 \\times 6}}{\\left(\\frac{1}{2}\\right)^2} = \\frac{4}{9}.$",
     "（Ⅱ）由题意知 $(X,Y)$ 的可能取值为 $(0,0),(0,1),(0,2),(1,0),(1,1),(2,0),(2,1),(2,2)$ .\n$$\nP \\{X = 0, Y = 0 \\} = \\frac {3 ^ {2}}{6 ^ {2}} = \\frac {1}{4}, \\quad P \\{X = 0, Y = 1 \\} = \\frac {\\mathrm {C} _ {2} ^ {1} \\times \\mathrm {C} _ {2} ^ {1} \\times \\mathrm {C} _ {3} ^ {1}}{6 ^ {2}} = \\frac {1}{3},\n$$\n$$\nP \\{X = 0, Y = 2 \\} = \\frac {2 ^ {2}}{6 ^ {2}} = \\frac {1}{9}, \\quad P \\{X = 1, Y = 0 \\} = \\frac {\\mathrm {C} _ {2} ^ {1} \\times \\mathrm {C} _ {3} ^ {1}}{6 ^ {2}} = \\frac {1}{6},\n$$\n$$\nP \\{X = 1, Y = 1 \\} = \\frac {C _ {2} ^ {1} \\times C _ {2} ^ {1}}{6 ^ {2}} = \\frac {1}{9}, \\quad P \\{X = 1, Y = 2 \\} = 0,\n$$\n$$\nP \\{X = 2, Y = 0 \\} = \\frac {1 \\times 1}{6 ^ {2}} = \\frac {1}{3 6},\n$$\n$$\nP \\{X = 2, Y = 1 \\} = 0, \\quad P \\{X = 2, Y = 2 \\} = 0,\n$$",
     "<table><tr><td rowspan=\"2\">X</td><td colspan=\"3\">Y</td></tr><tr><td>0</td><td>1</td><td>2</td></tr><tr><td>0</td><td>1/4</td><td>1/3</td><td>1/9</td></tr><tr><td>1</td><td>1/6</td><td>1/9</td><td>0</td></tr><tr><td>2</td><td>1/36</td><td>0</td><td>0</td></tr></table>"
    ],
    "keyPoints": [
     "条件概率",
     "古典概型（有放回）",
     "联合分布律"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2009-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计·矩估计与最大似然估计",
    "type": "analysis",
    "question": "设总体 $X$ 的概率密度为 $f(x) = \\left\\{ \\begin{array}{ll}\\lambda^2 x\\mathrm{e}^{-\\lambda x}, & x > 0,\\\\ 0, & \\text{其他，} \\end{array} \\right.$ 其中参数 $\\lambda (\\lambda >0)$ 未知， $X_{1},X_{2},\\dots ,X_{n}$ 是来自总体 $X$ 的简单随机样本.\n\n(I)求参数 $\\lambda$ 的矩估计量；\n(II) 求参数 $\\lambda$ 的最大似然估计量.",
    "correctAnswer": "（Ⅰ）$\\hat\\lambda=\\dfrac{2}{\\overline X}$；（Ⅱ）$\\hat\\lambda=\\dfrac{2}{\\overline X}$",
    "explanation": "【解】 $(\\mathrm{I})E(X) = \\int_{-\\infty}^{+\\infty}xf(x)\\mathrm{d}x = \\int_{0}^{+\\infty}\\lambda^{2}x^{2}\\mathrm{e}^{-\\lambda x}\\mathrm{d}x$\n\n$$\n= \\frac {1}{\\lambda} \\int_ {0} ^ {+ \\infty} (\\lambda x) ^ {2} e ^ {- \\lambda x} d (\\lambda x) \\xlongequal {\\lambda x = t} \\frac {1}{\\lambda} \\int_ {0} ^ {+ \\infty} t ^ {2} e ^ {- t} d t = \\frac {1}{\\lambda} \\Gamma (3) = \\frac {2}{\\lambda}.\n$$\n\n故 $\\overline{X} = \\frac{2}{\\lambda}$ 即 $\\hat{\\lambda} = \\frac{2}{\\overline{X}}$ 为 $\\lambda$ 的矩估计量.\n\n（Ⅱ）设 $x_{1}, x_{2}, \\dots, x_{n} (x_{i} > 0, i = 1, 2, \\dots, n)$ 为样本观测值，则似然函数为\n\n$$\nL \\left(x _ {1}, x _ {2}, \\dots , x _ {n}; \\lambda\\right) = \\lambda^ {2 n} e ^ {- \\lambda \\sum_ {i = 1} ^ {n} x _ {i}} \\prod_ {i = 1} ^ {n} x _ {i},\n$$\n\n$$\n\\ln L = 2 n \\ln \\lambda - \\lambda \\sum_ {i = 1} ^ {n} x _ {i} + \\sum_ {i = 1} ^ {n} \\ln x _ {i},\n$$\n\n由 $\\frac{\\mathrm{d}\\ln L}{\\mathrm{d}\\lambda} = \\frac{2n}{\\lambda} -\\sum_{i = 1}^{n}x_{i} = 0$ ，得 $\\lambda$ 的最大似然估计量为 $\\hat{\\lambda}_2 = \\frac{2}{X}$\n\n方法点评：参数的矩估计即通过总体的矩与样本相应阶的矩相等求出参数的估计量. 参数的极大似然估计有如下两种情形：\n\n（1）总体 $X$ 为离散型\n\n第一步，求似然函数 $L(\\theta) = P\\{X_1 = x_1\\} P\\{X_2 = x_2\\} \\dots P\\{X_n = x_n\\}$\n\n第二步，由 $\\frac{\\mathrm{d}}{\\mathrm{d}\\theta}\\ln L(\\theta) = 0$ 得参数 $\\theta$ 的极大似然估计.\n\n（2）总体 $X$ 为连续型\n\n第一步，求似然函数 $L(\\theta) = f(x_{1};\\theta)f(x_{2};\\theta)\\dots f(x_{n};\\theta)$\n\n第二步，由 $\\frac{\\mathrm{d}}{\\mathrm{d}\\theta}\\ln L(\\theta) = 0$ 得参数 $\\theta$ 的极大似然估计.",
    "steps": [
     "$(\\mathrm{I})E(X) = \\int_{-\\infty}^{+\\infty}xf(x)\\mathrm{d}x = \\int_{0}^{+\\infty}\\lambda^{2}x^{2}\\mathrm{e}^{-\\lambda x}\\mathrm{d}x$\n$$\n= \\frac {1}{\\lambda} \\int_ {0} ^ {+ \\infty} (\\lambda x) ^ {2} e ^ {- \\lambda x} d (\\lambda x) \\xlongequal {\\lambda x = t} \\frac {1}{\\lambda} \\int_ {0} ^ {+ \\infty} t ^ {2} e ^ {- t} d t = \\frac {1}{\\lambda} \\Gamma (3) = \\frac {2}{\\lambda}.\n$$",
     "故 $\\overline{X} = \\frac{2}{\\lambda}$ 即 $\\hat{\\lambda} = \\frac{2}{\\overline{X}}$ 为 $\\lambda$ 的矩估计量.",
     "（Ⅱ）设 $x_{1}, x_{2}, \\dots, x_{n} (x_{i} > 0, i = 1, 2, \\dots, n)$ 为样本观测值，则似然函数为\n$$\nL \\left(x _ {1}, x _ {2}, \\dots , x _ {n}; \\lambda\\right) = \\lambda^ {2 n} e ^ {- \\lambda \\sum_ {i = 1} ^ {n} x _ {i}} \\prod_ {i = 1} ^ {n} x _ {i},\n$$\n$$\n\\ln L = 2 n \\ln \\lambda - \\lambda \\sum_ {i = 1} ^ {n} x _ {i} + \\sum_ {i = 1} ^ {n} \\ln x _ {i},\n$$",
     "由 $\\frac{\\mathrm{d}\\ln L}{\\mathrm{d}\\lambda} = \\frac{2n}{\\lambda} -\\sum_{i = 1}^{n}x_{i} = 0$ ，得 $\\lambda$ 的最大似然估计量为 $\\hat{\\lambda}_2 = \\frac{2}{X}$"
    ],
    "keyPoints": [
     "矩估计",
     "最大似然估计"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2008",
  "year": 2008,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2008 全国统考",
  "title": "2008 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2008 年数一全国统考真题整卷，共 23 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2008年考研数学(一)真题.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数一/2008考研数一真题及解析.pdf",
   "https://www.csgraduates.com/study_methods/math/math1/2008/"
  ],
  "questions": [
   {
    "id": "m1-2008-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·变限积分求导",
    "type": "choice",
    "question": "设函数 $f(x) = \\int_{0}^{x^2} \\ln (2 + t) \\, \\mathrm{d}t$ ，则 $f'(x)$ 的零点个数为（ ）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 （B）.\n\n【解】由 $f^{\\prime}(x) = 2x\\ln (2 + x^{2}) = 0$ ，得 $x = 0$ ，即 $f^{\\prime}(x)$ 只有一个零点，应选(B).",
    "steps": [
     "由 $f^{\\prime}(x) = 2x\\ln (2 + x^{2}) = 0$ ，得 $x = 0$ ，即 $f^{\\prime}(x)$ 只有一个零点，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "变上限积分求导",
     "零点个数"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·梯度",
    "type": "choice",
    "question": "函数 $f(x, y) = \\arctan \\frac{x}{y}$ 在点 (0,1) 处的梯度等于（ ）",
    "options": [
     "A. $\\boldsymbol{i}$",
     "B. $-\\boldsymbol{i}$",
     "C. $\\boldsymbol{j}$",
     "D. $-\\boldsymbol{j}$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A）.\n\n【解】 $\\frac{\\partial f}{\\partial x} = \\frac{1}{1 + \\frac{x^2}{y^2}}\\cdot \\frac{1}{y} = \\frac{y}{x^2 + y^2},\\quad \\frac{\\partial f}{\\partial y} = \\frac{1}{1 + \\frac{x^2}{y^2}}\\cdot \\left(-\\frac{x}{y^2}\\right) = -\\frac{x}{x^2 + y^2},$\n\n由 $\\frac{\\partial f}{\\partial x}\\bigg|_{(0,1)} = 1,\\frac{\\partial f}{\\partial y}\\bigg|_{(0,1)} = 0$ ，则 $f(x,y)$ 在(0，1）处的梯度为 $\\pmb{i}$ ，应选（A).",
    "steps": [
     "$\\frac{\\partial f}{\\partial x} = \\frac{1}{1 + \\frac{x^2}{y^2}}\\cdot \\frac{1}{y} = \\frac{y}{x^2 + y^2},\\quad \\frac{\\partial f}{\\partial y} = \\frac{1}{1 + \\frac{x^2}{y^2}}\\cdot \\left(-\\frac{x}{y^2}\\right) = -\\frac{x}{x^2 + y^2},$",
     "由 $\\frac{\\partial f}{\\partial x}\\bigg|_{(0,1)} = 1,\\frac{\\partial f}{\\partial y}\\bigg|_{(0,1)} = 0$ ，则 $f(x,y)$ 在(0，1）处的梯度为 $\\pmb{i}$ ，应选（A).",
     "故选 A。"
    ],
    "keyPoints": [
     "偏导数",
     "梯度的定义"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·高阶常系数齐次线性方程",
    "type": "choice",
    "question": "在下列微分方程中，以 $y = C_1\\mathrm{e}^x +C_2\\cos 2x + C_3\\sin 2x(C_1,C_2,C_3$ 为任意常数）为通解的是（",
    "options": [
     "A. $y^{\\prime \\prime \\prime} + y^{\\prime \\prime} - 4y^{\\prime} - 4y = 0$",
     "B. $y^{\\prime \\prime \\prime} + y^{\\prime \\prime} + 4y^{\\prime} + 4y = 0$",
     "C. $y^{\\prime \\prime \\prime} - y^{\\prime \\prime} - 4y^{\\prime} + 4y = 0$",
     "D. $y^{\\prime \\prime \\prime} - y^{\\prime \\prime} + 4y^{\\prime} - 4y = 0$"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】由微分方程的通解为 $y = C_{1}\\mathrm{e}^{x} + C_{2}\\cos 2x + C_{3}\\sin 2x$ ，得三阶常系数齐次线性微分方程的特征根为 $\\lambda_1 = 1, \\lambda_{2,3} = \\pm 2\\mathrm{i}$\n\n特征方程为 $(\\lambda - 1)(\\lambda^2 + 4) = 0$ ，即 $\\lambda^3 - \\lambda^2 + 4\\lambda - 4 = 0$\n\n故所求微分方程为 $y^{\\prime \\prime \\prime} - y^{\\prime \\prime} + 4y^{\\prime} - 4y = 0$ ，应选(D).",
    "steps": [
     "由微分方程的通解为 $y = C_{1}\\mathrm{e}^{x} + C_{2}\\cos 2x + C_{3}\\sin 2x$ ，得三阶常系数齐次线性微分方程的特征根为 $\\lambda_1 = 1, \\lambda_{2,3} = \\pm 2\\mathrm{i}$",
     "特征方程为 $(\\lambda - 1)(\\lambda^2 + 4) = 0$ ，即 $\\lambda^3 - \\lambda^2 + 4\\lambda - 4 = 0$",
     "故所求微分方程为 $y^{\\prime \\prime \\prime} - y^{\\prime \\prime} + 4y^{\\prime} - 4y = 0$ ，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "由通解反求特征根",
     "特征方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数与极限·单调有界准则",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $(- \\infty, + \\infty)$ 内单调有界， $\\{x_{n}\\}$ 为数列，下列命题正确的是（）",
    "options": [
     "A. 若 $\\{x_{n}\\}$ 收敛, 则 $\\{f(x_{n})\\}$ 收敛",
     "B. 若 $\\{x_{n}\\}$ 单调, 则 $\\{f(x_{n})\\}$ 收敛",
     "C. 若 $\\{f(x_{n})\\}$ 收敛, 则 $\\{x_{n}\\}$ 收敛",
     "D. 若 $\\{f(x_{n})\\}$ 单调, 则 $\\{x_{n}\\}$ 收敛"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 （B）.\n\n【解】 方法一 极限存在定理\n\n因为 $f(x)$ 单调，所以当 $\\{x_{n}\\}$ 单调时， $\\{f(x_{n})\\}$ 单调；\n\n又因为 $f(x)$ 有界，所以 $\\{f(x_{n})\\}$ 单调有界，由极限存在定理得 $\\{f(x_{n})\\}$ 收敛，应选(B).\n\n方法二 反例法\n\n取 $f(x) = \\left\\{ \\begin{array}{ll} - 1, & x <   0,\\\\ 0, & x = 0,\\\\ 1, & x > 0, \\end{array} \\right.$ $x_{n} = \\frac{(-1)^{n}}{n^{2}}$ ，显然 $f(x)$ 单调增加， $\\{x_{n}\\}$ 收敛，\n\n$f(x_{n}) = \\left\\{ \\begin{array}{ll} - 1, & n = 1,3,5,\\dots ,\\\\ 1, & n = 2,4,6,\\dots , \\end{array} \\right.$ 显然 $\\{f(x_n)\\}$ 发散，（A）不对；\n\n取 $f(x) = \\frac{x^2}{1 + x^2},x_n = n,f(x_n) = \\frac{n^2}{1 + n^2}$ ，显然 $\\{f(x_{n})\\}$ 收敛，但 $\\{x_{n}\\}$ 发散，（C）不对；\n\n取 $f(x) = \\arctan x, x_{n} = n$ ，显然 $\\{f(x_{n})\\}$ 单调增加，但 $\\{x_{n}\\}$ 发散，(D) 不对，应选(B).",
    "steps": [
     "极限存在定理：因为 $f(x)$ 单调，所以当 $\\{x_{n}\\}$ 单调时， $\\{f(x_{n})\\}$ 单调；",
     "又因为 $f(x)$ 有界，所以 $\\{f(x_{n})\\}$ 单调有界，由极限存在定理得 $\\{f(x_{n})\\}$ 收敛，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "单调有界数列必收敛",
     "反例排除"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·逆矩阵",
    "type": "choice",
    "question": "设 $A$ 为 $n$ 阶非零矩阵, $\\pmb{E}$ 为 $n$ 阶单位矩阵, 若 $A^3 = O$ , 则( )",
    "options": [
     "A. $E - A$ 不可逆, $E + A$ 不可逆",
     "B. $E - A$ 不可逆, $E + A$ 可逆",
     "C. $E - A$ 可逆, $E + A$ 可逆",
     "D. $E - A$ 可逆, $E + A$ 不可逆"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】 方法一 逆矩阵的定义\n\n由 $A^3 = 0$ ，得 $\\pmb {E} = \\pmb {E} - \\pmb{A}^{3} = (\\pmb {E} - \\pmb {A})(\\pmb {E} + \\pmb {A} + \\pmb{A}^2)$\n\n由可逆矩阵的定义得 $\\pmb{E} - \\pmb{A}$ 可逆且 $(\\pmb{E} - \\pmb{A})^{-1} = \\pmb{E} + \\pmb{A} + \\pmb{A}^2$\n\n再由 $E = E + A^3 = (E + A)(E - A + A^2)$ 得 $E + A$ 可逆且 $(E + A)^{-1} = E - A + A^2$ 应选(C).\n\n方法二 定义法求特征值\n\n令 $AX = \\lambda X(X\\neq 0)$ ，则 $A^3 X = \\lambda^3 X$ ，由 $A^3 = O$ 得 $\\lambda^3 X = 0$ ，从而 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = \\lambda_2 = \\lambda_3 = 0$ ，于是 $E - A$ 与 $E + A$ 的特征值为1，1，1，由 $|E - A| = |E + A| = 1\\neq 0$ 得 $E - A$\n\n与 $E + A$ 都可逆，应选（C）.",
    "steps": [
     "逆矩阵的定义：由 $A^3 = 0$ ，得 $\\pmb {E} = \\pmb {E} - \\pmb{A}^{3} = (\\pmb {E} - \\pmb {A})(\\pmb {E} + \\pmb {A} + \\pmb{A}^2)$",
     "由可逆矩阵的定义得 $\\pmb{E} - \\pmb{A}$ 可逆且 $(\\pmb{E} - \\pmb{A})^{-1} = \\pmb{E} + \\pmb{A} + \\pmb{A}^2$",
     "再由 $E = E + A^3 = (E + A)(E - A + A^2)$ 得 $E + A$ 可逆且 $(E + A)^{-1} = E - A + A^2$ 应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "幂零矩阵",
     "$E-A^3=(E-A)(E+A+A^2)$"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2008-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型·二次曲面与惯性指数",
    "type": "choice",
    "question": "设 $A$ 为 3 阶实对称矩阵, 如果二次曲面方程\n\n$$\n(x, y, z) \\boldsymbol {A} \\left( \\begin{array}{c} x \\\\ y \\\\ z \\end{array} \\right) = 1\n$$\n\n在正交变换下的标准方程的图形如图所示，则 $A$ 的正特征值的个数为（ ）\n\n【图】图示为空间直角坐标系 $Oxyz$ 中的一个双叶双曲面：两叶曲面分别位于 $x$ 轴正向与负向两侧，各自以 $x$ 轴为对称轴向外张开，中间不与 $yOz$ 平面相交（即形如 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$ 的图形）。",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 （B）.\n\n【解】 题目图中的曲面是由 $L:\\left\\{ \\begin{array}{l}\\frac{x^2}{a^2} -\\frac{y^2}{b^2} = 1,\\\\ z = 0 \\end{array} \\right.$ 绕 $x$ 轴旋转一周而成的曲面，\n\n曲面方程为 $\\Sigma: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} - \\frac{z^2}{b^2} = 1$ ，则 $\\mathbf{A}$ 的正特征值个数为1个，应选(B).\n\n方法点评：（1）平面曲线 $L$ $\\left\\{ \\begin{array}{l}f(x,y) = 0,\\\\ z = 0 \\end{array} \\right.$ 绕 $x$ 轴旋转所得的旋转曲面为\n\n$$\n\\Sigma_ {x}: f (x, \\pm \\sqrt {y ^ {2} + z ^ {2}}) = 0;\n$$\n\n平面曲线 $L$ 绕 $y$ 轴旋转所得的旋转曲面为\n\n$$\n\\Sigma_ {y}: f (\\pm \\sqrt {x ^ {2} + z ^ {2}}, y) = 0.\n$$\n\n（2）二次型的标准形不唯一，但二次型的正、负惯性指数是唯一的，即二次型标准化后正、负惯性指数不变.",
    "steps": [
     "题目图中的曲面是由 $L:\\left\\{ \\begin{array}{l}\\frac{x^2}{a^2} -\\frac{y^2}{b^2} = 1,\\\\ z = 0 \\end{array} \\right.$ 绕 $x$ 轴旋转一周而成的曲面，",
     "曲面方程为 $\\Sigma: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} - \\frac{z^2}{b^2} = 1$ ，则 $\\mathbf{A}$ 的正特征值个数为1个，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "双叶双曲面标准方程",
     "正惯性指数",
     "正交变换不改变特征值"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "线性代数"
    ],
    "hasFigure": true
   },
   {
    "id": "m1-2008-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·最大值的分布",
    "type": "choice",
    "question": "设随机变量 $X, Y$ 独立同分布，且 $X$ 的分布函数为 $F(x)$ ，则 $Z = \\max \\{X, Y\\}$ 的分布函数为（ ）",
    "options": [
     "A. $F^2(x)$",
     "B. $F(x)F(y)$",
     "C. $1 - [1 - F(x)]^2$",
     "D. $\\left[1 - F(x)\\right]\\left[1 - F(y)\\right]$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 （A）.\n\n【解】由分布函数的定义得 $F_{Z}(x) = P\\{Z \\leqslant x\\} = P\\{\\max(X, Y) \\leqslant x\\}$ ，\n\n由 $X,Y$ 独立同分布，得 $F_{Z}(x) = P\\{X\\leqslant x,Y\\leqslant x\\} = P\\{X\\leqslant x\\} P\\{Y\\leqslant x\\} = F^{2}(x)$ ，应选(A).\n\n方法点评：设 $(X,Y)$ 为二维随机变量， $Z = \\varphi (X,Y)$ 为 $(X,Y)$ 的函数.求 $Z$ 的分布时，一般采用定义法，即\n\n$$\nF _ {Z} (z) = P \\{Z \\leqslant z \\} = P \\{\\varphi (X, Y) \\leqslant z \\}.\n$$\n\n如下两种常见的随机变量的函数的分布需要熟练掌握：\n\n(1) $Z = \\max \\{X,Y\\}$\n\n$$\nF _ {Z} (z) = P \\{Z \\leqslant z \\} = P \\{\\max  \\{X, Y \\} \\leqslant z \\} = P \\{X \\leqslant z, Y \\leqslant z \\},\n$$\n\n若 $X,Y$ 相互独立，则 $F_{Z}(z) = P\\{X\\leqslant z,Y\\leqslant z\\} = P\\{X\\leqslant z\\} P\\{Y\\leqslant z\\} = F_{X}(z)F_{Y}(z).$\n\n(2) $Z = \\min \\{X, Y\\}$\n\n$$\n\\begin{array}{l} F _ {Z} (z) = P \\{Z \\leqslant z \\} = P \\{\\min  \\{X, Y \\} \\leqslant z \\} \\\\ = 1 - P \\left\\{\\min  \\{X, Y \\} > z \\right\\} = 1 - P \\left\\{X > z, Y > z \\right\\}, \\\\ \\end{array}\n$$\n\n若 $X, Y$ 相互独立，则\n\n$$\n\\begin{array}{l} F _ {Z} (z) = 1 - P \\{X > z \\} P \\{Y > z \\} = 1 - [ 1 - P \\{X \\leqslant z \\} ] \\cdot [ 1 - P \\{Y \\leqslant z \\} ] \\\\ = 1 - \\left[ 1 - F _ {X} (z) \\right] \\cdot \\left[ 1 - F _ {Y} (z) \\right]. \\\\ \\end{array}\n$$",
    "steps": [
     "由分布函数的定义得 $F_{Z}(x) = P\\{Z \\leqslant x\\} = P\\{\\max(X, Y) \\leqslant x\\}$ ，",
     "由 $X,Y$ 独立同分布，得 $F_{Z}(x) = P\\{X\\leqslant x,Y\\leqslant x\\} = P\\{X\\leqslant x\\} P\\{Y\\leqslant x\\} = F^{2}(x)$ ，应选(A).",
     "故选 A。"
    ],
    "keyPoints": [
     "$\\max$ 的分布函数",
     "独立性"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2008-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "数字特征·相关系数",
    "type": "choice",
    "question": "设随机变量 $X \\sim N(0,1), Y \\sim N(1,4)$ ，且相关系数 $\\rho_{XY} = 1$ ，则（）",
    "options": [
     "A. $P\\{Y = -2X - 1\\} = 1$",
     "B. $P\\{Y = 2X - 1\\} = 1$",
     "C. $P\\{Y = -2X + 1\\} = 1$",
     "D. $P\\{Y = 2X + 1\\} = 1$"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】因为 $\\rho_{XY} = 1$ 的充分必要条件是 $P\\{Y = aX + b\\} = 1$ （其中 $a > 0$ ），排除(A)，(C)；由 $E(X) = 0, E(Y) = 1$ ，得 $E(2X + 1) = 1 = E(Y)$ ，应选(D).\n\n方法点评：(1) $\\rho_{XY} = 1$ 的充分必要条件是 $P\\{Y = aX + b\\} = 1 (a > 0)$\n\n(2) $\\rho_{XY} = -1$ 的充分必要条件是 $P\\{Y = aX + b\\} = 1 (a < 0)$ .",
    "steps": [
     "因为 $\\rho_{XY} = 1$ 的充分必要条件是 $P\\{Y = aX + b\\} = 1$ （其中 $a > 0$ ），排除(A)，(C)；由 $E(X) = 0, E(Y) = 1$ ，得 $E(2X + 1) = 1 = E(Y)$ ，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "$\\rho_{XY}=1$ 的充要条件",
     "期望与方差确定线性关系"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2008-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·可分离变量方程",
    "type": "blank",
    "question": "微分方程 $xy' + y = 0$ 满足条件 $y(1) = 1$ 的解是 $y =$ ______.",
    "correctAnswer": "$\\dfrac{1}{x}$",
    "explanation": "【答案】 $\\frac{1}{x}$ .\n\n【解】方法一 由 $xy' + y = 0$ ，得 $\\frac{\\mathrm{dy}}{\\mathrm{dx}} +\\frac{1}{x} y = 0$ ，解得 $y = C\\mathrm{e}^{-\\int \\frac{1}{x}\\mathrm{d}x} = \\frac{C}{x}$\n\n由 $y(1) = 1$ ，得 $C = 1$ ，于是 $y = \\frac{1}{x}$\n\n方法二 由 $xy' + y = 0$ ，得 $(xy)' = 0$ ，即 $xy = C$\n\n再由 $y(1) = 1$ ，得 $C = 1$ ，故所求的特解为 $y = \\frac{1}{x}$",
    "steps": [
     "由 $xy' + y = 0$ ，得 $\\frac{\\mathrm{dy}}{\\mathrm{dx}} +\\frac{1}{x} y = 0$ ，解得 $y = C\\mathrm{e}^{-\\int \\frac{1}{x}\\mathrm{d}x} = \\frac{C}{x}$",
     "由 $y(1) = 1$ ，得 $C = 1$ ，于是 $y = \\frac{1}{x}$",
     "故应填 $\\dfrac{1}{x}$。"
    ],
    "keyPoints": [
     "可分离变量",
     "$(xy)'=0$"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·隐函数求导与切线",
    "type": "blank",
    "question": "曲线 $\\sin (xy) + \\ln (y - x) = x$ 在点(0,1)处的切线方程是",
    "correctAnswer": "$y=x+1$",
    "explanation": "【答案】 $y = x + 1$ .\n\n【解】方法一 $\\sin (xy) + \\ln (y - x) = x$ 两边对 $x$ 求导数，得\n\n$$\n\\cos (x y) \\cdot \\left(y + x \\frac {\\mathrm {d} y}{\\mathrm {d} x}\\right) + \\frac {\\frac {\\mathrm {d} y}{\\mathrm {d} x} - 1}{y - x} = 1,\n$$\n\n将 $x = 0, y = 1$ 代入得 $\\left.\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\right|_{x = 0} = 1.$\n\n故曲线 $\\sin (xy) + \\ln (y - x) = x$ 在点(0,1)处的切线方程为 $y - 1 = x - 0$ ，即 $y = x + 1$\n\n方法二 令 $F(x,y) = \\sin (xy) + \\ln (y - x) - x$\n\n$$\n\\frac {\\mathrm {d} y}{\\mathrm {d} x} = - \\frac {F _ {x} ^ {\\prime}}{F _ {y} ^ {\\prime}} = - \\frac {y \\cos x y - \\frac {1}{y - x} - 1}{x \\cos x y + \\frac {1}{y - x}},\n$$\n\n切线的斜率为 $k = \\frac{\\mathrm{dy}}{\\mathrm{dx}}\\bigg|_{(0,1)} = 1$\n\n故切线方程为 $y - 1 = x$ ，即 $y = x + 1$",
    "steps": [
     "$\\sin (xy) + \\ln (y - x) = x$ 两边对 $x$ 求导数，得\n$$\n\\cos (x y) \\cdot \\left(y + x \\frac {\\mathrm {d} y}{\\mathrm {d} x}\\right) + \\frac {\\frac {\\mathrm {d} y}{\\mathrm {d} x} - 1}{y - x} = 1,\n$$",
     "将 $x = 0, y = 1$ 代入得 $\\left.\\frac{\\mathrm{dy}}{\\mathrm{dx}}\\right|_{x = 0} = 1.$",
     "故曲线 $\\sin (xy) + \\ln (y - x) = x$ 在点(0,1)处的切线方程为 $y - 1 = x - 0$ ，即 $y = x + 1$",
     "故应填 $y=x+1$。"
    ],
    "keyPoints": [
     "隐函数求导",
     "切线方程"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数收敛域",
    "type": "blank",
    "question": "已知幂级数 $\\sum_{n = 0}^{\\infty}a_n(x + 2)^n$ 在 $x = 0$ 处收敛，在 $x = -4$ 处发散，则幂级数 $\\sum_{n = 0}^{\\infty}a_n(x - 3)^n$ 的收敛域为",
    "correctAnswer": "$(1,5]$",
    "explanation": "【答案】 (1,5].\n\n【解】由 $\\sum_{n=0}^{\\infty} a_n (x + 2)^n$ 在 $x = 0$ 处收敛得 $\\sum_{n=0}^{\\infty} a_n x^n$ 的收敛半径 $R \\geqslant |0 + 2| = 2$ 且 $\\sum_{n=0}^{\\infty} a_n 2^n$ 收敛；\n\n由 $\\sum_{n=0}^{\\infty} a_n (x + 2)^n$ 在 $x = -4$ 处发散得 $\\sum_{n=0}^{\\infty} a_n x^n$ 的收敛半径 $R \\leqslant |-4 + 2| = 2$ 且 $\\sum_{n=0}^{\\infty} a_n (-2)^n$ 发散，\n\n即幂级数 $\\sum_{n=0}^{\\infty} a_n x^n$ 的收敛半径为 $R = 2$ , 收敛域为 $(-2, 2]$ ,\n\n故 $\\sum_{n=0}^{\\infty} a_n (x - 3)^n$ 的收敛域为 $-2 < x - 3 \\leqslant 2$ ，即(1,5].",
    "steps": [
     "由 $\\sum_{n=0}^{\\infty} a_n (x + 2)^n$ 在 $x = 0$ 处收敛得 $\\sum_{n=0}^{\\infty} a_n x^n$ 的收敛半径 $R \\geqslant |0 + 2| = 2$ 且 $\\sum_{n=0}^{\\infty} a_n 2^n$ 收敛；",
     "由 $\\sum_{n=0}^{\\infty} a_n (x + 2)^n$ 在 $x = -4$ 处发散得 $\\sum_{n=0}^{\\infty} a_n x^n$ 的收敛半径 $R \\leqslant |-4 + 2| = 2$ 且 $\\sum_{n=0}^{\\infty} a_n (-2)^n$ 发散，",
     "即幂级数 $\\sum_{n=0}^{\\infty} a_n x^n$ 的收敛半径为 $R = 2$ , 收敛域为 $(-2, 2]$ ,",
     "故 $\\sum_{n=0}^{\\infty} a_n (x - 3)^n$ 的收敛域为 $-2 < x - 3 \\leqslant 2$ ，即(1,5].",
     "故应填 $(1,5]$。"
    ],
    "keyPoints": [
     "阿贝尔定理",
     "收敛半径",
     "平移后的收敛域"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲面积分",
    "type": "blank",
    "question": "设曲面 $\\Sigma$ 是 $z = \\sqrt{4 - x^2 - y^2}$ 的上侧，则 $\\iint_{\\Sigma} xy \\, \\mathrm{d}y \\, \\mathrm{d}z + x \\, \\mathrm{d}z \\, \\mathrm{d}x + x^2 \\, \\mathrm{d}x \\, \\mathrm{d}y = \\underline{\\quad}$ .",
    "correctAnswer": "$4\\pi$",
    "explanation": "【答案】 $4\\pi$\n\n【解】 方法一 高斯公式法\n\n补充 $\\Sigma_0: z = 0 (x^2 + y^2 \\leqslant 4)$ , $\\Sigma_0$ 取下侧,\n\n则 $\\iint_{\\Sigma} xy \\, \\mathrm{d}y \\, \\mathrm{d}z + x \\, \\mathrm{d}z \\, \\mathrm{d}x + x^2 \\, \\mathrm{d}x \\, \\mathrm{d}y$\n\n$$\n= \\iint_ {\\Sigma + \\Sigma_ {0}} x y \\mathrm {d} y \\mathrm {d} z + x \\mathrm {d} z \\mathrm {d} x + x ^ {2} \\mathrm {d} x \\mathrm {d} y - \\iint_ {\\Sigma_ {0}} x y \\mathrm {d} y \\mathrm {d} z + x \\mathrm {d} z \\mathrm {d} x + x ^ {2} \\mathrm {d} x \\mathrm {d} y,\n$$\n\n而 $\\iint_{\\Sigma + \\Sigma_0} xy \\, \\mathrm{d}y \\, \\mathrm{d}z + x \\, \\mathrm{d}z \\, \\mathrm{d}x + x^2 \\, \\mathrm{d}x \\, \\mathrm{d}y = \\iiint_{\\Omega} y \\, \\mathrm{d}v = 0,$\n\n$$\n\\begin{array}{l} \\iint_ {\\Sigma_ {0}} x y \\mathrm {d} y \\mathrm {d} z + x \\mathrm {d} z \\mathrm {d} x + x ^ {2} \\mathrm {d} x \\mathrm {d} y = \\iint_ {\\Sigma_ {0}} x ^ {2} \\mathrm {d} x \\mathrm {d} y = - \\iint_ {D} x ^ {2} \\mathrm {d} x \\mathrm {d} y \\\\ = - \\frac {1}{2} \\iint_ {D} \\left(x ^ {2} + y ^ {2}\\right) d x d y = - \\frac {1}{2} \\int_ {0} ^ {2 \\pi} d \\theta \\int_ {0} ^ {2} r ^ {3} d r = - 4 \\pi , \\\\ \\end{array}\n$$\n\n故原式 $= 4\\pi$\n\n方法二 二重积分法\n\n令 $\\Sigma_{1}:x = \\sqrt{4 - y^{2} - z^{2}} (y^{2} + z^{2}\\leqslant 4(z\\geqslant 0))$ ，取前侧，由对坐标的曲面积分及二重积分的奇偶性质得\n\n$$\n\\begin{array}{l} \\iint_ {\\Sigma} x y \\mathrm {d} y \\mathrm {d} z = 2 \\iint_ {\\Sigma_ {1}} x y \\mathrm {d} y \\mathrm {d} z = 2 \\iint_ {y ^ {2} + z ^ {2} \\leqslant 4} y \\sqrt {4 - y ^ {2} - z ^ {2}} \\mathrm {d} y \\mathrm {d} z = 0, \\\\ \\iint_ {\\Sigma} x \\mathrm {d} z \\mathrm {d} x = 0, \\\\ \\iint_ {\\Sigma} x ^ {2} \\mathrm {d} x \\mathrm {d} y = \\iint_ {x ^ {2} + y ^ {2} \\leqslant 4} x ^ {2} \\mathrm {d} x \\mathrm {d} y = \\frac {1}{2} \\iint_ {x ^ {2} + y ^ {2} \\leqslant 4} (x ^ {2} + y ^ {2}) \\mathrm {d} x \\mathrm {d} y = \\frac {1}{2} \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {2} r ^ {3} \\mathrm {d} r = 4 \\pi , \\\\ \\end{array}\n$$\n\n故 $\\iint_{\\Sigma} xy \\, \\mathrm{d}y \\, \\mathrm{d}z + x \\, \\mathrm{d}z \\, \\mathrm{d}x + x^2 \\, \\mathrm{d}x \\, \\mathrm{d}y = 4\\pi.$",
    "steps": [
     "高斯公式法：补充 $\\Sigma_0: z = 0 (x^2 + y^2 \\leqslant 4)$ , $\\Sigma_0$ 取下侧,",
     "则 $\\iint_{\\Sigma} xy \\, \\mathrm{d}y \\, \\mathrm{d}z + x \\, \\mathrm{d}z \\, \\mathrm{d}x + x^2 \\, \\mathrm{d}x \\, \\mathrm{d}y$\n$$\n= \\iint_ {\\Sigma + \\Sigma_ {0}} x y \\mathrm {d} y \\mathrm {d} z + x \\mathrm {d} z \\mathrm {d} x + x ^ {2} \\mathrm {d} x \\mathrm {d} y - \\iint_ {\\Sigma_ {0}} x y \\mathrm {d} y \\mathrm {d} z + x \\mathrm {d} z \\mathrm {d} x + x ^ {2} \\mathrm {d} x \\mathrm {d} y,\n$$",
     "而 $\\iint_{\\Sigma + \\Sigma_0} xy \\, \\mathrm{d}y \\, \\mathrm{d}z + x \\, \\mathrm{d}z \\, \\mathrm{d}x + x^2 \\, \\mathrm{d}x \\, \\mathrm{d}y = \\iiint_{\\Omega} y \\, \\mathrm{d}v = 0,$\n$$\n\\begin{array}{l} \\iint_ {\\Sigma_ {0}} x y \\mathrm {d} y \\mathrm {d} z + x \\mathrm {d} z \\mathrm {d} x + x ^ {2} \\mathrm {d} x \\mathrm {d} y = \\iint_ {\\Sigma_ {0}} x ^ {2} \\mathrm {d} x \\mathrm {d} y = - \\iint_ {D} x ^ {2} \\mathrm {d} x \\mathrm {d} y \\\\ = - \\frac {1}{2} \\iint_ {D} \\left(x ^ {2} + y ^ {2}\\right) d x d y = - \\frac {1}{2} \\int_ {0} ^ {2 \\pi} d \\theta \\int_ {0} ^ {2} r ^ {3} d r = - 4 \\pi , \\\\ \\end{array}\n$$\n故原式 $= 4\\pi$",
     "故应填 $4\\pi$。"
    ],
    "keyPoints": [
     "补面用高斯公式",
     "对称性"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "特征值与特征向量·相似矩阵",
    "type": "blank",
    "question": "设 $A$ 为 2 阶矩阵, $\\alpha_{1}, \\alpha_{2}$ 为线性无关的 2 维列向量, $A\\alpha_{1} = 0, A\\alpha_{2} = 2\\alpha_{1} + \\alpha_{2}$ , 则 $A$ 的非零特征值为",
    "correctAnswer": "1",
    "explanation": "【答案】 1.\n\n【解】方法一 令 $P = (\\pmb{\\alpha}_1, \\pmb{\\alpha}_2)$ ，因为 $\\pmb{\\alpha}_1, \\pmb{\\alpha}_2$ 线性无关，所以 $P$ 可逆.\n\n由 $\\mathbf{A}\\mathbf{P} = (\\mathbf{A}\\pmb{\\alpha}_{1},\\mathbf{A}\\pmb{\\alpha}_{2}) = (\\mathbf{0},2\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2}) = \\mathbf{P}\\left( \\begin{array}{cc}0 & 2\\\\ 0 & 1 \\end{array} \\right)$ 得 $\\pmb{P}^{-1}\\pmb {A}\\pmb {P} = \\left( \\begin{array}{ll}0 & 2\\\\ 0 & 1 \\end{array} \\right)$ 即 $\\mathbf{A}\\sim \\left( \\begin{array}{ll}0 & 2\\\\ 0 & 1 \\end{array} \\right)$ 于是 $|\\lambda E - A| = \\left| \\begin{array}{ll}\\lambda & \\lambda -2\\\\ 0 & \\lambda -1 \\end{array} \\right| = \\lambda (\\lambda -1) = 0$ ，得 $\\mathbf{A}$ 的非零特征值为 $\\lambda = 1$\n\n方法二 由 $A\\pmb{\\alpha}_{1} = \\mathbf{0} = 0\\pmb{\\alpha}_{1}$ ，得 $\\lambda_1 = 0$ 为 $\\mathbf{A}$ 的一个特征值.\n\n又由 $A\\alpha_{1} = 0$ ， $A\\alpha_{2} = 2\\alpha_{1} + \\alpha_{2}$ ，得 $A(2\\alpha_{1} + \\alpha_{2}) = 1(2\\alpha_{1} + \\alpha_{2})$ ，注意到 $2\\alpha_{1} + \\alpha_{2}$ 为非零向量，从而 $\\lambda_{2} = 1$ 为 $A$ 的另一个特征值，故 $A$ 的非零特征值为1.\n\n方法点评：求矩阵 $\\mathbf{A}$ 的特征值通常有三种方法：\n\n（1）公式法，即通过 $|\\lambda E - A| = 0$ 求特征值，但前提是矩阵已知；\n(2) 定义法, 即令 $AX = \\lambda X$ , 利用所给矩阵关系等式求特征值;\n（3）关联矩阵法，即通过 $P^{-1}AP = B$ 得 $\\mathbf{A}\\sim \\mathbf{B}$ ，从而得 $\\mathbf{A},\\mathbf{B}$ 的特征值相同，求 $\\pmb{B}$ 的特征值即可得 $\\mathbf{A}$ 的特征值.",
    "steps": [
     "令 $P = (\\pmb{\\alpha}_1, \\pmb{\\alpha}_2)$ ，因为 $\\pmb{\\alpha}_1, \\pmb{\\alpha}_2$ 线性无关，所以 $P$ 可逆.",
     "由 $\\mathbf{A}\\mathbf{P} = (\\mathbf{A}\\pmb{\\alpha}_{1},\\mathbf{A}\\pmb{\\alpha}_{2}) = (\\mathbf{0},2\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2}) = \\mathbf{P}\\left( \\begin{array}{cc}0 & 2\\\\ 0 & 1 \\end{array} \\right)$ 得 $\\pmb{P}^{-1}\\pmb {A}\\pmb {P} = \\left( \\begin{array}{ll}0 & 2\\\\ 0 & 1 \\end{array} \\right)$ 即 $\\mathbf{A}\\sim \\left( \\begin{array}{ll}0 & 2\\\\ 0 & 1 \\end{array} \\right)$ 于是 $|\\lambda E - A| = \\left| \\begin{array}{ll}\\lambda & \\lambda -2\\\\ 0 & \\lambda -1 \\end{array} \\right| = \\lambda (\\lambda -1) = 0$ ，得 $\\mathbf{A}$ 的非零特征值为 $\\lambda = 1$",
     "故应填 1。"
    ],
    "keyPoints": [
     "$AP=PB$",
     "相似矩阵特征值相同"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2008-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机变量及其分布·泊松分布",
    "type": "blank",
    "question": "设随机变量 $X$ 服从参数为 1 的泊松分布, 则 $P\\{X = E(X^2)\\} =$ ________.",
    "correctAnswer": "$\\dfrac{1}{2\\mathrm{e}}$",
    "explanation": "【答案】 $\\frac{1}{2\\mathrm{e}}$\n\n【解】由 $X\\sim P(1)$ 得 $E(X) = D(X) = 1$ ，从而 $E(X^{2}) = D(X) + (EX)^{2} = 2$\n\n于是 $P\\{X = E(X^2)\\} = P\\{X = 2\\} = \\frac{1^2}{2!}\\cdot \\mathrm{e}^{-1} = \\frac{1}{2\\mathrm{e}}.$",
    "steps": [
     "由 $X\\sim P(1)$ 得 $E(X) = D(X) = 1$ ，从而 $E(X^{2}) = D(X) + (EX)^{2} = 2$",
     "于是 $P\\{X = E(X^2)\\} = P\\{X = 2\\} = \\frac{1^2}{2!}\\cdot \\mathrm{e}^{-1} = \\frac{1}{2\\mathrm{e}}.$",
     "故应填 $\\dfrac{1}{2\\mathrm{e}}$。"
    ],
    "keyPoints": [
     "泊松分布期望方差",
     "$E(X^2)=DX+(EX)^2$"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2008-15",
    "paperQuestionNumber": 15,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数与极限·未定式极限",
    "type": "analysis",
    "question": "求极限 $\\lim_{x\\to 0}\\frac{\\left[\\sin x - \\sin(\\sin x)\\right]\\sin x}{x^4}.$",
    "correctAnswer": "$\\dfrac{1}{6}$",
    "explanation": "【解】 方法一\n\n$$\n\\begin{array}{l} \\lim  _ {x \\rightarrow 0} \\frac {\\left[ \\sin x - \\sin (\\sin x) \\right] \\sin x}{x ^ {4}} = \\lim  _ {x \\rightarrow 0} \\frac {\\sin x - \\sin (\\sin x)}{x ^ {3}} \\cdot \\frac {\\sin x}{x} = \\lim  _ {x \\rightarrow 0} \\frac {\\sin x - \\sin (\\sin x)}{x ^ {3}} \\\\ = \\lim  _ {x \\rightarrow 0} \\frac {\\sin x - \\sin (\\sin x)}{\\sin^ {3} x} \\cdot \\frac {\\sin^ {3} x}{x ^ {3}} = \\lim  _ {x \\rightarrow 0} \\frac {\\sin x - \\sin (\\sin x)}{\\sin^ {3} x} \\\\ \\xlongequal {\\sin x = t} \\lim  _ {t \\rightarrow 0} \\frac {t - \\sin t}{t ^ {3}} = \\lim  _ {t \\rightarrow 0} \\frac {1 - \\cos t}{3 t ^ {2}} = \\frac {1}{6}. \\\\ \\end{array}\n$$\n\n方法二 $\\lim_{x\\to 0}\\frac{[\\sin x - \\sin(\\sin x)]\\sin x}{x^4} = \\lim_{t\\to 0}\\frac{(t - \\sin t)t}{\\arcsin^4t}$\n\n$$\n= \\lim  _ {t \\rightarrow 0} \\frac {(t - \\sin t) t}{t ^ {4}} = \\lim  _ {t \\rightarrow 0} \\frac {t - \\sin t}{t ^ {3}} = \\lim  _ {t \\rightarrow 0} \\frac {1 - \\cos t}{3 t ^ {2}} = \\frac {1}{6}.\n$$\n\n方法三 由 $\\sin x = x - \\frac{x^3}{3!} + o(x^3)$ 得\n\n$$\n\\sin (\\sin x) = \\sin x - \\frac {\\sin^ {3} x}{3 !} + o (\\sin^ {3} x),\n$$\n\n从而 $\\sin x - \\sin (\\sin x)\\sim \\frac{1}{6}\\sin^3 x\\sim \\frac{1}{6} x^3$\n\n故 $\\lim_{x\\to 0}\\frac{[\\sin x - \\sin(\\sin x)]\\sin x}{x^4} = \\frac{1}{6}\\lim_{x\\to 0}\\frac{\\sin x}{x} = \\frac{1}{6}.$\n\n方法点评：计算不定型 $\\frac{0}{0}$ 型的极限需要熟练掌握等价无穷小、麦克劳林公式、洛必达法则等工具. $\\frac{0}{0}$ 型的极限需要补充如下两点：\n\n(1) $x, \\sin x, \\tan x, \\arcsin x, \\arctan x$ 五个函数中任意两个函数之差为三阶无穷小.",
    "steps": [
     "先把 $\\frac{\\sin x}{x}\\to1$ 分离出去：原式 $=\\lim\\limits_{x\\to0}\\frac{\\sin x-\\sin(\\sin x)}{x^3}$。",
     "再利用 $\\sin^3x\\sim x^3$，写成 $\\lim\\limits_{x\\to0}\\frac{\\sin x-\\sin(\\sin x)}{\\sin^3x}$。",
     "令 $t=\\sin x\\to0$，得 $\\lim\\limits_{t\\to0}\\frac{t-\\sin t}{t^3}=\\lim\\limits_{t\\to0}\\frac{1-\\cos t}{3t^2}=\\frac16$。",
     "故所求极限为 $\\frac16$（sympy 验算一致）。"
    ],
    "keyPoints": [
     "等价无穷小",
     "泰勒展开",
     "换元 $t=\\sin x$"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-16",
    "paperQuestionNumber": 16,
    "score": 9,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "analysis",
    "question": "计算曲线积分 $\\int_{L} \\sin 2x \\, \\mathrm{d}x + 2(x^2 - 1)y \\, \\mathrm{d}y$ ，其中 $L$ 是曲线 $y = \\sin x$ 上从点 $(0,0)$ 到点 $(\\pi,0)$ 的一段.",
    "correctAnswer": "$-\\dfrac{\\pi^2}{2}$",
    "explanation": "【解】方法一 设点 $A(\\pi, 0), P(x, y) = \\sin 2x, Q(x, y) = 2(x^2 - 1)y$ ，则\n\n$$\n\\int_ {L} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y = \\oint_ {L + \\overline {{A O}}} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y + \\int_ {\\overline {{O A}}} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y,\n$$\n\n由格林公式得\n\n$$\n\\begin{array}{l} \\oint_ {L + \\overline {{A O}}} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y = - \\iint_ {D} 4 x y d x d y = - 4 \\int_ {0} ^ {\\pi} x d x \\int_ {0} ^ {\\sin x} y d y \\\\ = - 2 \\int_ {0} ^ {\\pi} x \\sin^ {2} x d x = - 2 \\cdot \\frac {\\pi}{2} \\int_ {0} ^ {\\pi} \\sin^ {2} x d x \\\\ = - \\pi \\int_ {0} ^ {\\pi} \\sin^ {2} x d x = - 2 \\pi \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {2} x d x \\\\ = - 2 \\pi I _ {2} = - 2 \\pi \\cdot \\frac {1}{2} \\cdot \\frac {\\pi}{2} = - \\frac {\\pi^ {2}}{2}; \\\\ \\end{array}\n$$\n\n$$\n\\int_ {\\overline {{O A}}} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y = \\int_ {0} ^ {\\pi} \\sin 2 x d x = - \\frac {1}{2} \\cos 2 x \\Big | _ {0} ^ {\\pi} = 0,\n$$\n\n故 $\\int_{L}\\sin 2x\\mathrm{d}x + 2(x^{2} - 1)y\\mathrm{d}y = -\\frac{\\pi^{2}}{2}.$\n\n方法二 $\\int_{L}\\sin 2x\\mathrm{d}x + 2(x^{2} - 1)y\\mathrm{d}y = \\int_{0}^{\\pi}[\\sin 2x + 2(x^{2} - 1)\\sin x\\cos x]\\mathrm{d}x$\n\n$$\n\\begin{array}{l} = \\int_ {0} ^ {\\pi} x ^ {2} \\sin 2 x \\mathrm {d} x = \\int_ {0} ^ {\\pi} x ^ {2} \\mathrm {d} (\\sin^ {2} x) \\\\ = x ^ {2} \\sin^ {2} x \\mid_ {0} ^ {\\pi} - 2 \\int_ {0} ^ {\\pi} x \\sin^ {2} x d x \\\\ = - 2 \\cdot \\frac {\\pi}{2} \\int_ {0} ^ {\\pi} \\sin^ {2} x \\mathrm {d} x = - \\pi \\int_ {0} ^ {\\pi} \\sin^ {2} x \\mathrm {d} x \\\\ = - 2 \\pi \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {2} x d x = - 2 \\pi \\cdot \\frac {1}{2} \\cdot \\frac {\\pi}{2} \\\\ = - \\frac {\\pi^ {2}}{2}. \\\\ \\end{array}\n$$",
    "steps": [
     "设点 $A(\\pi, 0), P(x, y) = \\sin 2x, Q(x, y) = 2(x^2 - 1)y$ ，则\n$$\n\\int_ {L} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y = \\oint_ {L + \\overline {{A O}}} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y + \\int_ {\\overline {{O A}}} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y,\n$$\n由格林公式得\n$$\n\\begin{array}{l} \\oint_ {L + \\overline {{A O}}} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y = - \\iint_ {D} 4 x y d x d y = - 4 \\int_ {0} ^ {\\pi} x d x \\int_ {0} ^ {\\sin x} y d y \\\\ = - 2 \\int_ {0} ^ {\\pi} x \\sin^ {2} x d x = - 2 \\cdot \\frac {\\pi}{2} \\int_ {0} ^ {\\pi} \\sin^ {2} x d x \\\\ = - \\pi \\int_ {0} ^ {\\pi} \\sin^ {2} x d x = - 2 \\pi \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin^ {2} x d x \\\\ = - 2 \\pi I _ {2} = - 2 \\pi \\cdot \\frac {1}{2} \\cdot \\frac {\\pi}{2} = - \\frac {\\pi^ {2}}{2}; \\\\ \\end{array}\n$$\n$$\n\\int_ {\\overline {{O A}}} \\sin 2 x d x + 2 \\left(x ^ {2} - 1\\right) y d y = \\int_ {0} ^ {\\pi} \\sin 2 x d x = - \\frac {1}{2} \\cos 2 x \\Big | _ {0} ^ {\\pi} = 0,\n$$",
     "故 $\\int_{L}\\sin 2x\\mathrm{d}x + 2(x^{2} - 1)y\\mathrm{d}y = -\\frac{\\pi^{2}}{2}.$"
    ],
    "keyPoints": [
     "格林公式补线",
     "化为定积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-17",
    "paperQuestionNumber": 17,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·条件极值",
    "type": "analysis",
    "question": "已知曲线 $C: \\left\\{ \\begin{array}{l} x^2 + y^2 - 2z^2 = 0, \\\\ x + y + 3z = 5, \\end{array} \\right.$ 求曲线 $C$ 上距离 $xOy$ 面最远的点和最近的点.",
    "correctAnswer": "最远点 $(-5,-5,5)$，最近点 $(1,1,1)$",
    "explanation": "【解】设 $P(x,y,z)$ 为曲线 $C$ 上任意一点， $P$ 到 $xOy$ 平面的距离为 $d = |z|$ ，\n\n令 $F(x,y,z) = z^2 +\\lambda (x^2 +y^2 -2z^2) + \\mu (x + y + 3z - 5)$\n\n$\\begin{cases} F_{x}^{\\prime} = 2\\lambda x + \\mu = 0,\\\\ F_{y}^{\\prime} = 2\\lambda y + \\mu = 0,\\\\ F_{z}^{\\prime} = 2z - 4\\lambda z + 3\\mu = 0,\\\\ F_{\\lambda}^{\\prime} = x^{2} + y^{2} - 2z^{2} = 0,\\\\ F_{\\mu}^{\\prime} = x + y + 3z - 5 = 0, \\end{cases}$ $x = 1$ ， $x = -5$ 中由 $\\left\\{ \\begin{array}{l}x = 1,\\\\ y = 1,\\\\ z = 1 \\end{array} \\right.$ 或 $y = -5$ $z = 5$ $F_{\\mu}^{\\prime} = x + y + 3z - 5 = 0,$\n\n故曲线 $C$ 到 $xOy$ 平面距离最近和最远的点分别为 $(1,1,1)$ 和 $(-5, - 5,5)$",
    "steps": [
     "设 $P(x,y,z)$ 为曲线 $C$ 上任意一点， $P$ 到 $xOy$ 平面的距离为 $d = |z|$ ，",
     "令 $F(x,y,z) = z^2 +\\lambda (x^2 +y^2 -2z^2) + \\mu (x + y + 3z - 5)$",
     "$\\begin{cases} F_{x}^{\\prime} = 2\\lambda x + \\mu = 0,\\\\ F_{y}^{\\prime} = 2\\lambda y + \\mu = 0,\\\\ F_{z}^{\\prime} = 2z - 4\\lambda z + 3\\mu = 0,\\\\ F_{\\lambda}^{\\prime} = x^{2} + y^{2} - 2z^{2} = 0,\\\\ F_{\\mu}^{\\prime} = x + y + 3z - 5 = 0, \\end{cases}$ $x = 1$ ， $x = -5$ 中由 $\\left\\{ \\begin{array}{l}x = 1,\\\\ y = 1,\\\\ z = 1 \\end{array} \\right.$ 或 $y = -5$ $z = 5$ $F_{\\mu}^{\\prime} = x + y + 3z - 5 = 0,$",
     "故曲线 $C$ 到 $xOy$ 平面距离最近和最远的点分别为 $(1,1,1)$ 和 $(-5, - 5,5)$"
    ],
    "keyPoints": [
     "拉格朗日乘数法",
     "距离平方作目标函数"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-18",
    "paperQuestionNumber": 18,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·变限积分与周期函数",
    "type": "analysis",
    "question": "设 $f(x)$ 是连续函数，\n\n(I) 利用定义证明函数 $F(x) = \\int_{0}^{x} f(t) \\, \\mathrm{d}t$ 可导，且 $F'(x) = f(x)$ ；\n(II) 当 $f(x)$ 是以 2 为周期的周期函数时, 证明 $G(x) = 2 \\int_{0}^{x} f(t) \\mathrm{d}t - x \\int_{0}^{2} f(t) \\mathrm{d}t$ 也是以 2 为周期的周期函数.",
    "correctAnswer": "证明见解析",
    "explanation": "【证明】（I） $\\Delta F(x) = F(x + \\Delta x) - F(x) = \\int_{0}^{x + \\Delta x} f(t) \\, \\mathrm{d}t - \\int_{0}^{x} f(t) \\, \\mathrm{d}t = \\int_{x}^{x + \\Delta x} f(t) \\, \\mathrm{d}t,$\n\n因为 $f(x)$ 连续，所以由积分中值定理\n\n$\\Delta F(x) = \\int_{x}^{x + \\Delta x}f(t)\\mathrm{d}t = f(\\xi)\\Delta x$ ，其中 $\\xi$ 位于 $x$ 与 $x + \\Delta x$ 之间，\n\n从而 $\\frac{\\Delta F(x)}{\\Delta x} = f(\\xi)$ ，于是 $\\lim_{\\Delta x \\to 0} \\frac{\\Delta F(x)}{\\Delta x} = \\lim_{\\Delta x \\to 0} f(\\xi) = f(x)$ ，即 $F'(x) = f(x)$\n\n（Ⅱ）设 $f(x + 2) = f(x)$ ，则\n\n$$\nG (x + 2) = 2 \\int_ {0} ^ {x + 2} f (t) d t - (x + 2) \\int_ {0} ^ {2} f (t) d t\n$$\n\n$$\n\\begin{array}{l} = 2 \\int_ {0} ^ {x} f (t) d t - x \\int_ {0} ^ {2} f (t) d t + 2 \\int_ {x} ^ {x + 2} f (t) d t - 2 \\int_ {0} ^ {2} f (t) d t \\\\ = G (x) + 2 \\int_ {x} ^ {x + 2} f (t) d t - 2 \\int_ {0} ^ {2} f (t) d t, \\\\ \\end{array}\n$$\n\n由周期函数的平移性质得 $\\int_{x}^{x + 2}f(t)\\mathrm{d}t = \\int_{0}^{2}f(t)\\mathrm{d}t$ ，于是 $2\\int_{x}^{x + 2}f(t)\\mathrm{d}t - 2\\int_{0}^{2}f(t)\\mathrm{d}t = 0$ 故 $G(x + 2) = G(x)$ ，即 $G(x)$ 是以2为周期的函数.",
    "steps": [
     "（I） $\\Delta F(x) = F(x + \\Delta x) - F(x) = \\int_{0}^{x + \\Delta x} f(t) \\, \\mathrm{d}t - \\int_{0}^{x} f(t) \\, \\mathrm{d}t = \\int_{x}^{x + \\Delta x} f(t) \\, \\mathrm{d}t,$\n因为 $f(x)$ 连续，所以由积分中值定理",
     "$\\Delta F(x) = \\int_{x}^{x + \\Delta x}f(t)\\mathrm{d}t = f(\\xi)\\Delta x$ ，其中 $\\xi$ 位于 $x$ 与 $x + \\Delta x$ 之间，",
     "从而 $\\frac{\\Delta F(x)}{\\Delta x} = f(\\xi)$ ，于是 $\\lim_{\\Delta x \\to 0} \\frac{\\Delta F(x)}{\\Delta x} = \\lim_{\\Delta x \\to 0} f(\\xi) = f(x)$ ，即 $F'(x) = f(x)$",
     "（Ⅱ）设 $f(x + 2) = f(x)$ ，则\n$$\nG (x + 2) = 2 \\int_ {0} ^ {x + 2} f (t) d t - (x + 2) \\int_ {0} ^ {2} f (t) d t\n$$\n$$\n\\begin{array}{l} = 2 \\int_ {0} ^ {x} f (t) d t - x \\int_ {0} ^ {2} f (t) d t + 2 \\int_ {x} ^ {x + 2} f (t) d t - 2 \\int_ {0} ^ {2} f (t) d t \\\\ = G (x) + 2 \\int_ {x} ^ {x + 2} f (t) d t - 2 \\int_ {0} ^ {2} f (t) d t, \\\\ \\end{array}\n$$",
     "由周期函数的平移性质得 $\\int_{x}^{x + 2}f(t)\\mathrm{d}t = \\int_{0}^{2}f(t)\\mathrm{d}t$ ，于是 $2\\int_{x}^{x + 2}f(t)\\mathrm{d}t - 2\\int_{0}^{2}f(t)\\mathrm{d}t = 0$ 故 $G(x + 2) = G(x)$ ，即 $G(x)$ 是以2为周期的函数."
    ],
    "keyPoints": [
     "导数定义",
     "积分中值定理",
     "周期函数积分性质"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-19",
    "paperQuestionNumber": 19,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·傅里叶级数",
    "type": "analysis",
    "question": "将函数 $f(x) = 1 - x^{2}(0\\leqslant x\\leqslant \\pi)$ 展开成余弦级数,并求 $\\sum_{n = 1}^{\\infty}\\frac{(-1)^{n - 1}}{n^2}$ 的和.",
    "correctAnswer": "$1-x^2=1-\\dfrac{\\pi^2}{3}+4\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n^2}\\cos nx\\ (0\\le x\\le\\pi)$；$\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n^2}=\\dfrac{\\pi^2}{12}$",
    "explanation": "【解】 将 $f(x)$ 进行偶延拓，则\n\n$$\n\\begin{array}{l} a _ {0} = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} f (x) d x = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} \\left(1 - x ^ {2}\\right) d x = 2 \\left(1 - \\frac {\\pi^ {2}}{3}\\right), \\\\ a _ {n} = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} f (x) \\cos n x d x = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} \\left(1 - x ^ {2}\\right) \\cos n x d x \\\\ = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} \\cos n x d x - \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} x ^ {2} \\cos n x d x = - \\frac {2}{n \\pi} \\int_ {0} ^ {\\pi} x ^ {2} d (\\sin n x) \\\\ = - \\frac {2 x ^ {2} \\sin n x}{n \\pi} \\Big | _ {0} ^ {\\pi} + \\frac {4}{n \\pi} \\int_ {0} ^ {\\pi} x \\sin n x d x = \\frac {4}{n \\pi} \\int_ {0} ^ {\\pi} x \\sin n x d x \\\\ = - \\frac {4}{n ^ {2} \\pi} \\int_ {0} ^ {\\pi} x d (\\cos n x) = - \\left. \\frac {4 x \\cos n x}{n ^ {2} \\pi} \\right| _ {0} ^ {\\pi} + \\frac {4}{n ^ {2} \\pi} \\int_ {0} ^ {\\pi} \\cos n x d x \\\\ = \\frac {4 (- 1) ^ {n + 1}}{n ^ {2}} (n = 1, 2, \\dots); \\\\ \\end{array}\n$$\n\n$b_{n} = 0(n = 1,2,\\dots)$ ，于是 $f(x) = 1 - x^{2}$ 的余弦级数为\n\n$$\n1 - x ^ {2} = 1 - \\frac {\\pi^ {2}}{3} + \\sum_ {n = 1} ^ {\\infty} \\frac {4 (- 1) ^ {n + 1}}{n ^ {2}} \\cos n x \\quad (0 \\leqslant x \\leqslant \\pi),\n$$\n\n令 $x = 0$ ，则 $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n^{2}} = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n^{2}} = \\frac{\\pi^{2}}{12}$ .",
    "steps": [
     "将 $f(x)$ 进行偶延拓，则\n$$\n\\begin{array}{l} a _ {0} = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} f (x) d x = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} \\left(1 - x ^ {2}\\right) d x = 2 \\left(1 - \\frac {\\pi^ {2}}{3}\\right), \\\\ a _ {n} = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} f (x) \\cos n x d x = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} \\left(1 - x ^ {2}\\right) \\cos n x d x \\\\ = \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} \\cos n x d x - \\frac {2}{\\pi} \\int_ {0} ^ {\\pi} x ^ {2} \\cos n x d x = - \\frac {2}{n \\pi} \\int_ {0} ^ {\\pi} x ^ {2} d (\\sin n x) \\\\ = - \\frac {2 x ^ {2} \\sin n x}{n \\pi} \\Big | _ {0} ^ {\\pi} + \\frac {4}{n \\pi} \\int_ {0} ^ {\\pi} x \\sin n x d x = \\frac {4}{n \\pi} \\int_ {0} ^ {\\pi} x \\sin n x d x \\\\ = - \\frac {4}{n ^ {2} \\pi} \\int_ {0} ^ {\\pi} x d (\\cos n x) = - \\left. \\frac {4 x \\cos n x}{n ^ {2} \\pi} \\right| _ {0} ^ {\\pi} + \\frac {4}{n ^ {2} \\pi} \\int_ {0} ^ {\\pi} \\cos n x d x \\\\ = \\frac {4 (- 1) ^ {n + 1}}{n ^ {2}} (n = 1, 2, \\dots); \\\\ \\end{array}\n$$",
     "$b_{n} = 0(n = 1,2,\\dots)$ ，于是 $f(x) = 1 - x^{2}$ 的余弦级数为\n$$\n1 - x ^ {2} = 1 - \\frac {\\pi^ {2}}{3} + \\sum_ {n = 1} ^ {\\infty} \\frac {4 (- 1) ^ {n + 1}}{n ^ {2}} \\cos n x \\quad (0 \\leqslant x \\leqslant \\pi),\n$$",
     "令 $x = 0$ ，则 $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n^{2}} = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n^{2}} = \\frac{\\pi^{2}}{12}$ ."
    ],
    "keyPoints": [
     "偶延拓",
     "余弦级数系数",
     "代特殊点求数项级数和"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2008-20",
    "paperQuestionNumber": 20,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "analysis",
    "question": "设 $\\alpha, \\beta$ 为3维列向量，矩阵 $A = \\alpha \\alpha^{\\mathrm{T}} + \\beta \\beta^{\\mathrm{T}}$ ，其中 $\\alpha^{\\mathrm{T}}, \\beta^{\\mathrm{T}}$ 分别是 $\\alpha, \\beta$ 的转置.证明：\n\n(I) 秩 $r(A) \\leqslant 2$ ;\n（Ⅱ）若 $\\alpha ,\\beta$ 线性相关，则秩 $r(A) < 2$",
    "correctAnswer": "证明见解析",
    "explanation": "【证明】 $(\\mathrm{I})r(\\mathbf{A}) = r(\\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} + \\pmb {\\beta}\\pmb{\\beta}^{\\mathrm{T}})\\leqslant r(\\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}) + r(\\pmb {\\beta}\\pmb{\\beta}^{\\mathrm{T}})$\n\n$$\n= r (\\boldsymbol {\\alpha}) + r (\\boldsymbol {\\beta}) \\leqslant 1 + 1 = 2;\n$$\n\n（Ⅱ）若 $\\alpha, \\beta$ 线性相关，则 $\\alpha, \\beta$ 成比例，不妨设 $\\beta = k\\alpha$\n\n则 $\\mathbf{A} = \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} + \\pmb{\\beta}\\pmb{\\beta}^{\\mathrm{T}} = (1 + k^{2})\\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}},$\n\n于是 $r(\\mathbf{A}) = r[(1 + k^2)\\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}] = r(\\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}) = r(\\pmb{\\alpha})\\leqslant 1 <   2.$\n\n方法点评：本题需要熟悉矩阵秩的性质及向量相关性质，\n\n研究矩阵秩时，注意以下性质的使用：\n\n（1）当出现矩阵加减时，往往使用 $r(\\mathbf{A} \\pm \\mathbf{B}) \\leqslant r(\\mathbf{A}) + r(\\mathbf{B})$\n（2）若出现 $\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}$ 时，往往使用 $r(\\mathbf{A}^{\\mathrm{T}}\\mathbf{A}) = r(\\mathbf{A}\\mathbf{A}^{\\mathrm{T}}) = r(\\mathbf{A})$\n（3）若出现 $\\mathbf{AB}$ 时，往往使用 $r(\\mathbf{AB})\\leqslant \\min \\{r(\\mathbf{A}),r(\\mathbf{B})\\}$\n（4）若出现 $\\mathbf{AB} = \\mathbf{0}$ 时，往往使用 $r(\\mathbf{A}) + r(\\mathbf{B})\\leqslant n$",
    "steps": [
     "$(\\mathrm{I})r(\\mathbf{A}) = r(\\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} + \\pmb {\\beta}\\pmb{\\beta}^{\\mathrm{T}})\\leqslant r(\\pmb {\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}) + r(\\pmb {\\beta}\\pmb{\\beta}^{\\mathrm{T}})$\n$$\n= r (\\boldsymbol {\\alpha}) + r (\\boldsymbol {\\beta}) \\leqslant 1 + 1 = 2;\n$$",
     "（Ⅱ）若 $\\alpha, \\beta$ 线性相关，则 $\\alpha, \\beta$ 成比例，不妨设 $\\beta = k\\alpha$",
     "则 $\\mathbf{A} = \\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}} + \\pmb{\\beta}\\pmb{\\beta}^{\\mathrm{T}} = (1 + k^{2})\\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}},$",
     "于是 $r(\\mathbf{A}) = r[(1 + k^2)\\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}] = r(\\pmb{\\alpha}\\pmb{\\alpha}^{\\mathrm{T}}) = r(\\pmb{\\alpha})\\leqslant 1 <   2.$"
    ],
    "keyPoints": [
     "$r(A+B)\\le r(A)+r(B)$",
     "$r(\\alpha\\alpha^{\\mathrm T})\\le1$"
    ],
    "difficulty": "简单",
    "tags": [
     "2008真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2008-21",
    "paperQuestionNumber": 21,
    "score": 12,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组·克拉默法则与通解",
    "type": "analysis",
    "question": "设 $n$ 元线性方程组 $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ ，其中\n\n$$\n\\boldsymbol {A} = \\left( \\begin{array}{c c c c c} 2 a & 1 & & & \\\\ a ^ {2} & 2 a & 1 & & \\\\ & \\ddots & \\ddots & \\ddots & \\\\ & & a ^ {2} & 2 a & 1 \\\\ & & & a ^ {2} & 2 a \\end{array} \\right), \\quad \\boldsymbol {x} = \\left( \\begin{array}{c} x _ {1} \\\\ x _ {2} \\\\ \\vdots \\\\ x _ {n} \\end{array} \\right), \\quad \\boldsymbol {b} = \\left( \\begin{array}{c} 1 \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{array} \\right).\n$$\n\n(I) 证明行列式 $|\\mathbf{A}| = (n + 1)a^{n}$ ;\n（Ⅱ）当 $a$ 为何值时，该方程组有唯一解，并求 $x_{1}$\n（Ⅲ）当 $a$ 为何值时，该方程组有无穷多解，并求通解",
    "correctAnswer": "（Ⅰ）证明见解析；（Ⅱ）$a\\ne0$ 时有唯一解，$x_1=\\dfrac{n}{(n+1)a}$；（Ⅲ）$a=0$ 时有无穷多解，通解 $x=k(1,0,\\cdots,0)^{\\mathrm T}+(0,1,0,\\cdots,0)^{\\mathrm T}$（$k$ 任意）",
    "explanation": "【解】（I）方法一 数学归纳法\n\n当 $n = 1$ 时， $\\left|\\mathbf{A}\\right| = D_{1} = 2a$ ，结论显然成立；\n\n设当 $n = k$ 时， $\\left|\\mathbf{A}\\right| = D_k = (k + 1)a^k$\n\n当 $n = k + 1$ 时， $\\left|\\mathbf{A}\\right| = D_{k + 1} = 2aD_k - a^2 D_{k - 1} = 2a(k + 1)a^k -ka^{k + 1}$\n\n$$\n= 2 (k + 1) a ^ {k + 1} - k a ^ {k + 1} = (k + 2) a ^ {k + 1},\n$$\n\n由数学归纳法，对一切的自然数 $n$ ，有 $\\mid A\\mid = (n + 1)a^n$\n\n方法二 $|\\mathbf{A}| = \\left| \\begin{array}{ccccc}2a & 1 & 0 & \\dots & 0\\\\ a^2 & 2a & 1 & \\dots & 0\\\\ 0 & a^2 & 2a & \\dots & 0\\\\ \\vdots & \\vdots & \\vdots & & \\vdots \\\\ 0 & 0 & 0 & \\dots & 1\\\\ 0 & 0 & 0 & \\dots & 2a \\end{array} \\right| = \\left| \\begin{array}{ccccc}2a & 1 & 0 & \\dots & 0\\\\ 0 & \\frac{3a}{2} & 1 & \\dots & 0\\\\ 0 & a^2 & 2a & \\dots & 0\\\\ \\vdots & \\vdots & \\vdots & & \\vdots \\\\ 0 & 0 & 0 & \\dots & 1\\\\ 0 & 0 & 0 & \\dots & 2a \\end{array} \\right|$\n\n$$\n= \\dots = \\left| \\begin{array}{c c c c c} 2 a & 1 & 0 & \\dots & 0 \\\\ 0 & \\frac {3 a}{2} & 1 & \\dots & 0 \\\\ 0 & 0 & \\frac {4 a}{3} & \\dots & 0 \\\\ \\vdots & \\vdots & \\vdots & & \\vdots \\\\ 0 & 0 & 0 & \\dots & 1 \\\\ 0 & 0 & 0 & \\dots & \\frac {(n + 1) a}{n} \\end{array} \\right| = (n + 1) a ^ {n}.\n$$\n\n方法三 令 $D_{n} = |\\mathbf{A}|$ ，将 $D_{n}$ 按第一列展开，得 $D_{n} = 2aD_{n - 1} - a^{2}D_{n - 2}$\n\n从而 $D_{n} - aD_{n - 1} = a(D_{n - 1} - aD_{n - 2})$ ，由递推关系得\n\n$$\nD _ {n} - a D _ {n - 1} = a \\left(D _ {n - 1} - a D _ {n - 2}\\right) = \\dots = a ^ {n - 2} \\left(D _ {2} - a D _ {1}\\right) = a ^ {n},\n$$\n\n于是 $D_{n} = aD_{n - 1} + a^{n} = a(aD_{n - 2} + a^{n - 1}) + a^{n} = a^{2}D_{n - 2} + 2a^{n}$\n\n$$\n= \\dots = a ^ {n - 1} D _ {1} + (n - 1) a ^ {n} = (n + 1) a ^ {n}.\n$$\n\n（Ⅱ）当 $r(\\mathbf{A}) = n$ 或 $|\\mathbf{A}| \\neq 0$ ，即 $a \\neq 0$ 时，方程组有唯一解，\n\n由 $D_{1} = \\left| \\begin{array}{ccccc}1 & 1 & 0 & \\dots & 0\\\\ 0 & 2a & 1 & \\dots & 0\\\\ 0 & a^{2} & 2a & \\dots & 0\\\\ \\vdots & \\vdots & \\vdots & & \\vdots \\\\ 0 & 0 & 0 & \\dots & 2a \\end{array} \\right| = na^{n - 1}$ ，得 $x_{1} = \\frac{D_{1}}{D} = \\frac{n}{(n + 1)a}.$\n\n（Ⅲ）当 $r(\\mathbf{A}) < n$ 或 $|\\mathbf{A}| = 0$ ，即 $a = 0$ 时，方程组 $\\mathbf{AX} = \\mathbf{b}$ 有无数个解，\n\n由 $\\overline{\\mathbf{A}} = \\begin{bmatrix} 0 & 1 & 0 & \\dots & 0 & 1 \\\\ 0 & 0 & 1 & \\dots & 0 & 0 \\\\ \\vdots & \\vdots & \\vdots & & \\vdots & \\vdots \\\\ 0 & 0 & 0 & \\dots & 1 & 0 \\\\ 0 & 0 & 0 & \\dots & 0 & 0 \\end{bmatrix}$ , 得通解为 $\\mathbf{X} = C\\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{bmatrix} + \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{bmatrix}$ (C为任意常数).\n\n方法点评：本题需要特别注意三对角行列式的计算方法，通常三对角行列式的计算方法有按行（或列）展开、归纳法等.",
    "steps": [
     "（I）数学归纳法：当 $n = 1$ 时， $\\left|\\mathbf{A}\\right| = D_{1} = 2a$ ，结论显然成立；",
     "设当 $n = k$ 时， $\\left|\\mathbf{A}\\right| = D_k = (k + 1)a^k$",
     "当 $n = k + 1$ 时， $\\left|\\mathbf{A}\\right| = D_{k + 1} = 2aD_k - a^2 D_{k - 1} = 2a(k + 1)a^k -ka^{k + 1}$\n$$\n= 2 (k + 1) a ^ {k + 1} - k a ^ {k + 1} = (k + 2) a ^ {k + 1},\n$$",
     "由数学归纳法，对一切的自然数 $n$ ，有 $\\mid A\\mid = (n + 1)a^n$\n（Ⅱ）当 $r(\\mathbf{A}) = n$ 或 $|\\mathbf{A}| \\neq 0$ ，即 $a \\neq 0$ 时，方程组有唯一解，",
     "由 $D_{1} = \\left| \\begin{array}{ccccc}1 & 1 & 0 & \\dots & 0\\\\ 0 & 2a & 1 & \\dots & 0\\\\ 0 & a^{2} & 2a & \\dots & 0\\\\ \\vdots & \\vdots & \\vdots & & \\vdots \\\\ 0 & 0 & 0 & \\dots & 2a \\end{array} \\right| = na^{n - 1}$ ，得 $x_{1} = \\frac{D_{1}}{D} = \\frac{n}{(n + 1)a}.$",
     "（Ⅲ）当 $r(\\mathbf{A}) < n$ 或 $|\\mathbf{A}| = 0$ ，即 $a = 0$ 时，方程组 $\\mathbf{AX} = \\mathbf{b}$ 有无数个解，",
     "由 $\\overline{\\mathbf{A}} = \\begin{bmatrix} 0 & 1 & 0 & \\dots & 0 & 1 \\\\ 0 & 0 & 1 & \\dots & 0 & 0 \\\\ \\vdots & \\vdots & \\vdots & & \\vdots & \\vdots \\\\ 0 & 0 & 0 & \\dots & 1 & 0 \\\\ 0 & 0 & 0 & \\dots & 0 & 0 \\end{bmatrix}$ , 得通解为 $\\mathbf{X} = C\\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{bmatrix} + \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{bmatrix}$ (C为任意常数)."
    ],
    "keyPoints": [
     "三对角行列式递推",
     "克拉默法则",
     "非齐次方程组通解"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2008-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·离散与连续混合的和的分布",
    "type": "analysis",
    "question": "设随机变量 $X$ 与 $Y$ 相互独立， $X$ 的概率分布为 $P\\{X = i\\} = \\frac{1}{3} (i = -1,0,1), Y$ 的概率密度为 $f_{Y}(y) = \\begin{cases} 1, & 0 \\leqslant y < 1, \\\\ 0, & \\text{其他}, \\end{cases}$ 记 $Z = X + Y$ .\n\n(I) 求 $P\\left\\{Z \\leqslant \\frac{1}{2} \\mid X = 0\\right\\}$ ;\n（Ⅱ）求 $Z$ 的概率密度 $f_{Z}(z)$",
    "correctAnswer": "（Ⅰ）$\\dfrac12$；（Ⅱ）$f_Z(z)=\\begin{cases}\\frac13,&-1\\le z<2\\\\0,&\\text{其他}\\end{cases}$",
    "explanation": "【解】（I） $P\\left\\{Z \\leqslant \\frac{1}{2} \\mid X = 0\\right\\} = P\\left\\{Y \\leqslant \\frac{1}{2}\\right\\} = \\int_{0}^{\\frac{1}{2}} 1 \\, \\mathrm{d}y = \\frac{1}{2}$ .\n\n$(\\mathrm{II})F_{Z}(z) = P\\{Z\\leqslant z\\} = P\\{X + Y\\leqslant z\\}$\n\n当 $z < -1$ 时， $F_{Z}(z) = 0$\n\n当 $z \\geqslant 2$ 时， $F_{Z}(z) = 1$\n\n当 $-1\\leqslant z <   2$ 时，\n\n$$\n\\begin{array}{l} F _ {Z} (z) = P \\{X = - 1 \\} \\cdot P \\{X + Y \\leqslant z \\mid X = - 1 \\} + P \\{X = 0 \\} \\cdot P \\{X + Y \\leqslant z \\mid X = 0 \\} + \\\\ P \\{X = 1 \\} \\cdot P \\{X + Y \\leqslant z \\mid X = 1 \\} \\\\ = \\frac {1}{3} P \\{Y \\leqslant z + 1 \\} + \\frac {1}{3} P \\{Y \\leqslant z \\} + \\frac {1}{3} P \\{Y \\leqslant z - 1 \\}, \\\\ \\end{array}\n$$\n\n当 $-1\\leqslant z <   0$ 时， $F_{Z}(z) = \\frac{1}{3} P\\{Y\\leqslant z + 1\\} = \\frac{1}{3}\\int_{0}^{z + 1}\\mathrm{d}y = \\frac{1}{3} (z + 1);$\n\n当 $0 \\leqslant z < 1$ 时， $F_{Z}(z) = \\frac{1}{3} + \\frac{1}{3} P\\{Y \\leqslant z\\} = \\frac{1}{3} + \\frac{1}{3} \\int_{0}^{z} \\mathrm{d}y = \\frac{1}{3} (z + 1)$\n\n当 $1 \\leqslant z < 2$ 时， $F_{Z}(z) = \\frac{2}{3} + \\frac{1}{3} P\\{Y \\leqslant z - 1\\} = \\frac{2}{3} + \\frac{1}{3} \\int_{0}^{z - 1} \\mathrm{d}y = \\frac{1}{3} (z + 1)$ ，\n\n从而 $F_{Z}(z) = \\left\\{ \\begin{array}{ll}0, & z < - 1,\\\\ \\frac{1}{3} (z + 1), & -1\\leqslant z < 2,\\\\ 1, & z\\geqslant 2. \\end{array} \\right.$\n\n故 $f_{Z}(z) = \\left\\{ \\begin{array}{ll} \\frac{1}{3}, & -1 < z < 2, \\\\ 0, & \\text{其他}. \\end{array} \\right.$\n\n方法点评：设随机变量 $X$ 为离散型，其分布律为 $P\\{X = x_i\\} = p_i (i = 1,2,\\dots,m)$ ，而随机变量 $Y$ 为连续型，其分布函数为 $f(x)$ ，且 $X, Y$ 独立，求 $Z = X + Y$ 的分布函数时往往使用全概率公式，即\n\n$$\n\\begin{array}{l} F _ {Z} (z) = P \\{Z \\leqslant z \\} = P \\{X + Y \\leqslant z \\} \\\\ = P \\{X = x _ {1} \\} P \\{X + Y \\leqslant z \\mid X = x _ {1} \\} + \\dots + P \\{X = x _ {m} \\} P \\{X + Y \\leqslant z \\mid X = x _ {n} \\}. \\\\ \\end{array}\n$$",
    "steps": [
     "（I） $P\\left\\{Z \\leqslant \\frac{1}{2} \\mid X = 0\\right\\} = P\\left\\{Y \\leqslant \\frac{1}{2}\\right\\} = \\int_{0}^{\\frac{1}{2}} 1 \\, \\mathrm{d}y = \\frac{1}{2}$ .",
     "$(\\mathrm{II})F_{Z}(z) = P\\{Z\\leqslant z\\} = P\\{X + Y\\leqslant z\\}$\n当 $z < -1$ 时， $F_{Z}(z) = 0$\n当 $z \\geqslant 2$ 时， $F_{Z}(z) = 1$",
     "当 $-1\\leqslant z <   2$ 时，\n$$\n\\begin{array}{l} F _ {Z} (z) = P \\{X = - 1 \\} \\cdot P \\{X + Y \\leqslant z \\mid X = - 1 \\} + P \\{X = 0 \\} \\cdot P \\{X + Y \\leqslant z \\mid X = 0 \\} + \\\\ P \\{X = 1 \\} \\cdot P \\{X + Y \\leqslant z \\mid X = 1 \\} \\\\ = \\frac {1}{3} P \\{Y \\leqslant z + 1 \\} + \\frac {1}{3} P \\{Y \\leqslant z \\} + \\frac {1}{3} P \\{Y \\leqslant z - 1 \\}, \\\\ \\end{array}\n$$",
     "当 $-1\\leqslant z <   0$ 时， $F_{Z}(z) = \\frac{1}{3} P\\{Y\\leqslant z + 1\\} = \\frac{1}{3}\\int_{0}^{z + 1}\\mathrm{d}y = \\frac{1}{3} (z + 1);$",
     "当 $0 \\leqslant z < 1$ 时， $F_{Z}(z) = \\frac{1}{3} + \\frac{1}{3} P\\{Y \\leqslant z\\} = \\frac{1}{3} + \\frac{1}{3} \\int_{0}^{z} \\mathrm{d}y = \\frac{1}{3} (z + 1)$",
     "当 $1 \\leqslant z < 2$ 时， $F_{Z}(z) = \\frac{2}{3} + \\frac{1}{3} P\\{Y \\leqslant z - 1\\} = \\frac{2}{3} + \\frac{1}{3} \\int_{0}^{z - 1} \\mathrm{d}y = \\frac{1}{3} (z + 1)$ ，",
     "从而 $F_{Z}(z) = \\left\\{ \\begin{array}{ll}0, & z < - 1,\\\\ \\frac{1}{3} (z + 1), & -1\\leqslant z < 2,\\\\ 1, & z\\geqslant 2. \\end{array} \\right.$\n故 $f_{Z}(z) = \\left\\{ \\begin{array}{ll} \\frac{1}{3}, & -1 < z < 2, \\\\ 0, & \\text{其他}. \\end{array} \\right.$"
    ],
    "keyPoints": [
     "全概率公式",
     "条件概率",
     "卷积"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2008-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计·无偏性与方差",
    "type": "analysis",
    "question": "设 $X_{1}, X_{2}, \\dots, X_{n}$ 是总体 $N(\\mu, \\sigma^{2})$ 的简单随机样本，记\n\n$$\n\\bar {X} = \\frac {1}{n} \\sum_ {i = 1} ^ {n} X _ {i}, \\quad S ^ {2} = \\frac {1}{n - 1} \\sum_ {i = 1} ^ {n} \\left(X _ {i} - \\bar {X}\\right) ^ {2}, \\quad T = \\bar {X} ^ {2} - \\frac {1}{n} S ^ {2}.\n$$\n\n(I) 证明 $T$ 是 $\\mu^2$ 的无偏估计量；\n（Ⅱ）当 $\\mu = 0, \\sigma = 1$ 时，求 $D(T)$",
    "correctAnswer": "（Ⅰ）证明见解析；（Ⅱ）$D(T)=\\dfrac{2}{n(n-1)}$",
    "explanation": "【解】（I）由 $\\overline{X} \\sim N\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$ ，得 $E(\\overline{X}^2) = D(\\overline{X}) + [E(\\overline{X})]^2 = \\frac{\\sigma^2}{n} + \\mu^2$\n\n再由 $E(S^2) = \\sigma^2$ ，得 $E(T) = E(\\overline{X}^2) - \\frac{1}{n} E(S^2) = \\frac{\\sigma^2}{n} +\\mu^2 -\\frac{\\sigma^2}{n} = \\mu^2.$\n\n于是 $T = \\overline{X}^2 -\\frac{1}{n} S^2$ 为 $\\mu^2$ 的无偏估计量.\n\n（Ⅱ）当 $\\mu = 0, \\sigma = 1$ 时， $\\overline{X} \\sim N\\left(0, \\frac{1}{n}\\right)$ ，标准化得 $\\sqrt{n}\\overline{X} \\sim N(0,1)$ ，于是 $n\\overline{X}^2 \\sim \\chi^2(1)$\n\n又 $\\frac{(n - 1)S^2}{\\sigma^2} = (n - 1)S^2 \\sim \\chi^2(n - 1)$ ，且 $\\overline{X}$ 与 $S^2$ 独立，得\n\n$$\n\\begin{array}{l} D (T) = D \\left(\\bar {X} ^ {2}\\right) + \\frac {1}{n ^ {2}} D \\left(S ^ {2}\\right) = \\frac {1}{n ^ {2}} D \\left(n \\bar {X} ^ {2}\\right) + \\frac {1}{n ^ {2} (n - 1) ^ {2}} D [ (n - 1) S ^ {2} ] \\\\ = \\frac {2}{n ^ {2}} + \\frac {2 (n - 1)}{n ^ {2} (n - 1) ^ {2}} = \\frac {2}{n ^ {2}} + \\frac {2}{n ^ {2} (n - 1)} = \\frac {2}{n (n - 1)}. \\\\ \\end{array}\n$$",
    "steps": [
     "（I）由 $\\overline{X} \\sim N\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$ ，得 $E(\\overline{X}^2) = D(\\overline{X}) + [E(\\overline{X})]^2 = \\frac{\\sigma^2}{n} + \\mu^2$",
     "再由 $E(S^2) = \\sigma^2$ ，得 $E(T) = E(\\overline{X}^2) - \\frac{1}{n} E(S^2) = \\frac{\\sigma^2}{n} +\\mu^2 -\\frac{\\sigma^2}{n} = \\mu^2.$",
     "于是 $T = \\overline{X}^2 -\\frac{1}{n} S^2$ 为 $\\mu^2$ 的无偏估计量.",
     "（Ⅱ）当 $\\mu = 0, \\sigma = 1$ 时， $\\overline{X} \\sim N\\left(0, \\frac{1}{n}\\right)$ ，标准化得 $\\sqrt{n}\\overline{X} \\sim N(0,1)$ ，于是 $n\\overline{X}^2 \\sim \\chi^2(1)$",
     "又 $\\frac{(n - 1)S^2}{\\sigma^2} = (n - 1)S^2 \\sim \\chi^2(n - 1)$ ，且 $\\overline{X}$ 与 $S^2$ 独立，得\n$$\n\\begin{array}{l} D (T) = D \\left(\\bar {X} ^ {2}\\right) + \\frac {1}{n ^ {2}} D \\left(S ^ {2}\\right) = \\frac {1}{n ^ {2}} D \\left(n \\bar {X} ^ {2}\\right) + \\frac {1}{n ^ {2} (n - 1) ^ {2}} D [ (n - 1) S ^ {2} ] \\\\ = \\frac {2}{n ^ {2}} + \\frac {2 (n - 1)}{n ^ {2} (n - 1) ^ {2}} = \\frac {2}{n ^ {2}} + \\frac {2}{n ^ {2} (n - 1)} = \\frac {2}{n (n - 1)}. \\\\ \\end{array}\n$$"
    ],
    "keyPoints": [
     "无偏估计",
     "$\\overline X$ 与 $S^2$ 独立",
     "$\\chi^2$ 分布方差"
    ],
    "difficulty": "中等",
    "tags": [
     "2008真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 },
 {
  "id": "paper-math1-2007",
  "year": 2007,
  "domain": "math",
  "category": "数一",
  "paperType": "real",
  "badgeLabel": "2007 全国统考",
  "title": "2007 年全国硕士研究生招生考试 · 数学（一）真题",
  "subtitle": "全国统考 · 代码 301 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2007 年数一全国统考真题整卷，共 24 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/TsekaLuk/Kaoyan-Math1-Papers/main/papers/2007年考研数学(一)真题.md",
   "https://raw.githubusercontent.com/fjh1997/China-NPEE-math/master/数一/2007考研数一真题及解析.pdf",
   "https://csgraduates.com/study_methods/math_old/2007/1/"
  ],
  "questions": [
   {
    "id": "m1-2007-01",
    "paperQuestionNumber": 1,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "函数极限·无穷小的比较",
    "type": "choice",
    "question": "当 $x \\to 0^{+}$ 时，与 $\\sqrt{x}$ 等价的无穷小量是( )",
    "options": [
     "A. $1 - \\mathrm{e}^{\\sqrt{x}}$",
     "B. $\\ln \\frac{1 + x}{1 - \\sqrt{x}}$",
     "C. $\\sqrt{1 + \\sqrt{x}} - 1$",
     "D. $1 - \\cos \\sqrt{x}$"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 (B).\n\n【解】 $\\ln \\frac{1 + x}{1 - \\sqrt{x}} = \\ln (1 + x) - \\ln (1 - \\sqrt{x})$\n\n由 $\\ln (1 + x)\\sim x,\\ln (1 - \\sqrt{x})\\sim -\\sqrt{x}$ ，得 $\\ln {\\frac{1 + x}{1 - \\sqrt{x}}}\\sim \\sqrt{x}$ ，应选(B).",
    "steps": [
     "$\\ln \\frac{1 + x}{1 - \\sqrt{x}} = \\ln (1 + x) - \\ln (1 - \\sqrt{x})$",
     "由 $\\ln (1 + x)\\sim x,\\ln (1 - \\sqrt{x})\\sim -\\sqrt{x}$ ，得 $\\ln {\\frac{1 + x}{1 - \\sqrt{x}}}\\sim \\sqrt{x}$ ，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "等价无穷小",
     "对数函数拆分"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-02",
    "paperQuestionNumber": 2,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·曲线的渐近线",
    "type": "choice",
    "question": "曲线 $y = \\frac{1}{x} + \\ln (1 + \\mathrm{e}^{x})$ 渐近线的条数为（ ）",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】由 $\\lim_{x\\to 0}f(x) = \\infty$ ，得 $x = 0$ 为 $y = \\frac{1}{x} +\\ln (1 + \\mathrm{e}^{x})$ 的铅直渐近线；\n\n由 $\\lim_{x\\to -\\infty}f(x) = 0,\\lim_{x\\to +\\infty}f(x) = +\\infty$ ，得 $y = 0$ 为 $y = \\frac{1}{x} +\\ln (1 + \\mathrm{e}^{x})$ 的水平渐近线；\n\n由 $\\lim_{x\\to +\\infty}\\frac{f(x)}{x} = 1,\\lim_{x\\to +\\infty}[f(x) - x] = \\lim_{x\\to +\\infty}\\ln \\frac{1 + \\mathrm{e}^x}{\\mathrm{e}^x} = 0$ ，得 $y = x$ 为 $y = \\frac{1}{x} +\\ln (1 + \\mathrm{e}^{x})$\n\n的斜渐近线，于是曲线 $y = \\frac{1}{x} +\\ln (1 + \\mathrm{e}^{x})$ 有3条渐近线，应选(D).\n\n方法点评：曲线的渐近线共有三种类型：\n\n水平渐近线：若 $\\lim_{x\\to \\infty}f(x) = A$ ，则 $y = A$ 为 $y = f(x)$ 的水平渐近线；\n\n铅直渐近线：若 $\\lim_{x\\to a}f(x) = \\infty$ ，则 $x = a$ 为 $y = f(x)$ 的铅直渐近线（ $f(x)$ 的间断点处才可能产生铅直渐近线）；\n\n斜渐近线：设 $\\lim_{x\\to \\infty}\\frac{f(x)}{x} = a(\\neq 0,\\infty),\\lim_{x\\to \\infty}[f(x) - ax] = b$ ，则 $y = ax + b$ 为曲线 $y = f(x)$ 的斜渐近线.",
    "steps": [
     "由 $\\lim_{x\\to 0}f(x) = \\infty$ ，得 $x = 0$ 为 $y = \\frac{1}{x} +\\ln (1 + \\mathrm{e}^{x})$ 的铅直渐近线；",
     "由 $\\lim_{x\\to -\\infty}f(x) = 0,\\lim_{x\\to +\\infty}f(x) = +\\infty$ ，得 $y = 0$ 为 $y = \\frac{1}{x} +\\ln (1 + \\mathrm{e}^{x})$ 的水平渐近线；",
     "由 $\\lim_{x\\to +\\infty}\\frac{f(x)}{x} = 1,\\lim_{x\\to +\\infty}[f(x) - x] = \\lim_{x\\to +\\infty}\\ln \\frac{1 + \\mathrm{e}^x}{\\mathrm{e}^x} = 0$ ，得 $y = x$ 为 $y = \\frac{1}{x} +\\ln (1 + \\mathrm{e}^{x})$",
     "的斜渐近线，于是曲线 $y = \\frac{1}{x} +\\ln (1 + \\mathrm{e}^{x})$ 有3条渐近线，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "铅直渐近线",
     "水平渐近线",
     "斜渐近线"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-03",
    "paperQuestionNumber": 3,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分的几何意义",
    "type": "choice",
    "question": "如图,连续函数 $y = f(x)$ 在区间 $[-3, -2]$ , $[2, 3]$ 上的图形分别是直径为 1 的上、下半圆周,在区间 $[-2, 0]$ , $[0, 2]$ 上的图形分别是直径为 2 的下、上半圆周. 设 $F(x) = \\int_{0}^{x} f(t) \\mathrm{d}t$ ，则下列结论正确的是( )\n\n【图】图示为 $y=f(x)$ 在 $[-3,3]$ 上的图形：$[-3,-2]$ 上是以 $(-2.5,0)$ 为圆心、半径 $\\frac12$ 的上半圆周；$[-2,0]$ 上是以 $(-1,0)$ 为圆心、半径 1 的下半圆周；$[0,2]$ 上是以 $(1,0)$ 为圆心、半径 1 的上半圆周；$[2,3]$ 上是以 $(2.5,0)$ 为圆心、半径 $\\frac12$ 的下半圆周。",
    "options": [
     "A. $F(3) = -\\frac{3}{4} F(-2)$",
     "B. $F(3) = \\frac{5}{4} F(2)$",
     "C. $F(-3) = \\frac{3}{4} F(2)$",
     "D. $F(-3) = -\\frac{5}{4} F(-2)$"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】方法一 因为 $f(x)$ 是奇函数，所以 $F(x) = \\int_{0}^{x}f(t)\\mathrm{d}t$ 为偶函数，\n\n于是 $F(-3) = F(3), F(-2) = F(2)$ ，根据定积分的几何意义，得\n\n$$\nF (2) = \\frac {1}{2} \\cdot \\pi \\cdot 1 ^ {2} = \\frac {\\pi}{2}, \\quad F (3) = \\frac {\\pi}{2} - \\frac {1}{2} \\cdot \\pi \\cdot \\left(\\frac {1}{2}\\right) ^ {2} = \\frac {3 \\pi}{8}, \\quad F (- 3) = \\frac {3}{4} F (2),\n$$\n\n应选(C).\n\n方法二 根据定积分的几何意义，得\n\n$$\nF (- 3) = \\int_ {0} ^ {- 3} f (t) d t = - \\int_ {- 3} ^ {0} f (t) d t = - \\left(\\frac {\\pi}{8} - \\frac {\\pi}{2}\\right) = \\frac {3 \\pi}{8},\n$$\n\n$$\nF (- 2) = \\int_ {0} ^ {- 2} f (t) \\mathrm {d} t = - \\int_ {- 2} ^ {0} f (t) \\mathrm {d} t = - \\left(- \\frac {\\pi}{2}\\right) = \\frac {\\pi}{2},\n$$\n\n$F(2) = \\int_{0}^{2}f(t)\\mathrm{d}t = \\frac{\\pi}{2},\\quad F(3) = \\int_{0}^{3}f(t)\\mathrm{d}t = \\frac{\\pi}{2} -\\frac{\\pi}{8} = \\frac{3\\pi}{8}$ 应选(C).\n\n方法点评：本题考查定积分的几何意义.\n\n当曲线位于 $x$ 轴上方时，定积分的值与曲边梯形面积的值相等；当曲线位于 $x$ 轴下方时，定积分的值与曲边梯形面积的值互为相反数.",
    "steps": [
     "因为 $f(x)$ 是奇函数，所以 $F(x) = \\int_{0}^{x}f(t)\\mathrm{d}t$ 为偶函数，",
     "于是 $F(-3) = F(3), F(-2) = F(2)$ ，根据定积分的几何意义，得\n$$\nF (2) = \\frac {1}{2} \\cdot \\pi \\cdot 1 ^ {2} = \\frac {\\pi}{2}, \\quad F (3) = \\frac {\\pi}{2} - \\frac {1}{2} \\cdot \\pi \\cdot \\left(\\frac {1}{2}\\right) ^ {2} = \\frac {3 \\pi}{8}, \\quad F (- 3) = \\frac {3}{4} F (2),\n$$\n应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "变限积分",
     "奇函数的原函数为偶函数",
     "定积分几何意义"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ],
    "hasFigure": true
   },
   {
    "id": "m1-2007-04",
    "paperQuestionNumber": 4,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·导数的定义",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $x = 0$ 处连续, 下列命题错误的是( )",
    "options": [
     "A. 若 $\\lim_{x \\to 0} \\frac{f(x)}{x}$ 存在, 则 $f(0) = 0$",
     "B. 若 $\\lim_{x \\to 0} \\frac{f(x) + f(-x)}{x}$ 存在, 则 $f(0) = 0$",
     "C. 若 $\\lim_{x \\to 0} \\frac{f(x)}{x}$ 存在, 则 $f'(0)$ 存在",
     "D. 若 $\\lim_{x \\to 0} \\frac{f(x) - f(-x)}{x}$ 存在, 则 $f'(0)$ 存在"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】方法一 由 $\\lim_{x\\to 0}\\frac{f(x)}{x}$ 存在，得 $\\lim_{x\\to 0}f(x) = 0$\n\n由 $f(x)$ 在 $x = 0$ 处连续，得 $\\lim_{x\\to 0}f(x) = f(0) = 0$\n\n由 $\\lim_{x\\to 0}\\frac{f(x) + f(-x)}{x}$ 存在，得 $\\lim_{x\\to 0}[f(x) + f(-x)] = 0$\n\n由 $f(x)$ 在 $x = 0$ 处连续，得 $\\lim_{x\\to 0}[f(x) + f(-x)] = 2f(0) = 0$ ，于是 $f(0) = 0$\n\n由 $\\lim_{x\\to 0}\\frac{f(x)}{x}$ 存在，得 $\\lim_{x\\to 0}f(x) = 0$ ，因为 $f(x)$ 在 $x = 0$ 处连续，所以 $\\lim_{x\\to 0}f(x) = f(0) = 0$\n\n再由 $\\lim_{x\\to 0}\\frac{f(x)}{x} = \\lim_{x\\to 0}\\frac{f(x) - f(0)}{x}$ 存在，得 $f^{\\prime}(0)$ 存在，应选(D).\n\n方法二 取 $f(x) = \\begin{cases} x^2, & x \\neq 0, \\\\ 2, & x = 0, \\end{cases}$ 显然 $\\lim_{x \\to 0} \\frac{f(x) - f(-x)}{x} = 0$ ，但 $f(x)$ 在 $x = 0$ 处不可导，应选(D).\n\n方法点评：本题考查连续与可导的概念\n\n导数定义为 $f^{\\prime}(x_0) = \\lim_{\\Delta x\\to 0}\\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$ ，其等价定义为\n\n$$\nf ^ {\\prime} \\left(x _ {0}\\right) = \\lim  _ {x \\rightarrow x _ {0}} \\frac {f (x) - f \\left(x _ {0}\\right)}{x - x _ {0}}.\n$$\n\n但导数定义要注意以下几点：\n\n（1）趋于零的自变量必须保证从原点两侧趋于零\n\n$$\n\\lim  _ {\\Delta x \\rightarrow 0 ^ {+}} \\frac {f (x _ {0} + \\Delta x) - f (x _ {0})}{\\Delta x} = f _ {+} ^ {\\prime} (x _ {0}), \\quad \\lim  _ {\\Delta x \\rightarrow 0 ^ {-}} \\frac {f (x _ {0} + \\Delta x) - f (x _ {0})}{\\Delta x} = f _ {-} ^ {\\prime} (x _ {0}),\n$$\n\n$f^{\\prime}(x_0)$ 存在的充要条件是 $f_{+}^{\\prime}(x_0)$ 与 $f_{-}^{\\prime}(x_0)$ 都存在且相等.\n\n(2) 函数增量 $f(x_0 + \\Delta x) - f(x_0)$ 中，后一项必须为 $f(x_0)$ ，\n\n如：设 $f^{\\prime}(x_0)$ 存在，则 $\\lim_{h\\to 0}\\frac{f(x_0 + ah) - f(x_0 + bh)}{h} = (a - b)f'(x_0)$ ；反之，若 $\\lim_{h\\to 0}\\frac{f(x_0 + ah) - f(x_0 + bh)}{h}$ 存在，则 $f^{\\prime}(x_0)$ 不一定存在.",
    "steps": [
     "由 $\\lim_{x\\to 0}\\frac{f(x)}{x}$ 存在，得 $\\lim_{x\\to 0}f(x) = 0$",
     "由 $f(x)$ 在 $x = 0$ 处连续，得 $\\lim_{x\\to 0}f(x) = f(0) = 0$",
     "由 $\\lim_{x\\to 0}\\frac{f(x) + f(-x)}{x}$ 存在，得 $\\lim_{x\\to 0}[f(x) + f(-x)] = 0$",
     "由 $f(x)$ 在 $x = 0$ 处连续，得 $\\lim_{x\\to 0}[f(x) + f(-x)] = 2f(0) = 0$ ，于是 $f(0) = 0$",
     "由 $\\lim_{x\\to 0}\\frac{f(x)}{x}$ 存在，得 $\\lim_{x\\to 0}f(x) = 0$ ，因为 $f(x)$ 在 $x = 0$ 处连续，所以 $\\lim_{x\\to 0}f(x) = f(0) = 0$",
     "再由 $\\lim_{x\\to 0}\\frac{f(x)}{x} = \\lim_{x\\to 0}\\frac{f(x) - f(0)}{x}$ 存在，得 $f^{\\prime}(0)$ 存在，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "导数定义",
     "连续性",
     "反例 $f(x)=|x|$"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-05",
    "paperQuestionNumber": 5,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·中值定理与数列极限",
    "type": "choice",
    "question": "设函数 $f(x)$ 在 $(0, +\\infty)$ 上具有二阶导数，且 $f''(x) > 0$ ，令 $u_n = f(n) (n = 1, 2, \\dots)$ ，则下列结论正确的是（）",
    "options": [
     "A. 若 $u_{1} > u_{2}$ , 则 $\\{u_{n}\\}$ 必收敛",
     "B. 若 $u_{1} > u_{2}$ , 则 $\\{u_{n}\\}$ 必发散",
     "C. 若 $u_{1} < u_{2}$ , 则 $\\{u_{n}\\}$ 必收敛",
     "D. 若 $u_{1} < u_{2}$ , 则 $\\{u_{n}\\}$ 必发散"
    ],
    "correctAnswer": "D",
    "explanation": "【答案】 (D).\n\n【解】方法一 取 $f(x) = -\\ln x, f''(x) = \\frac{1}{x^2} > 0, u_1 = f(1) = 0 > u_2 = f(2) = -\\ln 2$ ，但 $\\{u_n\\}$ 发散，（A）不对；\n\n取 $f(x) = \\frac{1}{x^2}, f''(x) = \\frac{6}{x^4} > 0, u_1 = 1 > u_2 = \\frac{1}{4}$ ，但 $\\{u_n\\}$ 收敛，（B）不对；\n\n取 $f(x) = x^3, f''(x) = 6x > 0, u_1 = 1 < u_2 = 8$ ，但 $\\{u_n\\}$ 发散，（C）不对，应选(D).\n\n方法二 由拉格朗日中值定理，存在 $\\xi_1\\in (1,2),\\xi_2\\in (2,3),\\dots ,\\xi_{n - 1}\\in (n - 1,n)$ ，使得\n\n$$\n\\left\\{ \\begin{array}{l} u _ {2} - u _ {1} = f (2) - f (1) = f ^ {\\prime} (\\xi_ {1}), \\\\ u _ {3} - u _ {2} = f (3) - f (2) = f ^ {\\prime} (\\xi_ {2}), \\\\ \\vdots \\\\ u _ {n} - u _ {n - 1} = f (n) - f (n - 1) = f ^ {\\prime} (\\xi_ {n - 1}), \\end{array} \\right.\n$$\n\n相加得 $u_{n} = u_{1} + f^{\\prime}(\\xi_{1}) + f^{\\prime}(\\xi_{2}) + \\dots +f^{\\prime}(\\xi_{n - 1})$ ，因为 $f''(x) > 0$ ，所以 $f^{\\prime}(x)$ 单调增加，从而 $f^{\\prime}(\\xi_1) <   f^{\\prime}(\\xi_2) <   \\dots <  f^{\\prime}(\\xi_{n - 1})$ ，于是 $u_{n}\\geqslant u_{1} + (n - 1)f^{\\prime}(\\xi_{1}) = u_{1} + n(u_{2} - u_{1})$ 当 $u_{1} <   u_{2}$ 时， $\\lim_{n\\to \\infty}u_n = +\\infty$ ，应选(D).\n\n方法三 由 $f''(x) > 0$ 得 $f'(x)$ 在 $(0, +\\infty)$ 内单调增加.\n\n情形一：存在 $c \\in (0, +\\infty)$ ，使得 $f'(c) = 0$ ，当 $x > c$ 时， $f'(x) > f'(c)$ .\n\n取 $x_{1} > c$ ，当 $x > x_{1}$ 时， $f(x) = f(x_{1}) + f'(\\xi)(x - x_{1})$ ，其中 $\\xi \\in (x_{1}, x)$ .\n\n由 $f(x) \\geqslant f(x_1) + f'(x_1)(x - x_1)$ ，两边取极限得 $\\lim_{x \\to +\\infty} f(x) = +\\infty$ ，从而 $\\lim_{n \\to \\infty} f(n) = +\\infty$ ；情形二：对一切的 $x \\in (0, +\\infty)$ ，有 $f'(x) > 0$ ，由 $f(x) \\geqslant f(1) + f'(1)(x - 1)$ ，两边取极限得 $\\lim_{x \\to +\\infty} f(x) = +\\infty$ ，从而 $\\lim_{n \\to \\infty} f(n) = +\\infty$ ；\n\n情形三：对一切的 $x\\in (0, + \\infty)$ ，有 $f^{\\prime}(x) < 0$ ，取 $x > 1$ ，由拉格朗日中值定理，\n\n存在 $\\xi \\in (1, x)$ ，使得 $f(x) = f(1) + f'(\\xi)(x - 1)$ ，两边取极限得 $\\lim_{x \\to +\\infty} f(x) = -\\infty$ ，从而 $\\lim_{n \\to \\infty} f(n) = -\\infty$ ，应选(D).\n\n方法点评：本题考查数列极限的存在性，难度较大。涉及由可导函数生成的数列极限的存在性问题一般采用反例法或微分中值定理。",
    "steps": [
     "取 $f(x) = -\\ln x, f''(x) = \\frac{1}{x^2} > 0, u_1 = f(1) = 0 > u_2 = f(2) = -\\ln 2$ ，但 $\\{u_n\\}$ 发散，（A）不对；",
     "取 $f(x) = \\frac{1}{x^2}, f''(x) = \\frac{6}{x^4} > 0, u_1 = 1 > u_2 = \\frac{1}{4}$ ，但 $\\{u_n\\}$ 收敛，（B）不对；",
     "取 $f(x) = x^3, f''(x) = 6x > 0, u_1 = 1 < u_2 = 8$ ，但 $\\{u_n\\}$ 发散，（C）不对，应选(D).",
     "故选 D。"
    ],
    "keyPoints": [
     "凹函数性质",
     "拉格朗日中值定理",
     "数列敛散性"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-06",
    "paperQuestionNumber": 6,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第二类曲线积分",
    "type": "choice",
    "question": "设曲线 $L: f(x, y) = 1 (f(x, y)$ 具有一阶连续偏导数) 过第 II 象限内的点 $M$ 和第 IV 象限内的点 $N$ , $\\Gamma$ 为 $L$ 上从点 $M$ 到点 $N$ 的一段弧, 则下列积分小于零的是( )",
    "options": [
     "A. $\\int_{\\Gamma} f(x, y) \\mathrm{d}x$",
     "B. $\\int_{\\Gamma} f(x, y) \\, \\mathrm{d}y$",
     "C. $\\int_{\\Gamma} f(x, y) \\mathrm{d}s$",
     "D. $\\int_{\\Gamma} f_x'(x, y) \\, \\mathrm{d}x + f_y'(x, y) \\, \\mathrm{d}y$"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 (B).\n\n【解】 $\\int_{\\Gamma}f(x,y)\\mathrm{d}x = \\int_{\\Gamma}\\mathrm{d}x,\\quad \\int_{\\Gamma}f(x,y)\\mathrm{d}y = \\int_{\\Gamma}\\mathrm{d}y,$\n\n因为 $\\mathrm{dx} > 0, \\mathrm{dy} < 0$ ，所以 $\\int_{\\Gamma} f(x, y) \\mathrm{d}y = \\int_{\\Gamma} \\mathrm{d}y < 0$ ，应选(B).\n\n方法点评：对坐标的曲线积分 $\\int_{L} P(x, y) \\mathrm{d}x + Q(x, y) \\mathrm{d}y$ 中，当 $L$ 的方向是从左到右时， $\\mathrm{d}x > 0$ ，当 $L$ 的方向是从右到左时， $\\mathrm{d}x < 0$ ；当 $L$ 的方向是从下到上时， $\\mathrm{d}y > 0$ ，当 $L$ 的方向是从上到下时， $\\mathrm{d}y < 0$ 。",
    "steps": [
     "$\\int_{\\Gamma}f(x,y)\\mathrm{d}x = \\int_{\\Gamma}\\mathrm{d}x,\\quad \\int_{\\Gamma}f(x,y)\\mathrm{d}y = \\int_{\\Gamma}\\mathrm{d}y,$",
     "因为 $\\mathrm{dx} > 0, \\mathrm{dy} < 0$ ，所以 $\\int_{\\Gamma} f(x, y) \\mathrm{d}y = \\int_{\\Gamma} \\mathrm{d}y < 0$ ，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "曲线方程代入被积函数",
     "对坐标的曲线积分",
     "全微分积分"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-07",
    "paperQuestionNumber": 7,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "向量组·线性相关性",
    "type": "choice",
    "question": "设向量组 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性无关，则下列向量组线性相关的是( )",
    "options": [
     "A. $\\alpha_{1} - \\alpha_{2}, \\alpha_{2} - \\alpha_{3}, \\alpha_{3} - \\alpha_{1}$",
     "B. $\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{2} + \\pmb{\\alpha}_{3}, \\pmb{\\alpha}_{3} + \\pmb{\\alpha}_{1}$",
     "C. $\\alpha_{1} - 2\\alpha_{2}, \\alpha_{2} - 2\\alpha_{3}, \\alpha_{3} - 2\\alpha_{1}$",
     "D. $\\pmb{\\alpha}_{1} + 2\\pmb{\\alpha}_{2}, \\pmb{\\alpha}_{2} + 2\\pmb{\\alpha}_{3}, \\pmb{\\alpha}_{3} + 2\\pmb{\\alpha}_{1}$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 (A).\n\n【解】方法一 由 $(\\alpha_{1} - \\alpha_{2}) + (\\alpha_{2} - \\alpha_{3}) + (\\alpha_{3} - \\alpha_{1}) = 0$ ，得向量组 $\\alpha_{1} - \\alpha_{2}, \\alpha_{2} - \\alpha_{3}, \\alpha_{3} - \\alpha_{1}$ 线性相关，应选（A）.\n\n方法二 $(\\pmb{\\alpha}_{1} - \\pmb{\\alpha}_{2},\\pmb{\\alpha}_{2} - \\pmb{\\alpha}_{3},\\pmb{\\alpha}_{3} - \\pmb{\\alpha}_{1}) = (\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3})\\cdot \\left( \\begin{array}{ccc}1 & 0 & -1\\\\ -1 & 1 & 0\\\\ 0 & -1 & 1 \\end{array} \\right),$\n\n由 $\\left| \\begin{array}{ccc}1 & 0 & -1\\\\ -1 & 1 & 0\\\\ 0 & -1 & 1 \\end{array} \\right| = \\left| \\begin{array}{ccc}1 & 0 & -1\\\\ 0 & 1 & -1\\\\ 0 & -1 & 1 \\end{array} \\right| = 0,$\n\n得 $|\\alpha_{1} - \\alpha_{2},\\alpha_{2} - \\alpha_{3},\\alpha_{3} - \\alpha_{1}| = |\\alpha_{1},\\alpha_{2},\\alpha_{3}|\\cdot 0 = 0,$\n\n于是向量组 $\\alpha_{1} - \\alpha_{2},\\alpha_{2} - \\alpha_{3},\\alpha_{3} - \\alpha_{1}$ 线性相关，应选（A）.\n\n方法三 令 $\\mathbf{A} = (\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3)$ ，因为 $\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3$ 线性无关，所以 $r(\\mathbf{A}) = 3$ .\n\n$$\n(\\pmb {\\alpha} _ {1} + \\pmb {\\alpha} _ {2}, \\pmb {\\alpha} _ {2} + \\pmb {\\alpha} _ {3}, \\pmb {\\alpha} _ {3} + \\pmb {\\alpha} _ {1}) = (\\pmb {\\alpha} _ {1}, \\pmb {\\alpha} _ {2}, \\pmb {\\alpha} _ {3}) \\left( \\begin{array}{l l l} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{array} \\right),\n$$\n\n因为 $\\left| \\begin{array}{lll}1 & 0 & 1\\\\ 1 & 1 & 0\\\\ 0 & 1 & 1 \\end{array} \\right| = 2\\neq 0$ ，所以该系数矩阵可逆，\n\n从而 $r(\\pmb{\\alpha}_1 + \\pmb{\\alpha}_2, \\pmb{\\alpha}_2 + \\pmb{\\alpha}_3, \\pmb{\\alpha}_3 + \\pmb{\\alpha}_1) = r(\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3) = 3$ ，即 $\\pmb{\\alpha}_1 + \\pmb{\\alpha}_2, \\pmb{\\alpha}_2 + \\pmb{\\alpha}_3, \\pmb{\\alpha}_3 + \\pmb{\\alpha}_1$ 线性无关，（B）不对；\n\n$$\n(\\boldsymbol {\\alpha} _ {1} - 2 \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {2} - 2 \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {3} - 2 \\boldsymbol {\\alpha} _ {1}) = (\\boldsymbol {\\alpha} _ {1}, \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {3}) \\left( \\begin{array}{c c c} 1 & 0 & - 2 \\\\ - 2 & 1 & 0 \\\\ 0 & - 2 & 1 \\end{array} \\right),\n$$\n\n因为 $\\left| \\begin{array}{ccc}1 & 0 & -2\\\\ -2 & 1 & 0\\\\ 0 & -2 & 1 \\end{array} \\right| = -7\\neq 0$ ，所以 $\\left( \\begin{array}{rrr}1 & 0 & -2\\\\ -2 & 1 & 0\\\\ 0 & -2 & 1 \\end{array} \\right)$ 可逆，\n\n从而 $r(\\pmb{\\alpha}_1 - 2\\pmb{\\alpha}_2, \\pmb{\\alpha}_2 - 2\\pmb{\\alpha}_3, \\pmb{\\alpha}_3 - 2\\pmb{\\alpha}_1) = r(\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3) = 3$ ，即 $\\pmb{\\alpha}_1 - 2\\pmb{\\alpha}_2, \\pmb{\\alpha}_2 - 2\\pmb{\\alpha}_3, \\pmb{\\alpha}_3 - 2\\pmb{\\alpha}_1$ 线性无关，（C）不对；\n\n$$\n(\\boldsymbol {\\alpha} _ {1} + 2 \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {2} + 2 \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {3} + 2 \\boldsymbol {\\alpha} _ {1}) = (\\boldsymbol {\\alpha} _ {1}, \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {3}) \\left( \\begin{array}{l l l} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\\\ 0 & 2 & 1 \\end{array} \\right),\n$$\n\n因为 $\\left| \\begin{array}{lll}1 & 0 & 2\\\\ 2 & 1 & 0\\\\ 0 & 2 & 1 \\end{array} \\right| = 9\\neq 0$ ，所以该系数矩阵可逆，\n\n从而 $r(\\pmb{\\alpha}_1 + 2\\pmb{\\alpha}_2, \\pmb{\\alpha}_2 + 2\\pmb{\\alpha}_3, \\pmb{\\alpha}_3 + 2\\pmb{\\alpha}_1) = r(\\pmb{\\alpha}_1, \\pmb{\\alpha}_2, \\pmb{\\alpha}_3) = 3$\n\n即 $\\alpha_{1} + 2\\alpha_{2},\\alpha_{2} + 2\\alpha_{3},\\alpha_{3} + 2\\alpha_{1}$ 线性无关，（D）不对，应选(A).",
    "steps": [
     "由 $(\\alpha_{1} - \\alpha_{2}) + (\\alpha_{2} - \\alpha_{3}) + (\\alpha_{3} - \\alpha_{1}) = 0$ ，得向量组 $\\alpha_{1} - \\alpha_{2}, \\alpha_{2} - \\alpha_{3}, \\alpha_{3} - \\alpha_{1}$ 线性相关，应选（A）.",
     "故选 A。"
    ],
    "keyPoints": [
     "线性相关的判定",
     "系数矩阵行列式"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2007-08",
    "paperQuestionNumber": 8,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "二次型·矩阵的相似与合同",
    "type": "choice",
    "question": "设矩阵 $\\mathbf{A} = \\left( \\begin{array}{rrr} 2 & -1 & -1 \\\\ -1 & 2 & -1 \\\\ -1 & -1 & 2 \\end{array} \\right), \\mathbf{B} = \\left( \\begin{array}{ccc} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{array} \\right)$ ，则 $\\mathbf{A}$ 与 $\\mathbf{B}$ ( )",
    "options": [
     "A. 合同, 且相似",
     "B. 合同,但不相似",
     "C. 不合同, 但相似",
     "D. 既不合同,也不相似"
    ],
    "correctAnswer": "B",
    "explanation": "【答案】 （B）.\n\n【解】由 $|\\lambda E - A| = \\left| \\begin{array}{ccc}\\lambda -2 & 1 & 1\\\\ 1 & \\lambda -2 & 1\\\\ 1 & 1 & \\lambda -2 \\end{array} \\right| = \\lambda (\\lambda -3)^2 = 0$ ，得 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = 0$ $\\lambda_{2} = \\lambda_{3} = 3;\\pmb{B}$ 的特征值为 $\\lambda_1 = \\lambda_2 = 1,\\lambda_3 = 0$ ，因为 $A,B$ 都是实对称矩阵，且正、负惯性指数相同，所以 $\\mathbf{A}$ 与 $\\pmb{B}$ 合同，又因为 $A,B$ 特征值不同，所以 $\\mathbf{A}$ 与 $\\pmb{B}$ 不相似，应选(B).\n\n方法点评：本题考查矩阵的相似与合同关系.\n\n（1）设 $A, B$ 为 $n$ 阶实对称矩阵，则 $A \\sim B$ 的充要条件是 $A, B$ 特征值相同； $A \\cong B$ 的充要条件是 $A, B$ 特征值中正、负特征值个数相同，故若 $A, B$ 相似，则 $A, B$ 一定合同，反之不对.\n（2）设 $A, B$ 为 $n$ 阶不对称矩阵， $A \\sim B$ 的必要条件是 $A, B$ 特征值相同，其中若 $A, B$ 都可对角化，则 $A \\sim B$ ；若 $A, B$ 中一个可对角化，另一个不可对角化，则 $A, B$ 不相似.",
    "steps": [
     "由 $|\\lambda E - A| = \\left| \\begin{array}{ccc}\\lambda -2 & 1 & 1\\\\ 1 & \\lambda -2 & 1\\\\ 1 & 1 & \\lambda -2 \\end{array} \\right| = \\lambda (\\lambda -3)^2 = 0$ ，得 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = 0$ $\\lambda_{2} = \\lambda_{3} = 3;\\pmb{B}$ 的特征值为 $\\lambda_1 = \\lambda_2 = 1,\\lambda_3 = 0$ ，因为 $A,B$ 都是实对称矩阵，且正、负惯性指数相同，所以 $\\mathbf{A}$ 与 $\\pmb{B}$ 合同，又因为 $A,B$ 特征值不同，所以 $\\mathbf{A}$ 与 $\\pmb{B}$ 不相似，应选(B).",
     "故选 B。"
    ],
    "keyPoints": [
     "实对称矩阵的合同",
     "惯性指数",
     "特征值与相似"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2007-09",
    "paperQuestionNumber": 9,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率·独立重复试验",
    "type": "choice",
    "question": "某人向同一目标独立重复射击，每次射击命中目标的概率为 $p(0 < p < 1)$ ，则此人第4次射击恰好第2次命中目标的概率为（）",
    "options": [
     "A. $3p(1 - p)^2$",
     "B. $6p(1 - p)^2$",
     "C. $3p^{2}(1 - p)^{2}$",
     "D. $6p^{2}(1 - p)^{2}$"
    ],
    "correctAnswer": "C",
    "explanation": "【答案】 (C).\n\n【解】第4次射击为第2次命中的概率为 $\\mathrm{C}_3^1 p(1 - p)^2 p = 3p^2 (1 - p)^2$ ，应选(C).",
    "steps": [
     "第4次射击为第2次命中的概率为 $\\mathrm{C}_3^1 p(1 - p)^2 p = 3p^2 (1 - p)^2$ ，应选(C).",
     "故选 C。"
    ],
    "keyPoints": [
     "伯努利试验",
     "负二项（帕斯卡）概率"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2007-10",
    "paperQuestionNumber": 10,
    "score": 4,
    "sectionName": "一、选择题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·二维正态分布",
    "type": "choice",
    "question": "设随机变量 $(X, Y)$ 服从二维正态分布，且 $X$ 与 $Y$ 不相关， $f_{X}(x), f_{Y}(y)$ 分别表示 $X, Y$ 的概率密度，则在 $Y = y$ 的条件下， $X$ 的条件概率密度 $f_{X|Y}(x | y)$ 为（）",
    "options": [
     "A. $f_{X}(x)$",
     "B. $f_{Y}(y)$",
     "C. $f_{X}(x)f_{Y}(y)$",
     "D. $\\frac{f_X(x)}{f_Y(y)}$"
    ],
    "correctAnswer": "A",
    "explanation": "【答案】 (A).\n\n【解】因为 $(X,Y)$ 服从二维正态分布，所以 $X,Y$ 不相关的充分必要条件是 $X,Y$ 独立，于是 $f(x,y) = f_{X}(x)f_{Y}(y)$ ，故 $f_{X|Y}(x|y) = \\frac{f(x,y)}{f_{Y}(y)} = f_{X}(x)$ ，应选(A).",
    "steps": [
     "因为 $(X,Y)$ 服从二维正态分布，所以 $X,Y$ 不相关的充分必要条件是 $X,Y$ 独立，于是 $f(x,y) = f_{X}(x)f_{Y}(y)$ ，故 $f_{X|Y}(x|y) = \\frac{f(x,y)}{f_{Y}(y)} = f_{X}(x)$ ，应选(A).",
     "故选 A。"
    ],
    "keyPoints": [
     "二维正态不相关等价于独立",
     "条件概率密度"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2007-11",
    "paperQuestionNumber": 11,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数积分学·定积分换元与分部",
    "type": "blank",
    "question": "$\\int_{1}^{2} \\frac{1}{x^3} \\mathrm{e}^{\\frac{1}{x}} \\, \\mathrm{d}x = \\underline{\\quad}$ .",
    "correctAnswer": "$\\dfrac{\\sqrt{\\mathrm{e}}}{2}$",
    "explanation": "【答案】 $\\frac{\\sqrt{\\mathrm{e}}}{2}$ .\n\n【解】 $\\int_{1}^{2}\\frac{1}{x^3}\\mathrm{e}^{\\frac{1}{x}}\\mathrm{d}x = -\\int_{1}^{2}\\frac{1}{x}\\mathrm{e}^{\\frac{1}{x}}\\mathrm{d}\\left(\\frac{1}{x}\\right) = \\int_{\\frac{1}{2}}^{1}t\\mathrm{e}^{t}\\mathrm{d}t = (t - 1)\\mathrm{e}^{t}\\Bigg{|}_{\\frac{1}{2}}^{1} = \\frac{\\sqrt{\\mathrm{e}}}{2}.$",
    "steps": [
     "$\\int_{1}^{2}\\frac{1}{x^3}\\mathrm{e}^{\\frac{1}{x}}\\mathrm{d}x = -\\int_{1}^{2}\\frac{1}{x}\\mathrm{e}^{\\frac{1}{x}}\\mathrm{d}\\left(\\frac{1}{x}\\right) = \\int_{\\frac{1}{2}}^{1}t\\mathrm{e}^{t}\\mathrm{d}t = (t - 1)\\mathrm{e}^{t}\\Bigg{|}_{\\frac{1}{2}}^{1} = \\frac{\\sqrt{\\mathrm{e}}}{2}.$",
     "故应填 $\\dfrac{\\sqrt{\\mathrm{e}}}{2}$。"
    ],
    "keyPoints": [
     "换元 $t=1/x$",
     "分部积分"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-12",
    "paperQuestionNumber": 12,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·复合函数求偏导",
    "type": "blank",
    "question": "设 $f(u, v)$ 为二元可微函数， $z = f(x^y, y^x)$ ，则 $\\frac{\\partial z}{\\partial x} = \\_$",
    "correctAnswer": "$yx^{y-1}f_1'+y^x\\ln y\\,f_2'$",
    "explanation": "【答案】 $yx^{y - 1}f_1' + y^x\\ln yf_2'$ .\n\n【解】 $z = f(x^{y}, y^{x})$ 两边对 $x$ 求偏导，得 $\\frac{\\partial z}{\\partial x} = yx^{y - 1}f_{1}' + y^{x}\\ln yf_{2}'$",
    "steps": [
     "$z = f(x^{y}, y^{x})$ 两边对 $x$ 求偏导，得 $\\frac{\\partial z}{\\partial x} = yx^{y - 1}f_{1}' + y^{x}\\ln yf_{2}'$",
     "故应填 $yx^{y-1}f_1'+y^x\\ln y\\,f_2'$。"
    ],
    "keyPoints": [
     "多元复合函数求导",
     "幂指函数求导"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-13",
    "paperQuestionNumber": 13,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "常微分方程·二阶常系数非齐次线性方程",
    "type": "blank",
    "question": "二阶常系数非齐次线性微分方程 $y^{\\prime \\prime} - 4y^{\\prime} + 3y = 2\\mathrm{e}^{2x}$ 的通解为 $y =$",
    "correctAnswer": "$C_1\\mathrm{e}^{x}+C_2\\mathrm{e}^{3x}-2\\mathrm{e}^{2x}$（$C_1,C_2$ 为任意常数）",
    "explanation": "【答案】 $C_1\\mathrm{e}^x + C_2\\mathrm{e}^{3x} - 2\\mathrm{e}^{2x}(C_1, C_2$ 为任意常数）.\n\n【解】 $y^{\\prime \\prime} - 4y^{\\prime} + 3y = 0$ 的特征方程为 $\\lambda^2 - 4\\lambda + 3 = 0$ ，特征值为 $\\lambda_1 = 1, \\lambda_2 = 3$ ， $y^{\\prime \\prime} - 4y^{\\prime} + 3y = 0$ 的通解为 $y = C_1\\mathrm{e}^x + C_2\\mathrm{e}^{3x}$ （ $C_1, C_2$ 为任意常数）.\n\n令原方程的特解为 $y_0(x) = a\\mathrm{e}^{2x}$ ，代入原方程得 $a = -2$ ，于是原方程的通解为\n\n$y = C_{1}\\mathrm{e}^{x} + C_{2}\\mathrm{e}^{3x} - 2\\mathrm{e}^{2x}(C_{1},C_{2}$ 为任意常数）.",
    "steps": [
     "$y^{\\prime \\prime} - 4y^{\\prime} + 3y = 0$ 的特征方程为 $\\lambda^2 - 4\\lambda + 3 = 0$ ，特征值为 $\\lambda_1 = 1, \\lambda_2 = 3$ ， $y^{\\prime \\prime} - 4y^{\\prime} + 3y = 0$ 的通解为 $y = C_1\\mathrm{e}^x + C_2\\mathrm{e}^{3x}$ （ $C_1, C_2$ 为任意常数）.",
     "令原方程的特解为 $y_0(x) = a\\mathrm{e}^{2x}$ ，代入原方程得 $a = -2$ ，于是原方程的通解为",
     "$y = C_{1}\\mathrm{e}^{x} + C_{2}\\mathrm{e}^{3x} - 2\\mathrm{e}^{2x}(C_{1},C_{2}$ 为任意常数）.",
     "故应填 $C_1\\mathrm{e}^{x}+C_2\\mathrm{e}^{3x}-2\\mathrm{e}^{2x}$（$C_1,C_2$ 为任意常数）。"
    ],
    "keyPoints": [
     "特征方程",
     "待定系数法求特解"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-14",
    "paperQuestionNumber": 14,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·第一类曲面积分",
    "type": "blank",
    "question": "设曲面 $\\Sigma: |x| + |y| + |z| = 1$ ，则 $\\iint_{\\Sigma} (x + |y|) \\, \\mathrm{d}S = \\_$",
    "correctAnswer": "$\\dfrac{4\\sqrt{3}}{3}$",
    "explanation": "【答案】 $\\frac{4\\sqrt{3}}{3}$ .\n\n【解】 由对称性及奇偶性得\n\n$$\n\\begin{array}{l} \\oiint_ {\\Sigma} (x + | y |) \\mathrm {d} S = \\oiint_ {\\Sigma} | y | \\mathrm {d} S = \\frac {1}{3} \\oiint_ {\\Sigma} (| x | + | y | + | z |) \\mathrm {d} S \\\\ = \\frac {1}{3} \\oiint_ {\\Sigma} d S = \\frac {1}{3} \\times 8 \\times \\frac {1}{2} \\times \\sqrt {2} \\times \\sqrt {2} \\times \\frac {\\sqrt {3}}{2} = \\frac {4 \\sqrt {3}}{3}. \\\\ \\end{array}\n$$\n\n方法点评：本题考查对面积的曲面积分的奇偶性与对称性\n\n对面积的曲面积分的对称性质如下：\n\n(1) 若 $\\Sigma$ 关于 $xOy$ 平面对称, 且位于 $xOy$ 平面上方的部分为 $\\Sigma_{1}$ ,\n\n当 $f(x,y, - z) = -f(x,y,z)$ 时， $\\iint_{S} f(x,y,z) \\mathrm{d}S = 0$\n\n当 $f(x,y, - z) = f(x,y,z)$ 时 $\\iint_{\\Sigma}f(x,y,z)\\mathrm{d}S = 2\\iint_{\\Sigma}f(x,y,z)\\mathrm{d}S.$\n\n(2) 若 $\\Sigma$ 关于 $yOz$ 平面对称, 且位于 $yOz$ 平面前侧的部分为 $\\Sigma_{1}$ ,\n\n当 $f(-x,y,z) = -f(x,y,z)$ 时， $\\iint_{S} f(x,y,z) \\, \\mathrm{d}S = 0$\n\n当 $f(-x,y,z) = f(x,y,z)$ 时 $\\iint_{\\Sigma}f(x,y,z)\\mathrm{d}S = 2\\iint_{\\Sigma_i}f(x,y,z)\\mathrm{d}S.$\n\n（3）若 $\\Sigma$ 关于 $xOz$ 平面对称，且位于 $xOz$ 平面右侧的部分为 $\\Sigma_{1}$\n\n当 $f(x, -y, z) = -f(x, y, z)$ 时 $\\iint_{\\Sigma} f(x, y, z) \\mathrm{d}S = 0$\n\n当 $f(x, -y, z) = f(x, y, z)$ 时 $\\iint_{\\Sigma} f(x, y, z) \\mathrm{d}S = 2 \\iint_{\\Sigma_1} f(x, y, z) \\mathrm{d}S.$",
    "steps": [
     "由对称性及奇偶性得\n$$\n\\begin{array}{l} \\oiint_ {\\Sigma} (x + | y |) \\mathrm {d} S = \\oiint_ {\\Sigma} | y | \\mathrm {d} S = \\frac {1}{3} \\oiint_ {\\Sigma} (| x | + | y | + | z |) \\mathrm {d} S \\\\ = \\frac {1}{3} \\oiint_ {\\Sigma} d S = \\frac {1}{3} \\times 8 \\times \\frac {1}{2} \\times \\sqrt {2} \\times \\sqrt {2} \\times \\frac {\\sqrt {3}}{2} = \\frac {4 \\sqrt {3}}{3}. \\\\ \\end{array}\n$$",
     "故应填 $\\dfrac{4\\sqrt{3}}{3}$。"
    ],
    "keyPoints": [
     "对称性与奇偶性",
     "轮换对称性",
     "曲面面积"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-15",
    "paperQuestionNumber": 15,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "矩阵·矩阵的秩",
    "type": "blank",
    "question": "设矩阵 $\\mathbf{A} = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$ ，则 $\\mathbf{A}^3$ 的秩为 ______.",
    "correctAnswer": "1",
    "explanation": "【答案】 1.\n\n【解】 由 $\\mathbf{A} = \\begin{bmatrix} 0 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 0\\\\ 0 & 0 & 0 & 1\\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$ ，得 $A^3 = \\begin{bmatrix} 0 & 0 & 0 & 1\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$ ，于是 $r(\\mathbf{A}^3) = 1$",
    "steps": [
     "由 $\\mathbf{A} = \\begin{bmatrix} 0 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 0\\\\ 0 & 0 & 0 & 1\\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$ ，得 $A^3 = \\begin{bmatrix} 0 & 0 & 0 & 1\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$ ，于是 $r(\\mathbf{A}^3) = 1$",
     "故应填 1。"
    ],
    "keyPoints": [
     "幂零矩阵",
     "矩阵乘方",
     "秩"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2007-16",
    "paperQuestionNumber": 16,
    "score": 4,
    "sectionName": "二、填空题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "随机事件和概率·几何概型",
    "type": "blank",
    "question": "在区间 $(0, 1)$ 中随机地取两个数, 则这两个数之差的绝对值小于 $\\frac{1}{2}$ 的概率为",
    "correctAnswer": "$\\dfrac{3}{4}$",
    "explanation": "【答案】 $\\frac{3}{4}$ .\n\n【解】设 $X, Y$ 为 $(0,1)$ 内任取的两个数，令 $D = \\{(x, y) \\mid 0 < x < 1, 0 < y < 1\\}$ ，则二维随机变量 $(X, Y)$ 在区域 $D$ 内服从均匀分布，联合密度函数为\n\n$$\nf (x, y) = \\left\\{ \\begin{array}{l l} 1, & (x, y) \\in D, \\\\ 0, & (x, y) \\notin D. \\end{array} \\right.\n$$\n\n则 $P\\left\\{\\mid X - Y\\mid <  \\frac{1}{2}\\right\\} = \\iint \\limits_{|x - y| <   \\frac{1}{2}}f(x,y)\\mathrm{d}x\\mathrm{d}y = \\frac{3}{4}.$",
    "steps": [
     "设 $X, Y$ 为 $(0,1)$ 内任取的两个数，令 $D = \\{(x, y) \\mid 0 < x < 1, 0 < y < 1\\}$ ，则二维随机变量 $(X, Y)$ 在区域 $D$ 内服从均匀分布，联合密度函数为\n$$\nf (x, y) = \\left\\{ \\begin{array}{l l} 1, & (x, y) \\in D, \\\\ 0, & (x, y) \\notin D. \\end{array} \\right.\n$$",
     "则 $P\\left\\{\\mid X - Y\\mid <  \\frac{1}{2}\\right\\} = \\iint \\limits_{|x - y| <   \\frac{1}{2}}f(x,y)\\mathrm{d}x\\mathrm{d}y = \\frac{3}{4}.$",
     "故应填 $\\dfrac{3}{4}$。"
    ],
    "keyPoints": [
     "几何概型",
     "二维均匀分布"
    ],
    "difficulty": "简单",
    "tags": [
     "2007真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2007-17",
    "paperQuestionNumber": 17,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数微分学·有界闭区域上的最值",
    "type": "analysis",
    "question": "求函数 $f(x, y) = x^2 + 2y^2 - x^2y^2$ 在区域 $D = \\{(x, y) \\mid x^2 + y^2 \\leqslant 4, y \\geqslant 0\\}$ 上的最大值和最小值.",
    "correctAnswer": "最大值 $f(0,2)=8$，最小值 $f(0,0)=0$",
    "explanation": "【解】方法一 当 $x^{2} + y^{2} < 4(y > 0)$ 时，由 $\\left\\{ \\begin{array}{l} \\frac{\\partial f}{\\partial x} = 2x - 2xy^2 = 0, \\\\ \\frac{\\partial f}{\\partial y} = 4y - 2x^2y = 0, \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l} x = \\pm \\sqrt{2}, \\\\ y = 1; \\end{array} \\right.$\n\n当 $x^{2} + y^{2} = 4(y\\geqslant 0)$ 时，令 $F(x,y,\\lambda) = x^2 +2y^2 -x^2 y^2 +\\lambda (x^2 +y^2 -4)$\n\n由 $\\left\\{ \\begin{array}{l} F_{x}^{\\prime} = 2x - 2xy^{2} + 2\\lambda x = 0, \\\\ F_{y}^{\\prime} = 4y - 2x^{2}y + 2\\lambda y = 0, \\\\ F_{\\lambda}^{\\prime} = x^{2} + y^{2} - 4 = 0, \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l} x = 0, \\\\ y = 2, \\end{array} \\right.$ $\\left\\{ \\begin{array}{l} x = \\pm 2, \\\\ y = 0, \\end{array} \\right.$ $\\left\\{ \\begin{array}{l} x = \\pm \\frac{\\sqrt{10}}{2}, \\\\ y = \\frac{\\sqrt{6}}{2}; \\end{array} \\right.$\n\n当 $y = 0(-2 < x < 2)$ 时， $f(x, 0) = x^2$ ，由 $\\frac{\\mathrm{d}}{\\mathrm{d}x} f(x, 0) = 2x = 0$ 得 $\\left\\{ \\begin{array}{l} x = 0, \\\\ y = 0. \\end{array} \\right.$\n\n而 $f(\\pm \\sqrt{2},1) = 2,f(0,2) = 8,f(\\pm 2,0) = 4,f\\left(\\pm \\frac{\\sqrt{10}}{2},\\frac{\\sqrt{6}}{2}\\right) = \\frac{7}{4},f(0,0) = 0,$\n\n故 $f(x,y)$ 在 $D$ 上的最小值为 $f(0,0) = 0$ ，最大值为 $f(0,2) = 8$\n\n方法二 当 $x^{2} + y^{2} < 4$ 且 $y > 0$ 时，\n\n由 $\\left\\{ \\begin{array}{l} \\frac{\\partial f}{\\partial x} = 2x - 2xy^2 = 0, \\\\ \\frac{\\partial f}{\\partial y} = 4y - 2x^2y = 0. \\end{array} \\right.$ 得驻点为 $\\left\\{ \\begin{array}{l} x = -\\sqrt{2}, \\\\ y = 1 \\end{array} \\right.$ 及 $\\left\\{ \\begin{array}{l} x = \\sqrt{2}, \\\\ y = 1. \\end{array} \\right.$\n\n$f(-\\sqrt{2},1) = f(\\sqrt{2},1) = 2;$\n\n当 $y = 0(-2 \\leqslant x \\leqslant 2)$ 时， $f(x, 0) = x^2$\n\n最小值为 $f(0,0) = 0$ ，最大值为 $f(\\pm 2,0) = 4$\n\n当 $x^{2} + y^{2} = 4(y > 0)$ 时，令 $\\left\\{ \\begin{array}{l} x = 2\\cos t, \\\\ y = 2\\sin t \\end{array} \\right.$ （ $0 < t < \\pi$ ），\n\n则 $f(x,y) = 4\\cos^2 t + 8\\sin^2 t - 16\\sin^2 t(1 - \\sin^2 t)$\n\n$$\n= 1 6 \\left(\\sin^ {2} t - \\frac {3}{8}\\right) ^ {2} + \\frac {7}{4},\n$$\n\n当 $\\sin^2 t = \\frac{3}{8}$ 时， $f(x, y)$ 取最小值 $\\frac{7}{4}$ ，当 $\\sin^2 t = 1$ 时， $f(x, y)$ 取最大值 8，\n\n故函数 $f(x,y)$ 在区域 $D$ 上的最小值为 $m = 0$ ，最大值为 $M = 8$",
    "steps": [
     "当 $x^{2} + y^{2} < 4(y > 0)$ 时，由 $\\left\\{ \\begin{array}{l} \\frac{\\partial f}{\\partial x} = 2x - 2xy^2 = 0, \\\\ \\frac{\\partial f}{\\partial y} = 4y - 2x^2y = 0, \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l} x = \\pm \\sqrt{2}, \\\\ y = 1; \\end{array} \\right.$",
     "当 $x^{2} + y^{2} = 4(y\\geqslant 0)$ 时，令 $F(x,y,\\lambda) = x^2 +2y^2 -x^2 y^2 +\\lambda (x^2 +y^2 -4)$",
     "由 $\\left\\{ \\begin{array}{l} F_{x}^{\\prime} = 2x - 2xy^{2} + 2\\lambda x = 0, \\\\ F_{y}^{\\prime} = 4y - 2x^{2}y + 2\\lambda y = 0, \\\\ F_{\\lambda}^{\\prime} = x^{2} + y^{2} - 4 = 0, \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l} x = 0, \\\\ y = 2, \\end{array} \\right.$ $\\left\\{ \\begin{array}{l} x = \\pm 2, \\\\ y = 0, \\end{array} \\right.$ $\\left\\{ \\begin{array}{l} x = \\pm \\frac{\\sqrt{10}}{2}, \\\\ y = \\frac{\\sqrt{6}}{2}; \\end{array} \\right.$",
     "当 $y = 0(-2 < x < 2)$ 时， $f(x, 0) = x^2$ ，由 $\\frac{\\mathrm{d}}{\\mathrm{d}x} f(x, 0) = 2x = 0$ 得 $\\left\\{ \\begin{array}{l} x = 0, \\\\ y = 0. \\end{array} \\right.$",
     "而 $f(\\pm \\sqrt{2},1) = 2,f(0,2) = 8,f(\\pm 2,0) = 4,f\\left(\\pm \\frac{\\sqrt{10}}{2},\\frac{\\sqrt{6}}{2}\\right) = \\frac{7}{4},f(0,0) = 0,$",
     "故 $f(x,y)$ 在 $D$ 上的最小值为 $f(0,0) = 0$ ，最大值为 $f(0,2) = 8$"
    ],
    "keyPoints": [
     "驻点",
     "拉格朗日乘数法",
     "边界上的最值"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "分值来源分歧：TsekaLuk 版标第 17 题 11 分、第 18 题 10 分；fjh1997 PDF 与 csgraduates 标第 17 题 10 分、第 18 题 11 分，采用多数（10/11），总分不变。"
   },
   {
    "id": "m1-2007-18",
    "paperQuestionNumber": 18,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "多元函数积分学·高斯公式",
    "type": "analysis",
    "question": "计算曲面积分 $I = \\iint_{\\Sigma} xz \\, \\mathrm{d}y \\, \\mathrm{d}z + 2zy \\, \\mathrm{d}z \\, \\mathrm{d}x + 3xy \\, \\mathrm{d}x \\, \\mathrm{d}y$ ，其中 $\\Sigma$ 为曲面 $z = 1 - x^2 - \\frac{y^2}{4} (0 \\leqslant z \\leqslant 1)$ 的上侧.",
    "correctAnswer": "$I=\\pi$",
    "explanation": "【解】补充 $\\Sigma_0: z = 0\\left(x^2 + \\frac{y^2}{4} \\leqslant 1\\right)$ ，取下侧，则\n\n$$\nI = \\iint_ {\\Sigma + \\Sigma_ {0}} x z \\mathrm {d} y \\mathrm {d} z + 2 y z \\mathrm {d} z \\mathrm {d} x + 3 x y \\mathrm {d} x \\mathrm {d} y - \\iint_ {\\Sigma_ {0}} x z \\mathrm {d} y \\mathrm {d} z + 2 y z \\mathrm {d} z \\mathrm {d} x + 3 x y \\mathrm {d} x \\mathrm {d} y,\n$$\n\n由高斯公式得\n\n$$\n\\begin{array}{l} \\oiint_ {\\Sigma + \\Sigma_ {0}} x z \\mathrm {d} y \\mathrm {d} z + 2 y z \\mathrm {d} z \\mathrm {d} x + 3 x y \\mathrm {d} x \\mathrm {d} y = \\iiint_ {\\Omega} (z + 2 z) \\mathrm {d} v = 3 \\iiint_ {\\Omega} z \\mathrm {d} v \\\\ = 3 \\int_ {0} ^ {1} z \\mathrm {d} z \\iint_ {x ^ {2} + \\frac {y ^ {2}}{4} \\leqslant 1 - z} \\mathrm {d} x \\mathrm {d} y = 3 \\pi \\int_ {0} ^ {1} z \\cdot \\sqrt {1 - z} \\cdot 2 \\sqrt {1 - z} \\mathrm {d} z = 6 \\pi \\int_ {0} ^ {1} (z - z ^ {2}) \\mathrm {d} z = \\pi ; \\\\ \\iint_ {\\Sigma_ {0}} x z \\mathrm {d} y \\mathrm {d} z + 2 y z \\mathrm {d} z \\mathrm {d} x + 3 x y \\mathrm {d} x \\mathrm {d} y = \\iint_ {\\Sigma_ {0}} 3 x y \\mathrm {d} x \\mathrm {d} y = - 3 \\iint_ {x ^ {2} + \\frac {y ^ {2}}{4} \\leqslant 1} x y \\mathrm {d} x \\mathrm {d} y = 0, \\\\ \\end{array}\n$$\n\n于是 $I = \\pi$",
    "steps": [
     "补平面 $\\Sigma_0:z=0\\ (x^2+\\frac{y^2}{4}\\le1)$，取下侧，使 $\\Sigma+\\Sigma_0$ 成为封闭曲面（外侧），所围立体记为 $\\Omega$。",
     "由高斯公式，$\\oiint_{\\Sigma+\\Sigma_0}=\\iiint_\\Omega(z+2z+0)\\,\\mathrm dv=3\\iiint_\\Omega z\\,\\mathrm dv$。",
     "用截面法：高度 $z$ 处截面为椭圆 $x^2+\\frac{y^2}{4}\\le1-z$，面积 $2\\pi(1-z)$，故 $3\\iiint_\\Omega z\\,\\mathrm dv=6\\pi\\int_0^1 z(1-z)\\,\\mathrm dz=\\pi$。",
     "在 $\\Sigma_0$ 上 $z=0$，只剩 $\\iint_{\\Sigma_0}3xy\\,\\mathrm dx\\mathrm dy=-3\\iint_{x^2+y^2/4\\le1}xy\\,\\mathrm dx\\mathrm dy=0$（关于 $x$ 奇对称）。",
     "所以 $I=\\pi-0=\\pi$。"
    ],
    "keyPoints": [
     "补面后用高斯公式",
     "截面法计算三重积分",
     "对称性"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ],
    "answerNote": "分值来源分歧见第 17 题 answerNote。"
   },
   {
    "id": "m1-2007-19",
    "paperQuestionNumber": 19,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "一元函数微分学·罗尔定理",
    "type": "analysis",
    "question": "设函数 $f(x), g(x)$ 在 $[a, b]$ 上连续，在 $(a, b)$ 内具有二阶导数且存在相等的最大值， $f(a) = g(a)$ ， $f(b) = g(b)$ ，证明：存在 $\\xi \\in (a, b)$ ，使得 $f''(\\xi) = g''(\\xi)$ .",
    "correctAnswer": "证明见解析（令 $h=f-g$，找出 $h$ 的三个零点后两次用罗尔定理）",
    "explanation": "【证明】令 $h(x) = f(x) - g(x)$ ，则 $h(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内二阶可导，\n\n且 $h(a) = h(b) = 0$\n\n设 $f(x),g(x)$ 在 $(a,b)$ 内的相同最大值为 $M$ ，且令 $M = f(x_{1}) = \\max_{a\\leqslant x\\leqslant b}f(x)$\n\n$M = g(x_{2}) = \\max_{a\\leqslant x\\leqslant b}g(x)$ ，其中 $x_{1}\\in (a,b),x_{2}\\in (a,b)$ ，不妨设 $x_{1}\\leqslant x_{2}$\n\n情形一：当 $x_{1} = x_{2}$ 时， $h(x_{1}) = 0, h(a) = h(x_{1}) = h(b) = 0.$\n\n由罗尔中值定理，存在 $\\xi_1\\in (a,x_1),\\xi_2\\in (x_1,b)$ ，使得 $h^\\prime (\\xi_1) = h^\\prime (\\xi_2) = 0$\n\n再由罗尔中值定理，存在 $\\xi \\in (\\xi_1, \\xi_2) \\subset (a, b)$ ，使得 $h''(\\xi) = 0$ ，即 $f''(\\xi) = g''(\\xi)$ .\n\n情形二：当 $x_{1} <   x_{2}$ 时， $h(x_{1}) = M - g(x_{1}) > 0,h(x_{2}) = f(x_{2}) - M <   0$\n\n因为 $h(x_{1})h(x_{2}) < 0$ ，所以由零点定理，存在 $c \\in (x_1, x_2) \\subset (a, b)$ ，使得 $h(c) = 0$ ，于是 $h(a) = h(c) = h(b) = 0$ .\n\n由罗尔中值定理，存在 $\\xi_1\\in (a,c),\\xi_2\\in (c,b)$ ，使得 $h^\\prime (\\xi_1) = h^\\prime (\\xi_2) = 0$\n\n再由罗尔中值定理，存在 $\\xi \\in (\\xi_1, \\xi_2) \\subset (a, b)$ ，使得 $h''(\\xi) = 0$ ，即 $f''(\\xi) = g''(\\xi)$ .\n\n方法点评：证明形如 $F^{(n)}(\\xi) = 0$ 往往采用罗尔定理进行证明，关键是证明函数满足罗尔定理的第三个条件.",
    "steps": [
     "令 $h(x) = f(x) - g(x)$ ，则 $h(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内二阶可导，\n且 $h(a) = h(b) = 0$\n设 $f(x),g(x)$ 在 $(a,b)$ 内的相同最大值为 $M$ ，且令 $M = f(x_{1}) = \\max_{a\\leqslant x\\leqslant b}f(x)$",
     "$M = g(x_{2}) = \\max_{a\\leqslant x\\leqslant b}g(x)$ ，其中 $x_{1}\\in (a,b),x_{2}\\in (a,b)$ ，不妨设 $x_{1}\\leqslant x_{2}$",
     "情形一：当 $x_{1} = x_{2}$ 时， $h(x_{1}) = 0, h(a) = h(x_{1}) = h(b) = 0.$\n由罗尔中值定理，存在 $\\xi_1\\in (a,x_1),\\xi_2\\in (x_1,b)$ ，使得 $h^\\prime (\\xi_1) = h^\\prime (\\xi_2) = 0$",
     "再由罗尔中值定理，存在 $\\xi \\in (\\xi_1, \\xi_2) \\subset (a, b)$ ，使得 $h''(\\xi) = 0$ ，即 $f''(\\xi) = g''(\\xi)$ .\n情形二：当 $x_{1} <   x_{2}$ 时， $h(x_{1}) = M - g(x_{1}) > 0,h(x_{2}) = f(x_{2}) - M <   0$",
     "因为 $h(x_{1})h(x_{2}) < 0$ ，所以由零点定理，存在 $c \\in (x_1, x_2) \\subset (a, b)$ ，使得 $h(c) = 0$ ，于是 $h(a) = h(c) = h(b) = 0$ .",
     "由罗尔中值定理，存在 $\\xi_1\\in (a,c),\\xi_2\\in (c,b)$ ，使得 $h^\\prime (\\xi_1) = h^\\prime (\\xi_2) = 0$",
     "再由罗尔中值定理，存在 $\\xi \\in (\\xi_1, \\xi_2) \\subset (a, b)$ ，使得 $h''(\\xi) = 0$ ，即 $f''(\\xi) = g''(\\xi)$ ."
    ],
    "keyPoints": [
     "构造辅助函数 $h=f-g$",
     "零点定理",
     "罗尔定理"
    ],
    "difficulty": "困难",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-20",
    "paperQuestionNumber": 20,
    "score": 10,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "高等数学",
    "scope": [
     "数一"
    ],
    "chapter": "无穷级数·幂级数与微分方程",
    "type": "analysis",
    "question": "设幂级数 $\\sum_{n=0}^{\\infty} a_n x^n$ 在 $(- \\infty, +\\infty)$ 内收敛，其和函数 $y(x)$ 满足\n\n$$\ny ^ {\\prime \\prime} - 2 x y ^ {\\prime} - 4 y = 0, \\quad y (0) = 0, \\quad y ^ {\\prime} (0) = 1.\n$$\n\n(I) 证明 $a_{n+2} = \\frac{2}{n+1} a_n, n = 1, 2, \\cdots$ ;\n\n（Ⅱ）求 $y(x)$ 的表达式",
    "correctAnswer": "（Ⅰ）证明见解析；（Ⅱ）$y(x)=x\\mathrm{e}^{x^2}$",
    "explanation": "【解】（I）令 $y(x) = \\sum_{n=0}^{\\infty} a_n x^n$ ，则\n\n$$\ny ^ {\\prime} (x) = \\sum_ {n = 1} ^ {\\infty} n a _ {n} x ^ {n - 1},\n$$\n\n$$\ny ^ {\\prime \\prime} (x) = \\sum_ {n = 2} ^ {\\infty} n (n - 1) a _ {n} x ^ {n - 2} = \\sum_ {n = 0} ^ {\\infty} (n + 1) (n + 2) a _ {n + 2} x ^ {n},\n$$\n\n由 $y(0) = 0, y'(0) = 1$ 得 $a_0 = 0, a_1 = 1$\n\n于是 $y^{\\prime \\prime} - 2xy^{\\prime} - 4y = \\sum_{n = 0}^{\\infty}(n + 1)(n + 2)a_{n + 2}x^{n} - 2\\sum_{n = 1}^{\\infty}na_{n}x^{n} - 4\\sum_{n = 0}^{\\infty}a_{n}x^{n}$\n\n$$\n\\begin{array}{l} = \\sum_ {n = 0} ^ {\\infty} (n + 1) (n + 2) a _ {n + 2} x ^ {n} - 2 \\sum_ {n = 0} ^ {\\infty} n a _ {n} x ^ {n} - 4 \\sum_ {n = 0} ^ {\\infty} a _ {n} x ^ {n} \\\\ = \\sum_ {n = 0} ^ {\\infty} [ (n + 1) (n + 2) a _ {n + 2} - 2 (n + 2) a _ {n} ] x ^ {n}. \\\\ \\end{array}\n$$\n\n因为 $y(x) = \\sum_{n=0}^{\\infty} a_n x^n$ 满足微分方程 $y'' - 2xy' - 4y = 0$\n\n所以 $(n + 1)(n + 2)a_{n + 2} - 2(n + 2)a_n = 0$\n\n故 $a_{n + 2} = \\frac{2}{n + 1} a_n (n = 0,1,2,\\dots)$\n\n（Ⅱ）由 $a_0 = 0$ 及 $a_{n + 2} = \\frac{2}{n + 1} a_n(n = 0,1,2,\\dots)$ 得 $a_{2k} = 0(k = 1,2,\\dots)$\n\n由 $a_{1} = 1$ 及归纳法得 $a_{2n + 1} = \\frac{1}{n!} (n = 0,1,2,\\dots)$\n\n故 $y(x) = \\sum_{n=0}^{\\infty} \\frac{x^{2n+1}}{n!} = x \\sum_{n=0}^{\\infty} \\frac{(x^2)^n}{n!} = x \\mathrm{e}^{x^2}$ .",
    "steps": [
     "（I）令 $y(x) = \\sum_{n=0}^{\\infty} a_n x^n$ ，则\n$$\ny ^ {\\prime} (x) = \\sum_ {n = 1} ^ {\\infty} n a _ {n} x ^ {n - 1},\n$$\n$$\ny ^ {\\prime \\prime} (x) = \\sum_ {n = 2} ^ {\\infty} n (n - 1) a _ {n} x ^ {n - 2} = \\sum_ {n = 0} ^ {\\infty} (n + 1) (n + 2) a _ {n + 2} x ^ {n},\n$$",
     "由 $y(0) = 0, y'(0) = 1$ 得 $a_0 = 0, a_1 = 1$",
     "于是 $y^{\\prime \\prime} - 2xy^{\\prime} - 4y = \\sum_{n = 0}^{\\infty}(n + 1)(n + 2)a_{n + 2}x^{n} - 2\\sum_{n = 1}^{\\infty}na_{n}x^{n} - 4\\sum_{n = 0}^{\\infty}a_{n}x^{n}$\n$$\n\\begin{array}{l} = \\sum_ {n = 0} ^ {\\infty} (n + 1) (n + 2) a _ {n + 2} x ^ {n} - 2 \\sum_ {n = 0} ^ {\\infty} n a _ {n} x ^ {n} - 4 \\sum_ {n = 0} ^ {\\infty} a _ {n} x ^ {n} \\\\ = \\sum_ {n = 0} ^ {\\infty} [ (n + 1) (n + 2) a _ {n + 2} - 2 (n + 2) a _ {n} ] x ^ {n}. \\\\ \\end{array}\n$$",
     "因为 $y(x) = \\sum_{n=0}^{\\infty} a_n x^n$ 满足微分方程 $y'' - 2xy' - 4y = 0$",
     "所以 $(n + 1)(n + 2)a_{n + 2} - 2(n + 2)a_n = 0$\n故 $a_{n + 2} = \\frac{2}{n + 1} a_n (n = 0,1,2,\\dots)$",
     "（Ⅱ）由 $a_0 = 0$ 及 $a_{n + 2} = \\frac{2}{n + 1} a_n(n = 0,1,2,\\dots)$ 得 $a_{2k} = 0(k = 1,2,\\dots)$\n由 $a_{1} = 1$ 及归纳法得 $a_{2n + 1} = \\frac{1}{n!} (n = 0,1,2,\\dots)$",
     "故 $y(x) = \\sum_{n=0}^{\\infty} \\frac{x^{2n+1}}{n!} = x \\sum_{n=0}^{\\infty} \\frac{(x^2)^n}{n!} = x \\mathrm{e}^{x^2}$ ."
    ],
    "keyPoints": [
     "幂级数逐项求导",
     "系数递推",
     "$\\mathrm{e}^{x^2}$ 的展开"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "高等数学"
    ]
   },
   {
    "id": "m1-2007-21",
    "paperQuestionNumber": 21,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "线性方程组·公共解",
    "type": "analysis",
    "question": "设线性方程组\n\n$$\n\\left\\{ \\begin{array}{l} x _ {1} + x _ {2} + x _ {3} = 0, \\\\ x _ {1} + 2 x _ {2} + a x _ {3} = 0, \\\\ x _ {1} + 4 x _ {2} + a ^ {2} x _ {3} = 0 \\end{array} \\right. \\tag {①}\n$$\n\n与方程\n\n$$\nx _ {1} + 2 x _ {2} + x _ {3} = a - 1 \\tag {②}\n$$\n\n有公共解, 求 $a$ 的值及所有公共解.",
    "correctAnswer": "$a=1$ 时公共解为 $k(-1,0,1)^{\\mathrm T}$（$k$ 任意）；$a=2$ 时唯一公共解为 $(0,1,-1)^{\\mathrm T}$；$a\\ne1,2$ 时无公共解",
    "explanation": "【解】 令\n\n$$\n\\left\\{ \\begin{array}{l} x _ {1} + x _ {2} + x _ {3} = 0, \\\\ x _ {1} + 2 x _ {2} + a x _ {3} = 0, \\\\ x _ {1} + 4 x _ {2} + a ^ {2} x _ {3} = 0, \\\\ x _ {1} + 2 x _ {2} + x _ {3} = a - 1. \\end{array} \\right. \\tag {③}\n$$\n\n方程组 ①、② 有公共解的充分必要条件是方程组 ③ 有解.\n\n$$\n\\overline {{\\boldsymbol {C}}} = \\left(\\begin{array}{l l l l}1&1&1&0\\\\1&2&a&0\\\\1&4&a ^ {2}&0\\\\1&2&1&a - 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{l l l l}1&1&1&0\\\\0&1&a - 1&0\\\\0&3&a ^ {2} - 1&0\\\\0&1&0&a - 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{l l l l}1&1&1&0\\\\0&1&a - 1&0\\\\0&0&(a - 1) (a - 2)&0\\\\0&0&1 - a&a - 1\\end{array}\\right),\n$$\n\n当 $a = 1$ 时，方程组 ③ 为齐次线性方程组，两个方程组一定有公共解，\n\n由 $\\pmb{C} = \\begin{bmatrix} 1 & 1 & 1\\\\ 1 & 2 & 1\\\\ 1 & 4 & 1\\\\ 1 & 2 & 1 \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 1 & 1\\\\ 0 & 1 & 0\\\\ 0 & 3 & 0\\\\ 0 & 0 & 0 \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 0 & 1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0\\\\ 0 & 0 & 0 \\end{bmatrix}$ 得\n\n两方程组的公共解为 $X = C\\left( \\begin{array}{c} - 1\\\\ 0\\\\ 1 \\end{array} \\right)$ （ $C$ 为任意常数）；\n\n当 $a \\neq 1$ 时，\n\n$$\n\\overline {{C}} \\rightarrow \\left(\\begin{array}{c c c c}1&1&1&0\\\\0&1&a - 1&0\\\\0&0&a - 2&0\\\\0&0&1&- 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c}1&1&1&0\\\\0&1&a - 1&0\\\\0&0&1&- 1\\\\0&0&0&a - 2\\end{array}\\right),\n$$\n\n情形一：当 $a \\neq 2$ 时，因为 $r(\\mathbf{C}) \\neq r(\\overline{\\mathbf{C}})$ ，所以两个方程组没有公共解；\n情形二：当 $a = 2$ 时，由 $r(\\mathbf{C}) = r(\\overline{\\mathbf{C}}) = 3$ 得两个方程组有唯一的公共解\n\n由 $\\overline{\\pmb{C}}\\rightarrow \\begin{bmatrix} 1 & 1 & 1 & 0\\\\ 0 & 1 & 1 & 0\\\\ 0 & 0 & 1 & -1\\\\ 0 & 0 & 0 & 0 \\end{bmatrix}\\rightarrow \\begin{bmatrix} 1 & 0 & 0 & 0\\\\ 0 & 1 & 0 & 1\\\\ 0 & 0 & 1 & -1\\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$ 得唯一公共解为 $X = \\left( \\begin{array}{c}0\\\\ 1\\\\ -1 \\end{array} \\right)$",
    "steps": [
     "令\n$$\n\\left\\{ \\begin{array}{l} x _ {1} + x _ {2} + x _ {3} = 0, \\\\ x _ {1} + 2 x _ {2} + a x _ {3} = 0, \\\\ x _ {1} + 4 x _ {2} + a ^ {2} x _ {3} = 0, \\\\ x _ {1} + 2 x _ {2} + x _ {3} = a - 1. \\end{array} \\right. \\tag {③}\n$$",
     "方程组 ①、② 有公共解的充分必要条件是方程组 ③ 有解.\n$$\n\\overline {{\\boldsymbol {C}}} = \\left(\\begin{array}{l l l l}1&1&1&0\\\\1&2&a&0\\\\1&4&a ^ {2}&0\\\\1&2&1&a - 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{l l l l}1&1&1&0\\\\0&1&a - 1&0\\\\0&3&a ^ {2} - 1&0\\\\0&1&0&a - 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{l l l l}1&1&1&0\\\\0&1&a - 1&0\\\\0&0&(a - 1) (a - 2)&0\\\\0&0&1 - a&a - 1\\end{array}\\right),\n$$",
     "当 $a = 1$ 时，方程组 ③ 为齐次线性方程组，两个方程组一定有公共解，",
     "由 $\\pmb{C} = \\begin{bmatrix} 1 & 1 & 1\\\\ 1 & 2 & 1\\\\ 1 & 4 & 1\\\\ 1 & 2 & 1 \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 1 & 1\\\\ 0 & 1 & 0\\\\ 0 & 3 & 0\\\\ 0 & 0 & 0 \\end{bmatrix} \\rightarrow \\begin{bmatrix} 1 & 0 & 1\\\\ 0 & 1 & 0\\\\ 0 & 0 & 0\\\\ 0 & 0 & 0 \\end{bmatrix}$ 得",
     "两方程组的公共解为 $X = C\\left( \\begin{array}{c} - 1\\\\ 0\\\\ 1 \\end{array} \\right)$ （ $C$ 为任意常数）；\n当 $a \\neq 1$ 时，\n$$\n\\overline {{C}} \\rightarrow \\left(\\begin{array}{c c c c}1&1&1&0\\\\0&1&a - 1&0\\\\0&0&a - 2&0\\\\0&0&1&- 1\\end{array}\\right)\\rightarrow \\left(\\begin{array}{c c c c}1&1&1&0\\\\0&1&a - 1&0\\\\0&0&1&- 1\\\\0&0&0&a - 2\\end{array}\\right),\n$$",
     "情形一：当 $a \\neq 2$ 时，因为 $r(\\mathbf{C}) \\neq r(\\overline{\\mathbf{C}})$ ，所以两个方程组没有公共解；\n情形二：当 $a = 2$ 时，由 $r(\\mathbf{C}) = r(\\overline{\\mathbf{C}}) = 3$ 得两个方程组有唯一的公共解",
     "由 $\\overline{\\pmb{C}}\\rightarrow \\begin{bmatrix} 1 & 1 & 1 & 0\\\\ 0 & 1 & 1 & 0\\\\ 0 & 0 & 1 & -1\\\\ 0 & 0 & 0 & 0 \\end{bmatrix}\\rightarrow \\begin{bmatrix} 1 & 0 & 0 & 0\\\\ 0 & 1 & 0 & 1\\\\ 0 & 0 & 1 & -1\\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$ 得唯一公共解为 $X = \\left( \\begin{array}{c}0\\\\ 1\\\\ -1 \\end{array} \\right)$"
    ],
    "keyPoints": [
     "联立方程组",
     "增广矩阵初等行变换",
     "参数讨论"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2007-22",
    "paperQuestionNumber": 22,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "线性代数",
    "scope": [
     "数一"
    ],
    "chapter": "特征值与特征向量·实对称矩阵",
    "type": "analysis",
    "question": "设3阶实对称矩阵 $\\mathbf{A}$ 的特征值 $\\lambda_{1} = 1, \\lambda_{2} = 2, \\lambda_{3} = -2$ ，且 $\\pmb{\\alpha}_{1} = (1, -1, 1)^{\\mathrm{T}}$ 是 $\\mathbf{A}$ 的属于 $\\lambda_{1}$ 的一个特征向量. 记 $\\pmb{B} = \\pmb{A}^{5} - 4\\pmb{A}^{3} + \\pmb{E}$ ，其中 $\\pmb{E}$ 为3阶单位矩阵.\n\n(I) 验证 $\\alpha_{1}$ 是矩阵 $\\pmb{B}$ 的特征向量, 并求 $\\pmb{B}$ 的全部特征值与特征向量;\n（Ⅱ）求矩阵 $\\pmb{B}$",
    "correctAnswer": "（Ⅰ）$B\\alpha_1=-2\\alpha_1$；$B$ 的特征值为 $-2,1,1$，属于 $-2$ 的特征向量为 $k_1(1,-1,1)^{\\mathrm T}(k_1\\ne0)$，属于 $1$ 的特征向量为 $k_2(1,1,0)^{\\mathrm T}+k_3(-1,0,1)^{\\mathrm T}$（$k_2,k_3$ 不全为 0）；（Ⅱ）$B=\\begin{pmatrix}0&1&-1\\\\1&0&1\\\\-1&1&0\\end{pmatrix}$",
    "explanation": "【解】（I）由 $A\\pmb{\\alpha}_{1} = \\pmb{\\alpha}_{1}$ ，得\n\n$$\n\\boldsymbol {B} \\boldsymbol {\\alpha} _ {1} = (\\boldsymbol {A} ^ {5} - 4 \\boldsymbol {A} ^ {3} + \\boldsymbol {E}) \\boldsymbol {\\alpha} _ {1} = \\boldsymbol {A} ^ {5} \\boldsymbol {\\alpha} _ {1} - 4 \\boldsymbol {A} ^ {3} \\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {1} = (1 - 4 + 1) \\boldsymbol {\\alpha} _ {1} = - 2 \\boldsymbol {\\alpha} _ {1},\n$$\n\n则 $\\pmb{\\alpha}_{1}$ 为矩阵 $\\pmb{B}$ 的属于特征值 $\\mu_{1} = -2$ 的特征向量\n\n$\\pmb{B}$ 的其他两个特征值为 $\\mu_{2} = \\lambda_{2}^{5} - 4\\lambda_{2}^{3} + 1 = 1, \\mu_{3} = \\lambda_{3}^{5} - 4\\lambda_{3}^{3} + 1 = 1$ ，即 $\\mu_{2} = \\mu_{3} = 1$ 。因为 $\\pmb{A}$ 为实对称矩阵，所以 $\\pmb{B}$ 为实对称矩阵，不妨设 $\\pmb{B}$ 的属于特征值 $\\mu_{2} = \\mu_{3} = 1$ 的特征向量为 $\\pmb{\\alpha} = (x_{1}, x_{2}, x_{3})^{\\mathrm{T}}$ 。\n\n因为实对称矩阵不同特征值对应的特征向量正交，所以 $\\pmb{\\alpha}_{1}^{\\mathrm{T}}\\pmb{\\alpha} = 0$ ，即 $x_{1} - x_{2} + x_{3} = 0$ ，于是 $\\pmb{B}$ 的属于特征值 $\\mu_{2} = \\mu_{3} = 1$ 的线性无关的特征向量为 $\\pmb{\\alpha}_{2} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\pmb{\\alpha}_{3} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ ，\n\n故 $\\pmb{B}$ 的属于特征值 $\\mu_{1} = -2$ 的全部特征向量为 $k_{1}\\alpha_{1}(k_{1}$ 为任意的非零常数），\n\n$\\pmb{B}$ 的属于特征值 $\\mu_{2} = \\mu_{3} = 1$ 的全部特征向量为 $k_{2}\\pmb{\\alpha}_{2} + k_{3}\\pmb{\\alpha}_{3}(k_{2},k_{3}$ 为任意的不全为零的常数).\n\n（Ⅱ）方法一 令 $\\pmb{\\beta}_{1} = \\pmb{\\alpha}_{1} = \\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$ ， $\\pmb{\\beta}_{2} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ ， $\\pmb{\\beta}_{3} = \\pmb{\\alpha}_{3} - \\frac{(\\pmb{\\alpha}_{3}, \\pmb{\\beta}_{2})}{(\\pmb{\\beta}_{2}, \\pmb{\\beta}_{2})} \\pmb{\\beta}_{2} = \\frac{1}{2} \\begin{pmatrix} -1 \\\\ 1 \\\\ 2 \\end{pmatrix}$ ，\n\n单位化得 $\\gamma_{1} = \\frac{1}{\\sqrt{3}}\\begin{pmatrix}1\\\\ -1\\\\ 1\\end{pmatrix}$ ， $\\gamma_{2} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\ 1\\\\ 0\\end{pmatrix}$ ， $\\gamma_{3} = \\frac{1}{\\sqrt{6}}\\begin{pmatrix}-1\\\\ 1\\\\ 2\\end{pmatrix}$ ，\n\n令 $\\pmb{P} = \\left[ \\begin{array}{ccc}\\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{6}}\\\\ -\\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}}\\\\ \\frac{1}{\\sqrt{3}} & 0 & \\frac{2}{\\sqrt{6}} \\end{array} \\right],$ 则 $\\pmb {P}^{\\mathrm{T}}\\pmb {B}\\pmb {P} = \\left( \\begin{array}{rrr} - 2 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right),$\n\n于是 $\\pmb {B} = \\pmb{P}\\left( \\begin{array}{lll} - 2 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)\\pmb{P}^{\\mathrm{T}} = \\left( \\begin{array}{lll}0 & 1 & -1\\\\ 1 & 0 & 1\\\\ -1 & 1 & 0 \\end{array} \\right).$\n\n方法二 令 $\\pmb{P} = (\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\pmb{\\alpha}_{3}) = \\begin{pmatrix} 1 & 1 & -1\\\\ -1 & 1 & 0\\\\ 1 & 0 & 1 \\end{pmatrix}$\n\n由 $\\pmb{P}^{-1}\\pmb {B}\\pmb {P} = \\left( \\begin{array}{rrr} - 2 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$ ，得 $\\pmb {B} = \\pmb {P}\\left( \\begin{array}{rrr} - 2 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)\\pmb{P}^{-1} = \\left( \\begin{array}{rrr}0 & 1 & -1\\\\ 1 & 0 & 1\\\\ -1 & 1 & 0 \\end{array} \\right).$",
    "steps": [
     "（I）由 $A\\pmb{\\alpha}_{1} = \\pmb{\\alpha}_{1}$ ，得\n$$\n\\boldsymbol {B} \\boldsymbol {\\alpha} _ {1} = (\\boldsymbol {A} ^ {5} - 4 \\boldsymbol {A} ^ {3} + \\boldsymbol {E}) \\boldsymbol {\\alpha} _ {1} = \\boldsymbol {A} ^ {5} \\boldsymbol {\\alpha} _ {1} - 4 \\boldsymbol {A} ^ {3} \\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {1} = (1 - 4 + 1) \\boldsymbol {\\alpha} _ {1} = - 2 \\boldsymbol {\\alpha} _ {1},\n$$",
     "则 $\\pmb{\\alpha}_{1}$ 为矩阵 $\\pmb{B}$ 的属于特征值 $\\mu_{1} = -2$ 的特征向量\n$\\pmb{B}$ 的其他两个特征值为 $\\mu_{2} = \\lambda_{2}^{5} - 4\\lambda_{2}^{3} + 1 = 1, \\mu_{3} = \\lambda_{3}^{5} - 4\\lambda_{3}^{3} + 1 = 1$ ，即 $\\mu_{2} = \\mu_{3} = 1$ 。因为 $\\pmb{A}$ 为实对称矩阵，所以 $\\pmb{B}$ 为实对称矩阵，不妨设 $\\pmb{B}$ 的属于特征值 $\\mu_{2} = \\mu_{3} = 1$ 的特征向量为 $\\pmb{\\alpha} = (x_{1}, x_{2}, x_{3})^{\\mathrm{T}}$ 。",
     "因为实对称矩阵不同特征值对应的特征向量正交，所以 $\\pmb{\\alpha}_{1}^{\\mathrm{T}}\\pmb{\\alpha} = 0$ ，即 $x_{1} - x_{2} + x_{3} = 0$ ，于是 $\\pmb{B}$ 的属于特征值 $\\mu_{2} = \\mu_{3} = 1$ 的线性无关的特征向量为 $\\pmb{\\alpha}_{2} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\pmb{\\alpha}_{3} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ ，\n故 $\\pmb{B}$ 的属于特征值 $\\mu_{1} = -2$ 的全部特征向量为 $k_{1}\\alpha_{1}(k_{1}$ 为任意的非零常数），\n$\\pmb{B}$ 的属于特征值 $\\mu_{2} = \\mu_{3} = 1$ 的全部特征向量为 $k_{2}\\pmb{\\alpha}_{2} + k_{3}\\pmb{\\alpha}_{3}(k_{2},k_{3}$ 为任意的不全为零的常数).",
     "（Ⅱ）令 $\\pmb{\\beta}_{1} = \\pmb{\\alpha}_{1} = \\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$ ， $\\pmb{\\beta}_{2} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ ， $\\pmb{\\beta}_{3} = \\pmb{\\alpha}_{3} - \\frac{(\\pmb{\\alpha}_{3}, \\pmb{\\beta}_{2})}{(\\pmb{\\beta}_{2}, \\pmb{\\beta}_{2})} \\pmb{\\beta}_{2} = \\frac{1}{2} \\begin{pmatrix} -1 \\\\ 1 \\\\ 2 \\end{pmatrix}$ ，",
     "单位化得 $\\gamma_{1} = \\frac{1}{\\sqrt{3}}\\begin{pmatrix}1\\\\ -1\\\\ 1\\end{pmatrix}$ ， $\\gamma_{2} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\ 1\\\\ 0\\end{pmatrix}$ ， $\\gamma_{3} = \\frac{1}{\\sqrt{6}}\\begin{pmatrix}-1\\\\ 1\\\\ 2\\end{pmatrix}$ ，",
     "令 $\\pmb{P} = \\left[ \\begin{array}{ccc}\\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{6}}\\\\ -\\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}}\\\\ \\frac{1}{\\sqrt{3}} & 0 & \\frac{2}{\\sqrt{6}} \\end{array} \\right],$ 则 $\\pmb {P}^{\\mathrm{T}}\\pmb {B}\\pmb {P} = \\left( \\begin{array}{rrr} - 2 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right),$",
     "于是 $\\pmb {B} = \\pmb{P}\\left( \\begin{array}{lll} - 2 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)\\pmb{P}^{\\mathrm{T}} = \\left( \\begin{array}{lll}0 & 1 & -1\\\\ 1 & 0 & 1\\\\ -1 & 1 & 0 \\end{array} \\right).$"
    ],
    "keyPoints": [
     "矩阵多项式的特征值",
     "实对称矩阵特征向量正交",
     "由特征值特征向量反求矩阵"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "线性代数"
    ]
   },
   {
    "id": "m1-2007-23",
    "paperQuestionNumber": 23,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "多维随机变量·二维连续型及函数的分布",
    "type": "analysis",
    "question": "设二维随机变量 $(X,Y)$ 的概率密度为\n\n$$\nf (x, y) = \\left\\{ \\begin{array}{l l} 2 - x - y, & 0 <   x <   1, 0 <   y <   1, \\\\ 0, & \\text {其 他}. \\end{array} \\right.\n$$\n\n(I)求 $P\\{X > 2Y\\}$\n（Ⅱ）求 $Z = X + Y$ 的概率密度 $f_{Z}(z)$",
    "correctAnswer": "（Ⅰ）$P\\{X>2Y\\}=\\dfrac{7}{24}$；（Ⅱ）$f_Z(z)=\\begin{cases}2z-z^2,&0<z<1\\\\(2-z)^2,&1\\le z<2\\\\0,&\\text{其他}\\end{cases}$",
    "explanation": "【解】（I） $P\\{X > 2Y\\} = \\iint_{x > 2y} f(x, y) \\, \\mathrm{d}x \\, \\mathrm{d}y = \\int_{0}^{1} \\mathrm{d}x \\int_{0}^{\\frac{x}{2}} (2 - x - y) \\, \\mathrm{d}y = \\frac{7}{24}$ .\n\n$(\\mathrm{II})F_{Z}(z) = P\\{Z\\leqslant z\\} = P\\{X + Y\\leqslant z\\} = \\iint \\limits_{x + y\\leqslant z}f(x,y)\\mathrm{d}x\\mathrm{d}y,$\n\n当 $z < 0$ 时， $F_{Z}(z) = 0$\n\n当 $0 \\leqslant z < 1$ 时， $F_Z(z) = \\int_0^z \\mathrm{d}x \\int_0^{z - x} (2 - x - y) \\, \\mathrm{d}y = z^2 - \\frac{1}{3} z^3$ ;\n\n当 $1 \\leqslant z < 2$ 时， $F_{Z}(z) = 1 - \\int_{z-1}^{1} \\mathrm{d}x \\int_{z-x}^{1} (2 - x - y) \\mathrm{d}y = 1 - \\frac{1}{3} (2 - z)^{3}$ ;\n\n当 $z \\geq 2$ 时， $F_{Z}(z) = 1$\n\n于是 $f_{Z}(z) = \\left\\{ \\begin{array}{ll}2z - z^{2}, & 0 <   z <   1,\\\\ z^{2} - 4z + 4, & 1\\leqslant z <   2,\\\\ 0, & \\text{其他}. \\end{array} \\right.$",
    "steps": [
     "（I） $P\\{X > 2Y\\} = \\iint_{x > 2y} f(x, y) \\, \\mathrm{d}x \\, \\mathrm{d}y = \\int_{0}^{1} \\mathrm{d}x \\int_{0}^{\\frac{x}{2}} (2 - x - y) \\, \\mathrm{d}y = \\frac{7}{24}$ .",
     "$(\\mathrm{II})F_{Z}(z) = P\\{Z\\leqslant z\\} = P\\{X + Y\\leqslant z\\} = \\iint \\limits_{x + y\\leqslant z}f(x,y)\\mathrm{d}x\\mathrm{d}y,$",
     "当 $z < 0$ 时， $F_{Z}(z) = 0$",
     "当 $0 \\leqslant z < 1$ 时， $F_Z(z) = \\int_0^z \\mathrm{d}x \\int_0^{z - x} (2 - x - y) \\, \\mathrm{d}y = z^2 - \\frac{1}{3} z^3$ ;",
     "当 $1 \\leqslant z < 2$ 时， $F_{Z}(z) = 1 - \\int_{z-1}^{1} \\mathrm{d}x \\int_{z-x}^{1} (2 - x - y) \\mathrm{d}y = 1 - \\frac{1}{3} (2 - z)^{3}$ ;",
     "当 $z \\geq 2$ 时， $F_{Z}(z) = 1$",
     "于是 $f_{Z}(z) = \\left\\{ \\begin{array}{ll}2z - z^{2}, & 0 <   z <   1,\\\\ z^{2} - 4z + 4, & 1\\leqslant z <   2,\\\\ 0, & \\text{其他}. \\end{array} \\right.$"
    ],
    "keyPoints": [
     "二重积分求概率",
     "和的分布",
     "分段讨论"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "概率论与数理统计"
    ]
   },
   {
    "id": "m1-2007-24",
    "paperQuestionNumber": 24,
    "score": 11,
    "sectionName": "三、解答题",
    "domain": "math",
    "subject": "概率论与数理统计",
    "scope": [
     "数一"
    ],
    "chapter": "参数估计·矩估计与无偏性",
    "type": "analysis",
    "question": "设总体 $X$ 的概率密度为\n\n$$\nf (x; \\theta) = \\left\\{ \\begin{array}{l l} \\frac {1}{2 \\theta}, & 0 <   x <   \\theta , \\\\ \\frac {1}{2 (1 - \\theta)}, & \\theta \\leqslant x <   1, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n其中参数 $\\theta (0 < \\theta < 1)$ 未知， $X_{1}, X_{2}, \\dots, X_{n}$ 是来自总体 $X$ 的简单随机样本， $\\overline{X}$ 是样本均值.\n\n(I) 求参数 $\\theta$ 的矩估计量 $\\hat{\\theta}$ ;\n（Ⅱ）判断 $4\\overline{X}^2$ 是否为 $\\theta^2$ 的无偏估计量，并说明理由.",
    "correctAnswer": "（Ⅰ）$\\hat\\theta=2\\overline X-\\dfrac12$；（Ⅱ）不是，$E(4\\overline X^2)=\\theta^2+\\theta+\\dfrac14+\\dfrac{4D(X)}{n}\\ne\\theta^2$",
    "explanation": "（Ⅰ）先求总体期望：$E(X)=\\int_0^{\\theta}\\frac{x}{2\\theta}\\,\\mathrm dx+\\int_{\\theta}^{1}\\frac{x}{2(1-\\theta)}\\,\\mathrm dx=\\frac{\\theta}{4}+\\frac{1+\\theta}{4}=\\frac14+\\frac{\\theta}{2}$。令样本均值等于总体均值 $\\overline X=\\frac14+\\frac{\\theta}{2}$，解得矩估计量 $\\hat\\theta=2\\overline X-\\frac12$。\n\n（Ⅱ）$E(4\\overline X^2)=4\\left[D(\\overline X)+(E\\overline X)^2\\right]=4\\left[\\frac{D(X)}{n}+\\left(\\frac14+\\frac{\\theta}{2}\\right)^2\\right]=\\frac{4D(X)}{n}+\\theta^2+\\theta+\\frac14$。因为 $\\theta>0$ 且 $D(X)>0$（$X$ 不是常数），所以 $E(4\\overline X^2)>\\theta^2$，故 $4\\overline X^2$ 不是 $\\theta^2$ 的无偏估计量。\n\n（附：$E(X^2)=\\frac{\\theta^2}{6}+\\frac{1+\\theta+\\theta^2}{6}$，$D(X)=E(X^2)-(EX)^2$，具体值不影响结论；已用 sympy 验算 $E(X)$ 与 $E(4\\overline X^2)-\\theta^2\\neq0$。）",
    "steps": [
     "分段积分求 $E(X)=\\int_0^{\\theta}\\frac{x}{2\\theta}\\mathrm dx+\\int_{\\theta}^1\\frac{x}{2(1-\\theta)}\\mathrm dx=\\frac14+\\frac{\\theta}{2}$。",
     "令 $\\overline X=E(X)$，得矩估计量 $\\hat\\theta=2\\overline X-\\frac12$。",
     "$E(4\\overline X^2)=4[D\\overline X+(E\\overline X)^2]=\\frac{4D(X)}{n}+\\left(\\theta+\\frac12\\right)^2$。",
     "由于 $\\left(\\theta+\\frac12\\right)^2=\\theta^2+\\theta+\\frac14>\\theta^2$ 且 $D(X)>0$，$E(4\\overline X^2)\\ne\\theta^2$，故 $4\\overline X^2$ 不是 $\\theta^2$ 的无偏估计量。"
    ],
    "keyPoints": [
     "矩估计",
     "无偏估计",
     "$E(\\overline X^2)=D\\overline X+(E\\overline X)^2$"
    ],
    "difficulty": "中等",
    "tags": [
     "2007真题",
     "数一",
     "概率论与数理统计"
    ]
   }
  ]
 }
]
