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
 }
]
