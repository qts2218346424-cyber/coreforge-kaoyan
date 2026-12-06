import type { ExamPaper } from './types'

/**
 * 考研数学一早年真题整卷库（1987–1992、1994–2002，共 15 年）。
 * 来源：shuatigo 考研数学一历年真题库（题目、答案与参考解析），
 * 以 GitHub youngflysky/KaoYanZhenTi-PDF 的 1987–2022 真题 PDF 合集及
 * 《历年考研数学真题解析及复习思路：数学一》参考答案交叉核对。
 * 早年卷为 100 分制，题型结构按原卷实际题量收录，未做凑数或改动。
 * 本文件只含原卷题目与参考解析（explanation）；自写解析见
 * src/data/examPapers/ownSolutions/math1-YYYY.ts 覆盖表。
 */
export const MATH1_EARLY_1987_2002_EXAM_PAPERS: ExamPaper[] = 
[
  {
    "id": "paper-math1-1987",
    "year": 1987,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1987 早年真题",
    "title": "1987 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 21 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1987 年全国考研数学一完整原卷真题，包含填空 8 题、选择 4 题与解答 9 题（满分 100 分 · 21 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1987 年真题及答案解析 https://shuatigo.com/exams/math1/years/1987/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1987-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "平面方程及其求法",
        "type": "blank",
        "question": "【1987 考研数学一真题 · 第1题】\n（1）与两直线 $\\left\\{ \\begin{array}{l}x = 1,\\\\ y = -1 + t,\\\\ z = 2 + t \\end{array} \\right.$ 及 $\\frac{x + 1}{1} = \\frac{y + 2}{2} = \\frac{z - 1}{1}$ 都平行，且过原点的平面方程为 ______。",
        "correctAnswer": "$x-y+z=0$",
        "explanation": "#### （1）平面方程\n\n**答案：** $x-y+z=0$。\n\n**解题思路：** 平面同时平行于两条直线，所以两条直线的方向向量都垂直于平面的法向量；求它们的叉积即可找到法向量。\n\n**详细解答：** 第一条直线的方向向量为 $\\boldsymbol d_1=(0,1,1)$，第二条为 $\\boldsymbol d_2=(1,2,1)$。两向量不平行，其叉积为\n\n$$\n\\boldsymbol d_1\\times\\boldsymbol d_2=(-1,1,-1).\n$$\n\n平面经过原点，故方程为 $-x+y-z=0$，整体乘以 $-1$ 即得 $x-y+z=0$。直线的具体位置不影响所求平面的方向。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "平面方程及其求法",
          "数量积、向量积、混合积"
        ]
      },
      {
        "id": "m1-1987-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与函数单调性、极值",
        "type": "blank",
        "question": "【1987 考研数学一真题 · 第2题】\n（2）当 $x=$ ______ 时，函数 $y = x2^{x}$ 取得极小值",
        "correctAnswer": "$x=-1/\\ln2$",
        "explanation": "#### （2）极小值点\n\n**答案：** $x=-1/\\ln2$。\n\n**解题思路：** 求导找到驻点，再检查导数在驻点两侧的符号，确认是极小值而不只是驻点。\n\n**详细解答：** 对 $y=x2^x$ 使用乘积求导法则：\n\n$$\ny'=2^x+x2^x\\ln2=2^x(1+x\\ln2).\n$$\n\n因为 $2^x>0$，导数的符号由 $1+x\\ln2$ 决定。当 $x<-1/\\ln2$ 时 $y'<0$，当 $x>-1/\\ln2$ 时 $y'>0$，函数由递减变为递增，故在所给点取得极小值。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "导数与函数单调性、极值"
        ]
      },
      {
        "id": "m1-1987-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "定积分几何应用：面积、弧长、体积、侧面积",
        "type": "blank",
        "question": "【1987 考研数学一真题 · 第3题】\n（3）由曲线 $y = \\ln x$ 与两直线 $y = (\\mathrm{e} + 1) - x$ 及 $y = 0$ 所围成的平面图形的面积为 ______。",
        "correctAnswer": "$3/2$",
        "explanation": "#### （3）平面面积\n\n**答案：** $3/2$。\n\n**解题思路：** 先找三个边界的交点，再按上边界发生变化的位置把面积积分分成两段。\n\n**详细解答：** $\\ln x=0$ 给出 $x=1$，直线 $\\mathrm e+1-x=0$ 给出 $x=\\mathrm e+1$。曲线与斜线交于 $(\\mathrm e,1)$；因为 $\\ln x+x$ 严格递增，这个交点唯一。因此所围区域的下边界均为 $y=0$，上边界在 $[1,\\mathrm e]$ 为 $\\ln x$，在 $[\\mathrm e,\\mathrm e+1]$ 为 $\\mathrm e+1-x$。于是\n\n$$\nA=\\int_1^{\\mathrm e}\\ln x\\,\\mathrm dx+\\int_{\\mathrm e}^{\\mathrm e+1}(\\mathrm e+1-x)\\,\\mathrm dx\n=[x\\ln x-x]_1^{\\mathrm e}+\\frac12=1+\\frac12=\\frac32.\n$$",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "定积分几何应用：面积、弧长、体积、侧面积"
        ]
      },
      {
        "id": "m1-1987-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "格林公式",
        "type": "blank",
        "question": "【1987 考研数学一真题 · 第4题】\n（4）设 $L$ 为取正向的圆 $x^{2} + y^{2} = 9$ ，则曲线积分 $\\oint_{L}(2xy - 2y)\\mathrm{d}x + (x^{2} - 4x)\\mathrm{d}y$ 的值为 ______。",
        "correctAnswer": "$-18\\pi$",
        "explanation": "#### （4）闭曲线积分\n\n**答案：** $-18\\pi$。\n\n**解题思路：** 曲线是正向闭合圆，且两个被积函数有连续偏导数，可以使用格林公式把曲线积分改为圆盘上的二重积分。\n\n**详细解答：** 记 $P=2xy-2y$、$Q=x^2-4x$，圆盘为 $D=\\{x^2+y^2\\le9\\}$。正向指逆时针，故\n\n$$\n\\oint_L P\\,\\mathrm dx+Q\\,\\mathrm dy\n=\\iint_D(Q_x-P_y)\\,\\mathrm dx\\mathrm dy.\n$$\n\n计算得 $Q_x=2x-4$、$P_y=2x-2$，两者之差为 $-2$。圆盘面积为 $9\\pi$，故积分为 $-2\\cdot9\\pi=-18\\pi$。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "格林公式"
        ]
      },
      {
        "id": "m1-1987-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量在基下坐标",
        "type": "blank",
        "question": "【1987 考研数学一真题 · 第5题】\n（5）已知3维线性空间的一组基为 $\\alpha_{1} = (1,1,0),\\alpha_{2} = (1,0,1),\\alpha_{3} = (0,1,1)$ ，则向量 $\\boldsymbol{\\alpha} =$ （2，0，0）在上述基底下的坐标为 ______。",
        "correctAnswer": "$(1,1,-1)$",
        "explanation": "#### （5）向量的坐标\n\n**答案：** $(1,1,-1)$。\n\n**解题思路：** 在给定基下的坐标是线性组合的系数，不是向量本身在标准坐标系中的分量。\n\n**详细解答：** 设 $\\alpha=c_1\\alpha_1+c_2\\alpha_2+c_3\\alpha_3$。逐坐标比较得到\n\n$$\nc_1+c_2=2,\\qquad c_1+c_3=0,\\qquad c_2+c_3=0.\n$$\n\n后两式给出 $c_1=c_2=-c_3$，代入第一式得 $c_1=c_2=1$、$c_3=-1$，所以基下坐标为 $(1,1,-1)$。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "向量在基下坐标"
        ]
      },
      {
        "id": "m1-1987-06",
        "paperQuestionNumber": 6,
        "score": 8,
        "sectionName": "二、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "等价无穷小求极限",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第6题】\n**原卷 二、（本题满分8分）**\n\n求正常数 $a$ 与 $b$ ，使得 $\\lim_{x\\to 0}\\frac{1}{bx - \\sin x}\\int_0^x\\frac{t^2}{\\sqrt{a + t^2}}\\mathrm{d}t = 1$ 成立.",
        "correctAnswer": "$a=4$、$b=1$",
        "explanation": "**答案：** $a=4$、$b=1$。\n\n**解题思路：** 分子积分在零点附近是三阶无穷小。要使比值趋于非零常数，分母也必须消去一次项，再比较三次项系数。\n\n**详细解答：** 因为 $a>0$，被积函数连续。对积分与 $x^3$ 的比值用洛必达法则，得到\n\n$$\n\\lim_{x\\to0}\\frac{\\int_0^x t^2/\\sqrt{a+t^2}\\,\\mathrm dt}{x^3}\n=\\lim_{x\\to0}\\frac{x^2/\\sqrt{a+x^2}}{3x^2}\n=\\frac1{3\\sqrt a}.\n$$\n\n故分子等价于 $x^3/(3\\sqrt a)$。而 $\\sin x=x-x^3/6+o(x^3)$，所以\n\n$$\nbx-\\sin x=(b-1)x+\\frac{x^3}{6}+o(x^3).\n$$\n\n若 $b\\ne1$，比值趋于 $0$，不符合题意；必须有 $b=1$。此时所求极限为\n\n$$\n\\frac{1/(3\\sqrt a)}{1/6}=\\frac2{\\sqrt a}.\n$$\n\n令其等于 $1$，并用 $a>0$，得 $a=4$。两参数均为正常数，符合限制。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "等价无穷小求极限",
          "洛必达法则求未定式极限",
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1987-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第7题】\n(1)（本题满分3分）设函数 $f, g$ 连续可微， $u = f(x, xy), v = g(x + xy)$ ，求 $\\frac{\\partial u}{\\partial x} \\cdot \\frac{\\partial v}{\\partial x}$ .",
        "correctAnswer": "$\\bigl[f_1(x,xy)+y f_2(x,xy)\\bigr]g'(x+xy)(1+y).$",
        "explanation": "#### （1）复合函数偏导数\n\n**答案：**\n\n$$\n\\frac{\\partial u}{\\partial x}\\frac{\\partial v}{\\partial x}\n=\\bigl[f_1(x,xy)+y f_2(x,xy)\\bigr]g'(x+xy)(1+y).\n$$\n\n**解题思路：** 求对 $x$ 的偏导时把 $y$ 视为常数，分别对两个复合函数使用链式法则。\n\n**详细解答：** $f_1,f_2$ 分别表示 $f$ 对第一、第二个自变量的偏导。$u$ 的两个内层变量为 $x$ 和 $xy$，它们对 $x$ 的偏导分别为 $1$ 和 $y$，所以\n\n$$\nu_x=f_1(x,xy)+y f_2(x,xy).\n$$\n\n$v$ 的内层变量为 $x+xy$，其偏导为 $1+y$，因此 $v_x=g'(x+xy)(1+y)$。相乘即为答案，不能遗漏任一内层变量的导数。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1987-08",
        "paperQuestionNumber": 8,
        "score": 4,
        "sectionName": "二、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "逆矩阵：概念、性质、可逆条件",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第8题】\n(2)（本题满分4分）设矩阵 $\\mathbf{A}$ 与 $\\mathbf{B}$ 满足 $\\mathbf{AB} = \\mathbf{A} + 2\\mathbf{B}$ ，其中 $\\mathbf{A} = \\begin{pmatrix} 3 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 4 \\end{pmatrix}$ ，求矩阵 $\\mathbf{B}$ .",
        "correctAnswer": "$B=\\begin{pmatrix}5&-2&-2\\\\4&-3&-2\\\\-2&2&3\\end{pmatrix}.$",
        "explanation": "#### （2）求矩阵\n\n**答案：**\n\n$$\nB=\\begin{pmatrix}5&-2&-2\\\\4&-3&-2\\\\-2&2&3\\end{pmatrix}.\n$$\n\n**解题思路：** 把含 $B$ 的项移到同一边并从左侧提取公因式，再求左乘矩阵的逆。矩阵乘法不可随意交换次序。\n\n**详细解答：** 由 $AB=A+2B$ 得 $(A-2E)B=A$。记\n\n$$\nM=A-2E=\\begin{pmatrix}1&0&1\\\\1&-1&0\\\\0&1&2\\end{pmatrix}.\n$$\n\n$\\det M=-1\\ne0$，所以 $B=M^{-1}A$。对增广矩阵 $(M\\mid E)$，依次作 $R_2\\leftarrow R_2-R_1$、$R_3\\leftarrow R_3+R_2$，得到\n\n$$\n\\left(\\begin{array}{ccc|ccc}1&0&1&1&0&0\\\\0&-1&-1&-1&1&0\\\\0&0&1&-1&1&1\\end{array}\\right).\n$$\n\n再消去第三列上方元素并把第二行乘以 $-1$，得\n\n$$\nM^{-1}=\\begin{pmatrix}2&-1&-1\\\\2&-2&-1\\\\-1&1&1\\end{pmatrix}.\n$$\n\n按“行乘列”计算 $M^{-1}A$，例如第一行第一列为 $2\\cdot3-1\\cdot1-1\\cdot0=5$，第一行第三列为 $2\\cdot1-1\\cdot0-1\\cdot4=-2$。逐项计算得到答案矩阵。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "逆矩阵：概念、性质、可逆条件",
          "用初等变换求逆矩阵"
        ]
      },
      {
        "id": "m1-1987-09",
        "paperQuestionNumber": 9,
        "score": 8,
        "sectionName": "二、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高于二阶常系数齐次线性微分方程",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第9题】\n**原卷 四、（本题满分8分）**\n\n求微分方程 $y^{\\prime\\prime\\prime} + 6y^{\\prime\\prime} + (9 + a^{2})y^{\\prime} = 1$ 的通解，其中常数 $a > 0$",
        "correctAnswer": "$y=C_1+\\mathrm e^{-3x}(C_2\\cos ax+C_3\\sin ax)+\\frac{x}{9+a^2},\\qquad C_1,C_2,C_3\\in\\mathbb R.$",
        "explanation": "**答案：**\n\n$$\ny=C_1+\\mathrm e^{-3x}(C_2\\cos ax+C_3\\sin ax)+\\frac{x}{9+a^2},\\qquad C_1,C_2,C_3\\in\\mathbb R.\n$$\n\n**解题思路：** 常系数线性方程的通解等于齐次通解与一个非齐次特解之和。右端是常数，试取一次函数作特解。\n\n**详细解答：** 齐次方程的特征多项式为\n\n$$\nr^3+6r^2+(9+a^2)r=r[(r+3)^2+a^2].\n$$\n\n因为 $a>0$，三个特征根为 $0$、$-3\\pm a\\mathrm i$，对应齐次通解 $C_1+\\mathrm e^{-3x}(C_2\\cos ax+C_3\\sin ax)$。取 $y_p=Kx$，则 $y_p'=K$、$y_p''=y_p'''=0$，代入得 $(9+a^2)K=1$。故 $K=1/(9+a^2)$，把特解加到齐次通解上即可。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "高于二阶常系数齐次线性微分方程",
          "线性微分方程解的性质与结构"
        ]
      },
      {
        "id": "m1-1987-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "任意项级数：绝对收敛、条件收敛",
        "type": "choice",
        "question": "【1987 考研数学一真题 · 第10题】\n（1）设常数 $k > 0$ ，则级数 $\\sum_{n = 1}^{\\infty}(-1)^{n}\\frac{k + n}{n^{2}} (\\quad)$",
        "correctAnswer": "C",
        "explanation": "#### （1）交错级数\n\n**答案：** C，条件收敛。\n\n**解题思路：** 把通项拆成一个绝对收敛级数与交错调和级数，分别判断收敛和绝对收敛。\n\n**详细解答：**\n\n$$\n\\sum_{n=1}^{\\infty}(-1)^n\\frac{k+n}{n^2}\n=k\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n^2}+\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n}.\n$$\n\n第一级数的绝对值级数是收敛的 $p$ 级数 $\\sum1/n^2$；第二级数由莱布尼茨判别法收敛，因此原级数收敛。但绝对值级数为 $\\sum(k/n^2+1/n)$，各项不小于 $1/n$，由比较判别法发散。因此原级数条件收敛，对所有 $k>0$ 均如此。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 发散",
          "B. 绝对收敛",
          "C. 条件收敛",
          "D. 收敛或发散与 $k$ 的取值有关"
        ],
        "keyPoints": [
          "任意项级数：绝对收敛、条件收敛",
          "交错级数与莱布尼茨判别法",
          "几何级数、p 级数敛散性"
        ]
      },
      {
        "id": "m1-1987-11",
        "paperQuestionNumber": 11,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "换元积分法（不定积分、定积分）",
        "type": "choice",
        "question": "【1987 考研数学一真题 · 第11题】\n(2) 设 $I = t \\int_{0}^{\\frac{s}{t}} f(tx) \\, \\mathrm{d}x$ ，其中 $f(x)$ 为连续函数， $s > 0, t > 0$ ，则 $I$ 的值（ ）.",
        "correctAnswer": "D",
        "explanation": "#### （2）变上限定积分\n\n**答案：** D，积分表达式只含参数 $s$，不含 $t$。\n\n**解题思路：** 换元 $u=tx$ 可同时消去积分外的 $t$ 和上限中的 $t$。\n\n**详细解答：** 因为 $t>0$，有 $\\mathrm du=t\\,\\mathrm dx$，$x=0$ 对应 $u=0$，$x=s/t$ 对应 $u=s$。所以\n\n$$\nI=t\\int_0^{s/t}f(tx)\\,\\mathrm dx=\\int_0^s f(u)\\,\\mathrm du.\n$$\n\n$x$ 或 $u$ 只是积分变量，不是结果所依赖的参数。最终表达式与 $t$ 无关，故选 D。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 依赖于 $s,t$",
          "B. 依赖于 $s,t,x$",
          "C. 依赖于 $t, x$ ，不依赖于 $s$",
          "D. 依赖于 $s$ ，不依赖于 $t$"
        ],
        "keyPoints": [
          "换元积分法（不定积分、定积分）"
        ]
      },
      {
        "id": "m1-1987-12",
        "paperQuestionNumber": 12,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与函数单调性、极值",
        "type": "choice",
        "question": "【1987 考研数学一真题 · 第12题】\n（3）设 $\\lim_{x\\to a}\\frac{f(x) - f(a)}{(x - a)^2} = -1$ ，则在点 $x = a$ 处（ ）.",
        "correctAnswer": "B",
        "explanation": "#### （3）极值判断\n\n**答案：** B，$f$ 在 $x=a$ 取得严格极大值。\n\n**解题思路：** 给定比值趋于负数，而分母始终为正，直接利用极限的保号性判断附近函数值与 $f(a)$ 的大小。\n\n**详细解答：** 存在 $\\delta>0$，使 $0<|x-a|<\\delta$ 时\n\n$$\n\\frac{f(x)-f(a)}{(x-a)^2}<0.\n$$\n\n因此 $f(x)<f(a)$，这正是严格极大值的定义。另外\n\n$$\n\\frac{f(x)-f(a)}{x-a}\n=\\frac{f(x)-f(a)}{(x-a)^2}(x-a)\\longrightarrow0,\n$$\n\n所以 $f'(a)=0$。A 的“导数非零”和 D 的“不可导”均不成立，C 的极小值判断也不成立。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $f(x)$ 可导且 $f^{\\prime}(a) \\neq 0$",
          "B. $f(x)$ 取得极大值",
          "C. $f(x)$ 取得极小值",
          "D. $f(x)$ 的导数不存在"
        ],
        "keyPoints": [
          "导数与函数单调性、极值",
          "导数概念与几何意义（切线、法线）"
        ]
      },
      {
        "id": "m1-1987-13",
        "paperQuestionNumber": 13,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "伴随矩阵与用伴随矩阵求逆",
        "type": "choice",
        "question": "【1987 考研数学一真题 · 第13题】\n（4）设 $\\mathbf{A}$ 为 $n$ 阶矩阵，且 $|\\mathbf{A}| = a\\neq 0,\\mathbf{A}^*$ 是 $\\mathbf{A}$ 的伴随矩阵，则 $|\\mathbf{A}^{*}| = (\\quad)$",
        "correctAnswer": "C",
        "explanation": "#### （4）伴随矩阵行列式\n\n**答案：** C，$\\det A^*=a^{n-1}$。\n\n**解题思路：** 从伴随矩阵恒等式 $AA^*=(\\det A)E$ 出发，两边取行列式。\n\n**详细解答：** 利用 $n$ 阶数量矩阵的行列式 $\\det(aE)=a^n$，得到\n\n$$\n\\det A\\cdot\\det A^*=a^n.\n$$\n\n因 $\\det A=a\\ne0$，可除以 $a$，故 $\\det A^*=a^{n-1}$。注意右侧是 $n$ 阶矩阵，行列式中应出现 $a^n$，而不是 $a$。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $a$",
          "B. $\\frac{1}{a}$",
          "C. $a^{n - 1}$",
          "D. $a^n$"
        ],
        "keyPoints": [
          "伴随矩阵与用伴随矩阵求逆"
        ]
      },
      {
        "id": "m1-1987-14",
        "paperQuestionNumber": 14,
        "score": 10,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数收敛半径、收敛区间、收敛域",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第14题】\n**原卷 六、（本题满分10分）**\n\n求幂级数 $\\sum_{n = 1}^{\\infty}\\frac{1}{n2^n} x^{n - 1}$ 的收敛域，并求其和函数.",
        "correctAnswer": "收敛域为 $[-2,2)$，和函数为；$S(x)=\\begin{cases}-\\dfrac1x\\ln(1-x/2),&-2\\le x<2,\\ x\\ne0,\\\\[2pt]\\dfrac12,&x=0.\\end{cases}$",
        "explanation": "**答案：** 收敛域为 $[-2,2)$，和函数为\n\n$$\nS(x)=\\begin{cases}-\\dfrac1x\\ln(1-x/2),&-2\\le x<2,\\ x\\ne0,\\\\[2pt]\\dfrac12,&x=0.\\end{cases}\n$$\n\n**解题思路：** 先用比值判别法求收敛半径并单独检查两个端点，再把级数与 $-\\ln(1-u)$ 的幂级数联系起来。\n\n**详细解答：** 相邻通项绝对值之比为 $|x|n/[2(n+1)]$，极限为 $|x|/2$，因此 $|x|<2$ 时收敛，$|x|>2$ 时发散。在 $x=-2$ 处，级数为 $\\frac12\\sum(-1)^{n-1}/n$，收敛；在 $x=2$ 处为 $\\frac12\\sum1/n$，发散。\n\n由几何级数 $\\sum_{n=0}^{\\infty}u^n=1/(1-u)$，在 $|u|<1$ 内从 $0$ 到 $u$ 逐项积分，得到\n\n$$\n\\sum_{n=1}^{\\infty}\\frac{u^n}{n}=-\\ln(1-u).\n$$\n\n取 $u=x/2$，当 $x\\ne0$ 时 $S(x)=x^{-1}\\sum(x/2)^n/n=-x^{-1}\\ln(1-x/2)$。在 $x=0$ 处，只有 $n=1$ 项不为零，值为 $1/2$。在收敛端点 $x=-2$，由阿贝尔定理将内点和函数连续延拓，得到 $S(-2)=\\frac12\\ln2$，与答案表达式一致。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "幂级数收敛半径、收敛区间、收敛域",
          "幂级数和函数计算与数项级数求和",
          "幂级数性质：连续性、逐项求导、逐项积分"
        ]
      },
      {
        "id": "m1-1987-15",
        "paperQuestionNumber": 15,
        "score": 10,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高斯公式计算曲面积分",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第15题】\n**原卷 七、（本题满分10分）**\n\n计算曲面积分 $I = \\iint_{S} x (8y + 1) \\, \\mathrm{d}y \\, \\mathrm{d}z + 2(1 - y^2) \\, \\mathrm{d}z \\, \\mathrm{d}x - 4yz \\, \\mathrm{d}x \\, \\mathrm{d}y$ ，其中 $S$ 是由曲线 $\\left\\{ \\begin{array}{l} z = \\sqrt{y - 1}, \\\\ x = 0 \\end{array} \\right.$ ，（ $1 \\leqslant y \\leqslant 3$ ）绕 $y$ 轴旋转一周所成的曲面，它的法向量与 $y$ 轴正向的夹角大于 $\\frac{\\pi}{2}$ .",
        "correctAnswer": "$I=34\\pi$",
        "explanation": "**答案：** $I=34\\pi$。\n\n**解题思路：** 曲面未封闭，补上 $y=3$ 的圆盘后使用高斯公式，再减去补面上的通量。方向决定补面应取哪个法向。\n\n**详细解答：** 旋转得到 $S:x^2+z^2=y-1$，$1\\le y\\le3$。令 $\\Omega$ 为其内部区域。侧面的外法向可取 $(2x,-1,2z)$，其 $y$ 分量为负，符合与 $y$ 轴正向夹角大于 $\\pi/2$ 的要求。补面 $S_0$ 是 $y=3$、$x^2+z^2\\le2$，应取 $y$ 轴正向。\n\n记向量场 $\\boldsymbol F=(x(8y+1),2(1-y^2),-4yz)$。散度为\n\n$$\n\\nabla\\cdot\\boldsymbol F=(8y+1)-4y-4y=1.\n$$\n\n高斯公式给出闭曲面通量等于体积：\n\n$$\nI+I_0=\\iiint_\\Omega1\\,\\mathrm dV\n=\\int_1^3\\pi(y-1)\\,\\mathrm dy=2\\pi.\n$$\n\n在 $S_0$ 上外单位法向为 $(0,1,0)$，通量密度为 $2(1-3^2)=-16$。补圆盘面积为 $2\\pi$，故 $I_0=-32\\pi$。于是 $I=2\\pi-(-32\\pi)=34\\pi$。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "高斯公式计算曲面积分",
          "第二类曲面积分：概念、性质、计算"
        ]
      },
      {
        "id": "m1-1987-16",
        "paperQuestionNumber": 16,
        "score": 10,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "闭区间连续函数性质（有界、最值、介值）",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第16题】\n**原卷 八、（本题满分10分）**\n\n设函数 $f(x)$ 在闭区间 $[0,1]$ 上可微，对于[0,1]上的每个 $x$ ，函数的值都在区间(0,1）内，且 $f^{\\prime}(x)\\neq 1$ ，证明：在(0,1）内有且仅有一个 $x$ ，使得 $f(x) = x$",
        "correctAnswer": "证明见步骤",
        "explanation": "**答案：** 在 $(0,1)$ 内存在唯一 $\\xi$，满足 $f(\\xi)=\\xi$。\n\n**解题思路：** 把不动点问题转为 $g(x)=f(x)-x$ 的零点问题。存在性用介值定理，唯一性用罗尔定理反证。\n\n**详细解答：** $f$ 可微，所以 $g$ 在 $[0,1]$ 连续、在 $(0,1)$ 可导。由题设\n\n$$\ng(0)=f(0)>0,\\qquad g(1)=f(1)-1<0.\n$$\n\n介值定理保证有 $\\xi\\in(0,1)$ 使 $g(\\xi)=0$。若存在两个不同零点 $\\xi_1<\\xi_2$，在 $[\\xi_1,\\xi_2]$ 上应用罗尔定理，得到某个 $c$ 使 $g'(c)=0$。这意味着 $f'(c)=1$，与题设矛盾。故零点唯一。此证明只需要可导，不要求导数连续。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "闭区间连续函数性质（有界、最值、介值）",
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）"
        ]
      },
      {
        "id": "m1-1987-17",
        "paperQuestionNumber": 17,
        "score": 8,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "非齐次线性方程组有解判定",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第17题】\n**原卷 九、（本题满分8分）**\n\n问 $a, b$ 为何值时，线性方程组 $\\left\\{ \\begin{array}{l} x_{1} + x_{2} + x_{3} + x_{4} = 0, \\\\ x_{2} + 2x_{3} + 2x_{4} = 1, \\\\ -x_{2} + (a - 3)x_{3} - 2x_{4} = b, \\\\ 3x_{1} + 2x_{2} + x_{3} + ax_{4} = -1 \\end{array} \\right.$ 有唯一解？无解？有无穷多个\n\n解？并求出有无穷多个解时的通解",
        "correctAnswer": "见步骤；$a=1,b\\ne-1$ 时无解；$a=1,b=-1$ 时有无穷多解，其通解为；$(-1,1,0,0)^{\\mathrm T}\n+s(1,-2,1,0)^{\\mathrm T}+t(1,-2,0,1)^{\\mathrm T},\\quad s,t\\in\\mathbb R.$",
        "explanation": "**答案：** $a\\ne1$ 时有唯一解，$b$ 任意；$a=1,b\\ne-1$ 时无解；$a=1,b=-1$ 时有无穷多解，其通解为\n\n$$\n(x_1,x_2,x_3,x_4)^{\\mathrm T}=(-1,1,0,0)^{\\mathrm T}\n+s(1,-2,1,0)^{\\mathrm T}+t(1,-2,0,1)^{\\mathrm T},\\quad s,t\\in\\mathbb R.\n$$\n\n**解题思路：** 用行变换把参数集中到增广矩阵后两行，再比较系数矩阵与增广矩阵的秩。\n\n**详细解答：** 对增广矩阵作 $R_3\\leftarrow R_3+R_2$、$R_4\\leftarrow R_4-3R_1+R_2$，得到\n\n$$\n\\left(\\begin{array}{cccc|c}1&1&1&1&0\\\\0&1&2&2&1\\\\0&0&a-1&0&b+1\\\\0&0&0&a-1&0\\end{array}\\right).\n$$\n\n若 $a\\ne1$，四个主元均非零，系数矩阵秩为 $4$，解唯一。若 $a=1$，第三行变为 $0=b+1$：$b\\ne-1$ 时矛盾而无解；$b=-1$ 时后两行全零，秩为 $2<4$，有两个自由变量。\n\n在后一种情况下令 $x_3=s$、$x_4=t$，由第二行得 $x_2=1-2s-2t$，再由第一行得 $x_1=-1+s+t$，写成向量形式即为所给通解。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "非齐次线性方程组有解判定",
          "非齐次线性方程组解的结构与通解",
          "初等行变换求解线性方程组"
        ]
      },
      {
        "id": "m1-1987-18",
        "paperQuestionNumber": 18,
        "score": 2,
        "sectionName": "五、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "事件独立性与独立重复试验",
        "type": "blank",
        "question": "【1987 考研数学一真题 · 第18题】\n（1）假设在一次试验中，事件 $A$ 发生的概率为 $p$ ，现进行 $n$ 次独立试验，则 $A$ 至少发生一次的概率为 ______，而事件 $A$ 至多发生一次的概率为 ______。",
        "correctAnswer": "$1-(1-p)^n$；$(1-p)^n+np(1-p)^{n-1}$；$[1+(n-1)p](1-p)^{n-1}$",
        "explanation": "#### （1）独立重复试验\n\n**答案：** 至少一次的概率为 $1-(1-p)^n$，至多一次的概率为 $(1-p)^n+np(1-p)^{n-1}$；后者也可写为 $[1+(n-1)p](1-p)^{n-1}$。\n\n**解题思路：** 把发生次数记为二项随机变量。“至少一次”适合使用补事件；“至多一次”包含零次与一次两个互斥情况。\n\n**详细解答：** 设 $X$ 为 $n$ 次独立试验中事件 $A$ 的发生次数，则 $X\\sim B(n,p)$。由二项分布公式\n\n$$\nP(X=0)=(1-p)^n,\\qquad P(X=1)=np(1-p)^{n-1}.\n$$\n\n所以 $P(X\\ge1)=1-P(X=0)$，$P(X\\le1)=P(X=0)+P(X=1)$。若 $n=1$，“至多一次”必然发生，概率为 $1$；这也给出边界情况的直接解释。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "事件独立性与独立重复试验"
        ]
      },
      {
        "id": "m1-1987-19",
        "paperQuestionNumber": 19,
        "score": 2,
        "sectionName": "五、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "全概率公式与贝叶斯公式",
        "type": "blank",
        "question": "【1987 考研数学一真题 · 第19题】\n（2）三个箱子，第一个箱子中有4个黑球1个白球，第二个箱子中有3个黑球3个白球，第三个箱子中有3个黑球5个白球.现随机地取一个箱子，再从这个箱子中取出1个球，这个球为白球的概率等于 ______。已知取出的球是白球，此球属于第二个箱子的概率为 ______。",
        "correctAnswer": "$53/120$；$20/53$",
        "explanation": "#### （2）选箱与取球\n\n**答案：** 取到白球的概率为 $53/120$；已取到白球时来自第二箱的概率为 $20/53$。\n\n**解题思路：** 各箱等概率被选中，用全概率公式计算取到白球的概率，再用贝叶斯公式反推箱子。\n\n**详细解答：** 记 $A_i$ 为选第 $i$ 箱，$W$ 为取到白球。$P(A_i)=1/3$，三个条件概率分别为 $1/5$、$3/6=1/2$、$5/8$。因此\n\n$$\nP(W)=\\sum_{i=1}^3P(A_i)P(W\\mid A_i)\n=\\frac13\\left(\\frac15+\\frac12+\\frac58\\right)=\\frac{53}{120}.\n$$\n\n贝叶斯公式给出\n\n$$\nP(A_2\\mid W)=\\frac{P(A_2)P(W\\mid A_2)}{P(W)}\n=\\frac{(1/3)(1/2)}{53/120}=\\frac{20}{53}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "全概率公式与贝叶斯公式"
        ]
      },
      {
        "id": "m1-1987-20",
        "paperQuestionNumber": 20,
        "score": 2,
        "sectionName": "五、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "常见分布数字特征：0—1、二项、几何、超几何、泊松、均匀、正态、指数",
        "type": "blank",
        "question": "【1987 考研数学一真题 · 第20题】\n（3）已知连续型随机变量 $X$ 的概率密度为 $f(x) = \\frac{1}{\\sqrt{\\pi}}\\mathrm{e}^{-x^2 +2x - 1}$ ，则 $X$ 的数学期望为________， $X$ 的方差为________.",
        "correctAnswer": "$E(X)=1$；$D(X)=1/2$",
        "explanation": "#### （3）正态分布的参数\n\n**答案：** $E(X)=1$、$D(X)=1/2$。\n\n**解题思路：** 先把指数配成平方，再与正态密度的标准形式比较，区分标准差和方差。\n\n**详细解答：** 因为 $-x^2+2x-1=-(x-1)^2$，密度为\n\n$$\nf(x)=\\frac1{\\sqrt\\pi}\\mathrm e^{-(x-1)^2}\n=\\frac1{\\sqrt{2\\pi}\\,(1/\\sqrt2)}\n\\exp\\left[-\\frac{(x-1)^2}{2(1/\\sqrt2)^2}\\right].\n$$\n\n与 $N(\\mu,\\sigma^2)$ 的密度比较，得到 $\\mu=1$、$\\sigma=1/\\sqrt2$，故方差是 $\\sigma^2=1/2$。\n\n也可以直接用期望、方差的定义验证。令 $t=x-1$，则\n\n$$\nE(X)=\\frac1{\\sqrt\\pi}\\int_{-\\infty}^{\\infty}(t+1)\\mathrm e^{-t^2}\\,\\mathrm dt=1.\n$$\n\n这里 $t\\mathrm e^{-t^2}$ 是可积的奇函数，在对称区间上的积分为 $0$；另一项的积分为 $\\sqrt\\pi$，这也正是概率密度积分为 $1$ 的归一化条件。已有 $E(X)=1$，所以\n\n$$\nD(X)=E[(X-1)^2]=\\frac1{\\sqrt\\pi}\\int_{-\\infty}^{\\infty}t^2\\mathrm e^{-t^2}\\,\\mathrm dt.\n$$\n\n利用 $\\mathrm d(\\mathrm e^{-t^2})=-2t\\mathrm e^{-t^2}\\,\\mathrm dt$ 作分部积分，得到\n\n$$\n\\int_{-\\infty}^{\\infty}t^2\\mathrm e^{-t^2}\\,\\mathrm dt\n=\\left[-\\frac t2\\mathrm e^{-t^2}\\right]_{-\\infty}^{\\infty}\n+\\frac12\\int_{-\\infty}^{\\infty}\\mathrm e^{-t^2}\\,\\mathrm dt\n=\\frac{\\sqrt\\pi}{2}.\n$$\n\n两端的边界项均为 $0$，代回便有 $D(X)=1/2$。这个方法也说明了为什么不能把标准差 $1/\\sqrt2$ 直接当作方差。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "常见分布数字特征：0—1、二项、几何、超几何、泊松、均匀、正态、指数"
        ]
      },
      {
        "id": "m1-1987-21",
        "paperQuestionNumber": 21,
        "score": 6,
        "sectionName": "六、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "两个及多个随机变量简单函数的分布",
        "type": "analysis",
        "question": "【1987 考研数学一真题 · 第21题】\n**原卷 十一、（本题满分6分）**\n\n设随机变量 $X, Y$ 相互独立，其概率密度函数分别为\n\n$$\nf _ {X} (x) = \\left\\{ \\begin{array}{l l} 1, & 0 <   x <   1, \\\\ 0, & \\text {其 他}, \\end{array} \\right. f _ {Y} (y) = \\left\\{ \\begin{array}{l l} \\mathrm {e} ^ {- y}, & y > 0, \\\\ 0, & y \\leqslant 0, \\end{array} \\right.\n$$\n\n求随机变量 $Z = 2X + Y$ 的概率密度函数 $f_{Z}(z)$",
        "correctAnswer": "$\\begin{cases}0,&z<0,\\\\\\dfrac12(1-\\mathrm e^{-z}),&0\\le z\\le2,\\\\\\dfrac12(\\mathrm e^2-1)\\mathrm e^{-z},&z>2.\\end{cases}$",
        "explanation": "**答案：**\n\n$$\nf_Z(z)=\\begin{cases}0,&z<0,\\\\\\dfrac12(1-\\mathrm e^{-z}),&0\\le z\\le2,\\\\\\dfrac12(\\mathrm e^2-1)\\mathrm e^{-z},&z>2.\\end{cases}\n$$\n\n**解题思路：** $Z=2X+Y$ 为两个独立随机变量之和。先求分布函数，把不等式 $2x+y\\le z$ 与支持域 $0<x<1,y>0$ 相交，积分上限会在 $z=2$ 处变化。\n\n**详细解答：** 独立性给出联合密度 $f_{X,Y}(x,y)=\\mathrm e^{-y}$（$0<x<1,y>0$）。因为 $Z>0$ 几乎处处成立，$z<0$ 时 $F_Z(z)=0$。\n\n当 $0\\le z<2$ 时，$0<x<z/2$、$0<y<z-2x$，所以\n\n$$\nF_Z(z)=\\int_0^{z/2}\\int_0^{z-2x}\\mathrm e^{-y}\\,\\mathrm dy\\mathrm dx\n=\\int_0^{z/2}(1-\\mathrm e^{2x-z})\\,\\mathrm dx\n=\\frac z2-\\frac12+\\frac12\\mathrm e^{-z}.\n$$\n\n当 $z\\ge2$ 时，$x$ 可遍历 $(0,1)$，于是\n\n$$\nF_Z(z)=\\int_0^1(1-\\mathrm e^{2x-z})\\,\\mathrm dx\n=1-\\frac12(\\mathrm e^2-1)\\mathrm e^{-z}.\n$$\n\n在各区间内对 $z$ 求导即得密度。两段在 $z=2$ 处均为 $(1-\\mathrm e^{-2})/2$，可以合并取端点；密度在单点的取值不改变概率。",
        "difficulty": "中等",
        "tags": [
          "1987真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "两个及多个随机变量简单函数的分布"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1988",
    "year": 1988,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1988 早年真题",
    "title": "1988 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 22 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1988 年全国考研数学一完整原卷真题，包含填空 7 题、选择 5 题与解答 10 题（满分 100 分 · 22 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1988 年真题及答案解析 https://shuatigo.com/exams/math1/years/1988/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1988-01",
        "paperQuestionNumber": 1,
        "score": 5,
        "sectionName": "一、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数收敛半径、收敛区间、收敛域",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第1题】\n（1）求幂级数 $\\sum_{n = 1}^{\\infty}\\frac{(x - 3)^n}{n\\cdot 3^n}$ 的收敛域.",
        "correctAnswer": "收敛域为 $[0,6)$，其中 $0<x<6$ 时绝对收敛；$x=0$ 时条件收敛",
        "explanation": "#### （1）幂级数的收敛域\n\n**答案：** 收敛域为 $[0,6)$，其中 $0<x<6$ 时绝对收敛，$x=0$ 时条件收敛。\n\n**解题思路：** 这是以 $x=3$ 为中心的幂级数。先用比值判别法确定收敛半径，再分别代入两个端点；收敛半径本身不能决定端点是否收敛。\n\n**详细解答：** 当 $x\\ne3$ 时，记第 $n$ 项为\n\n$$\nu_n(x)=\\frac{(x-3)^n}{n\\cdot3^n}.\n$$\n\n相邻两项绝对值之比为\n\n$$\n\\left|\\frac{u_{n+1}(x)}{u_n(x)}\\right|\n=\\frac{|x-3|}{3}\\frac{n}{n+1}\n\\longrightarrow\\frac{|x-3|}{3}.\n$$\n\n因此，$|x-3|<3$ 时级数绝对收敛，$|x-3|>3$ 时发散，收敛半径为 $R=3$。中心点 $x=3$ 处每一项均为 $0$，也收敛。由 $|x-3|<3$ 得到开区间 $(0,6)$。\n\n还要检查两端：\n\n- 当 $x=0$ 时，级数变成 $\\sum_{n=1}^{\\infty}(-1)^n/n$。因为 $1/n$ 单调趋于 $0$，交错级数判别法说明它收敛；其绝对值级数 $\\sum 1/n$ 发散，故为条件收敛。\n- 当 $x=6$ 时，级数变成调和级数 $\\sum_{n=1}^{\\infty}1/n$，发散。\n\n所以收敛域为 $[0,6)$。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "幂级数收敛半径、收敛区间、收敛域"
        ]
      },
      {
        "id": "m1-1988-02",
        "paperQuestionNumber": 2,
        "score": 5,
        "sectionName": "一、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "函数的概念与表示（含复合、分段、反函数、隐函数）",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第2题】\n(2) 已知 $f(x) = \\mathrm{e}^{x^2}, f[\\varphi(x)] = 1 - x$ ，且 $\\varphi(x) \\geqslant 0$ ，求 $\\varphi(x)$ ，并写出其定义域.",
        "correctAnswer": "$\\varphi(x)=\\sqrt{\\ln(1-x)},\\qquad x\\in(-\\infty,0].$",
        "explanation": "#### （2）复合函数与定义域\n\n**答案：**\n\n$$\n\\varphi(x)=\\sqrt{\\ln(1-x)},\\qquad x\\in(-\\infty,0].\n$$\n\n**解题思路：** 把 $\\varphi(x)$ 代入 $f$ 的表达式，先解指数方程，再用 $\\varphi(x)\\ge0$ 确定平方根的符号。定义域需要同时保证对数有意义、对数的值非负。\n\n**详细解答：** 由 $f(t)=\\mathrm e^{t^2}$，可知\n\n$$\nf[\\varphi(x)]=\\mathrm e^{[\\varphi(x)]^2}=1-x.\n$$\n\n由于 $[\\varphi(x)]^2\\ge0$，左边至少为 $1$，因此必须有\n\n$$\n1-x\\ge1,\\qquad\\text{即 }x\\le0.\n$$\n\n在这个范围内，$1-x>0$，可以两边取自然对数：\n\n$$\n[\\varphi(x)]^2=\\ln(1-x)\\ge0.\n$$\n\n再由 $\\varphi(x)\\ge0$，取非负平方根，得到 $\\varphi(x)=\\sqrt{\\ln(1-x)}$。反过来，对任意 $x\\le0$，这个表达式都为实数且非负，并满足原等式。特别地，$x=0$ 时 $\\varphi(0)=0$，所以端点应包含在定义域内。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "函数的概念与表示（含复合、分段、反函数、隐函数）"
        ]
      },
      {
        "id": "m1-1988-03",
        "paperQuestionNumber": 3,
        "score": 5,
        "sectionName": "一、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高斯公式计算曲面积分",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第3题】\n（3）设 $S$ 为曲面 $x^{2} + y^{2} + z^{2} = 1$ 的外侧，计算曲面积分 $I = \\iint_{S} x^{3} \\, \\mathrm{d}y \\, \\mathrm{d}z + y^{3} \\, \\mathrm{d}z \\, \\mathrm{d}x + z^{3} \\, \\mathrm{d}x \\, \\mathrm{d}y.$",
        "correctAnswer": "$I=\\dfrac{12\\pi}{5}$",
        "explanation": "#### （3）球面的通量积分\n\n**答案：** $I=\\dfrac{12\\pi}{5}$。\n\n**解题思路：** 积分曲面是封闭球面的外侧，正好符合高斯公式的方向要求。用散度把第二类曲面积分化为球体上的三重积分，再用球坐标计算。\n\n**详细解答：** 令\n\n$$\n\\Omega=\\{(x,y,z):x^2+y^2+z^2\\le1\\},\\qquad\n\\boldsymbol F=(x^3,y^3,z^3).\n$$\n\n向量场的各分量在球体及其边界上具有连续偏导数，且 $S$ 取外法线方向。因此高斯公式给出\n\n$$\n\\begin{aligned}\nI&=\\iiint_\\Omega\\left(\n\\frac{\\partial x^3}{\\partial x}+\n\\frac{\\partial y^3}{\\partial y}+\n\\frac{\\partial z^3}{\\partial z}\\right)\\,\\mathrm dv\\\\\n&=3\\iiint_\\Omega(x^2+y^2+z^2)\\,\\mathrm dv.\n\\end{aligned}\n$$\n\n采用球坐标\n\n$$\nx=r\\sin\\phi\\cos\\theta,\\quad y=r\\sin\\phi\\sin\\theta,\\quad z=r\\cos\\phi,\n$$\n\n其中 $0\\le r\\le1$，$0\\le\\phi\\le\\pi$，$0\\le\\theta\\le2\\pi$，体积元为 $\\mathrm dv=r^2\\sin\\phi\\,\\mathrm dr\\,\\mathrm d\\phi\\,\\mathrm d\\theta$。于是\n\n$$\n\\begin{aligned}\nI&=3\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^\\pi\\sin\\phi\\,\\mathrm d\\phi\\int_0^1r^4\\,\\mathrm dr\\\\\n&=3\\cdot2\\pi\\cdot2\\cdot\\frac15\n=\\frac{12\\pi}{5}.\n\\end{aligned}\n$$\n\n**易错点：** 被积函数中的 $r^2$ 还要乘体积元中的 $r^2$，所以径向积分是 $\\int_0^1r^4\\,\\mathrm dr$。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "高斯公式计算曲面积分",
          "三重积分计算：直角坐标、柱面坐标、球面坐标"
        ]
      },
      {
        "id": "m1-1988-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "二、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与微分的基本公式、四则运算",
        "type": "blank",
        "question": "【1988 考研数学一真题 · 第4题】\n（1）设 $f(t) = \\lim_{x\\to \\infty}t\\left(1 + \\frac{1}{x}\\right)^{2tx}$ ，则 $f^{\\prime}(t) = \\_$",
        "correctAnswer": "$f'(t)=(1+2t)\\mathrm e^{2t}$",
        "explanation": "#### （1）先求极限再求导\n\n**答案：** $f'(t)=(1+2t)\\mathrm e^{2t}$。\n\n**解题思路：** 固定 $t$，利用基本极限求出 $f(t)$ 的显式表达式，然后对这个表达式求导。这样不需要把求导运算直接移入极限。\n\n**详细解答：** 对任意固定的实数 $t$，当 $x\\to+\\infty$ 时，底数 $1+1/x$ 为正，且\n\n$$\n\\left(1+\\frac1x\\right)^{2tx}\n=\\exp\\left(2t\\,x\\ln\\left(1+\\frac1x\\right)\\right).\n$$\n\n由 $\\ln(1+h)/h\\to1$（$h\\to0$），有\n\n$$\nx\\ln\\left(1+\\frac1x\\right)\\longrightarrow1.\n$$\n\n因此 $f(t)=t\\mathrm e^{2t}$。应用乘积求导法则及链式法则，得到\n\n$$\nf'(t)=1\\cdot\\mathrm e^{2t}+t\\cdot2\\mathrm e^{2t}\n=(1+2t)\\mathrm e^{2t}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "导数与微分的基本公式、四则运算",
          "两个重要极限及其应用"
        ]
      },
      {
        "id": "m1-1988-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "二、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "狄利克雷收敛定理",
        "type": "blank",
        "question": "【1988 考研数学一真题 · 第5题】\n（2）设 $f(x)$ 是周期为2的周期函数，它在区间 $(-1,1]$ 上的表达式为 $f(x) = \\left\\{ \\begin{array}{ll}2, & -1<x\\leqslant 0,\\\\ x^3, & 0<x\\leqslant1, \\end{array} \\right.$ 则 $f(x)$ 的傅里叶级数在 $x = 1$ 处收敛于 ______。",
        "correctAnswer": "$\\dfrac32$",
        "explanation": "#### （2）傅里叶级数在接缝处的收敛值\n\n**答案：** $\\dfrac32$。\n\n**解题思路：** 题中的周期函数分段光滑，傅里叶级数在跳跃点收敛到左右极限的平均值。$x=1$ 的右侧需要借助周期为 $2$ 的条件，移到 $x=-1$ 的右侧计算。\n\n**详细解答：** 当 $x\\to1^-$ 时，使用 $0<x\\le1$ 上的表达式 $f(x)=x^3$，故\n\n$$\nf(1-0)=1.\n$$\n\n当 $x=1+h$、$h>0$ 且足够小时，由周期性得\n\n$$\nf(1+h)=f(-1+h)=2,\n$$\n\n所以 $f(1+0)=2$。由傅里叶级数的狄利克雷收敛定理，所求值为\n\n$$\n\\frac{f(1-0)+f(1+0)}2=\\frac{1+2}2=\\frac32.\n$$\n\n**易错点：** 虽然函数本身在 $x=1$ 处的值为 $1$，但傅里叶级数在这里收敛到 $3/2$；跳跃点处不能直接用函数值作级数和。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "狄利克雷收敛定理"
        ]
      },
      {
        "id": "m1-1988-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "积分上限函数及其求导",
        "type": "blank",
        "question": "【1988 考研数学一真题 · 第6题】\n（3）设 $f(x)$ 是连续函数，且在 $x=2$ 的某个开邻域内有 $\\int_0^{x^3 -1}f(t)\\mathrm{d}t = x$ ，则 $f(7) = \\underline{\\quad}$",
        "correctAnswer": "$f(7)=\\dfrac1{12}$",
        "explanation": "#### （3）变上限积分求函数值\n\n**答案：** $f(7)=\\dfrac1{12}$。\n\n**解题思路：** 变上限积分先对其上限求导，再乘以上限对 $x$ 的导数。要得到 $f(7)$，应取 $x^3-1=7$，即 $x=2$。\n\n**详细解答：** 记 $F(u)=\\int_0^u f(t)\\,\\mathrm dt$。由于 $f$ 连续，微积分基本定理说明 $F'(u)=f(u)$。题给等式 $F(x^3-1)=x$ 在 $x=2$ 的一个开邻域内恒成立，因此可以在该邻域对等式两边求导：\n\n$$\nF'(x^3-1)\\cdot3x^2=1,\n\\qquad 3x^2f(x^3-1)=1.\n$$\n\n代入 $x=2$，得到 $12f(7)=1$，所以 $f(7)=1/12$。\n\n**易错点：** 上限是 $x^3-1$，不是 $x$，不能遗漏链式法则中的 $3x^2$；在单个点相等也不能直接求导，题设的邻域恒等条件保证了这一步合法。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1988-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "行列式概念与基本性质",
        "type": "blank",
        "question": "【1988 考研数学一真题 · 第7题】\n（4）设4阶矩阵 $A = (\\alpha, \\gamma_2, \\gamma_3, \\gamma_4), B = (\\beta, \\gamma_2, \\gamma_3, \\gamma_4)$ ，其中 $\\alpha, \\beta, \\gamma_2, \\gamma_3, \\gamma_4$ 都是4维列向量，且 $|\\mathbf{A}| = 4, |\\mathbf{B}| = 1$ ，则 $|\\mathbf{A} + \\mathbf{B}| =$ ______.",
        "correctAnswer": "$|A+B|=40$",
        "explanation": "#### （4）利用行列式对列的线性性质\n\n**答案：** $|A+B|=40$。\n\n**解题思路：** 两个矩阵的后三列相同，所以相加后后三列都变为原来的 $2$ 倍。先从这三列各提出因子 $2$，再把第一列的和拆成两个行列式。\n\n**详细解答：** 按列相加有\n\n$$\nA+B=(\\alpha+\\beta,2\\gamma_2,2\\gamma_3,2\\gamma_4).\n$$\n\n行列式对每一列分别是线性的，因此\n\n$$\n\\begin{aligned}\n|A+B|\n&=2^3|\\alpha+\\beta,\\gamma_2,\\gamma_3,\\gamma_4|\\\\\n&=8\\bigl(|\\alpha,\\gamma_2,\\gamma_3,\\gamma_4|\n+|\\beta,\\gamma_2,\\gamma_3,\\gamma_4|\\bigr)\\\\\n&=8(|A|+|B|)=8(4+1)=40.\n\\end{aligned}\n$$\n\n**易错点：** 一般没有 $|A+B|=|A|+|B|$。本题能够拆分，是先提出后三列的因子，使两个行列式仅第一列不同。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "行列式概念与基本性质"
        ]
      },
      {
        "id": "m1-1988-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "无穷小与无穷大（概念、关系、性质、比较）",
        "type": "choice",
        "question": "【1988 考研数学一真题 · 第8题】\n（1）若函数 $y = f(x)$ 可导，且 $f^{\\prime}(x_0) = \\frac{1}{2}$ ，则当 $\\Delta x \\to 0$ 时，函数 $f(x)$ 在 $x = x_0$ 处的微分 $\\mathrm{dy}$ 是（ ）.",
        "correctAnswer": "B",
        "explanation": "#### （1）微分的无穷小阶数\n\n**答案：** 选 **B**，$\\mathrm dy$ 与 $\\Delta x$ 是同阶无穷小，但不是等价无穷小。\n\n**解题思路：** 微分是函数增量的线性部分。先写出 $\\mathrm dy=f'(x_0)\\Delta x$，再看它与 $\\Delta x$ 的比值趋于什么数。\n\n**详细解答：** 一元函数在 $x_0$ 可导，故在该点的微分为\n\n$$\n\\mathrm dy=f'(x_0)\\Delta x=\\frac12\\Delta x.\n$$\n\n对 $\\Delta x\\ne0$，有\n\n$$\n\\frac{\\mathrm dy}{\\Delta x}=\\frac12.\n$$\n\n两无穷小之比趋于有限的非零常数时，它们同阶，所以选 B。等价无穷小要求比值趋于 $1$，故 A 不成立；高阶要求比值趋于 $0$，低阶要求比值的绝对值趋于无穷大，故 C、D 也不成立。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 与 $\\Delta x$ 等价的无穷小",
          "B. 与 $\\Delta x$ 同阶的无穷小",
          "C. 比 $\\Delta x$ 低阶的无穷小",
          "D. 比 $\\Delta x$ 高阶的无穷小"
        ],
        "keyPoints": [
          "无穷小与无穷大（概念、关系、性质、比较）",
          "微分概念及导数与微分关系"
        ]
      },
      {
        "id": "m1-1988-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与函数单调性、极值",
        "type": "choice",
        "question": "【1988 考研数学一真题 · 第9题】\n(2) 设 $y = f(x)$ 是微分方程 $y'' - 2y' + 4y = 0$ 的一个解，若 $f(x_0) > 0$ 且 $f'(x_0) = 0$ ，则函数 $f(x)$ 在 $x = x_0$ 处（ ）.",
        "correctAnswer": "A",
        "explanation": "#### （2）用微分方程判断极值\n\n**答案：** 选 **A**，$f(x)$ 在 $x=x_0$ 处取得严格局部极大值。\n\n**解题思路：** 已知一阶导数为 $0$，可用二阶导数判别法。无需先解出整个微分方程，只要将 $x_0$ 代入方程就能确定二阶导数的符号。\n\n**详细解答：** 因 $f$ 是方程的解，有\n\n$$\nf''(x)-2f'(x)+4f(x)=0.\n$$\n\n取 $x=x_0$，利用 $f'(x_0)=0$，得到\n\n$$\nf''(x_0)=2f'(x_0)-4f(x_0)=-4f(x_0)<0.\n$$\n\n于是 $f'(x_0)=0$ 且 $f''(x_0)<0$。二阶导数判别法说明 $x_0$ 是严格局部极大值点。也可从二阶展开看出：\n\n$$\nf(x_0+h)-f(x_0)\n=\\frac12f''(x_0)h^2+o(h^2)<0\n$$\n\n对充分小的非零 $h$ 成立。因而不能在该点取得极小值，也不能在包含该点的整个邻域内单调增加或单调减少。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 取得极大值",
          "B. 取得极小值",
          "C. 某邻域内单调增加",
          "D. 某邻域内单调减少"
        ],
        "keyPoints": [
          "导数与函数单调性、极值"
        ]
      },
      {
        "id": "m1-1988-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "三重积分概念与性质",
        "type": "choice",
        "question": "【1988 考研数学一真题 · 第10题】\n(3) 设空间区域 $\\Omega_{1}: x^{2} + y^{2} + z^{2} \\leqslant R^{2} (z \\geqslant 0)$ ; $\\Omega_{2}: x^{2} + y^{2} + z^{2} \\leqslant R^{2} (x \\geqslant 0, y \\geqslant 0, z \\geqslant 0)$ , 则（ ）.",
        "correctAnswer": "C",
        "explanation": "#### （3）三重积分的区域对称性\n\n**答案：** 选 **C**，$\\displaystyle\\iiint_{\\Omega_1}z\\,\\mathrm dv=4\\iiint_{\\Omega_2}z\\,\\mathrm dv$。\n\n**解题思路：** 上半球体 $\\Omega_1$ 可按 $x,y$ 的正负分成四个全等部分。只有在反射 $x$ 或 $y$ 时被积函数不变，四部分积分才相等；若被积函数变号，则会抵消。\n\n**详细解答：** 对球体半径 $R>0$，$\\Omega_1$ 关于平面 $x=0$ 和 $y=0$ 都对称。作变换 $x\\mapsto-x$ 时，被积函数 $x$ 与 $xyz$ 变号，而区域和体积元不变，所以\n\n$$\n\\iiint_{\\Omega_1}x\\,\\mathrm dv=0,\\qquad\n\\iiint_{\\Omega_1}xyz\\,\\mathrm dv=0.\n$$\n\n同理，作 $y\\mapsto-y$ 可得 $\\iiint_{\\Omega_1}y\\,\\mathrm dv=0$。\n\n在 $\\Omega_2$ 的内部，$x,y,z$ 均为正，所以 $x$、$y$、$xyz$ 在该区域上的积分均为正。这就排除了 A、B、D。\n\n对于被积函数 $z$，反射 $x$ 或 $y$ 不会改变其值。把 $\\Omega_1$ 分成 $x,y$ 符号各异的四个部分，四个积分完全相等，其中一个部分就是 $\\Omega_2$。因此\n\n$$\n\\iiint_{\\Omega_1}z\\,\\mathrm dv\n=4\\iiint_{\\Omega_2}z\\,\\mathrm dv,\n$$\n\n故选 C。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\iiint_{\\Omega_1} x \\, \\mathrm{d}v = 4 \\iiint_{\\Omega_2} x \\, \\mathrm{d}v$",
          "B. $\\iiint_{\\Omega_1} y \\, \\mathrm{d}v = 4 \\iiint_{\\Omega_2} y \\, \\mathrm{d}v$",
          "C. $\\iiint_{\\Omega_1} z \\, \\mathrm{d}v = 4 \\iiint_{\\Omega_2} z \\, \\mathrm{d}v$",
          "D. $\\iiint_{\\Omega_1} xyz \\, \\mathrm{d}v = 4 \\iiint_{\\Omega_2} xyz \\, \\mathrm{d}v$"
        ],
        "keyPoints": [
          "三重积分概念与性质"
        ]
      },
      {
        "id": "m1-1988-11",
        "paperQuestionNumber": 11,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数收敛半径、收敛区间、收敛域",
        "type": "choice",
        "question": "【1988 考研数学一真题 · 第11题】\n(4) 若级数 $\\sum_{n=0}^{\\infty} a_n (x - 1)^n$ 在 $x = -1$ 处收敛, 则该级数在 $x = 2$ 处（ ）.",
        "correctAnswer": "B",
        "explanation": "#### （4）幂级数在内部点的收敛性\n\n**答案：** 选 **B**，在 $x=2$ 处绝对收敛。\n\n**解题思路：** 幂级数的中心为 $1$。已知收敛点 $-1$ 到中心的距离为 $2$，而待判断点 $2$ 到中心的距离只有 $1$，所以它严格落在收敛区间内部。\n\n**详细解答：** 设收敛半径为 $R$。幂级数在 $x=-1$ 处收敛，说明\n\n$$\nR\\ge|-1-1|=2.\n$$\n\n在 $x=2$ 处，$|2-1|=1<2\\le R$。幂级数在收敛半径内部绝对收敛，故选 B。\n\n还可以直接验证：由 $\\sum a_n(-2)^n$ 收敛，知其通项 $a_n(-2)^n$ 趋于 $0$，因而存在常数 $M>0$，使所有 $n$ 都满足 $|a_n|2^n\\le M$。于是\n\n$$\n\\sum_{n=0}^{\\infty}|a_n(2-1)^n|\n=\\sum_{n=0}^{\\infty}|a_n|\n\\le M\\sum_{n=0}^{\\infty}\\frac1{2^n}<\\infty.\n$$\n\n这说明收敛性已能确定，而且是绝对收敛，A、C、D 均不成立。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 条件收敛",
          "B. 绝对收敛",
          "C. 发散",
          "D. 收敛性不确定"
        ],
        "keyPoints": [
          "幂级数收敛半径、收敛区间、收敛域"
        ]
      },
      {
        "id": "m1-1988-12",
        "paperQuestionNumber": 12,
        "score": 3,
        "sectionName": "三、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量组线性相关与线性无关：概念、性质、判别",
        "type": "choice",
        "question": "【1988 考研数学一真题 · 第12题】\n(5) $n$ 维向量组 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{s}(3\\leqslant s\\leqslant n)$ 线性无关的充分必要条件是（ ）.",
        "correctAnswer": "D",
        "explanation": "#### （5）线性无关的充分必要条件\n\n**答案：** 选 **D**，向量组中任意一个向量都不能由其余向量线性表示。\n\n**解题思路：** 线性相关意味着存在一个非平凡的零线性组合；只要其中某个系数非零，就可以解出对应向量。反过来，一个向量能由其余向量表示，就会产生一个非平凡的零线性组合。\n\n**详细解答：** 先证明 D 的必要性。若某个向量，例如 $\\alpha_1$，可表示为\n\n$$\n\\alpha_1=c_2\\alpha_2+\\cdots+c_s\\alpha_s,\n$$\n\n则\n\n$$\n\\alpha_1-c_2\\alpha_2-\\cdots-c_s\\alpha_s=\\boldsymbol0.\n$$\n\n这个组合中 $\\alpha_1$ 的系数为 $1$，系数并非全零，故向量组线性相关。因此线性无关时，任何一个向量都不能由其余向量表示。\n\n再证明充分性。假设向量组线性相关，则存在不全为零的 $k_1,\\ldots,k_s$，使\n\n$$\nk_1\\alpha_1+\\cdots+k_s\\alpha_s=\\boldsymbol0.\n$$\n\n取一个非零系数 $k_j$，即可解出\n\n$$\n\\alpha_j=-\\sum_{i\\ne j}\\frac{k_i}{k_j}\\alpha_i.\n$$\n\n这与 D 中“任意一个都不可表示”矛盾。因此 D 也充分。\n\n其余选项均不能保证整个向量组线性无关。取允许的情形 $n=s=3$，记 $e_1=(1,0,0)^{\\mathrm T}$、$e_2=(0,1,0)^{\\mathrm T}$：\n\n- 对向量组 $e_1,e_2,e_1+e_2$，取系数 $(1,0,0)$ 可得到非零线性组合，满足 A；任意两个也都线性无关，满足 B。但第三个向量是前两个的和，整个向量组线性相关。\n- 对向量组 $e_1,e_2,\\boldsymbol0$，$e_1$ 不能由 $e_2,\\boldsymbol0$ 表示，满足 C；但组中有零向量，仍然线性相关。\n\n故只有 D 是充分必要条件。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 有一组不全为零的数 $k_{1}, k_{2}, \\dots, k_{s}$ ，使得 $k_{1} \\alpha_{1} + k_{2} \\alpha_{2} + \\dots + k_{s} \\alpha_{s} \\neq 0$",
          "B. $\\alpha_{1}, \\alpha_{2}, \\dots, \\alpha_{s}$ 中任意两个向量都线性无关",
          "C. $\\boldsymbol{\\alpha}_{1}, \\boldsymbol{\\alpha}_{2}, \\dots, \\boldsymbol{\\alpha}_{s}$ 中存在一个向量，它不可由其余向量线性表示",
          "D. $\\boldsymbol{\\alpha}_{1}, \\boldsymbol{\\alpha}_{2}, \\dots, \\boldsymbol{\\alpha}_{s}$ 中任意一个向量都不可由其余向量线性表示"
        ],
        "keyPoints": [
          "向量组线性相关与线性无关：概念、性质、判别"
        ]
      },
      {
        "id": "m1-1988-13",
        "paperQuestionNumber": 13,
        "score": 6,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第13题】\n**原卷 四、（本题满分6分）**\n\n设 $u = yf\\left(\\frac{x}{y}\\right) + xg\\left(\\frac{y}{x}\\right)$ ，其中 $f, g$ 具有二阶连续导数，求 $x \\frac{\\partial^2 u}{\\partial x^2} + y \\frac{\\partial^2 u}{\\partial x \\partial y}$ .",
        "correctAnswer": "在题设表达式有定义的点；$0=\\displaystyle x\\frac{\\partial^2u}{\\partial x^2}+y\\frac{\\partial^2u}{\\partial x\\partial y}$",
        "explanation": "**答案：** 在题设表达式有定义的点，$\\displaystyle x\\frac{\\partial^2u}{\\partial x^2}+y\\frac{\\partial^2u}{\\partial x\\partial y}=0$。\n\n**解题思路：** 对含有 $x/y$、$y/x$ 的复合函数，用链式法则和乘积法则逐次求导。先把一阶导数整理好，会发现二阶导数中包含 $g'$ 的项互相抵消。\n\n**详细解答：** 题设中的两个比值要求 $x\\ne0$、$y\\ne0$。记\n\n$$\ns=\\frac xy,\\qquad t=\\frac yx.\n$$\n\n求偏导时，另一个自变量保持不变，因此\n\n$$\ns_x=\\frac1y,\\quad s_y=-\\frac{x}{y^2},\\quad\nt_x=-\\frac{y}{x^2},\\quad t_y=\\frac1x.\n$$\n\n对 $u=yf(s)+xg(t)$ 先求 $x$ 的偏导：\n\n$$\nu_x=yf'(s)s_x+g(t)+xg'(t)t_x\n=f'(s)+g(t)-t g'(t).\n$$\n\n再对 $x$ 求导，得\n\n$$\n\\begin{aligned}\nu_{xx}\n&=f''(s)s_x+g'(t)t_x-\\bigl[t_xg'(t)+t g''(t)t_x\\bigr]\\\\\n&=\\frac1y f''(s)+\\frac{y^2}{x^3}g''(t).\n\\end{aligned}\n$$\n\n对 $u_x$ 求 $y$ 的偏导，得\n\n$$\n\\begin{aligned}\nu_{xy}\n&=f''(s)s_y+g'(t)t_y-\\bigl[t_yg'(t)+t g''(t)t_y\\bigr]\\\\\n&=-\\frac{x}{y^2}f''(s)-\\frac{y}{x^2}g''(t).\n\\end{aligned}\n$$\n\n代入所求组合：\n\n$$\n\\begin{aligned}\nxu_{xx}+yu_{xy}\n&=\\frac xy f''(s)+\\frac{y^2}{x^2}g''(t)\n-\\frac xy f''(s)-\\frac{y^2}{x^2}g''(t)\\\\\n&=0.\n\\end{aligned}\n$$",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1988-14",
        "paperQuestionNumber": 14,
        "score": 8,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第14题】\n**原卷 五、（本题满分8分）**\n\n设函数 $y = y(x)$ 满足微分方程 $y^{\\prime \\prime} - 3y^{\\prime} + 2y = 2\\mathrm{e}^{x}$ ，且其图形在点(0，1）处的切线与曲线 $y = x^{2} - x + 1$ 在该点的切线重合，求函数 $y = y(x)$",
        "correctAnswer": "$y(x)=(1-2x)\\mathrm e^x$",
        "explanation": "**答案：** $y(x)=(1-2x)\\mathrm e^x$。\n\n**解题思路：** 先把切线重合的几何条件转为 $y(0)$ 和 $y'(0)$ 两个初始条件。再求常系数非齐次方程的通解，最后确定两个积分常数。右端 $\\mathrm e^x$ 与齐次解重复，特解要乘上 $x$。\n\n**详细解答：** 曲线 $y=x^2-x+1$ 在 $x=0$ 处的函数值为 $1$，导数为 $2x-1$，故该点切线的斜率为 $-1$。所求曲线经过同一点且切线重合，所以\n\n$$\ny(0)=1,\\qquad y'(0)=-1.\n$$\n\n齐次方程 $y''-3y'+2y=0$ 的特征方程为\n\n$$\n\\lambda^2-3\\lambda+2=(\\lambda-1)(\\lambda-2)=0.\n$$\n\n两个特征根为 $1,2$，齐次通解是 $C_1\\mathrm e^x+C_2\\mathrm e^{2x}$。\n\n右端是 $2\\mathrm e^x$，而 $\\mathrm e^x$ 已在齐次通解中，故设特解为 $y_p=ax\\mathrm e^x$。其导数为\n\n$$\ny_p'=a(x+1)\\mathrm e^x,\\qquad y_p''=a(x+2)\\mathrm e^x.\n$$\n\n代入原方程，有\n\n$$\ny_p''-3y_p'+2y_p\n=a[(x+2)-3(x+1)+2x]\\mathrm e^x\n=-a\\mathrm e^x.\n$$\n\n令它等于 $2\\mathrm e^x$，得 $a=-2$。所以非齐次方程的通解为\n\n$$\ny=C_1\\mathrm e^x+C_2\\mathrm e^{2x}-2x\\mathrm e^x.\n$$\n\n由 $y(0)=1$，得到 $C_1+C_2=1$。又因为\n\n$$\ny'=C_1\\mathrm e^x+2C_2\\mathrm e^{2x}-2(x+1)\\mathrm e^x,\n$$\n\n由 $y'(0)=-1$，得到 $C_1+2C_2-2=-1$，即 $C_1+2C_2=1$。两式相减得 $C_2=0$，继而 $C_1=1$，于是\n\n$$\ny(x)=(1-2x)\\mathrm e^x.\n$$",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
          "导数概念与几何意义（切线、法线）"
        ]
      },
      {
        "id": "m1-1988-15",
        "paperQuestionNumber": 15,
        "score": 9,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分物理应用：质量、质心、形心、转动惯量、引力、功、流量",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第15题】\n**原卷 六、（本题满分9分）**\n\n设位于点(0,1)的质点 $A$ 对质点 $M$ 的引力大小为 $\\frac{k}{r^2} (k > 0$ 为常数， $r$ 为质点 $A$ 与质点 $M$ 之间的距离），质点 $M$ 沿曲线 $y = \\sqrt{2x - x^2}$ 从点 $B(2,0)$ 运动到点 $O(0,0)$ ，求此运动过程中质点 $A$ 对质点 $M$ 的引力所做的功.",
        "correctAnswer": "引力所做的功为 $\\displaystyle W=k\\left(1-\\frac1{\\sqrt5}\\right)$",
        "explanation": "**答案：** 引力所做的功为 $\\displaystyle W=k\\left(1-\\frac1{\\sqrt5}\\right)$。\n\n**解题思路：** 引力方向指向固定点 $A$，需先由“力的大小”写出力的两个分量。这个力场有显式势函数 $k/r$，因此功等于势函数在终点与起点的差。\n\n**详细解答：** 当质点位于 $M(x,y)$ 时，从 $M$ 指向 $A(0,1)$ 的向量为 $(-x,1-y)$，两点间距离为\n\n$$\nr=\\sqrt{x^2+(y-1)^2}.\n$$\n\n方向的单位向量为 $(-x,1-y)/r$。力的大小是 $k/r^2$，故力向量为\n\n$$\n\\boldsymbol F(x,y)=\\frac{k}{r^3}(-x,1-y).\n$$\n\n设 $L$ 为从 $B(2,0)$ 到 $O(0,0)$ 的有向运动路径，则功是第二类曲线积分\n\n$$\nW=\\int_L\\boldsymbol F\\cdot(\\mathrm dx,\\mathrm dy)\n=k\\int_L\\frac{-x\\,\\mathrm dx+(1-y)\\,\\mathrm dy}\n{[x^2+(y-1)^2]^{3/2}}.\n$$\n\n令\n\n$$\n\\Psi(x,y)=\\frac{k}{\\sqrt{x^2+(y-1)^2}}.\n$$\n\n在 $M\\ne A$ 的地方，它的偏导数为\n\n$$\n\\Psi_x=-\\frac{kx}{r^3},\\qquad\n\\Psi_y=-\\frac{k(y-1)}{r^3}=\\frac{k(1-y)}{r^3}.\n$$\n\n因此被积表达式正是 $\\mathrm d\\Psi$，而非仅仅形式上的偏导相等。题设路径为圆 $(x-1)^2+y^2=1$ 的上半圆，不经过 $A(0,1)$，势函数在整条路径上有定义。由曲线积分的基本定理，\n\n$$\nW=\\Psi(O)-\\Psi(B).\n$$\n\n起点到 $A$ 的距离为 $\\sqrt{2^2+(0-1)^2}=\\sqrt5$，终点到 $A$ 的距离为 $1$，故\n\n$$\nW=\\frac{k}{1}-\\frac{k}{\\sqrt5}\n=k\\left(1-\\frac1{\\sqrt5}\\right).\n$$\n\n**易错点：** 大小 $k/r^2$ 乘单位方向向量后，分量的分母为 $r^3$。功按“终点势函数值减起点势函数值”计算，运动方向不能颠倒。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元积分物理应用：质量、质心、形心、转动惯量、引力、功、流量",
          "二元函数全微分的原函数"
        ]
      },
      {
        "id": "m1-1988-16",
        "paperQuestionNumber": 16,
        "score": 6,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "相似变换与相似矩阵",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第16题】\n**原卷 七、（本题满分6分）**\n\n已知 $\\mathbf{A}\\mathbf{P} = \\mathbf{P}\\mathbf{B}$ ，其中 $\\boldsymbol {B} = \\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 0 & 0\\\\ 0 & 0 & -1 \\end{array} \\right),\\boldsymbol {P} = \\left( \\begin{array}{lll}1 & 0 & 0\\\\ 2 & -1 & 0\\\\ 2 & 1 & 1 \\end{array} \\right)$ ，求 $\\mathbf{A}$ 及 $\\boldsymbol{A}^{5}$",
        "correctAnswer": "$A=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\6&-1&-1\\end{pmatrix}.$；$A^5=A=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\6&-1&-1\\end{pmatrix}$",
        "explanation": "#### （1）求矩阵 $A$\n\n**答案：**\n\n$$\nA=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\6&-1&-1\\end{pmatrix}.\n$$\n\n**解题思路：** $AP=PB$ 是相似变换关系。先验证 $P$ 可逆，再右乘 $P^{-1}$，得到 $A=PBP^{-1}$。由于 $B$ 是对角矩阵，右乘 $B$ 就是按对角元缩放 $P$ 的各列。\n\n**详细解答：** $P$ 是下三角矩阵，行列式等于对角元的乘积：\n\n$$\n|P|=1\\cdot(-1)\\cdot1=-1\\ne0.\n$$\n\n为求逆矩阵，设 $P\\boldsymbol u=\\boldsymbol b$，其中 $\\boldsymbol u=(u_1,u_2,u_3)^{\\mathrm T}$、$\\boldsymbol b=(b_1,b_2,b_3)^{\\mathrm T}$。逐行解得\n\n$$\nu_1=b_1,\\qquad\nu_2=2b_1-b_2,\\qquad\nu_3=b_3-2u_1-u_2=-4b_1+b_2+b_3.\n$$\n\n所以\n\n$$\nP^{-1}=\\begin{pmatrix}1&0&0\\\\2&-1&0\\\\-4&1&1\\end{pmatrix}.\n$$\n\n由 $AP=PB$ 右乘 $P^{-1}$，得到\n\n$$\n\\begin{aligned}\nA&=PBP^{-1}\\\\\n&=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\2&0&-1\\end{pmatrix}\n\\begin{pmatrix}1&0&0\\\\2&-1&0\\\\-4&1&1\\end{pmatrix}\\\\\n&=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\6&-1&-1\\end{pmatrix}.\n\\end{aligned}\n$$\n\n#### （2）求 $A^5$\n\n**答案：** $A^5=A=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\6&-1&-1\\end{pmatrix}$。\n\n**解题思路：** 把相似关系用于矩阵的幂，避免连续计算五次矩阵乘法。对角矩阵的幂只需分别计算每个对角元的幂。\n\n**详细解答：** 利用相邻的 $P^{-1}P=I_3$，有\n\n$$\nA^2=(PBP^{-1})(PBP^{-1})=PB^2P^{-1}.\n$$\n\n重复这一消去过程，可得 $A^5=PB^5P^{-1}$。而\n\n$$\nB^5=\\operatorname{diag}(1^5,0^5,(-1)^5)\n=\\operatorname{diag}(1,0,-1)=B.\n$$\n\n故 $A^5=PBP^{-1}=A$。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "相似变换与相似矩阵",
          "方阵的幂与方阵乘积行列式"
        ]
      },
      {
        "id": "m1-1988-17",
        "paperQuestionNumber": 17,
        "score": 8,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "相似变换与相似矩阵",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第17题】\n**原卷 八、（本题满分8分）**\n\n已知矩阵 $\\mathbf{A} = \\begin{pmatrix} 2 & 0 & 0\\\\ 0 & 0 & 1\\\\ 0 & 1 & x \\end{pmatrix}$ 与 $\\boldsymbol {B} = \\left( \\begin{array}{lll}2 & 0 & 0\\\\ 0 & y & 0\\\\ 0 & 0 & -1 \\end{array} \\right)$ 相似.\n\n(1) 求 $x, y$   \n\n(2) 求一个满足 $P^{-1}AP = B$ 的可逆矩阵 $P$ .",
        "correctAnswer": "$x=0$，$y=1$；可以取；$P=\\begin{pmatrix}1&0&0\\\\0&1&-1\\\\0&1&1\\end{pmatrix}.$",
        "explanation": "#### （1）求参数 $x,y$\n\n**答案：** $x=0$，$y=1$。\n\n**解题思路：** 相似矩阵具有相同的迹和行列式。这里两者都能直接算出，利用这两个不变量列方程即可求参数。\n\n**详细解答：** 因 $A$ 与 $B$ 相似，$\\operatorname{tr}A=\\operatorname{tr}B$，所以\n\n$$\n2+x=2+y-1=1+y,\\qquad x=y-1.\n$$\n\n再计算行列式。按第一行展开，得\n\n$$\n|A|=2\\begin{vmatrix}0&1\\\\1&x\\end{vmatrix}=-2,\n\\qquad |B|=2\\cdot y\\cdot(-1)=-2y.\n$$\n\n由 $|A|=|B|$，得 $y=1$；代入 $x=y-1$，得 $x=0$。\n\n#### （2）构造满足 $P^{-1}AP=B$ 的矩阵\n\n**答案：** 可以取\n\n$$\nP=\\begin{pmatrix}1&0&0\\\\0&1&-1\\\\0&1&1\\end{pmatrix}.\n$$\n\n**解题思路：** $P^{-1}AP=B$ 等价于 $AP=PB$。因为 $B$ 的对角元依次是 $2,1,-1$，所以 $P$ 的三列应依次选为 $A$ 对应这三个特征值的特征向量，并保证它们线性无关。\n\n**详细解答：** 代入 $x=0,y=1$ 后，\n\n$$\nA=\\begin{pmatrix}2&0&0\\\\0&0&1\\\\0&1&0\\end{pmatrix},\n\\qquad B=\\operatorname{diag}(2,1,-1).\n$$\n\n设 $\\boldsymbol v=(v_1,v_2,v_3)^{\\mathrm T}$，则 $A\\boldsymbol v=(2v_1,v_3,v_2)^{\\mathrm T}$。\n\n- 当 $\\lambda=2$ 时，方程 $A\\boldsymbol v=2\\boldsymbol v$ 给出 $v_3=2v_2$、$v_2=2v_3$，从而 $v_2=v_3=0$。取 $\\alpha_1=(1,0,0)^{\\mathrm T}$。\n- 当 $\\lambda=1$ 时，方程给出 $v_1=0$、$v_3=v_2$。取 $\\alpha_2=(0,1,1)^{\\mathrm T}$。\n- 当 $\\lambda=-1$ 时，方程给出 $v_1=0$、$v_3=-v_2$。取 $\\alpha_3=(0,-1,1)^{\\mathrm T}$。\n\n按 $B$ 的对角元顺序排列三列，得到\n\n$$\nP=(\\alpha_1,\\alpha_2,\\alpha_3)\n=\\begin{pmatrix}1&0&0\\\\0&1&-1\\\\0&1&1\\end{pmatrix}.\n$$\n\n其行列式为 $1\\cdot(1\\cdot1-(-1)\\cdot1)=2\\ne0$，故 $P$ 可逆。又有\n\n$$\nAP=(2\\alpha_1,\\alpha_2,-\\alpha_3)=PB.\n$$\n\n左乘 $P^{-1}$，即可得到 $P^{-1}AP=B$。\n\n**易错点：** 特征向量的列顺序要与 $B$ 中 $2,1,-1$ 的顺序一致；交换两列通常会改变对角化后矩阵的对角元顺序。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "相似变换与相似矩阵",
          "将矩阵化为相似对角矩阵"
        ]
      },
      {
        "id": "m1-1988-18",
        "paperQuestionNumber": 18,
        "score": 9,
        "sectionName": "四、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "闭区间连续函数性质（有界、最值、介值）",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第18题】\n**原卷 九、（本题满分9分）**\n\n设函数 $f(x)$ 在区间 $[a,b]$ 上连续，且在 $(a,b)$ 内有 $f^{\\prime}(x) > 0$ 。证明：在 $(a,b)$ 内存在唯一的 $\\xi$ ，使曲线 $y = f(x)$ 与两直线 $y = f(\\xi), x = a$ 所围成的平面图形的面积 $S_{1}$ 是曲线 $y = f(x)$ 与两直线 $y = f(\\xi), x = b$ 所围成平面图形面积 $S_{2}$ 的3倍。",
        "correctAnswer": "证明见步骤",
        "explanation": "**答案：** 存在唯一的 $\\xi\\in(a,b)$，使 $S_1(\\xi)=3S_2(\\xi)$。\n\n**解题思路：** $f'(x)>0$ 说明曲线严格递增，因此两个面积可写成“上方函数减下方函数”的积分。把面积关系改写为一个连续函数的零点问题，用端点异号证明存在，再用严格递增证明唯一。\n\n**详细解答：** 由拉格朗日中值定理，对任意 $a\\le t_1<t_2\\le b$，存在 $c\\in(t_1,t_2)$ 使\n\n$$\nf(t_2)-f(t_1)=f'(c)(t_2-t_1)>0.\n$$\n\n故 $f$ 在 $[a,b]$ 上严格递增。以 $x\\in[a,b]$ 为暂定的横坐标，在 $a\\le t\\le x$ 上有 $f(x)\\ge f(t)$，在 $x\\le t\\le b$ 上有 $f(t)\\ge f(x)$，所以两面积为\n\n$$\nS_1(x)=\\int_a^x[f(x)-f(t)]\\,\\mathrm dt,\n\\qquad\nS_2(x)=\\int_x^b[f(t)-f(x)]\\,\\mathrm dt.\n$$\n\n定义面积差函数\n\n$$\nH(x)=S_1(x)-3S_2(x).\n$$\n\n由于 $f$ 连续，两个积分及 $H$ 都在 $[a,b]$ 上连续。端点处有\n\n$$\nH(a)=-3\\int_a^b[f(t)-f(a)]\\,\\mathrm dt<0,\n$$\n\n$$\nH(b)=\\int_a^b[f(b)-f(t)]\\,\\mathrm dt>0.\n$$\n\n严格不等号来自 $f$ 的严格递增性：第一式的被积函数在 $(a,b]$ 上为正，第二式的被积函数在 $[a,b)$ 上为正。由零点存在定理，至少有一个 $\\xi\\in(a,b)$ 满足 $H(\\xi)=0$，即 $S_1(\\xi)=3S_2(\\xi)$。\n\n接着证明唯一。先把面积写成便于求导的形式：\n\n$$\nS_1(x)=(x-a)f(x)-\\int_a^xf(t)\\,\\mathrm dt,\n$$\n\n$$\nS_2(x)=\\int_x^bf(t)\\,\\mathrm dt-(b-x)f(x).\n$$\n\n在 $(a,b)$ 内，用乘积法则及微积分基本定理求导，得到\n\n$$\nS_1'(x)=f(x)+(x-a)f'(x)-f(x)=(x-a)f'(x),\n$$\n\n$$\nS_2'(x)=-f(x)+f(x)-(b-x)f'(x)=-(b-x)f'(x).\n$$\n\n因此\n\n$$\nH'(x)=[(x-a)+3(b-x)]f'(x)>0\\qquad(a<x<b).\n$$\n\n于是 $H$ 严格递增，只能有一个零点，所求 $\\xi$ 唯一。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "闭区间连续函数性质（有界、最值、介值）",
          "导数与函数单调性、极值",
          "定积分几何应用：面积、弧长、体积、侧面积"
        ]
      },
      {
        "id": "m1-1988-19",
        "paperQuestionNumber": 19,
        "score": 2,
        "sectionName": "五、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "事件独立性与独立重复试验",
        "type": "blank",
        "question": "【1988 考研数学一真题 · 第19题】\n（1）设三次独立重复试验中，事件 $A$ 出现的概率相等，若已知 $A$ 至少出现一次的概率为 $\\frac{19}{27}$ ，则事件 $A$ 在一次试验中出现的概率为 ______.",
        "correctAnswer": "$p=\\dfrac13$",
        "explanation": "#### （1）三次独立试验中的至少一次事件\n\n**答案：** 单次试验中 $A$ 出现的概率为 $p=\\dfrac13$。\n\n**解题思路：** “至少出现一次”的对立事件是“三次都不出现”。独立性使后者的概率等于三次失败概率的乘积。\n\n**详细解答：** 设单次试验中 $P(A)=p$，其中 $0\\le p\\le1$。每次不出现 $A$ 的概率为 $1-p$，三次独立，故\n\n$$\nP(\\text{三次都不出现 }A)=(1-p)^3.\n$$\n\n由题设，\n\n$$\n1-(1-p)^3=\\frac{19}{27},\n\\qquad (1-p)^3=\\frac8{27}.\n$$\n\n因为 $1-p\\ge0$，取立方根得 $1-p=2/3$，所以 $p=1/3$。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "事件独立性与独立重复试验"
        ]
      },
      {
        "id": "m1-1988-20",
        "paperQuestionNumber": 20,
        "score": 2,
        "sectionName": "五、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "古典概型与几何概型",
        "type": "blank",
        "question": "【1988 考研数学一真题 · 第20题】\n（2）在区间(0，1）中随机地取两个数，则事件“两数之和小于 $\\frac{6}{5}$ ”的概率为 ______。",
        "correctAnswer": "$\\displaystyle P\\left(X+Y<\\frac65\\right)=\\frac{17}{25}$",
        "explanation": "#### （2）两个均匀随机数之和\n\n**答案：** $\\displaystyle P\\left(X+Y<\\frac65\\right)=\\frac{17}{25}$。\n\n**解题思路：** 把两个独立均匀随机数表示为单位正方形中的随机点。所求概率等于直线 $x+y=6/5$ 下方区域的面积；计算右上方补集三角形的面积更方便。\n\n**详细解答：** 设所取的两个数分别为 $X,Y$，它们独立且均匀分布在 $(0,1)$ 上。因此联合密度在单位正方形\n\n$$\nD=\\{(x,y):0<x<1,\\ 0<y<1\\}\n$$\n\n内为 $1$，在其他地方为 $0$。正方形面积为 $1$，所以事件的概率就是对应区域的面积。\n\n直线 $x+y=6/5$ 与上边 $y=1$ 相交于 $(1/5,1)$，与右边 $x=1$ 相交于 $(1,1/5)$。补集 $x+y\\ge6/5$ 在正方形内是右上角的直角三角形，两条直角边均长 $1-1/5=4/5$。故\n\n$$\nP\\left(X+Y\\ge\\frac65\\right)=\\frac12\\left(\\frac45\\right)^2=\\frac8{25}.\n$$\n\n因此\n\n$$\nP\\left(X+Y<\\frac65\\right)=1-\\frac8{25}=\\frac{17}{25}.\n$$\n\n边界直线的面积为 $0$，所以严格不等号与非严格不等号不影响此概率。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "古典概型与几何概型"
        ]
      },
      {
        "id": "m1-1988-21",
        "paperQuestionNumber": 21,
        "score": 2,
        "sectionName": "五、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "常见连续分布：均匀、正态、指数",
        "type": "blank",
        "question": "【1988 考研数学一真题 · 第21题】\n（3）设随机变量 $X$ 服从均值为10，均方差为0.02的正态分布，已知 $\\Phi (x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x}\\mathrm{e}^{-\\frac{u^2}{2}}\\mathrm{d}u,$ $\\Phi (2.5) = 0.9938$ ，则 $X$ 落在区间(9.95，10.05）内的概率为 ______。",
        "correctAnswer": "$P(9.95<X\\le10.05)=0.9876$",
        "explanation": "#### （3）正态分布的标准化\n\n**答案：** $P(9.95<X\\le10.05)=0.9876$。\n\n**解题思路：** 题中的均方差是标准差 $\\sigma=0.02$。先把 $X$ 减去均值并除以标准差，变成标准正态变量，再使用正态分布的对称性及给定的 $\\Phi(2.5)$。\n\n**详细解答：** 题设给出\n\n$$\nX\\sim N(10,0.02^2),\\qquad\nZ=\\frac{X-10}{0.02}\\sim N(0,1).\n$$\n\n区间两端标准化后分别为\n\n$$\n\\frac{9.95-10}{0.02}=-2.5,\\qquad\n\\frac{10.05-10}{0.02}=2.5.\n$$\n\n因此\n\n$$\n\\begin{aligned}\nP(9.95<X\\le10.05)\n&=P(-2.5<Z\\le2.5)\\\\\n&=\\Phi(2.5)-\\Phi(-2.5).\n\\end{aligned}\n$$\n\n标准正态密度关于 $0$ 对称，所以 $\\Phi(-2.5)=1-\\Phi(2.5)$。代入 $\\Phi(2.5)=0.9938$，得到\n\n$$\nP(9.95<X\\le10.05)=2\\times0.9938-1=0.9876.\n$$\n\n连续型变量在单点上的概率为 $0$，故右端是否包含 $10.05$ 不影响结果。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "常见连续分布：均匀、正态、指数"
        ]
      },
      {
        "id": "m1-1988-22",
        "paperQuestionNumber": 22,
        "score": 6,
        "sectionName": "六、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "一维随机变量函数的分布",
        "type": "analysis",
        "question": "【1988 考研数学一真题 · 第22题】\n**原卷 十一、(本题满分6分)**\n\n设随机变量 $X$ 的概率密度函数为 $f_{X}(x) = \\frac{1}{\\pi(1 + x^{2})}$ ，求随机变量 $Y = 1 - \\sqrt[3]{X}$ 的概率密度函数 $f_{Y}(y)$",
        "correctAnswer": "$\\frac{3(1-y)^2}{\\pi[1+(1-y)^6]},\\qquad -\\infty<y<\\infty.$",
        "explanation": "**答案：**\n\n$$\nf_Y(y)=\\frac{3(1-y)^2}{\\pi[1+(1-y)^6]},\\qquad -\\infty<y<\\infty.\n$$\n\n**解题思路：** 变换 $Y=1-\\sqrt[3]{X}$ 在整个实轴上单调递减。先把事件 $Y\\le y$ 转换为关于 $X$ 的事件，求出分布函数，再求导得到密度。单调递减时不等号方向必须反转。\n\n**详细解答：** 实数立方根在实轴上单调递增，所以\n\n$$\n1-\\sqrt[3]{X}\\le y\n\\quad\\Longleftrightarrow\\quad\n\\sqrt[3]{X}\\ge1-y\n\\quad\\Longleftrightarrow\\quad\nX\\ge(1-y)^3.\n$$\n\n由于 $X$ 为连续型变量，$P(X=(1-y)^3)=0$，于是\n\n$$\nF_Y(y)=P(Y\\le y)\n=1-F_X((1-y)^3).\n$$\n\n其中\n\n$$\nF_X(x)=\\int_{-\\infty}^x\\frac1{\\pi(1+t^2)}\\,\\mathrm dt\n=\\frac12+\\frac1\\pi\\arctan x.\n$$\n\n故\n\n$$\nF_Y(y)=\\frac12-\\frac1\\pi\\arctan((1-y)^3).\n$$\n\n对 $y$ 求导，利用 $\\dfrac{\\mathrm d}{\\mathrm dy}(1-y)^3=-3(1-y)^2$，得到\n\n$$\n\\begin{aligned}\nf_Y(y)\n&=-\\frac1\\pi\\frac{-3(1-y)^2}{1+[(1-y)^3]^2}\\\\\n&=\\frac{3(1-y)^2}{\\pi[1+(1-y)^6]}.\n\\end{aligned}\n$$\n\n原变量 $X$ 可取任意实数，且变换也覆盖整个实轴，所以密度公式的范围是全部实数 $y$。在 $y=1$ 处，该公式给出 $f_Y(1)=0$；这不代表该点有概率质量。上述分布函数在 $y\\to-\\infty$ 时趋于 $0$、在 $y\\to+\\infty$ 时趋于 $1$，并且所得密度非负，符合概率密度的要求。",
        "difficulty": "中等",
        "tags": [
          "1988真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "一维随机变量函数的分布"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1989",
    "year": 1989,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1989 早年真题",
    "title": "1989 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 23 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1989 年全国考研数学一完整原卷真题，包含填空 8 题、选择 5 题与解答 10 题（满分 100 分 · 23 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1989 年真题及答案解析 https://shuatigo.com/exams/math1/years/1989/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1989-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数概念与几何意义（切线、法线）",
        "type": "blank",
        "question": "【1989 考研数学一真题 · 第1题】\n（1）已知 $f^{\\prime}(3) = 2$ ，则 $\\lim_{h\\to 0}\\frac{f(3 - h) - f(3)}{2h} = \\underline{\\quad}$",
        "correctAnswer": "$-1$",
        "explanation": "#### （1）\n\n**答案：** $-1$。\n\n**解题思路：** 已知的是 $x=3$ 处的导数，因而应把极限中的差商改写成导数定义的形式。这里自变量的增量是 $-h$，不是 $h$。\n\n**详细解答：** 由导数定义，\n\n$$\nf'(3)=\\lim_{\\Delta x\\to0}\\frac{f(3+\\Delta x)-f(3)}{\\Delta x}=2.\n$$\n\n令 $\\Delta x=-h$。当 $h\\to0$ 时，仍有 $\\Delta x\\to0$，所以\n\n$$\n\\begin{aligned}\n\\lim_{h\\to0}\\frac{f(3-h)-f(3)}{2h}\n&=-\\frac12\\lim_{h\\to0}\\frac{f(3-h)-f(3)}{-h}\\\\\n&=-\\frac12f'(3)=-1.\n\\end{aligned}\n$$",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "导数概念与几何意义（切线、法线）"
        ]
      },
      {
        "id": "m1-1989-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "定积分概念与性质",
        "type": "blank",
        "question": "【1989 考研数学一真题 · 第2题】\n（2）设 $f(x)$ 是连续函数，且 $f(x) = x + 2\\int_{0}^{1}f(t)\\mathrm{d}t$ ，则 $f(x) = \\_$",
        "correctAnswer": "$f(x)=x-1$",
        "explanation": "#### （2）\n\n**答案：** $f(x)=x-1$。\n\n**解题思路：** 积分 $\\int_0^1f(t)\\,\\mathrm dt$ 的上下限都是常数，积分结果不随 $x$ 改变。先把它记为一个未知常数，再利用原等式确定这个常数。\n\n**详细解答：** 设\n\n$$\nA=\\int_0^1f(t)\\,\\mathrm dt.\n$$\n\n题设变成 $f(x)=x+2A$。对等式两边在 $[0,1]$ 上积分，利用 $f$ 连续以及定积分的线性性质，得\n\n$$\n\\begin{aligned}\nA&=\\int_0^1(x+2A)\\,\\mathrm dx\\\\\n&=\\left.\\frac{x^2}{2}\\right|_0^1+2A\\left.x\\right|_0^1\n=\\frac12+2A.\n\\end{aligned}\n$$\n\n因此 $A=-\\frac12$，代回得\n\n$$\nf(x)=x+2\\left(-\\frac12\\right)=x-1.\n$$\n\n这个函数确实满足 $\\int_0^1(t-1)\\,\\mathrm dt=-\\frac12$，从而满足题设等式。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "定积分概念与性质"
        ]
      },
      {
        "id": "m1-1989-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "第一类曲线积分：概念、性质、计算",
        "type": "blank",
        "question": "【1989 考研数学一真题 · 第3题】\n（3）设平面曲线 $L$ 为下半圆 $y = -\\sqrt{1 - x^2}$ ，则曲线积分 $\\int_{L}(x^{2} + y^{2})\\mathrm{d}s = \\underline{\\quad}$",
        "correctAnswer": "$\\pi$",
        "explanation": "#### （3）\n\n**答案：** $\\pi$。\n\n**解题思路：** 在半径为 $1$ 的下半圆上，$x^2+y^2$ 恒为 $1$。第一类曲线积分 $\\int_L1\\,\\mathrm ds$ 就是曲线的弧长。\n\n**详细解答：** 曲线 $L$ 满足\n\n$$\nx^2+y^2=1,\\qquad y\\le0.\n$$\n\n因此\n\n$$\n\\int_L(x^2+y^2)\\,\\mathrm ds=\\int_L1\\,\\mathrm ds.\n$$\n\n单位圆的周长是 $2\\pi$，下半圆弧长是 $\\pi$，故积分等于 $\\pi$。\n\n也可用参数验证：令\n\n$$\nx=\\cos t,\\qquad y=\\sin t,\\qquad \\pi\\le t\\le2\\pi.\n$$\n\n此时\n\n$$\n\\mathrm ds=\\sqrt{\\left(\\frac{\\mathrm dx}{\\mathrm dt}\\right)^2+\n\\left(\\frac{\\mathrm dy}{\\mathrm dt}\\right)^2}\\,\\mathrm dt\n=\\sqrt{\\sin^2t+\\cos^2t}\\,\\mathrm dt=\\mathrm dt,\n$$\n\n从而\n\n$$\n\\int_L(x^2+y^2)\\,\\mathrm ds\n=\\int_\\pi^{2\\pi}1\\,\\mathrm dt=\\pi.\n$$\n\n**易错点：** $\\mathrm ds$ 表示非负的弧长元素，第一类曲线积分与曲线行进方向无关。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "第一类曲线积分：概念、性质、计算"
        ]
      },
      {
        "id": "m1-1989-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "散度与旋度",
        "type": "blank",
        "question": "【1989 考研数学一真题 · 第4题】\n（4）向量场 $\\boldsymbol {u}(x,y,z) = xy^{2}\\boldsymbol {i} + ye^{z}\\boldsymbol {j} + x\\ln (1 + z^{2})\\boldsymbol{k}$ 在点(1，1，0)处的散度 $\\mathrm{div}\\boldsymbol {u} =$ ______。",
        "correctAnswer": "$\\operatorname{div}\\boldsymbol u(1,1,0)=2$",
        "explanation": "#### （4）\n\n**答案：** $\\operatorname{div}\\boldsymbol u(1,1,0)=2$。\n\n**解题思路：** 散度是向量场三个分量分别对 $x,y,z$ 求偏导后的和，不能把每个分量都对同一个变量求导。\n\n**详细解答：** 对向量场\n\n$$\n\\boldsymbol u=(xy^2,\\ ye^z,\\ x\\ln(1+z^2)),\n$$\n\n散度的定义为\n\n$$\n\\operatorname{div}\\boldsymbol u\n=\\frac{\\partial(xy^2)}{\\partial x}\n+\\frac{\\partial(ye^z)}{\\partial y}\n+\\frac{\\partial[x\\ln(1+z^2)]}{\\partial z}.\n$$\n\n三个偏导数分别是 $y^2$、$e^z$ 和 $\\frac{2xz}{1+z^2}$，所以\n\n$$\n\\operatorname{div}\\boldsymbol u\n=y^2+e^z+\\frac{2xz}{1+z^2}.\n$$\n\n代入 $(x,y,z)=(1,1,0)$，得\n\n$$\n\\operatorname{div}\\boldsymbol u(1,1,0)\n=1+1+0=2.\n$$",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "散度与旋度"
        ]
      },
      {
        "id": "m1-1989-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "用初等变换求逆矩阵",
        "type": "blank",
        "question": "【1989 考研数学一真题 · 第5题】\n（5）设矩阵 $\\mathbf{A} = \\begin{pmatrix} 3 & 0 & 0\\\\ 1 & 4 & 0\\\\ 0 & 0 & 3 \\end{pmatrix}$ $E = \\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$ 则逆矩阵 $(\\mathbf{A} - 2\\mathbf{E})^{-1} =$ ______。",
        "correctAnswer": "$(A-2E)^{-1}= \\begin{pmatrix} 1&0&0\\\\ -\\frac12&\\frac12&0\\\\ 0&0&1 \\end{pmatrix}.$",
        "explanation": "#### （5）\n\n**答案：**\n\n$$\n(A-2E)^{-1}=\n\\begin{pmatrix}\n1&0&0\\\\\n-\\frac12&\\frac12&0\\\\\n0&0&1\n\\end{pmatrix}.\n$$\n\n**解题思路：** 先计算 $A-2E$，再对增广矩阵 $(A-2E\\mid E)$ 做初等行变换。左半部分化为单位矩阵时，右半部分就是所求逆矩阵。\n\n**详细解答：** 从 $A$ 的每个对角元减去 $2$，得到\n\n$$\nB=A-2E=\n\\begin{pmatrix}\n1&0&0\\\\\n1&2&0\\\\\n0&0&1\n\\end{pmatrix}.\n$$\n\n这是下三角矩阵，其行列式为 $1\\cdot2\\cdot1=2\\ne0$，故存在逆矩阵。构造增广矩阵并变换：\n\n$$\n\\left(\n\\begin{array}{ccc|ccc}\n1&0&0&1&0&0\\\\\n1&2&0&0&1&0\\\\\n0&0&1&0&0&1\n\\end{array}\n\\right)\n\\xrightarrow{R_2\\leftarrow R_2-R_1}\n\\left(\n\\begin{array}{ccc|ccc}\n1&0&0&1&0&0\\\\\n0&2&0&-1&1&0\\\\\n0&0&1&0&0&1\n\\end{array}\n\\right).\n$$\n\n再将第二行除以 $2$：\n\n$$\n\\left(\n\\begin{array}{ccc|ccc}\n1&0&0&1&0&0\\\\\n0&1&0&-\\frac12&\\frac12&0\\\\\n0&0&1&0&0&1\n\\end{array}\n\\right).\n$$\n\n读取右半部分，就得到答案中的 $(A-2E)^{-1}$。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "用初等变换求逆矩阵"
        ]
      },
      {
        "id": "m1-1989-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "渐近线（水平、铅直、斜）",
        "type": "choice",
        "question": "【1989 考研数学一真题 · 第6题】\n（1）当 $x > 0$ 时，曲线 $y = x\\sin \\frac{1}{x}$（ ）",
        "correctAnswer": "A",
        "explanation": "#### （1）\n\n**答案：** A，曲线有且仅有水平渐近线 $y=1$，没有铅直渐近线。\n\n**解题思路：** 水平渐近线要考察 $x\\to+\\infty$ 时的函数极限；铅直渐近线则要求函数在某个有限位置趋于无穷。题设定义域是 $(0,+\\infty)$，唯一需要特别检查的有限边界是 $x=0$。\n\n**详细解答：** 当 $x\\to+\\infty$ 时，令 $t=1/x$，则 $t\\to0^+$。利用基本极限 $\\lim_{t\\to0}\\sin t/t=1$，\n\n$$\n\\lim_{x\\to+\\infty}x\\sin\\frac1x\n=\\lim_{x\\to+\\infty}\\frac{\\sin(1/x)}{1/x}=1.\n$$\n\n因此 $y=1$ 是水平渐近线。\n\n当 $x\\to0^+$ 时，由 $|\\sin(1/x)|\\le1$ 得\n\n$$\n\\left|x\\sin\\frac1x\\right|\\le x\\to0.\n$$\n\n夹逼定理给出\n\n$$\n\\lim_{x\\to0^+}x\\sin\\frac1x=0,\n$$\n\n所以 $x=0$ 不是铅直渐近线。在任意 $x_0>0$ 处，函数连续且函数值有限，也不会出现铅直渐近线。故选 A。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 有且仅有水平渐近线",
          "B. 有且仅有铅直渐近线",
          "C. 既有水平渐近线，也有铅直渐近线",
          "D. 既无水平渐近线，也无铅直渐近线"
        ],
        "keyPoints": [
          "渐近线（水平、铅直、斜）",
          "两个重要极限及其应用",
          "极限存在准则：单调有界、夹逼"
        ]
      },
      {
        "id": "m1-1989-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "曲面切平面与法线",
        "type": "choice",
        "question": "【1989 考研数学一真题 · 第7题】\n(2) 已知曲面 $z = 4 - x^{2} - y^{2}$ 上点 $P$ 处的切平面平行于平面 $2x + 2y + z - 1 = 0$ ，则点 $P$ 的坐标为（ ）.",
        "correctAnswer": "C",
        "explanation": "#### （2）\n\n**答案：** C，$P=(1,1,2)$。\n\n**解题思路：** 两个平面平行时，其法向量互相平行。将曲面写成隐式方程，用梯度求出切平面的法向量，再与已知平面的法向量比较。\n\n**详细解答：** 将曲面表示为\n\n$$\nF(x,y,z)=x^2+y^2+z-4=0.\n$$\n\n设切点是 $P=(x_0,y_0,z_0)$。由于\n\n$$\n\\nabla F(P)=(2x_0,2y_0,1)\\ne(0,0,0),\n$$\n\n该向量是曲面在 $P$ 处切平面的法向量。已知平面 $2x+2y+z-1=0$ 的法向量是 $(2,2,1)$。\n\n平行条件要求存在非零常数 $k$，使\n\n$$\n(2x_0,2y_0,1)=k(2,2,1).\n$$\n\n比较第三分量得 $k=1$，再比较前两分量得 $x_0=y_0=1$。最后利用 $P$ 在曲面上，\n\n$$\nz_0=4-x_0^2-y_0^2=4-1-1=2.\n$$\n\n因此 $P=(1,1,2)$，选 C。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $(1, - 1,2)$",
          "B. (-1,1,2)",
          "C. (1,1,2)",
          "D. $(-1, -1, 2)$"
        ],
        "keyPoints": [
          "曲面切平面与法线"
        ]
      },
      {
        "id": "m1-1989-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "线性微分方程解的性质与结构",
        "type": "choice",
        "question": "【1989 考研数学一真题 · 第8题】\n（3）设线性无关的函数 $y_{1}, y_{2}, y_{3}$ 都是二阶非齐次线性微分方程 $y'' + p(x)y' + q(x)y = f(x)$ 的特解， $C_{1}, C_{2}$ 为任意常数，则该非齐次线性微分方程的通解为（ ）.",
        "correctAnswer": "D",
        "explanation": "#### （3）\n\n**答案：** D，通解为\n\n$$\ny=C_1y_1+C_2y_2+(1-C_1-C_2)y_3.\n$$\n\n**解题思路：** 非齐次方程的两个特解之差是对应齐次方程的解。因此用 $y_1-y_3$、$y_2-y_3$ 构造齐次方程的两个独立解，再加上一个非齐次特解 $y_3$。\n\n**详细解答：** 记线性微分算子\n\n$$\nL[y]=y''+p(x)y'+q(x)y.\n$$\n\n题设给出 $L[y_1]=L[y_2]=L[y_3]=f(x)$。由 $L$ 的线性性，\n\n$$\nL[y_1-y_3]=0,\\qquad L[y_2-y_3]=0.\n$$\n\n还要证明这两个齐次解线性无关。假设\n\n$$\na(y_1-y_3)+b(y_2-y_3)=0,\n$$\n\n展开为\n\n$$\nay_1+by_2-(a+b)y_3=0.\n$$\n\n因为 $y_1,y_2,y_3$ 线性无关，三个系数必须全为零，特别是 $a=b=0$。所以 $y_1-y_3$ 与 $y_2-y_3$ 线性无关，构成二阶齐次方程的基本解组。\n\n非齐次方程的通解等于齐次通解加一个特解，即\n\n$$\n\\begin{aligned}\ny&=C_1(y_1-y_3)+C_2(y_2-y_3)+y_3\\\\\n&=C_1y_1+C_2y_2+(1-C_1-C_2)y_3.\n\\end{aligned}\n$$\n\n也可用系数之和检查选项。对 $ay_1+by_2+cy_3$，有\n\n$$\nL[ay_1+by_2+cy_3]=(a+b+c)f(x).\n$$\n\n由于题设有三个线性无关的特解，$f$ 不可能恒为零，否则二阶齐次方程将有三个独立解。于是要对任意 $C_1,C_2$ 都满足原方程，系数之和必须恒等于 $1$。A 的系数和是 $C_1+C_2+1$，B 的是 $0$，C 的是 $2C_1+2C_2-1$；只有 D 的系数和恒为 $1$。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $C_1y_1 + C_2y_2 + y_3$",
          "B. $C_1y_1 + C_2y_2 - (C_1 + C_2)y_3$",
          "C. $C_{1}y_{1} + C_{2}y_{2} - (1 - C_{1} - C_{2})y_{3}$",
          "D. $C_{1}y_{1} + C_{2}y_{2} + (1 - C_{1} - C_{2})y_{3}$"
        ],
        "keyPoints": [
          "线性微分方程解的性质与结构"
        ]
      },
      {
        "id": "m1-1989-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "傅里叶级数展开：周期区间、正弦级数、余弦级数",
        "type": "choice",
        "question": "【1989 考研数学一真题 · 第9题】\n（4）设函数 $f(x) = x^{2}(0\\leqslant x < 1),S(x) = \\sum_{n = 1}^{\\infty}b_{n}\\sin n\\pi x,(-\\infty <  x <   + \\infty)$ ，其中 $b_{n} = 2\\int_{0}^{1}f(x)\\sin n\\pi x\\mathrm{d}x(n = 1,2,\\dots)$ ，则 $S\\left(-\\frac{1}{2}\\right) = ()$",
        "correctAnswer": "B",
        "explanation": "#### （4）\n\n**答案：** B，$S(-\\frac12)=-\\frac14$。\n\n**解题思路：** 题设的 $b_n$ 正是 $[0,1]$ 上函数的傅里叶正弦系数。正弦级数对应把 $f$ 作奇延拓，再以周期 $2$ 延拓。先确定 $\\frac12$ 处的级数和，再利用奇对称关系求 $-\\frac12$ 处的值。\n\n**详细解答：** 在 $(-1,1)$ 上定义奇延拓函数\n\n$$\nF(x)=\n\\begin{cases}\nx^2,&0<x<1,\\\\\n0,&x=0,\\\\\n-x^2,&-1<x<0,\n\\end{cases}\n$$\n\n在 $x=\\pm1$ 处取 $F(x)=0$，再向全轴作周期为 $2$ 的延拓；改变这些孤立点的值不影响傅里叶系数。其正弦系数为\n\n$$\nb_n=2\\int_0^1x^2\\sin(n\\pi x)\\,\\mathrm dx,\n$$\n\n与题设一致。$F$ 分段光滑，傅里叶级数收敛定理说明：在连续点处，级数和等于函数值。\n\n由于 $x=\\frac12$ 是 $F$ 的连续点，\n\n$$\nS\\left(\\frac12\\right)=F\\left(\\frac12\\right)=\\left(\\frac12\\right)^2=\\frac14.\n$$\n\n每一个有限部分和都是奇函数，因为\n\n$$\n\\sin\\left(-\\frac{n\\pi}{2}\\right)=-\\sin\\left(\\frac{n\\pi}{2}\\right).\n$$\n\n令部分和趋于级数和，得\n\n$$\nS\\left(-\\frac12\\right)=-S\\left(\\frac12\\right)=-\\frac14.\n$$\n\n故选 B。也可直接用 $F(-\\frac12)=-\\frac14$ 得到同一结果。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $-\\frac{1}{2}$",
          "B. $-\\frac{1}{4}$",
          "C. $\\frac{1}{4}$",
          "D. $\\frac{1}{2}$"
        ],
        "keyPoints": [
          "傅里叶级数展开：周期区间、正弦级数、余弦级数",
          "狄利克雷收敛定理"
        ]
      },
      {
        "id": "m1-1989-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量组线性相关与线性无关：概念、性质、判别",
        "type": "choice",
        "question": "【1989 考研数学一真题 · 第10题】\n（5）设 $\\mathbf{A}$ 为4阶矩阵，且 $|\\mathbf{A}| = 0$ ，则 $\\mathbf{A}$ 中（ ）.",
        "correctAnswer": "C",
        "explanation": "#### （5）\n\n**答案：** C，必有一列向量能表示为其余列向量的线性组合。\n\n**解题思路：** 行列式等于零等价于列向量线性相关。线性相关关系至少有一个系数非零，解出这一项就能得到 C。其他选项提出了更强的条件，应使用反例排除。\n\n**详细解答：** 设 $A$ 的四个列向量为 $\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$。由 $|A|=0$，这些列向量线性相关，所以存在不全为零的数 $c_1,c_2,c_3,c_4$，满足\n\n$$\nc_1\\alpha_1+c_2\\alpha_2+c_3\\alpha_3+c_4\\alpha_4=0.\n$$\n\n选一个 $c_j\\ne0$ 的系数，移项并除以 $c_j$：\n\n$$\n\\alpha_j=-\\sum_{i\\ne j}\\frac{c_i}{c_j}\\alpha_i.\n$$\n\n这就证明至少有一列是其他列的线性组合。\n\n为检查 A、B、D，考虑\n\n$$\nA_0=\n\\begin{pmatrix}\n1&0&1&0\\\\\n0&1&1&0\\\\\n0&0&0&0\\\\\n0&0&0&1\n\\end{pmatrix}.\n$$\n\n它的第三行全为零，故 $|A_0|=0$，但它满足：\n\n- 四列都不是零向量，所以 A 不一定成立；\n- 任意两列都不成比例，所以 B 不一定成立；\n- 第四列的第四分量为 $1$，前三列的第四分量全为 $0$，因此第四列不能由前三列线性表示，D 不一定成立。\n\n其中第三列等于第一列加第二列，与 C 完全一致。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 必有一列元素全为0",
          "B. 必有两列元素对应成比例",
          "C. 必有一列向量是其余列向量的线性组合",
          "D. 任一列向量是其余列向量的线性组合"
        ],
        "keyPoints": [
          "向量组线性相关与线性无关：概念、性质、判别"
        ]
      },
      {
        "id": "m1-1989-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第11题】\n（1）设 $z = f(2x - y) + g(x,xy)$ ，其中 $f(t)$ 二阶可导， $g(u,v)$ 具有二阶连续偏导数，求 $\\frac{\\partial^2z}{\\partial x\\partial y}$",
        "correctAnswer": "$-2f''(2x-y)+xg_{12}(x,xy)+g_2(x,xy)+xyg_{22}(x,xy).$；这里下标 $1,2$ 分别对应 $g$ 的变量 $u,v$；例如 $g_2=\\partial g/\\partial v$，$g_{11}=\\partial^2g/\\partial u^2$，$g_{12},g_{21}$ 为两个次序的混合偏导，$g_{22}=\\partial^2g/\\partial v^2$",
        "explanation": "#### （1）\n\n**答案：**\n\n$$\n\\frac{\\partial^2z}{\\partial x\\partial y}\n=-2f''(2x-y)+xg_{12}(x,xy)+g_2(x,xy)+xyg_{22}(x,xy).\n$$\n\n这里下标 $1,2$ 分别对应 $g$ 的变量 $u,v$，例如 $g_2=\\partial g/\\partial v$，$g_{11}=\\partial^2g/\\partial u^2$，$g_{12},g_{21}$ 为两个次序的混合偏导，$g_{22}=\\partial^2g/\\partial v^2$。\n\n**解题思路：** $f$ 的自变量是 $2x-y$，$g$ 的两个自变量是 $u=x$、$v=xy$。用多元复合函数链式法则求一阶偏导，再求另一变量的偏导；特别要注意 $yg_2(x,xy)$ 同时包含乘积求导和复合函数求导。\n\n**详细解答：** 记 $u=x,v=xy$，并用 $g_1=\\partial g/\\partial u$ 表示第一偏导。因为\n\n$$\n\\frac{\\partial(2x-y)}{\\partial x}=2,\\qquad\n\\frac{\\partial u}{\\partial x}=1,\\qquad\n\\frac{\\partial v}{\\partial x}=y,\n$$\n\n先求得\n\n$$\n\\frac{\\partial z}{\\partial x}\n=2f'(2x-y)+g_1(x,xy)+yg_2(x,xy).\n$$\n\n对这三个部分分别求 $y$ 的偏导。在此过程中，$x$ 看作常数，而 $u_y=0,v_y=x$：\n\n$$\n\\frac{\\partial}{\\partial y}[2f'(2x-y)]=-2f''(2x-y),\n$$\n\n$$\n\\frac{\\partial}{\\partial y}g_1(x,xy)\n=g_{11}(x,xy)\\cdot0+g_{12}(x,xy)\\cdot x\n=xg_{12}(x,xy),\n$$\n\n$$\n\\begin{aligned}\n\\frac{\\partial}{\\partial y}[yg_2(x,xy)]\n&=g_2(x,xy)+y[g_{21}(x,xy)\\cdot0+g_{22}(x,xy)\\cdot x]\\\\\n&=g_2(x,xy)+xyg_{22}(x,xy).\n\\end{aligned}\n$$\n\n相加即得答案。由于 $g$ 具有二阶连续偏导，$g_{12}=g_{21}$；直接先对 $y$ 求导、再对 $x$ 求导也得到相同的表达式。\n\n**易错点：** 对 $yg_2(x,xy)$ 求 $y$ 的偏导时，不能漏掉对前面的 $y$ 求导产生的 $g_2(x,xy)$。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1989-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二元函数全微分的原函数",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第12题】\n（2）设曲线积分 $\\int_{C} xy^{2} \\, \\mathrm{d}x + \\varphi(x) y \\, \\mathrm{d}y$ 与路径无关，其中 $\\varphi(x)$ 具有连续的导数，且 $\\varphi(0) = 0$ 计算 $\\int_{(0,0)}^{(1,1)} xy^{2} \\, \\mathrm{d}x + \\varphi(x) y \\, \\mathrm{d}y$ 的值.",
        "correctAnswer": "$\\varphi(x)=x^2$，所求曲线积分为 $\\frac12$",
        "explanation": "#### （2）\n\n**答案：** $\\varphi(x)=x^2$，所求曲线积分为 $\\frac12$。\n\n**解题思路：** 路径无关使两个分量满足 $\\partial P/\\partial y=\\partial Q/\\partial x$。据此先求出 $\\varphi$，再把积分写成某个函数的全微分，直接用终点值减起点值。\n\n**详细解答：** 令\n\n$$\nP(x,y)=xy^2,\\qquad Q(x,y)=\\varphi(x)y.\n$$\n\n两者的一阶偏导连续，且题设积分与路径无关，因此\n\n$$\n\\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x},\n\\qquad\n2xy=\\varphi'(x)y.\n$$\n\n对所有 $y$ 都成立的等式，可取 $y=1$ 得 $\\varphi'(x)=2x$。积分得\n\n$$\n\\varphi(x)=x^2+C.\n$$\n\n由 $\\varphi(0)=0$ 得 $C=0$，故 $\\varphi(x)=x^2$。\n\n现在考察势函数\n\n$$\nU(x,y)=\\frac12x^2y^2.\n$$\n\n它满足\n\n$$\nU_x=xy^2,\\qquad U_y=x^2y,\n$$\n\n所以\n\n$$\nxy^2\\,\\mathrm dx+x^2y\\,\\mathrm dy=\\mathrm dU.\n$$\n\n于是\n\n$$\n\\begin{aligned}\n\\int_{(0,0)}^{(1,1)}xy^2\\,\\mathrm dx+\\varphi(x)y\\,\\mathrm dy\n&=U(1,1)-U(0,0)\\\\\n&=\\frac12-0=\\frac12.\n\\end{aligned}\n$$\n\n也可选折线路径 $(0,0)\\to(1,0)\\to(1,1)$：第一段 $y=0,\\mathrm dy=0$，积分为零；第二段 $x=1,\\mathrm dx=0$，积分是 $\\int_0^1y\\,\\mathrm dy=\\frac12$。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二元函数全微分的原函数",
          "平面曲线积分与路径无关条件"
        ]
      },
      {
        "id": "m1-1989-13",
        "paperQuestionNumber": 13,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "三重积分计算：直角坐标、柱面坐标、球面坐标",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第13题】\n(3) 计算三重积分 $\\iiint_{\\Omega} (x + z) \\, \\mathrm{d}v$ ，其中 $\\Omega$ 是由 $z = \\sqrt{x^2 + y^2}$ 与 $z = \\sqrt{1 - x^2 - y^2}$ 所围成的区域.",
        "correctAnswer": "$\\frac{\\pi}{8}$",
        "explanation": "#### （3）\n\n**答案：** $\\displaystyle\\iiint_\\Omega(x+z)\\,\\mathrm dv=\\frac{\\pi}{8}$。\n\n**解题思路：** 两个曲面都绕 $z$ 轴对称，区域关于 $x=0$ 对称，故奇函数项 $x$ 的积分为零。余下的 $z$ 项适合用柱坐标：先找圆锥和上半球的交线，确定径向范围，再对 $z$ 积分。\n\n**详细解答：** 令 $r=\\sqrt{x^2+y^2}$。区域内下方曲面是 $z=r$，上方曲面是 $z=\\sqrt{1-r^2}$。两者交线满足\n\n$$\nr=\\sqrt{1-r^2}\n\\quad\\Longrightarrow\\quad\n2r^2=1\n\\quad\\Longrightarrow\\quad\nr=\\frac1{\\sqrt2}.\n$$\n\n因此区域可写成\n\n$$\n0\\le r\\le\\frac1{\\sqrt2},\\qquad\n0\\le\\theta\\le2\\pi,\\qquad\nr\\le z\\le\\sqrt{1-r^2}.\n$$\n\n将 $(x,y,z)$ 换成 $(-x,y,z)$ 后，区域仍不变，而 $x$ 变号，所以\n\n$$\n\\iiint_\\Omega x\\,\\mathrm dv=0.\n$$\n\n柱坐标变换为 $x=r\\cos\\theta,y=r\\sin\\theta$，体积元素带有 Jacobian 因子 $r$：\n\n$$\n\\mathrm dv=r\\,\\mathrm dz\\,\\mathrm dr\\,\\mathrm d\\theta.\n$$\n\n由此\n\n$$\n\\begin{aligned}\n\\iiint_\\Omega(x+z)\\,\\mathrm dv\n&=\\iiint_\\Omega z\\,\\mathrm dv\\\\\n&=\\int_0^{2\\pi}\\mathrm d\\theta\n\\int_0^{1/\\sqrt2}r\\,\\mathrm dr\n\\int_r^{\\sqrt{1-r^2}}z\\,\\mathrm dz\\\\\n&=\\int_0^{2\\pi}\\mathrm d\\theta\n\\int_0^{1/\\sqrt2}\\frac r2[(1-r^2)-r^2]\\,\\mathrm dr\\\\\n&=2\\pi\\int_0^{1/\\sqrt2}\\left(\\frac r2-r^3\\right)\\,\\mathrm dr\\\\\n&=2\\pi\\left[\\frac{r^2}{4}-\\frac{r^4}{4}\\right]_0^{1/\\sqrt2}\\\\\n&=2\\pi\\left(\\frac18-\\frac1{16}\\right)=\\frac{\\pi}{8}.\n\\end{aligned}\n$$\n\n也可使用球坐标\n\n$$\nx=\\rho\\sin\\varphi\\cos\\theta,\\quad\ny=\\rho\\sin\\varphi\\sin\\theta,\\quad\nz=\\rho\\cos\\varphi.\n$$\n\n单位球给出 $0\\le\\rho\\le1$，圆锥上方条件 $z\\ge\\sqrt{x^2+y^2}$ 给出 $0\\le\\varphi\\le\\pi/4$，方位角是 $0\\le\\theta\\le2\\pi$。因为 $\\mathrm dv=\\rho^2\\sin\\varphi\\,\\mathrm d\\rho\\,\\mathrm d\\varphi\\,\\mathrm d\\theta$，\n\n$$\n\\begin{aligned}\n\\iiint_\\Omega z\\,\\mathrm dv\n&=2\\pi\\int_0^1\\rho^3\\,\\mathrm d\\rho\n\\int_0^{\\pi/4}\\cos\\varphi\\sin\\varphi\\,\\mathrm d\\varphi\\\\\n&=2\\pi\\cdot\\frac14\\cdot\n\\left[\\frac12\\sin^2\\varphi\\right]_0^{\\pi/4}\n=\\frac{\\pi}{8}.\n\\end{aligned}\n$$",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "三重积分计算：直角坐标、柱面坐标、球面坐标",
          "三重积分概念与性质"
        ]
      },
      {
        "id": "m1-1989-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "简单函数间接幂级数展开",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第14题】\n**原卷 四、（本题满分6分）**\n\n将函数 $f(x) = \\arctan{\\frac{1 + x}{1 - x}}$ 展开成 $x$ 的幂级数.",
        "correctAnswer": "$f(x)=\\frac{\\pi}{4}\n+\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}x^{2n+1},\n\\qquad -1\\le x<1.$；级数本身在 $x=1$ 也收敛，但题设函数在该点没有定义",
        "explanation": "**答案：**\n\n$$\nf(x)=\\frac{\\pi}{4}\n+\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}x^{2n+1},\n\\qquad -1\\le x<1.\n$$\n\n级数本身在 $x=1$ 也收敛，但题设函数在该点没有定义。\n\n**解题思路：** 直接展开复合的反正切较繁琐，而它的导数恰好简化为 $\\frac1{1+x^2}$。先用几何级数展开导数，再逐项积分，最后由 $f(0)$ 确定常数并检查端点。\n\n**详细解答：** 在含有 $0$ 的区间 $x<1$ 内，\n\n$$\n\\begin{aligned}\nf'(x)\n&=\\frac{1}{1+\\left(\\frac{1+x}{1-x}\\right)^2}\n\\cdot\\frac{(1-x)+(1+x)}{(1-x)^2}\\\\\n&=\\frac{(1-x)^2}{(1-x)^2+(1+x)^2}\n\\cdot\\frac2{(1-x)^2}\\\\\n&=\\frac2{2+2x^2}=\\frac1{1+x^2}.\n\\end{aligned}\n$$\n\n由几何级数公式 $\\frac1{1-t}=\\sum_{n=0}^{\\infty}t^n$（$|t|<1$），令 $t=-x^2$，得\n\n$$\n\\frac1{1+x^2}=\\sum_{n=0}^{\\infty}(-1)^nx^{2n},\\qquad |x|<1.\n$$\n\n幂级数在收敛区间内部可以逐项积分。因此，对 $-1<x<1$，\n\n$$\n\\begin{aligned}\nf(x)-f(0)\n&=\\int_0^xf'(t)\\,\\mathrm dt\\\\\n&=\\sum_{n=0}^{\\infty}(-1)^n\\int_0^xt^{2n}\\,\\mathrm dt\\\\\n&=\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}x^{2n+1}.\n\\end{aligned}\n$$\n\n又 $f(0)=\\arctan1=\\pi/4$，从而得到所求展开式。\n\n还需单独检查端点。在 $x=-1$ 和 $x=1$，级数都化为正负号交替的 $\\sum_{n=0}^{\\infty}(-1)^n/(2n+1)$ 或其相反数。因为 $1/(2n+1)$ 单调趋于 $0$，交错级数判别法说明两端都收敛。\n\n为确定左端点处的和，记\n\n$$\nT=\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}.\n$$\n\n对 $0\\le t\\le1$ 使用有限几何级数恒等式：\n\n$$\n\\frac1{1+t^2}\n=\\sum_{n=0}^{N}(-1)^nt^{2n}\n+\\frac{(-1)^{N+1}t^{2N+2}}{1+t^2}.\n$$\n\n积分余项的绝对值不超过\n\n$$\n\\int_0^1t^{2N+2}\\,\\mathrm dt=\\frac1{2N+3}\\to0.\n$$\n\n所以\n\n$$\nT=\\int_0^1\\frac{\\mathrm dt}{1+t^2}\n=\\arctan1-\\arctan0=\\frac{\\pi}{4}.\n$$\n\n当 $x=-1$ 时，展开式右边是 $\\pi/4-T=0$，等于 $f(-1)=\\arctan0=0$；当 $x=1$ 时，级数和是 $\\pi/2$，但原函数的分母 $1-x=0$，没有函数值。因此表示题设函数的范围是 $[-1,1)$。\n\n**易错点：** 反正切取主值，不能将 $f(x)=\\pi/4+\\arctan x$ 不加区间限制地用于整个定义域。这里的展开是在 $x=0$ 附近建立的。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "简单函数间接幂级数展开",
          "幂级数性质：连续性、逐项求导、逐项积分",
          "幂级数收敛半径、收敛区间、收敛域"
        ]
      },
      {
        "id": "m1-1989-15",
        "paperQuestionNumber": 15,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第15题】\n**原卷 五、（本题满分7分）**\n\n设 $f(x) = \\sin x - \\int_{0}^{x}(x - t)f(t)\\mathrm{d}t$ ，其中 $f(x)$ 为连续函数，求 $f(x)$",
        "correctAnswer": "$f(x)=\\frac12\\sin x+\\frac{x}{2}\\cos x.$",
        "explanation": "**答案：**\n\n$$\nf(x)=\\frac12\\sin x+\\frac{x}{2}\\cos x.\n$$\n\n**解题思路：** 积分核是 $x-t$，对积分项求导两次就能消去积分，将积分方程转化为二阶常系数微分方程。由原式和第一次求导后的等式还可得到两个初始条件。\n\n**详细解答：** 记\n\n$$\nI(x)=\\int_0^x(x-t)f(t)\\,\\mathrm dt\n=x\\int_0^xf(t)\\,\\mathrm dt-\\int_0^xtf(t)\\,\\mathrm dt.\n$$\n\n因为 $f$ 连续，微积分基本定理和乘积求导法则给出\n\n$$\n\\begin{aligned}\nI'(x)\n&=\\int_0^xf(t)\\,\\mathrm dt+xf(x)-xf(x)\\\\\n&=\\int_0^xf(t)\\,\\mathrm dt,\n\\end{aligned}\n\\qquad I''(x)=f(x).\n$$\n\n原式 $f(x)=\\sin x-I(x)$ 因此保证 $f$ 二阶可导。对它连续求导两次，\n\n$$\nf'(x)=\\cos x-\\int_0^xf(t)\\,\\mathrm dt,\n$$\n\n$$\nf''(x)=-\\sin x-f(x),\n\\qquad\\text{即}\\qquad\nf''(x)+f(x)=-\\sin x.\n$$\n\n令 $x=0$，原式与一阶导数式分别给出\n\n$$\nf(0)=0,\\qquad f'(0)=1.\n$$\n\n齐次方程 $f''+f=0$ 的特征方程是 $r^2+1=0$，所以齐次通解为\n\n$$\nC_1\\cos x+C_2\\sin x.\n$$\n\n右端 $-\\sin x$ 已经是齐次解，普通的 $a\\cos x+b\\sin x$ 不能作为有效特解，需乘上 $x$。注意到\n\n$$\n(x\\cos x)'=\\cos x-x\\sin x,\n$$\n\n$$\n(x\\cos x)''=-2\\sin x-x\\cos x,\n$$\n\n所以\n\n$$\n\\left(\\frac{x}{2}\\cos x\\right)''\n+\\frac{x}{2}\\cos x=-\\sin x.\n$$\n\n因此微分方程的通解是\n\n$$\nf(x)=C_1\\cos x+C_2\\sin x+\\frac{x}{2}\\cos x.\n$$\n\n由 $f(0)=0$ 得 $C_1=0$；其导数在 $0$ 处等于 $C_2+\\frac12$，由 $f'(0)=1$ 得 $C_2=\\frac12$，从而得到答案。\n\n最后确认这也是原积分方程的解。对求得的函数定义\n\n$$\nH(x)=f(x)+\\int_0^x(x-t)f(t)\\,\\mathrm dt-\\sin x.\n$$\n\n由微分方程，$H''(x)=f''(x)+f(x)+\\sin x=0$，故 $H(x)=ax+b$，其中 $a,b$ 是常数。而\n\n$$\nH(0)=f(0)=0,\\qquad H'(0)=f'(0)-1=0,\n$$\n\n分别给出 $b=0,a=0$，所以 $H$ 恒为零。这证明代回原积分方程确实成立。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1989-16",
        "paperQuestionNumber": 16,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与函数单调性、极值",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第16题】\n**原卷 六、（本题满分7分）**\n\n证明：方程 $\\ln x = \\frac{x}{\\mathrm{e}} - \\int_{0}^{\\pi} \\sqrt{1 - \\cos 2x} \\, \\mathrm{d}x$ 在区间 $(0, +\\infty)$ 内有且仅有两个不同的实根.",
        "correctAnswer": "方程在 $(0,+\\infty)$ 内恰有两个不同实根：一个在 $(0,\\mathrm e)$，另一个在 $(\\mathrm e,+\\infty)$",
        "explanation": "**答案：** 方程在 $(0,+\\infty)$ 内恰有两个不同实根：一个在 $(0,\\mathrm e)$，另一个在 $(\\mathrm e,+\\infty)$。\n\n**解题思路：** 定积分是一个常数，先准确算出它，再把方程改写为函数的零点问题。证明函数先严格增加后严格减少、最高点为正且两端趋于负无穷，就能分别证明两个根的存在性与唯一性。\n\n**详细解答：** 将定积分中的积分变量记为 $t$。利用 $1-\\cos2t=2\\sin^2t$，\n\n$$\n\\sqrt{1-\\cos2t}=\\sqrt2\\,|\\sin t|.\n$$\n\n在 $0\\le t\\le\\pi$ 上 $\\sin t\\ge0$，因此\n\n$$\n\\int_0^\\pi\\sqrt{1-\\cos2t}\\,\\mathrm dt\n=\\sqrt2\\int_0^\\pi\\sin t\\,\\mathrm dt\n=\\sqrt2[-\\cos t]_0^\\pi=2\\sqrt2.\n$$\n\n原方程等价于\n\n$$\ng(x)=\\ln x-\\frac{x}{\\mathrm e}+2\\sqrt2=0,\\qquad x>0.\n$$\n\n函数 $g$ 在 $(0,+\\infty)$ 连续且可导，并且\n\n$$\ng'(x)=\\frac1x-\\frac1{\\mathrm e}\n=\\frac{\\mathrm e-x}{\\mathrm e x}.\n$$\n\n因为分母为正，$0<x<\\mathrm e$ 时 $g'(x)>0$，$x>\\mathrm e$ 时 $g'(x)<0$。故 $g$ 在 $(0,\\mathrm e)$ 上严格增加，在 $(\\mathrm e,+\\infty)$ 上严格减少，且\n\n$$\ng(\\mathrm e)=1-1+2\\sqrt2=2\\sqrt2>0.\n$$\n\n两端的行为是\n\n$$\n\\lim_{x\\to0^+}g(x)=-\\infty.\n$$\n\n另一方面，$\\lim_{x\\to+\\infty}\\ln x/x=0$，因而\n\n$$\ng(x)=x\\left(\\frac{\\ln x}{x}-\\frac1{\\mathrm e}\\right)+2\\sqrt2\n\\longrightarrow-\\infty.\n$$\n\n于是可取 $a_0\\in(0,\\mathrm e)$ 使 $g(a_0)<0$，也可取 $b_0>\\mathrm e$ 使 $g(b_0)<0$。在闭区间 $[a_0,\\mathrm e]$ 和 $[\\mathrm e,b_0]$ 上，连续函数 $g$ 的端点异号，由介值定理分别至少有一个零点。\n\n严格单调性又保证 $(0,\\mathrm e)$ 和 $(\\mathrm e,+\\infty)$ 内分别至多有一个零点，而 $g(\\mathrm e)\\ne0$。因此总共恰有两个不同实根。\n\n**易错点：** 介值定理证明的是“至少有根”，还需严格单调性才能得到“有且仅有”。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "导数与函数单调性、极值",
          "闭区间连续函数性质（有界、最值、介值）"
        ]
      },
      {
        "id": "m1-1989-17",
        "paperQuestionNumber": 17,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "非齐次线性方程组有解判定",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第17题】\n**原卷 七、(本题满分6分)**\n\n问 $\\lambda$ 为何值时，线性方程组 $\\left\\{ \\begin{array}{l} x_{1} + x_{3} = \\lambda, \\\\ 4x_{1} + x_{2} + 2x_{3} = \\lambda + 2, \\\\ 6x_{1} + x_{2} + 4x_{3} = 2\\lambda + 3 \\end{array} \\right.$ ，有解，并求出解的一般形式.",
        "correctAnswer": "见步骤；$\\begin{pmatrix}1\\\\-1\\\\0\\end{pmatrix}\n+t\\begin{pmatrix}-1\\\\2\\\\1\\end{pmatrix},\n\\qquad t\\in\\mathbb R.$",
        "explanation": "**答案：** 方程组有解当且仅当 $\\lambda=1$，此时一般解为\n\n$$\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}\n=\n\\begin{pmatrix}1\\\\-1\\\\0\\end{pmatrix}\n+t\\begin{pmatrix}-1\\\\2\\\\1\\end{pmatrix},\n\\qquad t\\in\\mathbb R.\n$$\n\n**解题思路：** 第三式的左端恰好等于第二式左端加上第一式左端的两倍，因此右端也必须满足同样关系。这先确定可解的参数，再选一个自由未知量写出全部解。\n\n**详细解答：** 第三式减去第二式，再减去第一式的两倍，左端为\n\n$$\n(6x_1+x_2+4x_3)-(4x_1+x_2+2x_3)-2(x_1+x_3)=0.\n$$\n\n右端为\n\n$$\n(2\\lambda+3)-(\\lambda+2)-2\\lambda=1-\\lambda.\n$$\n\n所以若方程组有解，就必须有 $0=1-\\lambda$，即 $\\lambda=1$。若 $\\lambda\\ne1$，消元产生矛盾，方程组无解。\n\n当 $\\lambda=1$ 时，方程组变为\n\n$$\n\\begin{cases}\nx_1+x_3=1,\\\\\n4x_1+x_2+2x_3=3,\\\\\n6x_1+x_2+4x_3=5.\n\\end{cases}\n$$\n\n此时第三式等于第二式加两倍第一式，没有新增限制。令自由未知量 $x_3=t$，则第一式给出\n\n$$\nx_1=1-t.\n$$\n\n代入第二式：\n\n$$\n4(1-t)+x_2+2t=3\n\\quad\\Longrightarrow\\quad\nx_2=2t-1.\n$$\n\n因此所有解为 $(x_1,x_2,x_3)=(1-t,2t-1,t)$。代入第三式验证，\n\n$$\n6(1-t)+(2t-1)+4t=5,\n$$\n\n对任意 $t\\in\\mathbb R$ 均成立，说明 $\\lambda=1$ 也确实充分。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "非齐次线性方程组有解判定",
          "非齐次线性方程组解的结构与通解",
          "初等行变换求解线性方程组"
        ]
      },
      {
        "id": "m1-1989-18",
        "paperQuestionNumber": 18,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "特征值与特征向量概念和性质",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第18题】\n**原卷 八、（本题满分8分）**\n\n设 $\\lambda$ 为 $n$ 阶可逆矩阵 $\\mathbf{A}$ 的一个特征值，证明：\n\n(1) $\\frac{1}{\\lambda}$ 为 $\\mathbf{A}^{-1}$ 的特征值；  \n\n(2) $\\frac{|A|}{\\lambda}$ 为 $A$ 的伴随矩阵 $A^{*}$ 的特征值.",
        "correctAnswer": "$\\frac1\\lambda$ 是 $A^{-1}$ 的特征值；可取与 $A$ 的特征值 $\\lambda$ 相同的特征向量；$\\frac{|A|}{\\lambda}$ 是伴随矩阵 $A^*$ 的特征值，特征向量仍可取 $\\alpha$",
        "explanation": "#### （1）\n\n**答案：** $\\frac1\\lambda$ 是 $A^{-1}$ 的特征值，且可取与 $A$ 的特征值 $\\lambda$ 相同的特征向量。\n\n**解题思路：** 特征值的定义提供一个非零向量 $\\alpha$，满足 $A\\alpha=\\lambda\\alpha$。由于 $A$ 可逆，$\\lambda$ 非零；等式两边左乘 $A^{-1}$，就能构造 $A^{-1}$ 的特征值关系。\n\n**详细解答：** 因为 $\\lambda$ 是 $n$ 阶矩阵 $A$ 的特征值，存在非零 $n$ 维列向量 $\\alpha$，使\n\n$$\nA\\alpha=\\lambda\\alpha.\n$$\n\n先说明 $\\lambda\\ne0$。如果 $\\lambda=0$，则 $A\\alpha=0$，左乘 $A^{-1}$ 得 $\\alpha=0$，与特征向量非零矛盾。\n\n在特征值关系两边左乘 $A^{-1}$：\n\n$$\nA^{-1}A\\alpha=\\lambda A^{-1}\\alpha,\n\\qquad\n\\alpha=\\lambda A^{-1}\\alpha.\n$$\n\n由于 $\\lambda\\ne0$，可以除以 $\\lambda$，得到\n\n$$\nA^{-1}\\alpha=\\frac1\\lambda\\alpha.\n$$\n\n这里 $\\alpha$ 仍非零，故按特征值定义，$\\frac1\\lambda$ 是 $A^{-1}$ 的特征值。\n\n#### （2）\n\n**答案：** $\\frac{|A|}{\\lambda}$ 是伴随矩阵 $A^*$ 的特征值，特征向量仍可取 $\\alpha$。\n\n**解题思路：** 伴随矩阵与逆矩阵通过恒等式 $AA^*=|A|E$ 联系起来。可逆条件使 $A^*=|A|A^{-1}$，然后使用上一小题建立的特征值关系。\n\n**详细解答：** 对任意方阵，伴随矩阵满足\n\n$$\nAA^*=|A|E.\n$$\n\n由于 $A$ 可逆，左乘 $A^{-1}$ 得\n\n$$\nA^*=|A|A^{-1}.\n$$\n\n取第（1）问中的非零特征向量 $\\alpha$，有\n\n$$\nA^*\\alpha\n=|A|A^{-1}\\alpha\n=|A|\\cdot\\frac1\\lambda\\alpha\n=\\frac{|A|}{\\lambda}\\alpha.\n$$\n\n这正是特征值定义中的关系，故 $\\frac{|A|}{\\lambda}$ 是 $A^*$ 的特征值。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "特征值与特征向量概念和性质",
          "伴随矩阵与用伴随矩阵求逆"
        ]
      },
      {
        "id": "m1-1989-19",
        "paperQuestionNumber": 19,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "函数最值及其应用",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第19题】\n**原卷 九、（本题满分9分）**\n\n设半径为 $R$ 的球面 $\\Sigma$ 的球心在定球面 $x^{2} + y^{2} + z^{2} = a^{2}(a > 0)$ 上，问当 $R$ 取何值时，球面 $\\Sigma$ 位于定球面内部的那部分面积最大？",
        "correctAnswer": "当 $R=\\frac{4a}{3}$ 时，所求球面面积最大，最大面积为 $\\frac{32\\pi a^2}{27}$",
        "explanation": "**答案：** 当 $R=\\frac{4a}{3}$ 时，所求球面面积最大，最大面积为 $\\frac{32\\pi a^2}{27}$。\n\n**解题思路：** 利用球的旋转对称性，将动球球心放在 $(0,0,a)$。先求两球面的交平面，确定动球位于定球内部的球冠，再计算其面积关于 $R$ 的函数，并在有效范围内求最大值。\n\n**详细解答：** 定球面是\n\n$$\nx^2+y^2+z^2=a^2,\\qquad a>0.\n$$\n\n动球球心距原点为 $a$。旋转坐标轴不改变面积，可令动球球心为 $C=(0,0,a)$，则\n\n$$\n\\Sigma:\\quad x^2+y^2+(z-a)^2=R^2.\n$$\n\n先确定半径范围。定球内部任一点 $P$ 到 $C$ 的距离满足\n\n$$\n|P-C|\\le |P|+|C|<2a.\n$$\n\n因此 $R\\ge2a$ 时，动球面没有位于定球内部的部分，所求面积为零；$R=2a$ 时的切点也没有面积。只需在 $0<R<2a$ 内寻找正的最大面积。\n\n两球面的交线满足两个球面方程。第二式减第一式，得\n\n$$\n-2az+a^2=R^2-a^2,\n$$\n\n即交线所在平面为\n\n$$\nz=z_0=a-\\frac{R^2}{2a}.\n$$\n\n对于动球面上的点，由动球面方程得\n\n$$\nx^2+y^2+z^2=R^2+2az-a^2.\n$$\n\n位于定球内部要求右边小于 $a^2$，即 $z<z_0$。所以所求部分是动球下面的球冠，最低点为 $z=a-R$，球冠高为\n\n$$\nh=z_0-(a-R)=R-\\frac{R^2}{2a}.\n$$\n\n下面通过曲面积分求面积。令 $r^2=x^2+y^2$，球冠可以表示为\n\n$$\nz=a-\\sqrt{R^2-x^2-y^2}.\n$$\n\n交线的投影半径 $r_0$ 满足\n\n$$\nr_0^2=R^2-(z_0-a)^2\n=R^2-\\frac{R^4}{4a^2}.\n$$\n\n所以投影区域为 $0\\le r\\le r_0$、$0\\le\\theta\\le2\\pi$。曲面的两个偏导为\n\n$$\nz_x=\\frac{x}{\\sqrt{R^2-x^2-y^2}},\n\\qquad\nz_y=\\frac{y}{\\sqrt{R^2-x^2-y^2}},\n$$\n\n从而面积元素为\n\n$$\n\\mathrm dS=\\sqrt{1+z_x^2+z_y^2}\\,\\mathrm dx\\,\\mathrm dy\n=\\frac{R}{\\sqrt{R^2-x^2-y^2}}\\,\\mathrm dx\\,\\mathrm dy.\n$$\n\n转成极坐标后，$\\mathrm dx\\,\\mathrm dy=r\\,\\mathrm dr\\,\\mathrm d\\theta$，得\n\n$$\n\\begin{aligned}\nS(R)\n&=2\\pi R\\int_0^{r_0}\\frac{r}{\\sqrt{R^2-r^2}}\\,\\mathrm dr\\\\\n&=2\\pi R\\left[-\\sqrt{R^2-r^2}\\right]_0^{r_0}\\\\\n&=2\\pi R\\left(R-\\sqrt{R^2-r_0^2}\\right).\n\\end{aligned}\n$$\n\n由 $R^2-r_0^2=R^4/(4a^2)$，且 $R,a>0$，得\n\n$$\n\\sqrt{R^2-r_0^2}=\\frac{R^2}{2a}.\n$$\n\n于是\n\n$$\nS(R)=2\\pi R\\left(R-\\frac{R^2}{2a}\\right)\n=2\\pi\\left(R^2-\\frac{R^3}{2a}\\right),\n\\qquad 0<R<2a.\n$$\n\n这也就是球冠面积公式 $S=2\\pi Rh$。对 $R$ 求导，\n\n$$\nS'(R)=2\\pi\\left(2R-\\frac{3R^2}{2a}\\right)\n=\\frac{\\pi R}{a}(4a-3R).\n$$\n\n当 $0<R<4a/3$ 时，$S'(R)>0$；当 $4a/3<R<2a$ 时，$S'(R)<0$。所以 $S$ 在 $R=4a/3$ 处达到唯一最大值。代入得\n\n$$\nS_{\\max}\n=2\\pi\\left(\\frac{16a^2}{9}-\\frac{32a^2}{27}\\right)\n=\\frac{32\\pi a^2}{27}.\n$$\n\n这个值为正，而 $R\\ge2a$ 时面积为零，因此也是所有正半径范围内的最大值。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "函数最值及其应用",
          "第一类曲面积分：概念、性质、计算"
        ]
      },
      {
        "id": "m1-1989-20",
        "paperQuestionNumber": 20,
        "score": 2,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "概率加法、减法、乘法公式",
        "type": "blank",
        "question": "【1989 考研数学一真题 · 第20题】\n（1）已知随机事件 $A$ 的概率 $P(A) = 0.5$ ，随机事件 $B$ 的概率 $P(B) = 0.6$ ，以及条件概率 $P(B\\mid A) = 0.8$ ，则 $P(A\\cup B) = \\_$",
        "correctAnswer": "$P(A\\cup B)=0.7$",
        "explanation": "#### （1）\n\n**答案：** $P(A\\cup B)=0.7$。\n\n**解题思路：** 条件概率先给出交集 $A\\cap B$ 的概率，再用并集概率公式减去重复计算的交集部分。\n\n**详细解答：** 因为 $P(A)=0.5>0$，条件概率定义可用：\n\n$$\nP(B\\mid A)=\\frac{P(A\\cap B)}{P(A)}.\n$$\n\n所以\n\n$$\nP(A\\cap B)=P(A)P(B\\mid A)=0.5\\times0.8=0.4.\n$$\n\n由加法公式，\n\n$$\n\\begin{aligned}\nP(A\\cup B)\n&=P(A)+P(B)-P(A\\cap B)\\\\\n&=0.5+0.6-0.4=0.7.\n\\end{aligned}\n$$\n\n**易错点：** 本题没有给出独立性，不能直接用 $P(A)P(B)$ 代替交集概率。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "概率加法、减法、乘法公式",
          "条件概率"
        ]
      },
      {
        "id": "m1-1989-21",
        "paperQuestionNumber": 21,
        "score": 2,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "条件概率",
        "type": "blank",
        "question": "【1989 考研数学一真题 · 第21题】\n(2)甲、乙两人独立对同一目标射击一次，其命中率分别为0.6和0.5，已知目标被击中，则它是甲击中的概率为 ______。",
        "correctAnswer": "$0.75$",
        "explanation": "#### （2）\n\n**答案：** $0.75$。\n\n**解题思路：** 已知目标被击中，意味着至少一人命中。所求是“甲命中”在这个并集事件下的条件概率，其中也包含甲、乙都命中的情形。\n\n**详细解答：** 设事件\n\n$$\nA=\\{\\text{甲命中}\\},\\qquad B=\\{\\text{乙命中}\\},\n\\qquad C=\\{\\text{目标被击中}\\}=A\\cup B.\n$$\n\n题设给出 $P(A)=0.6,P(B)=0.5$，且两人射击独立。因此\n\n$$\nP(A\\cap B)=P(A)P(B)=0.6\\times0.5=0.3.\n$$\n\n目标被击中的概率为\n\n$$\nP(C)=P(A\\cup B)=0.6+0.5-0.3=0.8.\n$$\n\n因为甲命中就一定有目标被击中，所以 $A\\subseteq C$，从而 $A\\cap C=A$。所求条件概率是\n\n$$\nP(A\\mid C)=\\frac{P(A\\cap C)}{P(C)}\n=\\frac{P(A)}{P(C)}\n=\\frac{0.6}{0.8}=0.75.\n$$\n\n**易错点：** “是甲击中的”不要求乙未命中；如果只计算甲命中且乙未命中，就改变了题目所求的事件。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "条件概率",
          "事件独立性与独立重复试验"
        ]
      },
      {
        "id": "m1-1989-22",
        "paperQuestionNumber": 22,
        "score": 2,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "随机变量相关事件概率",
        "type": "blank",
        "question": "【1989 考研数学一真题 · 第22题】\n(3) 若随机变量 $\\xi$ 在 (1,6) 上服从均匀分布，则方程 $x^{2} + \\xi x + 1 = 0$ 有实根的概率为 ______。",
        "correctAnswer": "$\\frac45=0.8$",
        "explanation": "#### （3）\n\n**答案：** $\\frac45=0.8$。\n\n**解题思路：** 实系数一元二次方程有实根的充要条件是判别式非负。将这一条件转成随机变量 $\\xi$ 的取值范围，再用均匀分布的区间长度比求概率。\n\n**详细解答：** 方程 $x^2+\\xi x+1=0$ 的判别式为\n\n$$\n\\Delta=\\xi^2-4.\n$$\n\n它有实根当且仅当\n\n$$\n\\Delta\\ge0\n\\quad\\Longleftrightarrow\\quad\n\\xi\\le-2\\ \\text{或}\\ \\xi\\ge2.\n$$\n\n但 $\\xi$ 只在 $(1,6)$ 上取值，因此有实根事件等价于 $\\{\\xi\\ge2\\}$。其概率密度为\n\n$$\nf_\\xi(t)=\n\\begin{cases}\n\\frac15,&1<t<6,\\\\\n0,&\\text{其他}.\n\\end{cases}\n$$\n\n所以\n\n$$\nP\\{\\text{方程有实根}\\}\n=P(\\xi\\ge2)\n=\\int_2^6\\frac15\\,\\mathrm dt\n=\\frac{6-2}{6-1}=\\frac45.\n$$\n\n当 $\\xi=2$ 时方程有重根，也属于有实根的情况；不过连续型随机变量取单个值的概率为零，不影响最终数值。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "随机变量相关事件概率",
          "常见连续分布：均匀、正态、指数"
        ]
      },
      {
        "id": "m1-1989-23",
        "paperQuestionNumber": 23,
        "score": 6,
        "sectionName": "五、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "两个及多个随机变量简单函数的分布",
        "type": "analysis",
        "question": "【1989 考研数学一真题 · 第23题】\n**原卷 十一、（本题满分6分）**\n\n设随机变量 $X$ 与 $Y$ 独立，且 $X$ 服从均值为1、标准差为 $\\sqrt{2}$ 的正态分布，而 $Y$ 服从标准正态分布，试求随机变量 $Z = 2X - Y + 3$ 的概率密度函数.",
        "correctAnswer": "$Z\\sim N(5,9)$，概率密度函数为；$\\frac1{3\\sqrt{2\\pi}}\n\\exp\\left(-\\frac{(z-5)^2}{18}\\right),\n\\qquad -\\infty<z<+\\infty.$",
        "explanation": "**答案：** $Z\\sim N(5,9)$，概率密度函数为\n\n$$\nf_Z(z)=\\frac1{3\\sqrt{2\\pi}}\n\\exp\\left(-\\frac{(z-5)^2}{18}\\right),\n\\qquad -\\infty<z<+\\infty.\n$$\n\n**解题思路：** 独立正态随机变量的线性组合仍服从正态分布，故只需求 $Z$ 的均值和方差，再代入正态密度公式。题设给的是 $X$ 的标准差，应先平方成方差。\n\n**详细解答：** 由题设，\n\n$$\nE(X)=1,\\qquad \\operatorname{Var}(X)=(\\sqrt2)^2=2,\n$$\n\n$$\nE(Y)=0,\\qquad \\operatorname{Var}(Y)=1.\n$$\n\n因为 $X,Y$ 独立且都服从正态分布，$Z=2X-Y+3$ 也服从正态分布。期望具有线性性质，所以\n\n$$\nE(Z)=2E(X)-E(Y)+3=2\\cdot1-0+3=5.\n$$\n\n常数不影响方差，且独立性给出 $\\operatorname{Cov}(X,Y)=0$，因此\n\n$$\n\\begin{aligned}\n\\operatorname{Var}(Z)\n&=2^2\\operatorname{Var}(X)+(-1)^2\\operatorname{Var}(Y)\n+2\\cdot2\\cdot(-1)\\operatorname{Cov}(X,Y)\\\\\n&=4\\cdot2+1\\cdot1=9.\n\\end{aligned}\n$$\n\n所以 $Z$ 的标准差是 $\\sigma_Z=3$。正态分布 $N(\\mu,\\sigma^2)$ 的密度为\n\n$$\nf(z)=\\frac1{\\sigma\\sqrt{2\\pi}}\n\\exp\\left(-\\frac{(z-\\mu)^2}{2\\sigma^2}\\right).\n$$\n\n代入 $\\mu=5,\\sigma=3$，得到\n\n$$\nf_Z(z)=\\frac1{3\\sqrt{2\\pi}}\n\\exp\\left(-\\frac{(z-5)^2}{2\\cdot9}\\right)\n=\\frac1{3\\sqrt{2\\pi}}\n\\exp\\left(-\\frac{(z-5)^2}{18}\\right).\n$$\n\n**易错点：** 系数 $-1$ 在方差中要平方，贡献的是 $+\\operatorname{Var}(Y)$；独立性是方差相加且没有协方差项的依据。",
        "difficulty": "中等",
        "tags": [
          "1989真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "两个及多个随机变量简单函数的分布"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1990",
    "year": 1990,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1990 早年真题",
    "title": "1990 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 23 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1990 年全国考研数学一完整原卷真题，包含填空 8 题、选择 5 题与解答 10 题（满分 100 分 · 23 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1990 年真题及答案解析 https://shuatigo.com/exams/math1/years/1990/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1990-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "平面方程及其求法",
        "type": "blank",
        "question": "【1990 考研数学一真题 · 第1题】\n（1）过点 $M(1,2, - 1)$ 且与直线 $\\left\\{ \\begin{array}{l}x = -t + 2,\\\\ y = 3t - 4,\\\\ z = t - 1 \\end{array} \\right.$ 垂直的平面方程为 ______。",
        "correctAnswer": "$x-3y-z+4=0$",
        "explanation": "#### （1）过给定点且垂直于直线的平面\n\n**答案：** $x-3y-z+4=0$。\n\n**解题思路：** 直线垂直于平面时，直线的方向向量就是平面的一个法向量。由直线的参数方程读出方向向量，再利用平面经过的点写出点法式。\n\n**详细解答：** 直线的参数方程为\n\n$$\nx=2-t,\\qquad y=-4+3t,\\qquad z=-1+t.\n$$\n\n参数 $t$ 的系数给出直线的方向向量 $\\boldsymbol d=(-1,3,1)$。取所求平面的法向量为 $\\boldsymbol n=\\boldsymbol d$，经过 $M(1,2,-1)$ 的平面方程为\n\n$$\n-1(x-1)+3(y-2)+1(z+1)=0.\n$$\n\n展开得 $-x+3y+z-4=0$，整体乘以 $-1$，即\n\n$$\n\\boxed{x-3y-z+4=0}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "平面方程及其求法"
        ]
      },
      {
        "id": "m1-1990-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "两个重要极限及其应用",
        "type": "blank",
        "question": "【1990 考研数学一真题 · 第2题】\n（2）设 $a$ 为非零常数，则 $\\lim_{x\\to \\infty}\\left(\\frac{x + a}{x - a}\\right)^x = \\underline{\\quad}.$",
        "correctAnswer": "$\\mathrm e^{2a}$",
        "explanation": "#### （2）指数型极限\n\n**答案：** $\\mathrm e^{2a}$。\n\n**解题思路：** 底数趋于 $1$、指数趋于无穷，属于 $1^\\infty$ 型极限。先对幂取对数，把问题转化为 $\\ln(1+u)/u\\to1$ 的基本极限。\n\n**详细解答：** 记\n\n$$\ng(x)=\\left(\\frac{x+a}{x-a}\\right)^x.\n$$\n\n由于 $a$ 是固定常数，当 $x$ 充分大时，$x+a$ 与 $x-a$ 都为正，可以取实数对数。将底数改写为\n\n$$\n\\frac{x+a}{x-a}=1+\\frac{2a}{x-a}.\n$$\n\n令 $u=2a/(x-a)$。因为 $a\\ne0$，可以作如下分解，且 $x\\to\\infty$ 时 $u\\to0$：\n\n$$\n\\begin{aligned}\n\\ln g(x)\n&=x\\ln\\left(1+\\frac{2a}{x-a}\\right)\\\\\n&=\\frac{\\ln(1+u)}{u}\\cdot\\frac{2ax}{x-a}\n\\longrightarrow1\\cdot2a=2a.\n\\end{aligned}\n$$\n\n指数函数连续，故 $g(x)=\\mathrm e^{\\ln g(x)}\\to\\mathrm e^{2a}$。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "两个重要极限及其应用"
        ]
      },
      {
        "id": "m1-1990-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "函数的概念与表示（含复合、分段、反函数、隐函数）",
        "type": "blank",
        "question": "【1990 考研数学一真题 · 第3题】\n（3）设函数 $f(x) = \\left\\{ \\begin{array}{ll}1, & |x|\\leqslant 1,\\\\ 0, & |x| > 1, \\end{array} \\right.$ 则函数 $f[f(x)] =$ ______。",
        "correctAnswer": "$f[f(x)]=1$",
        "explanation": "#### （3）分段函数的复合\n\n**答案：** 对所有实数 $x$，均有 $f[f(x)]=1$。\n\n**解题思路：** 复合函数要先算内层 $f(x)$，再把得到的数值作为外层函数的自变量。内层只会得到 $0$ 或 $1$，因此只需确定 $f(0)$ 与 $f(1)$。\n\n**详细解答：** 当 $|x|\\le1$ 时，内层 $f(x)=1$，所以\n\n$$\nf[f(x)]=f(1)=1,\n$$\n\n其中 $1$ 属于分段条件 $|x|\\le1$，端点也包含在内。\n\n当 $|x|>1$ 时，内层 $f(x)=0$，所以\n\n$$\nf[f(x)]=f(0)=1.\n$$\n\n两种情形覆盖全部实数，故复合函数恒等于 $1$。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "函数的概念与表示（含复合、分段、反函数、隐函数）"
        ]
      },
      {
        "id": "m1-1990-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二重积分计算：直角坐标、极坐标",
        "type": "blank",
        "question": "【1990 考研数学一真题 · 第4题】\n（4）积分 $\\int_0^2\\mathrm{d}x\\int_x^2\\mathrm{e}^{-y^2}\\mathrm{d}y = \\underline{\\quad}$",
        "correctAnswer": "$\\displaystyle\\frac{1-\\mathrm e^{-4}}2$",
        "explanation": "#### （4）二重积分换序\n\n**答案：** $\\displaystyle\\frac{1-\\mathrm e^{-4}}2$。\n\n**解题思路：** $\\mathrm e^{-y^2}$ 对 $y$ 的原函数不能用初等函数表示，但被积函数与 $x$ 无关。改变积分次序，先对 $x$ 积分，就会产生因子 $y$，从而可用 $u=y^2$ 换元。\n\n**详细解答：** 原积分对应的区域为\n\n$$\nD=\\{(x,y):0\\le x\\le2,\\ x\\le y\\le2\\}.\n$$\n\n它是由 $x=0$、$y=x$、$y=2$ 围成的三角形。固定 $y$ 时，$y$ 从 $0$ 到 $2$，而 $x$ 从 $0$ 到 $y$。被积函数在闭区域上连续，因此可以换序：\n\n$$\n\\begin{aligned}\nI&=\\int_0^2\\mathrm dy\\int_0^y\\mathrm e^{-y^2}\\,\\mathrm dx\\\\\n&=\\int_0^2y\\mathrm e^{-y^2}\\,\\mathrm dy.\n\\end{aligned}\n$$\n\n令 $u=y^2$，则 $\\mathrm du=2y\\,\\mathrm dy$；当 $y=0,2$ 时，$u=0,4$。于是\n\n$$\nI=\\frac12\\int_0^4\\mathrm e^{-u}\\,\\mathrm du\n=\\frac12[-\\mathrm e^{-u}]_0^4\n=\\boxed{\\frac{1-\\mathrm e^{-4}}2}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二重积分计算：直角坐标、极坐标"
        ]
      },
      {
        "id": "m1-1990-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "极大线性无关组与向量组的秩",
        "type": "blank",
        "question": "【1990 考研数学一真题 · 第5题】\n（5）已知向量组 $\\boldsymbol{\\alpha}_{1} = (1,2,3,4),\\boldsymbol{\\alpha}_{2} = (2,3,4,5),\\boldsymbol{\\alpha}_{3} = (3,4,5,6),\\boldsymbol{\\alpha}_{4} = (4,5,6,7)$ ，则该向量组的秩为 ______。",
        "correctAnswer": "$2$",
        "explanation": "#### （5）向量组的秩\n\n**答案：** $2$。\n\n**解题思路：** 相邻向量之差都是 $(1,1,1,1)$。先说明所有向量都能由两个向量表示，得到秩不超过 $2$；再找出两个线性无关的向量，得到秩至少为 $2$。\n\n**详细解答：** 令 $\\boldsymbol v=(1,1,1,1)$，则\n\n$$\n\\boldsymbol\\alpha_j=\\boldsymbol\\alpha_1+(j-1)\\boldsymbol v,\n\\qquad j=1,2,3,4.\n$$\n\n所以全部四个向量都在 $\\boldsymbol\\alpha_1$ 与 $\\boldsymbol v$ 张成的空间中，秩不超过 $2$。同时\n\n$$\n\\boldsymbol v=\\boldsymbol\\alpha_2-\\boldsymbol\\alpha_1,\n$$\n\n故原向量组张成的空间也包含 $\\boldsymbol\\alpha_1$ 与 $\\boldsymbol v$。\n\n若 $c_1\\boldsymbol\\alpha_1+c_2\\boldsymbol v=\\boldsymbol0$，比较前两个分量，得到\n\n$$\nc_1+c_2=0,\\qquad 2c_1+c_2=0.\n$$\n\n两式相减得 $c_1=0$，进而 $c_2=0$，说明这两个向量线性无关。因此原向量组的秩恰为 $2$。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "极大线性无关组与向量组的秩"
        ]
      },
      {
        "id": "m1-1990-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "积分上限函数及其求导",
        "type": "choice",
        "question": "【1990 考研数学一真题 · 第6题】\n（1）设 $f(x)$ 为连续函数， $F(x) = \\int_{x}^{\\mathrm{e}^{-x}} f(t) \\, \\mathrm{d}t$ ，则 $F'(x) = (\\quad)$ .",
        "correctAnswer": "A",
        "explanation": "#### （1）上下限都含自变量的积分求导\n\n**答案：** A，即 $F'(x)=-\\mathrm e^{-x}f(\\mathrm e^{-x})-f(x)$。\n\n**解题思路：** 积分的上限与下限都随 $x$ 变化，需要分别求导。上限产生正项，下限产生负项，且要乘相应限函数的导数。\n\n**详细解答：** 因为 $f$ 连续，变限积分求导公式适用：\n\n$$\n\\frac{\\mathrm d}{\\mathrm dx}\\int_{a(x)}^{b(x)}f(t)\\,\\mathrm dt\n=f(b(x))b'(x)-f(a(x))a'(x).\n$$\n\n本题中 $a(x)=x$、$b(x)=\\mathrm e^{-x}$，因此 $a'(x)=1$、$b'(x)=-\\mathrm e^{-x}$。代入得到\n\n$$\nF'(x)=f(\\mathrm e^{-x})(-\\mathrm e^{-x})-f(x)\\cdot1\n=-\\mathrm e^{-x}f(\\mathrm e^{-x})-f(x).\n$$\n\n与选项 A 一致。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $-\\mathrm{e}^{-x}f(\\mathrm{e}^{-x}) - f(x)$",
          "B. $-\\mathrm{e}^{-x}f(\\mathrm{e}^{-x}) + f(x)$",
          "C. $\\mathrm{e}^{-x}f(\\mathrm{e}^{-x}) - f(x)$",
          "D. $\\mathrm{e}^{-x}f(\\mathrm{e}^{-x}) + f(x)$"
        ],
        "keyPoints": [
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1990-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高阶导数",
        "type": "choice",
        "question": "【1990 考研数学一真题 · 第7题】\n(2) 已知 $f(x)$ 具有任意阶连续导数，且 $f^{\\prime}(x) = [f(x)]^{2}$ ，则当 $n$ 为大于2的正整数时， $f(x)$ 的 $n$ 阶导数 $f^{(n)}(x) = (\\quad)$ .",
        "correctAnswer": "A",
        "explanation": "#### （2）由导数关系求高阶导数\n\n**答案：** A，即 $\\displaystyle f^{(n)}(x)=n![f(x)]^{n+1}$。\n\n**解题思路：** 每次求导时，幂函数的链式法则会产生一个 $f'(x)$；再利用 $f'=f^2$，可以把结果继续写成 $f$ 的幂。先观察规律，再用数学归纳法证明。\n\n**详细解答：** 已知 $f'(x)=[f(x)]^2$，因此\n\n$$\nf''(x)=2f(x)f'(x)=2[f(x)]^3,\n$$\n\n$$\nf'''(x)=2\\cdot3[f(x)]^2f'(x)=3![f(x)]^4.\n$$\n\n证明一般公式。$n=1$ 时，$1![f(x)]^2=f'(x)$，成立。假设对某个正整数 $n$ 有\n\n$$\nf^{(n)}(x)=n![f(x)]^{n+1}.\n$$\n\n两边求导，利用链式法则及题设关系，得到\n\n$$\n\\begin{aligned}\nf^{(n+1)}(x)\n&=n!(n+1)[f(x)]^nf'(x)\\\\\n&=(n+1)![f(x)]^{n+2}.\n\\end{aligned}\n$$\n\n所以公式对所有正整数 $n$ 成立，特别适用于题设的 $n>2$，应选 A。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $n! [f(x)]^{n+1}$",
          "B. $n[f(x)]^{n + 1}$",
          "C. $[f(x)]^{2n}$",
          "D. $n! [f(x)]^{2n}$"
        ],
        "keyPoints": [
          "高阶导数"
        ]
      },
      {
        "id": "m1-1990-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "级数基本性质与收敛必要条件",
        "type": "choice",
        "question": "【1990 考研数学一真题 · 第8题】\n（3）设 $\\alpha$ 为常数，则级数 $\\sum_{n=1}^{\\infty}\\left(\\frac{\\sin n\\alpha}{n^{2}} - \\frac{1}{\\sqrt{n}}\\right)$",
        "correctAnswer": "C",
        "explanation": "#### （3）含有有界振荡项的级数\n\n**答案：** C，级数对任何实常数 $\\alpha$ 都发散，且部分和趋于 $-\\infty$。\n\n**解题思路：** 分别研究两部分：$\\sin(n\\alpha)$ 有界，其所在级数可用 $1/n^2$ 控制；另一部分是发散的 $p$ 级数。有限极限不能抵消趋于正无穷的部分和。\n\n**详细解答：** 对任意 $n$ 和 $\\alpha$，都有\n\n$$\n\\left|\\frac{\\sin(n\\alpha)}{n^2}\\right|\\le\\frac1{n^2}.\n$$\n\n由于 $\\sum_{n=1}^\\infty1/n^2$ 是 $p=2>1$ 的收敛 $p$ 级数，比较判别法说明 $\\sum\\sin(n\\alpha)/n^2$ 绝对收敛。记其部分和为 $A_N$，则 $A_N\\to A$，其中 $A$ 是有限数。\n\n而 $\\sum1/\\sqrt n$ 是 $p=1/2\\le1$ 的发散 $p$ 级数，其正项部分和 $B_N\\to+\\infty$。原级数的部分和为\n\n$$\nS_N=A_N-B_N\\longrightarrow-\\infty.\n$$\n\n因此它既不绝对收敛，也不条件收敛；该结论与 $\\alpha$ 的取值无关，应选 C。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 绝对收敛",
          "B. 条件收敛",
          "C. 发散",
          "D. 收敛性与 $\\alpha$ 的取值有关"
        ],
        "keyPoints": [
          "级数基本性质与收敛必要条件",
          "正项级数判别法：比较、比值、根值、积分",
          "几何级数、p 级数敛散性"
        ]
      },
      {
        "id": "m1-1990-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与函数单调性、极值",
        "type": "choice",
        "question": "【1990 考研数学一真题 · 第9题】\n（4）已知 $f(x)$ 在 $x = 0$ 的某邻域内连续，且 $f(0) = 0, \\lim_{x \\to 0} \\frac{f(x)}{1 - \\cos x} = 2$ ，则在点 $x = 0$ 处 $f(x)$ （ ）.",
        "correctAnswer": "D",
        "explanation": "#### （4）由极限判断导数与极值\n\n**答案：** D，$f$ 在 $x=0$ 处取得严格的局部极小值；同时 $f'(0)=0$。\n\n**解题思路：** 极限值为正，可以用极限的保号性确定 $f(x)$ 在原点附近的符号。结合 $f(0)=0$ 判断极值；再用导数定义判断 A、B 两项。\n\n**详细解答：** 已知\n\n$$\n\\lim_{x\\to0}\\frac{f(x)}{1-\\cos x}=2>0.\n$$\n\n由极限的定义，可以取足够小的 $\\delta>0$，并使 $\\delta<\\pi$，使得 $0<|x|<\\delta$ 时\n\n$$\n\\frac{f(x)}{1-\\cos x}>1>0.\n$$\n\n此时 $1-\\cos x>0$，所以 $f(x)>0=f(0)$。因此原点是严格的局部极小值点，D 正确，C 错误。\n\n再由导数定义与 $f(0)=0$，\n\n$$\n\\begin{aligned}\nf'(0)\n&=\\lim_{x\\to0}\\frac{f(x)-f(0)}x\\\\\n&=\\lim_{x\\to0}\\frac{f(x)}{1-\\cos x}\\cdot\\frac{1-\\cos x}{x}.\n\\end{aligned}\n$$\n\n由于 $1-\\cos x\\sim x^2/2$，后一因子趋于 $0$，故 $f'(0)=2\\cdot0=0$。所以 A 所称“不可导”和 B 所称“导数非零”均不成立。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 不可导",
          "B. 可导，且 $f^{\\prime}(0) \\neq 0$",
          "C. 取得极大值",
          "D. 取得极小值"
        ],
        "keyPoints": [
          "导数与函数单调性、极值",
          "导数概念与几何意义（切线、法线）"
        ]
      },
      {
        "id": "m1-1990-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "非齐次线性方程组解的结构与通解",
        "type": "choice",
        "question": "【1990 考研数学一真题 · 第10题】\n（5）已知 $\\beta_{1},\\beta_{2}$ 是非齐次线性方程组 $AX = b$ 的两个不同解， $\\alpha_{1},\\alpha_{2}$ 是对应的齐次线性方程组 $AX = 0$ 的基础解系， $k_{1},k_{2}$ 为任意常数，则方程组 $AX = b$ 的通解为（ ）.",
        "correctAnswer": "B",
        "explanation": "#### （5）非齐次线性方程组的通解\n\n**答案：** B，即\n\n$$\nX=k_1\\boldsymbol\\alpha_1+k_2(\\boldsymbol\\alpha_1-\\boldsymbol\\alpha_2)\n+\\frac{\\boldsymbol\\beta_1+\\boldsymbol\\beta_2}{2},\n\\qquad k_1,k_2\\in\\mathbb R.\n$$\n\n**解题思路：** 非齐次方程组的通解等于“一个特解加上齐次方程组的全部解”。因此要检查常数部分是否为特解，以及两个带任意常数的向量是否构成齐次方程组的基础解系。\n\n**详细解答：** 由 $A\\boldsymbol\\beta_1=A\\boldsymbol\\beta_2=b$，可得\n\n$$\nA\\frac{\\boldsymbol\\beta_1+\\boldsymbol\\beta_2}{2}=b,\n\\qquad\nA\\frac{\\boldsymbol\\beta_1-\\boldsymbol\\beta_2}{2}=0.\n$$\n\n所以两解的平均值是非齐次方程的特解，而两解的差属于齐次解空间。\n\n向量 $\\boldsymbol\\alpha_1$、$\\boldsymbol\\alpha_1-\\boldsymbol\\alpha_2$ 都是齐次方程的解。若\n\n$$\nc_1\\boldsymbol\\alpha_1+c_2(\\boldsymbol\\alpha_1-\\boldsymbol\\alpha_2)=0,\n$$\n\n则 $(c_1+c_2)\\boldsymbol\\alpha_1-c_2\\boldsymbol\\alpha_2=0$。因为 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 是基础解系，二者线性无关，故 $c_1+c_2=0$、$c_2=0$，从而 $c_1=c_2=0$。齐次解空间的维数为 $2$，这两个无关的齐次解也构成基础解系，故 B 给出了全部解。\n\nA 的每一项都是齐次解，代入后得到 $AX=0$，不能等于非齐次方程右端的 $b\\ne0$。C 中代入后得到 $AX=2k_2b$，并非对任意 $k_2$ 都等于 $b$。\n\nD 虽然总给出非齐次方程的解，但其中 $\\boldsymbol\\beta_1-\\boldsymbol\\beta_2$ 可能与 $\\boldsymbol\\alpha_1$ 成比例，因而不能保证遍历全部解。例如取方程 $x_3=1$，基础解系为\n\n$$\n\\boldsymbol\\alpha_1=(1,0,0)^{\\mathrm T},\\qquad\n\\boldsymbol\\alpha_2=(0,1,0)^{\\mathrm T},\n$$\n\n并取不同特解 $\\boldsymbol\\beta_1=(0,0,1)^{\\mathrm T}$、$\\boldsymbol\\beta_2=(1,0,1)^{\\mathrm T}$。D 中的两个齐次方向都沿第一坐标轴，无法得到 $x_2\\ne0$ 的解。因此不能选 D。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $k_{1}\\boldsymbol{\\alpha}_{1} + k_{2}(\\boldsymbol{\\alpha}_{1} + \\boldsymbol{\\alpha}_{2}) + \\frac{\\boldsymbol{\\beta}_{1} - \\boldsymbol{\\beta}_{2}}{2}$",
          "B. $k_{1}\\boldsymbol{\\alpha}_{1} + k_{2}(\\boldsymbol{\\alpha}_{1} - \\boldsymbol{\\alpha}_{2}) + \\frac{\\boldsymbol{\\beta}_{1} + \\boldsymbol{\\beta}_{2}}{2}$",
          "C. $k_{1}\\boldsymbol{\\alpha}_{1} + k_{2}(\\boldsymbol{\\beta}_{1} + \\boldsymbol{\\beta}_{2}) + \\frac{\\boldsymbol{\\beta}_{1} - \\boldsymbol{\\beta}_{2}}{2}$",
          "D. $k_{1}\\boldsymbol{\\alpha}_{1} + k_{2}(\\boldsymbol{\\beta}_{1} - \\boldsymbol{\\beta}_{2}) + \\frac{\\boldsymbol{\\beta}_{1} + \\boldsymbol{\\beta}_{2}}{2}$"
        ],
        "keyPoints": [
          "非齐次线性方程组解的结构与通解",
          "齐次线性方程组基础解系、通解、解空间"
        ]
      },
      {
        "id": "m1-1990-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "分部积分法（不定积分、定积分）",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第11题】\n(1) 求 $\\int_{0}^{1} \\frac{\\ln(1 + x)}{(2 - x)^{2}} \\mathrm{d}x$ .",
        "correctAnswer": "$\\displaystyle\\frac13\\ln2$",
        "explanation": "#### （1）含对数的定积分\n\n**答案：** $\\displaystyle\\frac13\\ln2$。\n\n**解题思路：** 对数求导后会变成有理函数，而 $1/(2-x)^2$ 易于积分，因此用分部积分，再将得到的有理函数作部分分式分解。\n\n**详细解答：** 令 $u=\\ln(1+x)$、$\\mathrm dv=\\mathrm dx/(2-x)^2$，则\n\n$$\n\\mathrm du=\\frac{\\mathrm dx}{1+x},\\qquad v=\\frac1{2-x}.\n$$\n\n注意 $\\frac{\\mathrm d}{\\mathrm dx}(2-x)^{-1}=(2-x)^{-2}$，这里的导数为正。由分部积分公式，\n\n$$\n\\begin{aligned}\nI&=\\left[\\frac{\\ln(1+x)}{2-x}\\right]_0^1\n-\\int_0^1\\frac{\\mathrm dx}{(2-x)(1+x)}\\\\\n&=\\ln2-\\int_0^1\\frac{\\mathrm dx}{(2-x)(1+x)}.\n\\end{aligned}\n$$\n\n因为\n\n$$\n\\frac1{(2-x)(1+x)}\n=\\frac13\\left(\\frac1{2-x}+\\frac1{1+x}\\right),\n$$\n\n所以\n\n$$\n\\begin{aligned}\n\\int_0^1\\frac{\\mathrm dx}{(2-x)(1+x)}\n&=\\frac13[-\\ln(2-x)+\\ln(1+x)]_0^1\\\\\n&=\\frac13\\bigl(\\ln2-(-\\ln2)\\bigr)\n=\\frac23\\ln2.\n\\end{aligned}\n$$\n\n因此 $I=\\ln2-\\frac23\\ln2=\\boxed{\\frac13\\ln2}$。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "分部积分法（不定积分、定积分）",
          "有理函数、三角函数有理式、简单无理函数积分"
        ]
      },
      {
        "id": "m1-1990-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第12题】\n（2）设 $z = f(2x - y, y \\sin x)$ ，其中 $f(u, v)$ 具有二阶连续偏导数，求 $\\frac{\\partial^2 z}{\\partial x \\partial y}$ .",
        "correctAnswer": "$-2f_{uu}+(2\\sin x-y\\cos x)f_{uv}\n+\\cos x\\,f_v+y\\sin x\\cos x\\,f_{vv}$",
        "explanation": "#### （2）二元复合函数的混合偏导数\n\n**答案：** 令 $u=2x-y$、$v=y\\sin x$，则\n\n$$\n\\boxed{\\frac{\\partial^2z}{\\partial x\\partial y}\n=-2f_{uu}+(2\\sin x-y\\cos x)f_{uv}\n+\\cos x\\,f_v+y\\sin x\\cos x\\,f_{vv}},\n$$\n\n其中各个 $f$ 的偏导数都在 $(u,v)=(2x-y,y\\sin x)$ 处取值。\n\n**解题思路：** 先对 $x$ 用多元链式法则，再对 $y$ 求导。第二次求导时，既要对 $f$ 的偏导数继续使用链式法则，也要对系数 $y\\cos x$ 使用乘积法则。\n\n**详细解答：** 记 $f_u=\\partial f/\\partial u$、$f_{uv}=\\partial^2f/(\\partial u\\partial v)$，其他记号类似。由\n\n$$\nu_x=2,\\quad v_x=y\\cos x,\\quad\nu_y=-1,\\quad v_y=\\sin x,\n$$\n\n得到\n\n$$\nz_x=f_u\\,u_x+f_v\\,v_x=2f_u+y\\cos x\\,f_v.\n$$\n\n对上式求 $y$ 偏导数时，$x$ 固定。分别计算\n\n$$\n\\frac{\\partial f_u}{\\partial y}\n=f_{uu}\\,u_y+f_{uv}\\,v_y=-f_{uu}+\\sin x\\,f_{uv},\n$$\n\n$$\n\\frac{\\partial f_v}{\\partial y}\n=f_{vu}\\,u_y+f_{vv}\\,v_y=-f_{vu}+\\sin x\\,f_{vv}.\n$$\n\n又有 $\\partial(y\\cos x)/\\partial y=\\cos x$，故\n\n$$\n\\begin{aligned}\nz_{xy}\n&=2(-f_{uu}+\\sin x\\,f_{uv})\n+\\cos x\\,f_v\n+y\\cos x(-f_{vu}+\\sin x\\,f_{vv}).\n\\end{aligned}\n$$\n\n因为 $f$ 具有二阶连续偏导数，混合偏导数相等，即 $f_{vu}=f_{uv}$。合并同类项就得到答案中的表达式；同一条件也保证先对 $y$ 再对 $x$ 得到相同结果。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1990-13",
        "paperQuestionNumber": 13,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第13题】\n（3）求微分方程 $y^{\\prime \\prime} + 4y^{\\prime} + 4y = \\mathrm{e}^{-2x}$ 的通解",
        "correctAnswer": "$\\boxed{y(x)=\\mathrm e^{-2x}\\left(C_1+C_2x+\\frac{x^2}{2}\\right)},\n\\qquad C_1,C_2\\text{ 为任意常数}.$",
        "explanation": "#### （3）二阶常系数非齐次微分方程\n\n**答案：**\n\n$$\n\\boxed{y(x)=\\mathrm e^{-2x}\\left(C_1+C_2x+\\frac{x^2}{2}\\right)},\n\\qquad C_1,C_2\\text{ 为任意常数}.\n$$\n\n**解题思路：** 左端的特征多项式是 $(\\lambda+2)^2$，而右端也是 $\\mathrm e^{-2x}$。令 $y=\\mathrm e^{-2x}u$，可以将整个方程直接化成 $u''=1$，两次积分便得到通解。\n\n**详细解答：** 作代换 $y=\\mathrm e^{-2x}u(x)$。根据乘积求导法则，\n\n$$\ny'=\\mathrm e^{-2x}(u'-2u),\n$$\n\n$$\ny''=\\mathrm e^{-2x}(u''-4u'+4u).\n$$\n\n代入原方程的左端，得到\n\n$$\n\\begin{aligned}\ny''+4y'+4y\n&=\\mathrm e^{-2x}[u''-4u'+4u+4u'-8u+4u]\\\\\n&=\\mathrm e^{-2x}u''.\n\\end{aligned}\n$$\n\n与右端 $\\mathrm e^{-2x}$ 相等，约去处处非零的指数因子，便有 $u''=1$。两次积分得\n\n$$\nu'=x+C_2,\\qquad u=\\frac{x^2}{2}+C_2x+C_1.\n$$\n\n还原 $y$ 即得到通解。其中 $(C_1+C_2x)\\mathrm e^{-2x}$ 是齐次方程的通解，$\\frac12x^2\\mathrm e^{-2x}$ 是一个特解。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积"
        ]
      },
      {
        "id": "m1-1990-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数收敛半径、收敛区间、收敛域",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第14题】\n**原卷 四、（本题满分6分）**\n\n求幂级数 $\\sum_{n=0}^{\\infty}(2n+1)x^{n}$ 的收敛域，并求其和函数.",
        "correctAnswer": "收敛域为 $(-1,1)$，和函数为；$\\boxed{S(x)=\\frac{1+x}{(1-x)^2}},\\qquad -1<x<1.$",
        "explanation": "**答案：** 收敛域为 $(-1,1)$，和函数为\n\n$$\n\\boxed{S(x)=\\frac{1+x}{(1-x)^2}},\\qquad -1<x<1.\n$$\n\n**解题思路：** 用比值判别法确定收敛半径，再单独检查两个端点。系数 $2n+1$ 可拆成 $2n$ 与 $1$，因此利用几何级数及其导数求和。\n\n**详细解答：** 对 $x\\ne0$，通项绝对值的比值为\n\n$$\n\\frac{|(2n+3)x^{n+1}|}{|(2n+1)x^n|}\n=\\frac{2n+3}{2n+1}|x|\\longrightarrow|x|.\n$$\n\n比值判别法说明 $|x|<1$ 时绝对收敛，$|x|>1$ 时发散；$x=0$ 时只有 $n=0$ 项为 $1$，也收敛，所以收敛半径为 $R=1$。\n\n在 $x=1$ 时，通项为 $2n+1$；在 $x=-1$ 时，通项为 $(2n+1)(-1)^n$。二者均不趋于 $0$，不满足级数收敛的必要条件，因此两个端点都不包括，收敛域是 $(-1,1)$。\n\n在 $|x|<1$ 内，几何级数满足\n\n$$\n\\sum_{n=0}^\\infty x^n=\\frac1{1-x}.\n$$\n\n幂级数在收敛半径内可以逐项求导，故\n\n$$\n\\sum_{n=1}^\\infty nx^{n-1}=\\frac1{(1-x)^2}.\n$$\n\n两边乘以 $x$，再将原系数拆分，得到\n\n$$\n\\begin{aligned}\nS(x)&=2\\sum_{n=1}^\\infty nx^n+\\sum_{n=0}^\\infty x^n\\\\\n&=\\frac{2x}{(1-x)^2}+\\frac1{1-x}\n=\\frac{1+x}{(1-x)^2}.\n\\end{aligned}\n$$\n\n这里求和公式只表示 $|x|<1$ 内的级数和，不能用它替代端点的收敛性检查。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "幂级数收敛半径、收敛区间、收敛域",
          "幂级数和函数计算与数项级数求和",
          "幂级数性质：连续性、逐项求导、逐项积分"
        ]
      },
      {
        "id": "m1-1990-15",
        "paperQuestionNumber": 15,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高斯公式计算曲面积分",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第15题】\n**原卷 五、（本题满分8分）**\n\n求曲面积分 $I = \\iint_{\\Sigma} yz \\, \\mathrm{d}z \\, \\mathrm{d}x + 2 \\, \\mathrm{d}x \\, \\mathrm{d}y$ ，其中 $\\Sigma$ 是球面 $x^2 + y^2 + z^2 = 4 (z \\geqslant 0)$ 的外侧.",
        "correctAnswer": "$\\boxed{I=12\\pi}$",
        "explanation": "**答案：** $\\boxed{I=12\\pi}$。\n\n**解题思路：** 这是第二类曲面积分，可看作向量场 $(0,yz,2)$ 穿过上半球面的通量。上半球面未封闭，先补上底面圆盘，应用高斯公式，再减去底面的通量。底面的外法向量向下，必须注意符号。\n\n**详细解答：** 记\n\n$$\n\\boldsymbol F=(P,Q,R)=(0,yz,2),\n$$\n\n则题中积分是 $\\iint_\\Sigma\\boldsymbol F\\cdot\\boldsymbol n\\,\\mathrm dS$。补入底面\n\n$$\n\\Sigma_0:\\quad z=0,\\quad x^2+y^2\\le4,\n$$\n\n并取向下的法向量 $(0,0,-1)$。$\\Sigma\\cup\\Sigma_0$ 就是上半球体\n\n$$\n\\Omega=\\{(x,y,z):x^2+y^2+z^2\\le4,\\ z\\ge0\\}\n$$\n\n的封闭外侧边界。向量场的各分量具有连续偏导数，因此高斯公式适用。它的散度为\n\n$$\n\\frac{\\partial P}{\\partial x}+\n\\frac{\\partial Q}{\\partial y}+\n\\frac{\\partial R}{\\partial z}\n=0+z+0=z.\n$$\n\n因此\n\n$$\nI+I_0=\\iiint_\\Omega z\\,\\mathrm dV,\n$$\n\n其中 $I_0$ 是底面向下的通量。\n\n计算体积分。用柱坐标 $x=r\\cos\\theta$、$y=r\\sin\\theta$，体积元为 $\\mathrm dV=r\\,\\mathrm dz\\,\\mathrm dr\\,\\mathrm d\\theta$，积分范围是\n\n$$\n0\\le\\theta\\le2\\pi,\\quad 0\\le r\\le2,\\quad\n0\\le z\\le\\sqrt{4-r^2}.\n$$\n\n于是\n\n$$\n\\begin{aligned}\n\\iiint_\\Omega z\\,\\mathrm dV\n&=\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^2r\\,\\mathrm dr\n\\int_0^{\\sqrt{4-r^2}}z\\,\\mathrm dz\\\\\n&=2\\pi\\int_0^2\\frac{r(4-r^2)}2\\,\\mathrm dr\\\\\n&=\\pi\\left[2r^2-\\frac{r^4}4\\right]_0^2=4\\pi.\n\\end{aligned}\n$$\n\n在底面上，$\\boldsymbol F=(0,0,2)$，与向下的单位法向量点乘得 $-2$。底面圆盘半径为 $2$、面积为 $4\\pi$，所以\n\n$$\nI_0=\\iint_{x^2+y^2\\le4}(-2)\\,\\mathrm dx\\,\\mathrm dy=-8\\pi.\n$$\n\n由 $I+I_0=4\\pi$，得到\n\n$$\nI=4\\pi-(-8\\pi)=\\boxed{12\\pi}.\n$$\n\n**易错点：** 高斯公式要求封闭曲面取外侧。底面必须向下；若误取向上，$I_0$ 的符号就会错误。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "高斯公式计算曲面积分",
          "第二类曲面积分：概念、性质、计算",
          "三重积分计算：直角坐标、柱面坐标、球面坐标"
        ]
      },
      {
        "id": "m1-1990-16",
        "paperQuestionNumber": 16,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第16题】\n**原卷 六、（本题满分7分）**\n\n设不恒为常数的函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，在开区间 $(a,b)$ 内可导，且 $f(a) = f(b)$ ，证明：在 $(a,b)$ 内至少存在一点 $\\xi$ ，使得 $f^{\\prime}(\\xi) > 0$",
        "correctAnswer": "证明见步骤",
        "explanation": "**答案：** 存在 $\\xi\\in(a,b)$，使 $f'(\\xi)>0$。\n\n**解题思路：** 两端函数值相等而函数不恒定，说明内部至少有一点的函数值高于或低于端点值。分别选取一段“从左到右函数值上升”的区间，再用拉格朗日中值定理得到正导数。\n\n**详细解答：** 因为 $f$ 不恒为常数，且 $f(a)=f(b)$，必有 $c\\in(a,b)$ 满足 $f(c)\\ne f(a)$。否则所有内点的值都等于 $f(a)$，再加上两个端点的值也相同，就会与不恒定矛盾。\n\n分两种情形。\n\n若 $f(c)>f(a)$，则 $f$ 在 $[a,c]$ 上连续、在 $(a,c)$ 内可导，满足拉格朗日中值定理的条件。因此存在 $\\xi\\in(a,c)$，使\n\n$$\nf'(\\xi)=\\frac{f(c)-f(a)}{c-a}>0,\n$$\n\n其中分子、分母均为正。\n\n若 $f(c)<f(a)$，利用 $f(b)=f(a)$ 得 $f(b)>f(c)$。此时在 $[c,b]$ 上应用同一定理，存在 $\\xi\\in(c,b)$，使\n\n$$\nf'(\\xi)=\\frac{f(b)-f(c)}{b-c}>0.\n$$\n\n两种情形下找到的 $\\xi$ 都属于 $(a,b)$，所要证明的结论成立。\n\n**易错点：** 直接在 $[a,b]$ 上应用中值定理只会得到某点的导数等于 $0$。本题需要根据内部点 $c$ 选择斜率为正的子区间。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）"
        ]
      },
      {
        "id": "m1-1990-17",
        "paperQuestionNumber": 17,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "矩阵转置及运算规律",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第17题】\n**原卷 七、（本题满分6分）**\n\n设4阶矩阵 $\\boldsymbol{B} = \\begin{bmatrix} 1 & -1 & 0 & 0\\\\ 0 & 1 & -1 & 0\\\\ 0 & 0 & 1 & -1\\\\ 0 & 0 & 0 & 1 \\end{bmatrix},\\boldsymbol {C} = \\begin{bmatrix} 2 & 1 & 3 & 4\\\\ 0 & 2 & 1 & 3\\\\ 0 & 0 & 2 & 1\\\\ 0 & 0 & 0 & 2 \\end{bmatrix}$ ，且矩阵 $\\mathbf{A}$ 满足关系式\n\n$\\mathbf{A}(\\mathbf{E} - \\mathbf{C}^{-1}\\mathbf{B})^{\\mathrm{T}}\\mathbf{C}^{\\mathrm{T}} = \\mathbf{E}$ ，其中 $\\boldsymbol{E}$ 为4阶单位矩阵， $C^{-1}$ 表示 $\\boldsymbol{c}$ 的逆矩阵， $C^{\\mathrm{T}}$ 表示 $\\boldsymbol{c}$ 的转置矩阵，将上述关系式化简并求矩阵 $\\mathbf{A}$",
        "correctAnswer": "$E=A(C-B)^{\\mathrm T}$；$\\boxed{A=\n\\begin{pmatrix}\n1&0&0&0\\\\\n-2&1&0&0\\\\\n1&-2&1&0\\\\\n0&1&-2&1\n\\end{pmatrix}}.$",
        "explanation": "**答案：** 原关系式可化简为 $A(C-B)^{\\mathrm T}=E$，且\n\n$$\n\\boxed{A=\n\\begin{pmatrix}\n1&0&0&0\\\\\n-2&1&0&0\\\\\n1&-2&1&0\\\\\n0&1&-2&1\n\\end{pmatrix}}.\n$$\n\n**解题思路：** 先利用乘积转置时次序倒置的规则，将 $(E-C^{-1}B)^{\\mathrm T}C^{\\mathrm T}$ 合成一个转置，消去 $C^{-1}$。这样只需求一个下三角矩阵的逆，可通过逐行求解得到。\n\n**详细解答：** 本题 $A,B,C,E$ 均为 $4$ 阶方阵。$C$ 是对角元均为 $2$ 的上三角矩阵，$\\det C=2^4\\ne0$，所以 $C^{-1}$ 存在。\n\n由 $(UV)^{\\mathrm T}=V^{\\mathrm T}U^{\\mathrm T}$，\n\n$$\n\\begin{aligned}\n(E-C^{-1}B)^{\\mathrm T}C^{\\mathrm T}\n&=[C(E-C^{-1}B)]^{\\mathrm T}\\\\\n&=(C-B)^{\\mathrm T}.\n\\end{aligned}\n$$\n\n所以原式化为 $A(C-B)^{\\mathrm T}=E$。直接相减并转置，得到\n\n$$\nC-B=\n\\begin{pmatrix}\n1&2&3&4\\\\\n0&1&2&3\\\\\n0&0&1&2\\\\\n0&0&0&1\n\\end{pmatrix},\\qquad\nL=(C-B)^{\\mathrm T}=\n\\begin{pmatrix}\n1&0&0&0\\\\\n2&1&0&0\\\\\n3&2&1&0\\\\\n4&3&2&1\n\\end{pmatrix}.\n$$\n\n$L$ 的行列式是对角元乘积 $1$，故可逆，并且 $A=L^{-1}$。\n\n为展示逆矩阵的计算，记 $A$ 的四个行向量为 $r_1,r_2,r_3,r_4$，$E$ 的四个行向量为 $e_1,e_2,e_3,e_4$。解等价关系 $LA=E$，逐行得到\n\n$$\n\\begin{aligned}\nr_1&=e_1=(1,0,0,0),\\\\\nr_2&=e_2-2r_1=(-2,1,0,0),\\\\\nr_3&=e_3-3r_1-2r_2=(1,-2,1,0),\\\\\nr_4&=e_4-4r_1-3r_2-2r_3=(0,1,-2,1).\n\\end{aligned}\n$$\n\n把这四行排列起来，即得到答案中的 $A$。由于 $L$ 可逆，$LA=E$ 求出的矩阵也满足原来要求的 $AL=E$。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩阵转置及运算规律",
          "逆矩阵：概念、性质、可逆条件"
        ]
      },
      {
        "id": "m1-1990-18",
        "paperQuestionNumber": 18,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "正交变换化二次型为标准形",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第18题】\n**原卷 八、（本题满分8分）**\n\n求一个正交变换，化二次型 $f(x_{1},x_{2},x_{3}) = x_{1}^{2} + 4x_{2}^{2} + 4x_{3}^{2} - 4x_{1}x_{2} + 4x_{1}x_{3} - 8x_{2}x_{3}$ 为标准形.",
        "correctAnswer": "取正交变换 $X=QY$，其中 $X=(x_1,x_2,x_3)^{\\mathrm T}$、$Y=(y_1,y_2,y_3)^{\\mathrm T}$；$Q=\n\\begin{pmatrix}\n\\dfrac2{\\sqrt5}&-\\dfrac2{3\\sqrt5}&\\dfrac13\\\\\n\\dfrac1{\\sqrt5}&\\dfrac4{3\\sqrt5}&-\\dfrac23\\\\\n0&\\dfrac5{3\\sqrt5}&\\dfrac23\n\\end{pmatrix}.$；在此变换下；标准形为 $\\boxed{f=9y_3^2}$，即对角系数为 $0,0,9$",
        "explanation": "**答案：** 取正交变换 $X=QY$，其中 $X=(x_1,x_2,x_3)^{\\mathrm T}$、$Y=(y_1,y_2,y_3)^{\\mathrm T}$，且\n\n$$\nQ=\n\\begin{pmatrix}\n\\dfrac2{\\sqrt5}&-\\dfrac2{3\\sqrt5}&\\dfrac13\\\\\n\\dfrac1{\\sqrt5}&\\dfrac4{3\\sqrt5}&-\\dfrac23\\\\\n0&\\dfrac5{3\\sqrt5}&\\dfrac23\n\\end{pmatrix}.\n$$\n\n在此变换下，标准形为 $\\boxed{f=9y_3^2}$，即对角系数为 $0,0,9$。\n\n**解题思路：** 原二次型恰好是 $(x_1-2x_2+2x_3)^2$。因此只需把第三个单位坐标方向选为 $(1,-2,2)$ 的方向，再在其垂直平面中选两个互相垂直的单位向量，即可构造正交变换。\n\n**详细解答：** 展开平方可以核对\n\n$$\nf=(x_1-2x_2+2x_3)^2.\n$$\n\n令 $v=(1,-2,2)^{\\mathrm T}$，则二次型的实对称矩阵为\n\n$$\nA=vv^{\\mathrm T}=\n\\begin{pmatrix}\n1&-2&2\\\\\n-2&4&-4\\\\\n2&-4&4\n\\end{pmatrix}.\n$$\n\n因为 $v^{\\mathrm T}v=1+4+4=9$，所以\n\n$$\nAv=v(v^{\\mathrm T}v)=9v.\n$$\n\n因此 $9$ 是特征值，对应单位特征向量为 $q_3=v/3$。对任何与 $v$ 垂直的向量 $w$，都有 $Aw=v(v^{\\mathrm T}w)=0$，故垂直平面上的特征值为 $0$。\n\n先选 $w_1=(2,1,0)^{\\mathrm T}$，它与 $v$ 垂直，长度为 $\\sqrt5$，所以 $q_1=w_1/\\sqrt5$。再设 $w_2=(a,b,c)^{\\mathrm T}$ 同时垂直于 $v$ 与 $w_1$，需要满足\n\n$$\na-2b+2c=0,\\qquad 2a+b=0.\n$$\n\n由第二式 $b=-2a$，代回第一式得 $5a+2c=0$。取 $a=-2$，则 $b=4$、$c=5$，所以可以选 $w_2=(-2,4,5)^{\\mathrm T}$，其长度为 $\\sqrt{4+16+25}=3\\sqrt5$。令 $q_2=w_2/(3\\sqrt5)$。\n\n于是三个向量 $q_1,q_2,q_3$ 两两垂直、长度均为 $1$，矩阵 $Q=(q_1,q_2,q_3)$ 满足 $Q^{\\mathrm T}Q=E$，是正交矩阵；并且\n\n$$\nAq_1=0,\\qquad Aq_2=0,\\qquad Aq_3=9q_3.\n$$\n\n从而\n\n$$\nQ^{\\mathrm T}AQ=\\operatorname{diag}(0,0,9).\n$$\n\n代入 $X=QY$，得到 $f=X^{\\mathrm T}AX=Y^{\\mathrm T}Q^{\\mathrm T}AQY=9y_3^2$。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "正交变换化二次型为标准形"
        ]
      },
      {
        "id": "m1-1990-19",
        "paperQuestionNumber": 19,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分物理应用：质量、质心、形心、转动惯量、引力、功、流量",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第19题】\n**原卷 九、（本题满分8分）**\n\n质点 $P$ 沿着以 $AB$ 为直径的半圆周，从点 $A(1,2)$ 运动到点 $B(3,4)$ 的过程中受到力 $\\boldsymbol{F}$ 的作用（如图）， $\\boldsymbol{F}$ 的大小等于点 $P$ 到原点 $O$ 之间的距离，其方向垂直于线段 $OP$ ，且与 $y$ 轴正向的夹角小于 $\\frac{\\pi}{2}$ ，求变力 $\\boldsymbol{F}$ 对质点 $P$ 所做的功.\n\n![](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/1990/b38959760655b669fe62a3d460dbac87eae7f3847de9d767f162ae52b05630d2.jpg)  \n九题图",
        "correctAnswer": "$\\boxed{W=2\\pi-2=2(\\pi-1)}$",
        "explanation": "**答案：** $\\boxed{W=2\\pi-2=2(\\pi-1)}$。\n\n**解题思路：** 先由力的大小与方向确定力的两个分量，把功写成第二类曲线积分。半圆弧配上从 $B$ 到 $A$ 的直径线段后构成正向闭曲线，可以用格林公式将闭合积分化为半圆面积，再扣除直径线段的贡献。\n\n**详细解答：** 点 $P=(x,y)$ 的位置向量为 $(x,y)$。与它垂直且长度相同的向量有两个：$(-y,x)$ 与 $(y,-x)$。\n\n图示半圆的圆心为 $C=(2,3)$、半径为 $\\sqrt2$，整条圆弧都有 $x>0$。力与 $y$ 轴正向的夹角小于 $\\pi/2$，意味着力的 $y$ 分量为正，因此选取\n\n$$\n\\boldsymbol F=(-y,x).\n$$\n\n该向量与 $(x,y)$ 的内积为 $-xy+xy=0$，长度为 $\\sqrt{x^2+y^2}$，确实满足题设。\n\n记从 $A$ 到 $B$ 的图示圆弧为 $L$，则做功为\n\n$$\nW=\\int_L\\boldsymbol F\\cdot(\\mathrm dx,\\mathrm dy)\n=\\int_L(-y\\,\\mathrm dx+x\\,\\mathrm dy).\n$$\n\n圆弧 $L$ 位于直径直线 $y=x+1$ 的右下方。沿 $L$ 从 $A$ 到 $B$，再沿直径从 $B$ 回到 $A$，围成的半圆区域 $D$ 始终位于行进方向左侧，所以这是格林公式所需的逆时针正向边界。\n\n对 $P(x,y)=-y$、$Q(x,y)=x$，二者具有连续偏导数，而且\n\n$$\n\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=1-(-1)=2.\n$$\n\n格林公式给出\n\n$$\n\\oint_{L+\\overline{BA}}(-y\\,\\mathrm dx+x\\,\\mathrm dy)\n=2\\iint_D\\mathrm dx\\,\\mathrm dy.\n$$\n\n由\n\n$$\n|AB|=\\sqrt{(3-1)^2+(4-2)^2}=2\\sqrt2\n$$\n\n知半径为 $\\sqrt2$，半圆面积为 $\\frac12\\pi(\\sqrt2)^2=\\pi$，故闭合积分为 $2\\pi$。\n\n再算直径上的积分。在线段 $\\overline{BA}$ 上，$y=x+1$、$\\mathrm dy=\\mathrm dx$，且 $x$ 从 $3$ 变到 $1$，所以\n\n$$\n\\int_{\\overline{BA}}(-y\\,\\mathrm dx+x\\,\\mathrm dy)\n=\\int_3^1[-(x+1)+x]\\,\\mathrm dx\n=\\int_3^1(-1)\\,\\mathrm dx=2.\n$$\n\n因此 $W+2=2\\pi$，即 $W=\\boxed{2\\pi-2}$。\n\n**易错点：** 闭合时补的是从 $B$ 到 $A$ 的线段，其积分为 $2$；若改算从 $A$ 到 $B$ 的线段，则积分为 $-2$，必须相应改变加减关系。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元积分物理应用：质量、质心、形心、转动惯量、引力、功、流量",
          "第二类曲线积分：概念、性质、计算",
          "格林公式"
        ],
        "hasFigure": true
      },
      {
        "id": "m1-1990-20",
        "paperQuestionNumber": 20,
        "score": 2,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "分布函数概念与性质",
        "type": "blank",
        "question": "【1990 考研数学一真题 · 第20题】\n（1）已知随机变量 $X$ 的概率密度函数为 $f(x) = \\frac{1}{2}\\mathrm{e}^{-|x|}, - \\infty <  x <   + \\infty$ ，则随机变量 $X$ 的概率分布函数为 $F(x) =$ ______。",
        "correctAnswer": "$\\boxed{F(x)= \\begin{cases} \\dfrac12\\mathrm e^x,&x<0,\\\\ 1-\\dfrac12\\mathrm e^{-x},&x\\ge0. \\end{cases}}$",
        "explanation": "#### （1）由概率密度求分布函数\n\n**答案：**\n\n$$\n\\boxed{F(x)=\n\\begin{cases}\n\\dfrac12\\mathrm e^x,&x<0,\\\\\n1-\\dfrac12\\mathrm e^{-x},&x\\ge0.\n\\end{cases}}\n$$\n\n**解题思路：** 分布函数是从负无穷到 $x$ 的密度积分。密度中的绝对值在 $0$ 处改变表达式，因此需要按 $x<0$ 与 $x\\ge0$ 分段积分。\n\n**详细解答：** 用 $t$ 作积分变量，将密度写成\n\n$$\nf(t)=\n\\begin{cases}\n\\dfrac12\\mathrm e^t,&t<0,\\\\\n\\dfrac12\\mathrm e^{-t},&t\\ge0.\n\\end{cases}\n$$\n\n当 $x<0$ 时，积分区间全部在负半轴，所以\n\n$$\nF(x)=\\int_{-\\infty}^xf(t)\\,\\mathrm dt\n=\\frac12\\int_{-\\infty}^x\\mathrm e^t\\,\\mathrm dt\n=\\frac12\\mathrm e^x,\n$$\n\n其中使用了 $\\mathrm e^t\\to0$（$t\\to-\\infty$）。\n\n当 $x\\ge0$ 时，在 $0$ 处分割积分区间：\n\n$$\n\\begin{aligned}\nF(x)\n&=\\frac12\\int_{-\\infty}^0\\mathrm e^t\\,\\mathrm dt\n+\\frac12\\int_0^x\\mathrm e^{-t}\\,\\mathrm dt\\\\\n&=\\frac12+\\frac12[-\\mathrm e^{-t}]_0^x\\\\\n&=1-\\frac12\\mathrm e^{-x}.\n\\end{aligned}\n$$\n\n两段在 $x=0$ 处都给出 $1/2$，且两端极限分别为 $0$ 与 $1$，符合分布函数的性质。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "分布函数概念与性质"
        ]
      },
      {
        "id": "m1-1990-21",
        "paperQuestionNumber": 21,
        "score": 2,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "概率加法、减法、乘法公式",
        "type": "blank",
        "question": "【1990 考研数学一真题 · 第21题】\n（2）设随机事件 $A, B$ 及其和事件 $A \\cup B$ 的概率分别为0.4，0.3和0.6，设 $\\overline{B}$ 为事件 $B$ 的对立事件，则 $P(A\\overline{B}) = \\_$",
        "correctAnswer": "$P(A\\overline B)=0.3$",
        "explanation": "#### （2）事件差的概率\n\n**答案：** $P(A\\overline B)=0.3$。\n\n**解题思路：** 已知 $A$、$B$ 和并事件的概率，先用加法公式求交事件概率。再把 $A$ 拆成“发生 $B$”与“不发生 $B$”两个互不相容的部分。\n\n**详细解答：** 概率加法公式为\n\n$$\nP(A\\cup B)=P(A)+P(B)-P(A\\cap B).\n$$\n\n代入题中数据，得到\n\n$$\nP(A\\cap B)=0.4+0.3-0.6=0.1.\n$$\n\n由于 $A=(A\\cap B)\\cup(A\\cap\\overline B)$，两部分互不相容，因此\n\n$$\nP(A\\overline B)=P(A)-P(A\\cap B)=0.4-0.1=\\boxed{0.3}.\n$$\n\n这里 $A\\overline B$ 表示 $A\\cap\\overline B$，即 $A$ 发生而 $B$ 不发生。",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "概率加法、减法、乘法公式"
        ]
      },
      {
        "id": "m1-1990-22",
        "paperQuestionNumber": 22,
        "score": 2,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "数学期望及基本性质",
        "type": "blank",
        "question": "【1990 考研数学一真题 · 第22题】\n(3) 已知离散型随机变量 $X$ 服从参数为 2 的泊松分布, 即 $P\\{X = k\\} = \\frac{2^k}{k!}\\mathrm{e}^{-2}(k = 0,1,2,\\dots)$ , 则随机变量 $Z = 3X - 2$ 的数学期望 $E(Z) = \\_$ .",
        "correctAnswer": "$E(Z)=4$",
        "explanation": "#### （3）泊松变量线性变换的期望\n\n**答案：** $E(Z)=4$。\n\n**解题思路：** $Z=3X-2$ 是 $X$ 的线性变换，直接利用期望的线性性质。泊松分布的期望等于其参数，本题参数为 $2$。\n\n**详细解答：** 由给定的概率质量函数，也可以直接核对\n\n$$\n\\begin{aligned}\nE(X)\n&=\\sum_{k=0}^\\infty k\\frac{2^k}{k!}\\mathrm e^{-2}\\\\\n&=2\\mathrm e^{-2}\\sum_{k=1}^\\infty\\frac{2^{k-1}}{(k-1)!}\\\\\n&=2\\mathrm e^{-2}\\sum_{j=0}^\\infty\\frac{2^j}{j!}\n=2\\mathrm e^{-2}\\mathrm e^2=2.\n\\end{aligned}\n$$\n\n其中第二行使用 $k/k!=1/(k-1)!$，并把从 $k=1$ 开始的求和换为 $j=k-1$。\n\n期望的线性性质给出\n\n$$\nE(Z)=E(3X-2)=3E(X)-2=3\\cdot2-2=\\boxed4.\n$$",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "数学期望及基本性质",
          "常见分布数字特征：0—1、二项、几何、超几何、泊松、均匀、正态、指数"
        ]
      },
      {
        "id": "m1-1990-23",
        "paperQuestionNumber": 23,
        "score": 6,
        "sectionName": "五、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维连续型随机变量：联合密度、边缘密度、条件密度",
        "type": "analysis",
        "question": "【1990 考研数学一真题 · 第23题】\n**原卷 十一、（本题满分6分）**\n\n设二维随机变量 $(X,Y)$ 在区域 $D = \\{(x,y) \\mid 0 < x < 1, |y| < x\\}$ 内服从均匀分布，求关于 $X$ 的边缘概率密度及随机变量 $Z = 2X + 1$ 的方差 $D(Z)$ .\n\n![](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/1990/ae201c81b0550aa09dcb5ed7516c92a49ce98ec220e8ef483d6cd295a3f473b5.jpg)  \n第 11 题示意图",
        "correctAnswer": "$\\begin{cases}\n2x,&0<x<1,\\\\\n0,&\\text{其他}.\n\\end{cases}$；$\\displaystyle D(Z)=\\frac29$",
        "explanation": "#### （1）关于 $X$ 的边缘概率密度\n\n**答案：**\n\n$$\n\\boxed{f_X(x)=\n\\begin{cases}\n2x,&0<x<1,\\\\\n0,&\\text{其他}.\n\\end{cases}}\n$$\n\n**解题思路：** 均匀分布的联合密度等于区域面积的倒数。区域条件 $|y|<x$ 表示固定 $x$ 时，$y$ 从 $-x$ 到 $x$；沿这一纵向区间积分，即可得到 $X$ 的边缘密度。\n\n**详细解答：** 区域为\n\n$$\nD=\\{(x,y):0<x<1,\\ -x<y<x\\}.\n$$\n\n它的面积是\n\n$$\nS=\\int_0^1\\left(\\int_{-x}^x1\\,\\mathrm dy\\right)\\mathrm dx\n=\\int_0^12x\\,\\mathrm dx=1.\n$$\n\n所以联合密度为\n\n$$\nf_{X,Y}(x,y)=\n\\begin{cases}\n1,&(x,y)\\in D,\\\\\n0,&(x,y)\\notin D.\n\\end{cases}\n$$\n\n边缘密度的定义为 $f_X(x)=\\int_{-\\infty}^{+\\infty}f_{X,Y}(x,y)\\,\\mathrm dy$。当 $0<x<1$ 时，只有 $-x<y<x$ 上的密度非零，故\n\n$$\nf_X(x)=\\int_{-x}^x1\\,\\mathrm dy=2x.\n$$\n\n当 $x\\le0$ 或 $x\\ge1$ 时，没有属于 $D$ 的点，故取 $f_X(x)=0$。再检查 $\\int_0^12x\\,\\mathrm dx=1$，结果是合法的概率密度。\n\n#### （2）$Z=2X+1$ 的方差\n\n**答案：** $\\displaystyle D(Z)=\\frac29$。\n\n**解题思路：** 方差满足 $D(aX+b)=a^2D(X)$。因此用上一问得到的 $f_X(x)=2x$ 计算 $E(X)$、$E(X^2)$，再由 $D(X)=E(X^2)-[E(X)]^2$ 求出所需结果。\n\n**详细解答：** 利用 $X$ 的边缘密度，\n\n$$\nE(X)=\\int_0^1x\\cdot2x\\,\\mathrm dx\n=2\\left[\\frac{x^3}3\\right]_0^1=\\frac23,\n$$\n\n$$\nE(X^2)=\\int_0^1x^2\\cdot2x\\,\\mathrm dx\n=2\\left[\\frac{x^4}4\\right]_0^1=\\frac12.\n$$\n\n因此\n\n$$\nD(X)=\\frac12-\\left(\\frac23\\right)^2\n=\\frac12-\\frac49=\\frac1{18}.\n$$\n\n由于 $E(Z)=2E(X)+1$，有 $Z-E(Z)=2[X-E(X)]$，从方差定义可得\n\n$$\nD(Z)=E\\{[Z-E(Z)]^2\\}\n=4E\\{[X-E(X)]^2\\}=4D(X).\n$$\n\n代入 $D(X)=1/18$，得到\n\n$$\n\\boxed{D(Z)=4\\cdot\\frac1{18}=\\frac29}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1990真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二维连续型随机变量：联合密度、边缘密度、条件密度",
          "方差、标准差及基本性质",
          "二维均匀分布"
        ],
        "hasFigure": true
      }
    ]
  },
  {
    "id": "paper-math1-1991",
    "year": 1991,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1991 早年真题",
    "title": "1991 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 22 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1991 年全国考研数学一完整原卷真题，包含填空 7 题、选择 5 题与解答 10 题（满分 100 分 · 22 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1991 年真题及答案解析 https://shuatigo.com/exams/math1/years/1991/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1991-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "参数方程求导",
        "type": "blank",
        "question": "【1991 考研数学一真题 · 第1题】\n（1）设 $\\left\\{ \\begin{array}{l}x = 1 + t^2,\\\\ y = \\cos t, \\end{array} \\right.$ 则 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = \\_$",
        "correctAnswer": "$\\displaystyle\\frac{\\mathrm d^2y}{\\mathrm dx^2}=\\frac{\\sin t-t\\cos t}{4t^3}$",
        "explanation": "#### （1）参数方程的二阶导数\n\n**答案：** 当 $t\\ne0$ 时，$\\displaystyle\\frac{\\mathrm d^2y}{\\mathrm dx^2}=\\frac{\\sin t-t\\cos t}{4t^3}$。\n\n**解题思路：** $x,y$ 都用参数 $t$ 表示。先用两者对 $t$ 的导数之比求 $\\mathrm dy/\\mathrm dx$；再对这个比值求关于 $x$ 的导数。第二次求导仍须除以 $\\mathrm dx/\\mathrm dt$。\n\n**详细解答：** 由 $x=1+t^2$、$y=\\cos t$，得到\n\n$$\n\\frac{\\mathrm dx}{\\mathrm dt}=2t,\\qquad \\frac{\\mathrm dy}{\\mathrm dt}=-\\sin t.\n$$\n\n在 $t\\ne0$ 时，$\\mathrm dx/\\mathrm dt\\ne0$，参数求导公式给出\n\n$$\n\\frac{\\mathrm dy}{\\mathrm dx}=-\\frac{\\sin t}{2t}.\n$$\n\n对右端用商法则求导，再除以 $2t$：\n\n$$\n\\frac{\\mathrm d^2y}{\\mathrm dx^2}\n=\\frac{1}{2t}\\frac{\\mathrm d}{\\mathrm dt}\\left(-\\frac{\\sin t}{2t}\\right)\n=\\frac{1}{2t}\\frac{\\sin t-t\\cos t}{2t^2}\n=\\frac{\\sin t-t\\cos t}{4t^3}.\n$$\n\n**易错点：** 二阶导数不是 $y''(t)/x''(t)$。在 $t=0$ 处，上述参数商式不能直接代入；若讨论端点 $x=1$ 的右侧二阶导数，由\n\n$$\ny=\\cos\\sqrt{x-1}=1-\\frac{x-1}{2}+\\frac{(x-1)^2}{24}+O((x-1)^3)\n$$\n\n可得该右侧二阶导数为 $1/12$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "参数方程求导"
        ]
      },
      {
        "id": "m1-1991-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "全微分概念、计算与存在条件",
        "type": "blank",
        "question": "【1991 考研数学一真题 · 第2题】\n(2) 由方程 $xyz + \\sqrt{x^2 + y^2 + z^2} = \\sqrt{2}$ 所确定的函数 $z = z(x, y)$ 在点 $(1, 0, -1)$ 处的全微分 $\\mathrm{d}z = \\_$",
        "correctAnswer": "$\\displaystyle \\mathrm dz\\big|_{(1,0,-1)}=\\mathrm dx-\\sqrt2\\,\\mathrm dy$",
        "explanation": "#### （2）隐函数的全微分\n\n**答案：** $\\displaystyle \\mathrm dz\\big|_{(1,0,-1)}=\\mathrm dx-\\sqrt2\\,\\mathrm dy$。\n\n**解题思路：** 方程同时含有 $x,y,z$，直接对整个方程求全微分，再把给定点代入，就能把 $\\mathrm dz$ 表为 $\\mathrm dx,\\mathrm dy$ 的线性组合。\n\n**详细解答：** 记\n\n$$\nF(x,y,z)=xyz+\\sqrt{x^2+y^2+z^2}-\\sqrt2.\n$$\n\n点 $(1,0,-1)$ 满足 $F=0$，且\n\n$$\nF_z=xy+\\frac{z}{\\sqrt{x^2+y^2+z^2}},\\qquad F_z(1,0,-1)=-\\frac1{\\sqrt2}\\ne0.\n$$\n\n因此隐函数定理保证该点附近可以将 $z$ 看成 $x,y$ 的可微函数。由 $F=0$ 求全微分：\n\n$$\nyz\\,\\mathrm dx+xz\\,\\mathrm dy+xy\\,\\mathrm dz\n+\\frac{x\\,\\mathrm dx+y\\,\\mathrm dy+z\\,\\mathrm dz}{\\sqrt{x^2+y^2+z^2}}=0.\n$$\n\n代入 $x=1,y=0,z=-1$，得到\n\n$$\n-\\mathrm dy+\\frac{\\mathrm dx-\\mathrm dz}{\\sqrt2}=0,\n$$\n\n移项即得 $\\mathrm dz=\\mathrm dx-\\sqrt2\\,\\mathrm dy$。也即该点处 $z_x=1,z_y=-\\sqrt2$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "全微分概念、计算与存在条件",
          "隐函数存在定理与多元隐函数偏导"
        ]
      },
      {
        "id": "m1-1991-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "平面方程及其求法",
        "type": "blank",
        "question": "【1991 考研数学一真题 · 第3题】\n(3) 已知两条直线方程为 $L_{1}: \\frac{x - 1}{1} = \\frac{y - 2}{0} = \\frac{z - 3}{-1}, L_{2}: \\frac{x + 2}{2} = \\frac{y - 1}{1} = \\frac{z}{1}$ ，则过 $L_{1}$ 且平行于 $L_{2}$ 的平面方程是 ______。",
        "correctAnswer": "$x-3y+z+2=0$",
        "explanation": "#### （3）平面的方程\n\n**答案：** $x-3y+z+2=0$。\n\n**解题思路：** 所求平面含有 $L_1$ 的方向向量，又平行于 $L_2$ 的方向向量，因此这两个向量都在平面内。用它们的叉积求法向量，再用 $L_1$ 上的点写点法式。\n\n**详细解答：** $L_1$ 可写为\n\n$$\n(x,y,z)=(1,2,3)+s(1,0,-1),\n$$\n\n其中 $s$ 是实参数；其对称式中分母为 $0$ 的一项表示 $y=2$。$L_2$ 的方向向量为 $(2,1,1)$。两方向向量不平行，其叉积为\n\n$$\n\\boldsymbol n=(1,0,-1)\\times(2,1,1)=(1,-3,1).\n$$\n\n取平面上的点 $(1,2,3)$，点法式为\n\n$$\n(x-1)-3(y-2)+(z-3)=0,\n$$\n\n展开得到 $x-3y+z+2=0$。将 $L_1$ 的参数式代入，左边恒为 $0$；$\\boldsymbol n\\cdot(2,1,1)=2-3+1=0$，也验证了平面平行于 $L_2$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "平面方程及其求法",
          "数量积、向量积、混合积"
        ]
      },
      {
        "id": "m1-1991-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "等价无穷小求极限",
        "type": "blank",
        "question": "【1991 考研数学一真题 · 第4题】\n(4) 已知当 $x \\to 0$ 时, $(1 + ax^2)^{\\frac{1}{3}} - 1$ 与 $\\cos x - 1$ 是等价无穷小, 则常数 $a = \\_$ .",
        "correctAnswer": "$a=-\\dfrac32$",
        "explanation": "#### （4）等价无穷小\n\n**答案：** $a=-\\dfrac32$。\n\n**解题思路：** 两个表达式都趋于 $0$，其首项均为 $x^2$ 阶。等价无穷小要求比值趋于 $1$，所以比较 $x^2$ 的系数即可。\n\n**详细解答：** 在 $x=0$ 附近，二项式展开和余弦展开给出\n\n$$\n(1+ax^2)^{1/3}-1=\\frac a3x^2+O(x^4),\\qquad\n\\cos x-1=-\\frac12x^2+O(x^4).\n$$\n\n因此\n\n$$\n\\lim_{x\\to0}\\frac{(1+ax^2)^{1/3}-1}{\\cos x-1}=-\\frac{2a}{3}.\n$$\n\n题设要求此极限等于 $1$，故 $-2a/3=1$，解得 $a=-3/2$。该值下，两式的首项均为 $-x^2/2$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "等价无穷小求极限",
          "常用麦克劳林展开式"
        ]
      },
      {
        "id": "m1-1991-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "分块矩阵及其运算",
        "type": "blank",
        "question": "【1991 考研数学一真题 · 第5题】\n（5）设4阶矩阵 $\\mathbf{A} = \\begin{bmatrix} 5 & 2 & 0 & 0\\\\ 2 & 1 & 0 & 0\\\\ 0 & 0 & 1 & -2\\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$ ，则 $\\mathbf{A}$ 的逆矩阵 $A^{-1} =$ ______。",
        "correctAnswer": "$A^{-1}=\\begin{pmatrix} 1&-2&0&0\\\\ -2&5&0&0\\\\ 0&0&\\frac13&\\frac23\\\\ 0&0&-\\frac13&\\frac13 \\end{pmatrix}.$",
        "explanation": "#### （5）分块矩阵的逆\n\n**答案：**\n\n$$\nA^{-1}=\\begin{pmatrix}\n1&-2&0&0\\\\\n-2&5&0&0\\\\\n0&0&\\frac13&\\frac23\\\\\n0&0&-\\frac13&\\frac13\n\\end{pmatrix}.\n$$\n\n**解题思路：** $A$ 的两个非零部分都是 $2\\times2$ 方阵，另外两个分块为零，所以可以分别求这两个方阵的逆，再放回对应位置。\n\n**详细解答：** 令\n\n$$\nB=\\begin{pmatrix}5&2\\\\2&1\\end{pmatrix},\\qquad\nC=\\begin{pmatrix}1&-2\\\\1&1\\end{pmatrix},\\qquad\nA=\\begin{pmatrix}B&0\\\\0&C\\end{pmatrix}.\n$$\n\n二阶矩阵的逆公式为\n\n$$\n\\begin{pmatrix}p&q\\\\r&s\\end{pmatrix}^{-1}\n=\\frac1{ps-qr}\\begin{pmatrix}s&-q\\\\-r&p\\end{pmatrix},\\qquad ps-qr\\ne0.\n$$\n\n这里 $|B|=5-4=1$、$|C|=1+2=3$，均非零。代入得到\n\n$$\nB^{-1}=\\begin{pmatrix}1&-2\\\\-2&5\\end{pmatrix},\\qquad\nC^{-1}=\\frac13\\begin{pmatrix}1&2\\\\-1&1\\end{pmatrix}.\n$$\n\n由分块乘法，$\\operatorname{diag}(B,C)\\operatorname{diag}(B^{-1},C^{-1})=E_4$，故 $A^{-1}=\\operatorname{diag}(B^{-1},C^{-1})$，即答案所列矩阵。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "分块矩阵及其运算",
          "伴随矩阵与用伴随矩阵求逆"
        ]
      },
      {
        "id": "m1-1991-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "渐近线（水平、铅直、斜）",
        "type": "choice",
        "question": "【1991 考研数学一真题 · 第6题】\n(1) 曲线 $y = \\frac{1 + \\mathrm{e}^{-x^2}}{1 - \\mathrm{e}^{-x^2}}$",
        "correctAnswer": "D",
        "explanation": "#### （1）渐近线\n\n**答案：** D；曲线既有水平渐近线 $y=1$，又有铅直渐近线 $x=0$。\n\n**解题思路：** 水平渐近线看 $x\\to\\pm\\infty$ 时的函数极限；铅直渐近线看分母为零附近函数是否趋于无穷。\n\n**详细解答：** 当 $x\\to\\pm\\infty$ 时，$\\mathrm e^{-x^2}\\to0$，所以\n\n$$\n\\lim_{x\\to\\pm\\infty}\\frac{1+\\mathrm e^{-x^2}}{1-\\mathrm e^{-x^2}}=1.\n$$\n\n故 $y=1$ 是水平渐近线。分母 $1-\\mathrm e^{-x^2}$ 仅在 $x=0$ 为零，且当 $x\\to0$ 时，\n\n$$\n1-\\mathrm e^{-x^2}\\sim x^2>0,\\qquad 1+\\mathrm e^{-x^2}\\to2,\n$$\n\n从而函数值趋于 $+\\infty$，故 $x=0$ 是铅直渐近线。两类渐近线同时存在，选 D。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 没有渐近线",
          "B. 仅有水平渐近线",
          "C. 仅有铅直渐近线",
          "D. 既有水平渐近线又有铅直渐近线"
        ],
        "keyPoints": [
          "渐近线（水平、铅直、斜）",
          "等价无穷小求极限"
        ]
      },
      {
        "id": "m1-1991-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一阶线性微分方程",
        "type": "choice",
        "question": "【1991 考研数学一真题 · 第7题】\n（2）若连续函数 $f(x)$ 满足关系式 $f(x) = \\int_{0}^{2x} f\\left(\\frac{t}{2}\\right) \\mathrm{d}t + \\ln 2$ ，则 $f(x)$ 等于（ ）.",
        "correctAnswer": "B",
        "explanation": "#### （2）积分方程\n\n**答案：** B；$f(x)=\\mathrm e^{2x}\\ln2$。\n\n**解题思路：** 连续的被积函数保证变上限积分可导。把积分方程求导，就转化为一阶微分方程；再用 $x=0$ 时的函数值确定常数。\n\n**详细解答：** 先令 $x=0$，得到 $f(0)=\\ln2$。因为 $f$ 连续，积分上限为 $2x$，链式法则给出\n\n$$\n\\frac{\\mathrm d}{\\mathrm dx}\\int_0^{2x}f(t/2)\\,\\mathrm dt\n=f((2x)/2)\\cdot2=2f(x).\n$$\n\n方程右端可导，也就说明 $f$ 可导，并满足 $f'=2f$。为避免分离变量时除以可能为零的 $f$，可写\n\n$$\n\\frac{\\mathrm d}{\\mathrm dx}\\big(\\mathrm e^{-2x}f(x)\\big)\n=\\mathrm e^{-2x}(f'-2f)=0.\n$$\n\n因此 $f(x)=C\\mathrm e^{2x}$。由初值 $C=f(0)=\\ln2$，得到答案。代回时，$\\int_0^{2x}\\mathrm e^t\\ln2\\,\\mathrm dt=(\\mathrm e^{2x}-1)\\ln2$，加上 $\\ln2$ 正好等于 $f(x)$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\mathrm{e}^x\\ln 2$",
          "B. $\\mathrm{e}^{2x}\\ln 2$",
          "C. $\\mathrm e^x+\\ln2$",
          "D. $\\mathrm e^{2x}+\\ln2$"
        ],
        "keyPoints": [
          "一阶线性微分方程",
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1991-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "级数基本性质与收敛必要条件",
        "type": "choice",
        "question": "【1991 考研数学一真题 · 第8题】\n（3）已知级数 $\\sum_{n = 1}^{\\infty}(-1)^{n - 1}a_n = 2,\\sum_{n = 1}^{\\infty}a_{2n - 1} = 5$ ，则级数 $\\sum_{n = 1}^{\\infty}a_{n}$ 等于（ ）.",
        "correctAnswer": "C",
        "explanation": "#### （3）级数的和\n\n**答案：** C；$\\displaystyle\\sum_{n=1}^{\\infty}a_n=8$。\n\n**解题思路：** 先在有限项部分和中比较奇数项、偶数项与交错项，再取极限。还需检查原级数的奇数长度部分和，才能完整证明收敛。\n\n**详细解答：** 定义\n\n$$\nO_n=\\sum_{k=1}^n a_{2k-1},\\qquad E_n=\\sum_{k=1}^n a_{2k},\\qquad\nT_m=\\sum_{k=1}^m(-1)^{k-1}a_k.\n$$\n\n题设给出 $O_n\\to5$、$T_m\\to2$。对有限项恒有 $T_{2n}=O_n-E_n$，故\n\n$$\nE_n=O_n-T_{2n}\\to5-2=3.\n$$\n\n原级数的部分和记为 $S_m=\\sum_{k=1}^m a_k$，则\n\n$$\nS_{2n}=O_n+E_n\\to8.\n$$\n\n交错级数收敛，其通项必须趋于零，所以 $(-1)^{m-1}a_m\\to0$，进而 $a_m\\to0$。于是\n\n$$\nS_{2n+1}=S_{2n}+a_{2n+1}\\to8+0=8.\n$$\n\n奇、偶两类部分和均趋于 $8$，因此整个 $S_m$ 趋于 $8$，选 C。\n\n**易错点：** 只有偶数长度部分和收敛，并不能单独保证整个级数收敛。本题通过 $a_m\\to0$ 补齐了这一步，也无需假设绝对收敛。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 3",
          "B. 7",
          "C. 8",
          "D. 9"
        ],
        "keyPoints": [
          "级数基本性质与收敛必要条件"
        ]
      },
      {
        "id": "m1-1991-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二重积分概念与性质",
        "type": "choice",
        "question": "【1991 考研数学一真题 · 第9题】\n（4）设 $D$ 是平面 $xOy$ 上以 $(1,1),(-1,1),(-1, - 1)$ 为顶点的三角形区域， $D_{1}$ 是 $D$ 在第一象限的部分，则 $\\iint_D(xy+\\cos x\\sin y)\\,\\mathrm dx\\,\\mathrm dy$等于( ).\n\n![](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/1991/634fe177cf1f729f9d114f24f3d04fb677271ea74378b103b6b4de2f4ca2cac9.jpg)  \n二（4）题图",
        "correctAnswer": "A",
        "explanation": "#### （4）二重积分的对称性\n\n**答案：** A；积分等于 $\\displaystyle2\\iint_{D_1}\\cos x\\sin y\\,\\mathrm dx\\,\\mathrm dy$。\n\n**解题思路：** 整个三角形 $D$ 并不关于坐标轴对称，应先把它分为两个有对称性的三角形，再分别利用奇偶性。\n\n**详细解答：** 三角形的斜边为 $y=x$，因此\n\n$$\nD=\\{(x,y):-1\\le x\\le1,\\ x\\le y\\le1\\}.\n$$\n\n把它分为\n\n$$\nD_2=\\{(x,y):-1\\le x\\le0,\\ x\\le y\\le-x\\},\n$$\n\n$$\nD_3=\\{(x,y):0\\le y\\le1,\\ -y\\le x\\le y\\}.\n$$\n\n两者覆盖 $D$，仅在边界上重叠，边界不影响二重积分。$D_2$ 关于 $x$ 轴对称，而 $xy$、$\\cos x\\sin y$ 都是关于 $y$ 的奇函数，故\n\n$$\n\\iint_{D_2}(xy+\\cos x\\sin y)\\,\\mathrm dx\\,\\mathrm dy=0.\n$$\n\n$D_3$ 关于 $y$ 轴对称，$xy$ 关于 $x$ 为奇函数，故其积分为零；$\\cos x\\sin y$ 关于 $x$ 为偶函数，故在 $D_3$ 上的积分等于在其右半部分上的积分的两倍。这个右半部分恰好是\n\n$$\nD_1=\\{(x,y):0\\le y\\le1,\\ 0\\le x\\le y\\}.\n$$\n\n所以\n\n$$\n\\iint_D(xy+\\cos x\\sin y)\\,\\mathrm dx\\,\\mathrm dy\n=2\\iint_{D_1}\\cos x\\sin y\\,\\mathrm dx\\,\\mathrm dy,\n$$\n\n选 A。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $2\\iint_{D_1}\\cos x\\sin y\\mathrm{d}x\\mathrm{d}y$",
          "B. $2\\iint_{D_1}xy\\mathrm{d}x\\mathrm{d}y$",
          "C. $4\\iint \\limits_{D_1}(xy + \\cos x\\sin y)\\mathrm{d}x\\mathrm{d}y$",
          "D. 0"
        ],
        "keyPoints": [
          "二重积分概念与性质"
        ],
        "hasFigure": true
      },
      {
        "id": "m1-1991-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "逆矩阵：概念、性质、可逆条件",
        "type": "choice",
        "question": "【1991 考研数学一真题 · 第10题】\n（5）设 $n$ 阶矩阵 $\\mathbf{A},\\mathbf{B},\\mathbf{C}$ 满足关系式 $\\mathbf{ABC} = \\mathbf{E}$ ，其中 $\\boldsymbol{E}$ 为 $n$ 阶单位矩阵，则必有（ ）.",
        "correctAnswer": "D",
        "explanation": "#### （5）矩阵乘积\n\n**答案：** D；必有 $BCA=E$。\n\n**解题思路：** 方阵的乘积等于单位矩阵，说明各因子的行列式均非零。利用可逆性可以把首因子移到末尾；不能任意交换矩阵顺序。\n\n**详细解答：** 由 $ABC=E$ 取行列式，得到 $|A||B||C|=1$。因此 $A,B,C$ 均可逆。原式左乘 $A^{-1}$：\n\n$$\nBC=A^{-1}.\n$$\n\n再右乘 $A$，得到 $BCA=A^{-1}A=E$，选 D。\n\n其他三种次序并非必然成立。例如取\n\n$$\nA=\\begin{pmatrix}2&0\\\\0&1\\end{pmatrix},\\quad\nB=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix},\\quad\nC=\\begin{pmatrix}\\frac12&-1\\\\0&1\\end{pmatrix}.\n$$\n\n此时 $AB=\\begin{pmatrix}2&2\\\\0&1\\end{pmatrix}$，直接相乘可得 $ABC=E_2$，但\n\n$$\nACB=BAC=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix},\\qquad\nCBA=\\begin{pmatrix}1&-\\frac12\\\\0&1\\end{pmatrix},\n$$\n\n均不是单位矩阵。这说明 A、B、C 三个选项不能由题设保证。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\mathbf{ACB} = \\mathbf{E}$",
          "B. $\\mathbf{CBA} = \\mathbf{E}$",
          "C. $\\mathbf{BAC} = \\mathbf{E}$",
          "D. $\\mathbf{B}\\mathbf{C}\\mathbf{A} = \\mathbf{E}$"
        ],
        "keyPoints": [
          "逆矩阵：概念、性质、可逆条件",
          "矩阵乘法及运算规律"
        ]
      },
      {
        "id": "m1-1991-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "等价无穷小求极限",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第11题】\n（1）求 $\\lim_{x\\to 0^{+}}(\\cos {\\sqrt{x}})^{\\frac{\\pi}{x}}.$",
        "correctAnswer": "$\\mathrm e^{-\\pi/2}$",
        "explanation": "#### （1）幂指函数的极限\n\n**答案：** $\\mathrm e^{-\\pi/2}$。\n\n**解题思路：** 底数趋于 $1$、指数趋于 $+\\infty$，属于 $1^{\\infty}$ 型。取对数后，只需找到 $\\ln\\cos\\sqrt x$ 关于 $x$ 的一阶项。\n\n**详细解答：** 当 $x>0$ 且足够小时，$\\cos\\sqrt x>0$，可令\n\n$$\nv(x)=(\\cos\\sqrt x)^{\\pi/x},\\qquad \\ln v(x)=\\frac\\pi x\\ln\\cos\\sqrt x.\n$$\n\n利用 $\\cos t=1-t^2/2+O(t^4)$，代入 $t=\\sqrt x$ 得\n\n$$\n\\cos\\sqrt x=1-\\frac x2+O(x^2).\n$$\n\n再用 $\\ln(1+h)=h+O(h^2)$，得到\n\n$$\n\\ln\\cos\\sqrt x=-\\frac x2+O(x^2),\\qquad\n\\ln v(x)=-\\frac\\pi2+O(x)\\to-\\frac\\pi2.\n$$\n\n指数函数连续，故 $v(x)=\\mathrm e^{\\ln v(x)}\\to\\mathrm e^{-\\pi/2}$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "等价无穷小求极限",
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）"
        ]
      },
      {
        "id": "m1-1991-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "方向导数与梯度",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第12题】\n(2) 设 $n$ 是曲面 $2x^{2} + 3y^{2} + z^{2} = 6$ 在点 $P(1,1,1)$ 处的指向外侧的法向量，求函数 $u = \\frac{\\sqrt{6x^2 + 8y^2}}{z}$ 在点 $P$ 处沿方向 $n$ 的方向导数.",
        "correctAnswer": "$\\frac{11}{7}$",
        "explanation": "#### （2）方向导数\n\n**答案：** $\\displaystyle\\frac{\\partial u}{\\partial n}(P)=\\frac{11}{7}$。\n\n**解题思路：** 曲面由等值方程给出，其梯度提供法线方向。把外法向量化成单位向量，再与 $u$ 的梯度作内积。\n\n**详细解答：** 记 $F(x,y,z)=2x^2+3y^2+z^2$，曲面为 $F=6$。在 $P=(1,1,1)$，\n\n$$\n\\nabla F(P)=(4,6,2)=2(2,3,1).\n$$\n\n椭球内部满足 $F<6$，梯度指向 $F$ 增大的方向，因而这是外法向。相应单位向量为\n\n$$\n\\boldsymbol n_0=\\frac{(2,3,1)}{\\sqrt{2^2+3^2+1^2}}=\\frac{(2,3,1)}{\\sqrt{14}}.\n$$\n\n对 $u=\\sqrt{6x^2+8y^2}/z$ 分别求偏导：\n\n$$\nu_x=\\frac{6x}{z\\sqrt{6x^2+8y^2}},\\quad\nu_y=\\frac{8y}{z\\sqrt{6x^2+8y^2}},\\quad\nu_z=-\\frac{\\sqrt{6x^2+8y^2}}{z^2}.\n$$\n\n在 $P$ 附近 $z\\ne0$ 且根号内为正，$u$ 可微，故方向导数可用梯度内积公式。代入 $P$ 得\n\n$$\n\\nabla u(P)=\\left(\\frac6{\\sqrt{14}},\\frac8{\\sqrt{14}},-\\sqrt{14}\\right),\n$$\n\n$$\n\\frac{\\partial u}{\\partial n}(P)=\\nabla u(P)\\cdot\\boldsymbol n_0\n=\\frac{12+24}{14}-1=\\frac{11}{7}.\n$$\n\n**易错点：** 若直接与 $(4,6,2)$ 作内积，得到的数值会多乘一个向量长度；方向导数使用单位方向向量。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "方向导数与梯度",
          "曲面切平面与法线"
        ]
      },
      {
        "id": "m1-1991-13",
        "paperQuestionNumber": 13,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "三重积分计算：直角坐标、柱面坐标、球面坐标",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第13题】\n(3) 求 $\\iiint_{\\Omega} (x^2 + y^2 + z) \\, \\mathrm{d}v$ ，其中 $\\Omega$ 是由曲线 $\\left\\{ \\begin{array}{l} y^2 = 2z, \\\\ x = 0 \\end{array} \\right.$ 绕 $z$ 轴旋转一周而成的曲面与平面 $z = 4$ 所围成的立体.",
        "correctAnswer": "$\\displaystyle\\frac{256\\pi}{3}$",
        "explanation": "#### （3）三重积分\n\n**答案：** $\\displaystyle\\frac{256\\pi}{3}$。\n\n**解题思路：** 旋转曲面和被积函数都含有 $x^2+y^2$，适合柱坐标。先由旋转关系确定抛物面，再写出平面以下、抛物面以上的积分区域。\n\n**详细解答：** 母线 $x=0,y^2=2z$ 绕 $z$ 轴旋转后，径向距离 $r=\\sqrt{x^2+y^2}$ 满足 $r^2=2z$。所围立体为\n\n$$\n\\Omega=\\{(x,y,z):0\\le z\\le4,\\ x^2+y^2\\le2z\\}.\n$$\n\n采用柱坐标 $x=r\\cos\\theta,y=r\\sin\\theta$，体积元为 $\\mathrm dv=r\\,\\mathrm dr\\,\\mathrm d\\theta\\,\\mathrm dz$，范围是\n\n$$\n0\\le z\\le4,\\quad 0\\le\\theta\\le2\\pi,\\quad 0\\le r\\le\\sqrt{2z}.\n$$\n\n于是\n\n$$\nI=\\int_0^4\\int_0^{2\\pi}\\int_0^{\\sqrt{2z}}(r^2+z)r\\,\\mathrm dr\\,\\mathrm d\\theta\\,\\mathrm dz.\n$$\n\n先对 $r$ 积分：\n\n$$\n\\int_0^{\\sqrt{2z}}(r^3+zr)\\,\\mathrm dr\n=\\left[\\frac{r^4}{4}+\\frac{zr^2}{2}\\right]_0^{\\sqrt{2z}}\n=z^2+z^2=2z^2.\n$$\n\n再依次积分，得到\n\n$$\nI=2\\pi\\int_0^4 2z^2\\,\\mathrm dz\n=4\\pi\\left[\\frac{z^3}{3}\\right]_0^4=\\frac{256\\pi}{3}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "三重积分计算：直角坐标、柱面坐标、球面坐标",
          "球面、二次曲面、柱面、旋转曲面"
        ]
      },
      {
        "id": "m1-1991-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "函数最值及其应用",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第14题】\n**原卷 四、（本题满分6分）**\n\n在过点 $O(0,0)$ 和点 $A(\\pi,0)$ 的曲线族 $y = a\\sin x (a > 0)$ 中，求一条曲线 $L$ ，使沿该曲线从 $O$ 到 $A$ 的曲线积分 $\\int_{L} (1 + y^{3}) \\mathrm{d}x + (2x + y) \\mathrm{d}y$ 的值最小.",
        "correctAnswer": "所求曲线为 $y=\\sin x$，$0\\le x\\le\\pi$；最小积分值为 $\\pi-8/3$",
        "explanation": "**答案：** 所求曲线为 $y=\\sin x$，$0\\le x\\le\\pi$；最小积分值为 $\\pi-8/3$。\n\n**解题思路：** 曲线族只含一个参数 $a>0$。沿曲线代入 $y=a\\sin x$、$\\mathrm dy=a\\cos x\\,\\mathrm dx$，把曲线积分化为关于 $a$ 的普通函数，再证明它在 $a=1$ 取得全局最小值。\n\n**详细解答：** 从 $O$ 到 $A$ 对应 $x$ 从 $0$ 增至 $\\pi$。积分为\n\n$$\nI(a)=\\int_0^\\pi\\left[1+a^3\\sin^3x+(2x+a\\sin x)a\\cos x\\right]\\,\\mathrm dx.\n$$\n\n分别计算出现的积分。由 $\\sin^3x=\\sin x(1-\\cos^2x)$，令 $t=\\cos x$，有\n\n$$\n\\int_0^\\pi\\sin^3x\\,\\mathrm dx=\\int_{-1}^1(1-t^2)\\,\\mathrm dt=\\frac43.\n$$\n\n分部积分给出\n\n$$\n\\int_0^\\pi x\\cos x\\,\\mathrm dx=[x\\sin x]_0^\\pi-\\int_0^\\pi\\sin x\\,\\mathrm dx=-2,\n$$\n\n而\n\n$$\n\\int_0^\\pi\\sin x\\cos x\\,\\mathrm dx=\\left[\\frac12\\sin^2x\\right]_0^\\pi=0.\n$$\n\n故\n\n$$\nI(a)=\\pi+\\frac43a^3-4a,\\qquad I'(a)=4(a^2-1).\n$$\n\n在允许的范围 $a>0$ 内，$0<a<1$ 时 $I'(a)<0$，$a>1$ 时 $I'(a)>0$，所以 $I$ 先严格递减、再严格递增，在 $a=1$ 取得全局最小值 $I(1)=\\pi-8/3$。\n\n也可用格林公式求积分：把 $L$ 后接 $x$ 轴上的 $A\\to O$ 线段，得到顺时针闭曲线，设其围成区域为 $D_a$。对 $P=1+y^3,Q=2x+y$，有 $Q_x-P_y=2-3y^2$，故\n\n$$\nI(a)-\\pi=-\\iint_{D_a}(2-3y^2)\\,\\mathrm dx\\,\\mathrm dy\n=\\int_0^\\pi\\int_0^{a\\sin x}(3y^2-2)\\,\\mathrm dy\\,\\mathrm dx\n=\\frac43a^3-4a.\n$$\n\n**易错点：** $I''(1)>0$ 只直接说明局部极小；上述导数符号证明了在全部 $a>0$ 中最小。用格林公式时还需注意闭曲线的顺时针方向带来负号。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "函数最值及其应用",
          "第二类曲线积分：概念、性质、计算",
          "格林公式"
        ]
      },
      {
        "id": "m1-1991-15",
        "paperQuestionNumber": 15,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "傅里叶级数展开：周期区间、正弦级数、余弦级数",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第15题】\n**原卷 五、（本题满分8分）**\n\n将函数 $f(x) = 2 + |x| (-1 \\leqslant x \\leqslant 1)$ 展开成以2为周期的傅里叶级数，并由此求级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$ 的和.",
        "correctAnswer": "记 $F$ 为 $2+|x|$ 在 $[-1,1]$ 上的周期为 $2$ 的延拓，则；$F(x)=\\frac52-\\frac4{\\pi^2}\\sum_{k=0}^{\\infty}\\frac{\\cos((2k+1)\\pi x)}{(2k+1)^2}.$；$\\displaystyle\\sum_{n=1}^{\\infty}\\frac1{n^2}=\\frac{\\pi^2}{6}$",
        "explanation": "#### （1）展开傅里叶级数\n\n**答案：** 记 $F$ 为 $2+|x|$ 在 $[-1,1]$ 上的周期为 $2$ 的延拓，则\n\n$$\nF(x)=\\frac52-\\frac4{\\pi^2}\\sum_{k=0}^{\\infty}\\frac{\\cos((2k+1)\\pi x)}{(2k+1)^2}.\n$$\n\n**解题思路：** 半周期为 $1$，所以傅里叶展开使用 $\\cos(n\\pi x)$、$\\sin(n\\pi x)$。原函数为偶函数，正弦系数全部为零，只需计算余弦系数。\n\n**详细解答：** 周期为 $2$ 的傅里叶级数形式为\n\n$$\n\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\big[a_n\\cos(n\\pi x)+b_n\\sin(n\\pi x)\\big],\n$$\n\n其中\n\n$$\na_n=\\int_{-1}^1f(x)\\cos(n\\pi x)\\,\\mathrm dx,\\qquad\nb_n=\\int_{-1}^1f(x)\\sin(n\\pi x)\\,\\mathrm dx.\n$$\n\n$f$ 为偶函数而正弦为奇函数，故 $b_n=0$。常数项为\n\n$$\na_0=2\\int_0^1(2+x)\\,\\mathrm dx=2\\left(2+\\frac12\\right)=5.\n$$\n\n当 $n\\ge1$ 时，由余弦的偶性，\n\n$$\na_n=2\\int_0^1(2+x)\\cos(n\\pi x)\\,\\mathrm dx.\n$$\n\n常数 $2$ 的部分因 $\\sin(n\\pi)=\\sin0=0$ 而积分为零。对 $x\\cos(n\\pi x)$ 分部积分：\n\n$$\n\\int_0^1x\\cos(n\\pi x)\\,\\mathrm dx\n=\\left[\\frac{x\\sin(n\\pi x)}{n\\pi}+\\frac{\\cos(n\\pi x)}{n^2\\pi^2}\\right]_0^1\n=\\frac{(-1)^n-1}{n^2\\pi^2}.\n$$\n\n因此\n\n$$\na_n=\\frac{2[(-1)^n-1]}{n^2\\pi^2}\n=\\begin{cases}0,&n\\text{ 为偶数},\\\\-\\dfrac4{n^2\\pi^2},&n\\text{ 为奇数}.\n\\end{cases}\n$$\n\n代回便得到答案中的奇数项级数。周期延拓 $F$ 连续且分段光滑；尤其在周期接点左右极限都为 $3$。由傅里叶级数收敛定理，级数在每一点都收敛到 $F(x)$，在 $[-1,1]$ 上等于 $2+|x|$。\n\n#### （2）求倒数平方级数的和\n\n**答案：** $\\displaystyle\\sum_{n=1}^{\\infty}\\frac1{n^2}=\\frac{\\pi^2}{6}$。\n\n**解题思路：** 在傅里叶展开中令 $x=0$，所有余弦都变成 $1$，可以先求奇数项的倒数平方和；偶数项的和为整个级数和的四分之一。\n\n**详细解答：** $F(0)=2$，在上一问的级数中代入 $x=0$，得到\n\n$$\n2=\\frac52-\\frac4{\\pi^2}\\sum_{k=0}^{\\infty}\\frac1{(2k+1)^2},\n$$\n\n故\n\n$$\n\\sum_{k=0}^{\\infty}\\frac1{(2k+1)^2}=\\frac{\\pi^2}{8}.\n$$\n\n设 $S=\\sum_{n=1}^{\\infty}1/n^2$。此正项级数由 $p$ 级数判别法收敛，可以分为奇数项与偶数项：\n\n$$\nS=\\frac{\\pi^2}{8}+\\sum_{k=1}^{\\infty}\\frac1{(2k)^2}\n=\\frac{\\pi^2}{8}+\\frac14S.\n$$\n\n所以 $3S/4=\\pi^2/8$，解得 $S=\\pi^2/6$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "傅里叶级数展开：周期区间、正弦级数、余弦级数",
          "常数项级数收敛、发散与和"
        ]
      },
      {
        "id": "m1-1991-16",
        "paperQuestionNumber": 16,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第16题】\n**原卷 六、（本题满分7分）**\n\n设函数 $f(x)$ 在 $[0,1]$ 上连续，在(0，1）内可导，且 $3\\int_{\\frac{2}{3}}^{1}f(x)\\mathrm{d}x = f(0)$ ，证明：在（0，1）内存在一点 $c$ ，使得 $f^{\\prime}(c) = 0$",
        "correctAnswer": "证明见步骤",
        "explanation": "**答案：** 存在 $c\\in(0,1)$，使得 $f'(c)=0$。\n\n**解题思路：** $3\\int_{2/3}^1f(x)\\,\\mathrm dx$ 正是 $f$ 在长度为 $1/3$ 的区间上的平均值。积分中值定理把平均值写成一个函数值，再用罗尔定理得到导数为零的点。\n\n**详细解答：** $f$ 在 $[2/3,1]$ 上连续，积分中值定理保证存在 $x_0\\in[2/3,1]$，使\n\n$$\n\\int_{2/3}^1f(x)\\,\\mathrm dx=\\left(1-\\frac23\\right)f(x_0)=\\frac13f(x_0).\n$$\n\n结合题设，得到 $f(x_0)=f(0)$。因为 $x_0\\ge2/3>0$，区间 $[0,x_0]$ 非退化；$f$ 在该闭区间连续，在 $(0,x_0)$ 可导，且两端点函数值相等。满足罗尔定理的全部条件，故存在\n\n$$\nc\\in(0,x_0)\\subset(0,1),\\qquad f'(c)=0.\n$$\n\n即使积分中值点恰好为 $x_0=1$，罗尔定理得到的 $c$ 仍位于开区间 $(0,1)$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "定积分中值定理"
        ]
      },
      {
        "id": "m1-1991-17",
        "paperQuestionNumber": 17,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量线性表示",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第17题】\n**原卷 七、（本题满分8分）**\n\n设 $\\alpha_{1} = (1,0,2,3),\\alpha_{2} = (1,1,3,5),\\alpha_{3} = (1, - 1,a + 2,1),\\alpha_{4} = (1,2,4,a + 8)$ 及 $\\boldsymbol {\\beta} = (1,1,b + 3,5)$\n\n(1) $a, b$ 为何值时， $\\boldsymbol{\\beta}$ 不可由 $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}, \\alpha_{4}$ 线性表示？  \n\n(2) $a, b$ 为何值时， $\\boldsymbol{\\beta}$ 可由 $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}, \\alpha_{4}$ 唯一线性表示？并写出该表达式.",
        "correctAnswer": "$a=-1$ 且 $b\\ne0$；$a\\ne-1$，$b$ 可为任意实数；$\\beta=-\\frac{2b}{a+1}\\alpha_1+\\frac{a+b+1}{a+1}\\alpha_2+\\frac{b}{a+1}\\alpha_3+0\\alpha_4.$",
        "explanation": "#### （1）不能线性表示的条件\n\n**答案：** $a=-1$ 且 $b\\ne0$。\n\n**解题思路：** 线性表示等价于求四个表示系数，使四个分量同时相等。写成线性方程组并消元，观察何时出现“零等于非零”的矛盾方程。\n\n**详细解答：** 设表示系数为 $c_1,c_2,c_3,c_4$，即\n\n$$\nc_1\\alpha_1+c_2\\alpha_2+c_3\\alpha_3+c_4\\alpha_4=\\beta.\n$$\n\n把题设向量的各分量依次比较，得到增广矩阵\n\n$$\n\\left(\\begin{array}{cccc|c}\n1&1&1&1&1\\\\\n0&1&-1&2&1\\\\\n2&3&a+2&4&b+3\\\\\n3&5&1&a+8&5\n\\end{array}\\right).\n$$\n\n先作 $R_3\\leftarrow R_3-2R_1$、$R_4\\leftarrow R_4-3R_1$，再作 $R_3\\leftarrow R_3-R_2$、$R_4\\leftarrow R_4-2R_2$，得到\n\n$$\n\\left(\\begin{array}{cccc|c}\n1&1&1&1&1\\\\\n0&1&-1&2&1\\\\\n0&0&a+1&0&b\\\\\n0&0&0&a+1&0\n\\end{array}\\right).\n$$\n\n对应的最后两个方程为\n\n$$\n(a+1)c_3=b,\\qquad (a+1)c_4=0.\n$$\n\n当 $a=-1,b\\ne0$ 时，第一个方程变成 $0=b$，无解，因而不可线性表示。当 $a\\ne-1$ 时，四个主元均非零，有唯一解；当 $a=-1,b=0$ 时，最后两行均为零，前两行可解，所以存在表示。综上，无表示的条件恰为 $a=-1,b\\ne0$。\n\n#### （2）唯一表示的条件和表达式\n\n**答案：** $a\\ne-1$，$b$ 可为任意实数，且\n\n$$\n\\beta=-\\frac{2b}{a+1}\\alpha_1+\\frac{a+b+1}{a+1}\\alpha_2+\\frac{b}{a+1}\\alpha_3+0\\alpha_4.\n$$\n\n**解题思路：** 唯一表示要求四个未知系数都有主元，因此消元矩阵的对角元 $a+1$ 必须非零。在这个条件下，从最后一行向上逐行回代。\n\n**详细解答：** 上一问的消元过程表明，系数矩阵的行列式为 $(a+1)^2$。当 $a\\ne-1$ 时矩阵可逆，任意 $b$ 对应的方程组都有唯一解。由最后两行得\n\n$$\nc_4=0,\\qquad c_3=\\frac b{a+1}.\n$$\n\n第二行是 $c_2-c_3+2c_4=1$，因此\n\n$$\nc_2=1+c_3=\\frac{a+b+1}{a+1}.\n$$\n\n第一行是 $c_1+c_2+c_3+c_4=1$，故\n\n$$\nc_1=1-c_2-c_3-c_4=-\\frac{2b}{a+1}.\n$$\n\n代回即得答案。还需排除 $a=-1$：$b\\ne0$ 时上一问已证明无解；$b=0$ 时可任取 $c_3=s,c_4=t$，并令\n\n$$\nc_2=1+s-2t,\\qquad c_1=-2s+t,\n$$\n\n其中 $s,t$ 为任意实数，故有无穷多种表示，也不唯一。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "向量线性表示",
          "初等行变换求解线性方程组",
          "非齐次线性方程组有解判定"
        ]
      },
      {
        "id": "m1-1991-18",
        "paperQuestionNumber": 18,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "正定二次型与正定矩阵",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第18题】\n**原卷 八、（本题满分6分）**\n\n设 $\\mathbf{A}$ 为 $n$ 阶正定矩阵， $\\mathbf{E}$ 为 $n$ 阶单位矩阵，证明： $|\\mathbf{A} + \\mathbf{E}| > 1$",
        "correctAnswer": "$|A+E|>1$",
        "explanation": "**答案：** $|A+E|>1$。\n\n**解题思路：** 正定矩阵的特征值全为正，给矩阵加单位矩阵会把每个特征值增加 $1$。行列式等于特征值的乘积，因此每个因子都大于 $1$。\n\n**详细解答：** 对实对称正定矩阵 $A$，存在正交矩阵 $Q$，使\n\n$$\nQ^{\\mathrm T}AQ=\\operatorname{diag}(\\lambda_1,\\ldots,\\lambda_n).\n$$\n\n每个 $\\lambda_i$ 均大于 $0$：若 $v_i\\ne0$ 是相应特征向量，则\n\n$$\n0<v_i^{\\mathrm T}Av_i=\\lambda_i v_i^{\\mathrm T}v_i,\n$$\n\n而 $v_i^{\\mathrm T}v_i>0$，所以 $\\lambda_i>0$。又因为 $Q^{\\mathrm T}EQ=E$，有\n\n$$\nQ^{\\mathrm T}(A+E)Q=\\operatorname{diag}(\\lambda_1+1,\\ldots,\\lambda_n+1).\n$$\n\n取行列式，利用 $|Q^{\\mathrm T}||Q|=|Q^{\\mathrm T}Q|=1$，得到\n\n$$\n|A+E|=\\prod_{i=1}^n(1+\\lambda_i)>1.\n$$\n\n严格不等号来自每个 $\\lambda_i>0$，而不只是非负。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "正定二次型与正定矩阵"
        ]
      },
      {
        "id": "m1-1991-19",
        "paperQuestionNumber": 19,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分方程简单应用",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第19题】\n**原卷 九、（本题满分8分）**\n\n在上半平面求一条向上凹的曲线，其上任一点 $P(x,y)$ 处的曲率等于此曲线在该点的法线段 $PQ$ 长度的倒数（ $Q$ 是法线与 $x$ 轴的交点），且曲线在点(1,1)处的切线与 $x$ 轴平行.",
        "correctAnswer": "$\\displaystyle y=\\frac{\\mathrm e^{x-1}+\\mathrm e^{1-x}}2=\\cosh(x-1)$",
        "explanation": "**答案：** $\\displaystyle y=\\frac{\\mathrm e^{x-1}+\\mathrm e^{1-x}}2=\\cosh(x-1)$。\n\n**解题思路：** 先用 $y,y',y''$ 表达曲率和法线段长度，将几何条件转为微分方程。再构造一个导数为零的表达式求出常数，把非线性方程化成 $y''=y$，用给定点及水平切线确定解。\n\n**详细解答：** 设曲线为二阶可导函数 $y=y(x)$。上半平面意味着 $y>0$，向上凹意味着 $y''>0$。记 $p=y'$。切线方向为 $(1,p)$，与之垂直的法线方向可取 $(-p,1)$，所以法线的参数方程为\n\n$$\n(X,Y)=(x,y)+s(-p,1).\n$$\n\n令 $Y=0$ 得 $s=-y$，故法线与 $x$ 轴交于 $Q=(x+yp,0)$，且\n\n$$\n|PQ|=\\sqrt{(yp)^2+y^2}=y\\sqrt{1+p^2}.\n$$\n\n这个表示在 $p=0$ 时同样成立，此时法线就是竖直线。曲率公式结合 $y''>0$ 给出\n\n$$\n\\kappa=\\frac{y''}{(1+p^2)^{3/2}}=\\frac1{|PQ|}\n=\\frac1{y\\sqrt{1+p^2}},\n$$\n\n即\n\n$$\nyy''=1+p^2. \\tag{1}\n$$\n\n为了求第一积分，直接对 $H(x)=(1+p^2)/y^2$ 求导：\n\n$$\nH'(x)=\\frac{2pp'}{y^2}-\\frac{2(1+p^2)y'}{y^3}\n=\\frac{2p}{y^3}\\big(yy''-1-p^2\\big)=0.\n$$\n\n因此 $H$ 为常数。给定曲线通过 $(1,1)$，且该点切线水平，故 $y(1)=1,p(1)=0$，从而 $H=1$，即\n\n$$\n1+(y')^2=y^2. \\tag{2}\n$$\n\n把式（2）代入式（1），并用 $y>0$，得到 $y''=y$。其通解为 $y=C_1\\mathrm e^x+C_2\\mathrm e^{-x}$。代入初值：\n\n$$\nC_1\\mathrm e+C_2\\mathrm e^{-1}=1,\\qquad\nC_1\\mathrm e-C_2\\mathrm e^{-1}=0,\n$$\n\n解得 $C_1=1/(2\\mathrm e),C_2=\\mathrm e/2$，于是得到答案。\n\n最后检验几何条件：该函数有 $y\\ge1>0$、$y''=y>0$，且 $1+(y')^2=y^2$，所以\n\n$$\n\\kappa=\\frac{y}{y^3}=\\frac1{y^2},\\qquad |PQ|=y\\sqrt{1+(y')^2}=y^2,\n$$\n\n确有 $\\kappa=1/|PQ|$，并满足 $y(1)=1,y'(1)=0$。\n\n**易错点：** 在已知水平切线的点 $y'=0$，不能直接用斜率 $-1/y'$ 写法线，也不宜在求解过程中除以 $y'$。上述向量法与第一积分计算都覆盖该点。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分方程简单应用",
          "弧微分、曲率、曲率圆与曲率半径",
          "可降阶微分方程：\\(y^{(n)}=f(x)\\)、\\(y''=f(x,y')\\)、\\(y''=f(y,y')\\)"
        ]
      },
      {
        "id": "m1-1991-20",
        "paperQuestionNumber": 20,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "常见连续分布：均匀、正态、指数",
        "type": "blank",
        "question": "【1991 考研数学一真题 · 第20题】\n（1）设随机变量 $X$ 服从均值为2、方差为 $\\sigma^2$ 的正态分布，且 $P\\{2 < X < 4\\} = 0.3$ ，则\n\n$$\nP \\{X <   0 \\} = \\underline {{}}.\n$$",
        "correctAnswer": "$P\\{X<0\\}=0.2$",
        "explanation": "#### （1）正态分布的对称性\n\n**答案：** $P\\{X<0\\}=0.2$。\n\n**解题思路：** 正态分布关于均值 $2$ 对称，区间 $(2,4)$ 与 $(0,2)$ 关于 $2$ 对称。先求左半边已知区间的概率，再从 $1/2$ 中扣除。\n\n**详细解答：** 因为正态分布的密度关于 $2$ 对称，且连续型随机变量在单点的概率为零，所以\n\n$$\nP(X<2)=\\frac12,\\qquad P(0<X<2)=P(2<X<4)=0.3.\n$$\n\n因此\n\n$$\nP(X<0)=P(X<2)-P(0<X<2)=0.5-0.3=0.2.\n$$\n\n若用标准化，令 $U=(X-2)/\\sigma\\sim N(0,1)$，其中 $\\sigma>0$，题设给出 $\\Phi(2/\\sigma)-1/2=0.3$，故 $\\Phi(2/\\sigma)=0.8$。由 $\\Phi(-t)=1-\\Phi(t)$，也得 $P(X<0)=\\Phi(-2/\\sigma)=0.2$。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "常见连续分布：均匀、正态、指数"
        ]
      },
      {
        "id": "m1-1991-21",
        "paperQuestionNumber": 21,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "古典概型与几何概型",
        "type": "blank",
        "question": "【1991 考研数学一真题 · 第21题】\n(2) 随机地向半圆 $0 < y < \\sqrt{2ax - x^2}$ ( $a > 0$ ) 内掷一点, 点落在半圆内任何区域的概率与该区域的面积成正比, 则原点与该点的连线与 $x$ 轴的夹角小于 $\\frac{\\pi}{4}$ 的概率为 ______。",
        "correctAnswer": "$\\displaystyle\\frac12+\\frac1\\pi$",
        "explanation": "#### （2）半圆中的几何概率\n\n**答案：** $\\displaystyle\\frac12+\\frac1\\pi$。\n\n**解题思路：** 概率与面积成正比，因此求目标区域面积与半圆面积之比。夹角限制用极坐标表示最直接，但径向上限随角度改变，夹角并不均匀分布。\n\n**详细解答：** 半圆条件等价于\n\n$$\n(x-a)^2+y^2<a^2,\\qquad y>0,\n$$\n\n其圆心为 $(a,0)$、半径为 $a$，总面积为 $\\pi a^2/2$。采用以原点为极点的坐标 $x=r\\cos\\theta,y=r\\sin\\theta$。圆内条件变为\n\n$$\nr^2<2ar\\cos\\theta.\n$$\n\n除去面积为零的原点，半圆内满足 $0<\\theta<\\pi/2$、$0<r<2a\\cos\\theta$。目标事件再限制 $0<\\theta<\\pi/4$。极坐标面积元为 $r\\,\\mathrm dr\\,\\mathrm d\\theta$，故目标面积为\n\n$$\nS=\\int_0^{\\pi/4}\\int_0^{2a\\cos\\theta}r\\,\\mathrm dr\\,\\mathrm d\\theta\n=2a^2\\int_0^{\\pi/4}\\cos^2\\theta\\,\\mathrm d\\theta.\n$$\n\n由 $\\cos^2\\theta=(1+\\cos2\\theta)/2$，得到\n\n$$\nS=a^2\\left[\\theta+\\frac12\\sin2\\theta\\right]_0^{\\pi/4}\n=a^2\\left(\\frac\\pi4+\\frac12\\right).\n$$\n\n因此\n\n$$\nP=\\frac S{\\pi a^2/2}=\\frac12+\\frac1\\pi.\n$$\n\n边界直线和圆弧的面积为零，积分使用闭端点不改变所求概率。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "古典概型与几何概型"
        ]
      },
      {
        "id": "m1-1991-22",
        "paperQuestionNumber": 22,
        "score": 6,
        "sectionName": "五、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "两个及多个随机变量简单函数的分布",
        "type": "analysis",
        "question": "【1991 考研数学一真题 · 第22题】\n**原卷 十一、(本题满分6分)**\n\n设二维随机变量 $(X,Y)$ 的概率密度为\n\n$$\nf (x, y) = \\left\\{ \\begin{array}{l l} 2 \\mathrm {e} ^ {- (x + 2 y)}, & x > 0, y > 0, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n求随机变量 $Z = X + 2Y$ 的分布函数",
        "correctAnswer": "$\\begin{cases}\n0,&z\\le0,\\\\\n1-(1+z)\\mathrm e^{-z},&z>0.\n\\end{cases}$",
        "explanation": "**答案：**\n\n$$\nF_Z(z)=\\begin{cases}\n0,&z\\le0,\\\\\n1-(1+z)\\mathrm e^{-z},&z>0.\n\\end{cases}\n$$\n\n**解题思路：** 分布函数是事件 $X+2Y\\le z$ 的概率。密度只在第一象限非零：$z\\le0$ 时事件不可能发生；$z>0$ 时积分区域是第一象限内直线 $x+2y=z$ 以下的三角形。\n\n**详细解答：** 由密度的支撑区域，$X>0,Y>0$ 几乎必然成立，故 $Z=X+2Y>0$，$z\\le0$ 时 $F_Z(z)=0$。\n\n当 $z>0$ 时，满足 $x>0,y>0,x+2y\\le z$ 的区域可表示为\n\n$$\n0<x<z,\\qquad 0<y<\\frac{z-x}{2}.\n$$\n\n因此\n\n$$\nF_Z(z)=P(X+2Y\\le z)=\\int_0^z\\int_0^{(z-x)/2}2\\mathrm e^{-(x+2y)}\\,\\mathrm dy\\,\\mathrm dx.\n$$\n\n先把 $x$ 当作常量对 $y$ 积分：\n\n$$\n\\int_0^{(z-x)/2}2\\mathrm e^{-x}\\mathrm e^{-2y}\\,\\mathrm dy\n=\\mathrm e^{-x}\\left[-\\mathrm e^{-2y}\\right]_0^{(z-x)/2}\n=\\mathrm e^{-x}-\\mathrm e^{-z}.\n$$\n\n这里第二项中 $\\mathrm e^{-x}\\mathrm e^{-(z-x)}=\\mathrm e^{-z}$。再对 $x$ 积分：\n\n$$\nF_Z(z)=\\int_0^z(\\mathrm e^{-x}-\\mathrm e^{-z})\\,\\mathrm dx\n=1-\\mathrm e^{-z}-z\\mathrm e^{-z}=1-(1+z)\\mathrm e^{-z}.\n$$\n\n该表达式在 $z\\downarrow0$ 时趋于 $0$，在 $z\\to+\\infty$ 时趋于 $1$，且 $z>0$ 时导数为 $z\\mathrm e^{-z}\\ge0$，符合分布函数的连续性、单调性和极限条件。",
        "difficulty": "中等",
        "tags": [
          "1991真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "两个及多个随机变量简单函数的分布"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1992",
    "year": 1992,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1992 早年真题",
    "title": "1992 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 22 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1992 年全国考研数学一完整原卷真题，包含填空 7 题、选择 5 题与解答 10 题（满分 100 分 · 22 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1992 年真题及答案解析 https://shuatigo.com/exams/math1/years/1992/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1992-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "隐函数求导",
        "type": "blank",
        "question": "【1992 考研数学一真题 · 第1题】\n（1）设函数 $y = y(x)$ 由方程 $\\mathrm{e}^{x + y} + \\cos (xy) = 0$ 确定，则 $\\frac{\\mathrm{dy}}{\\mathrm{dx}} = \\_ .$",
        "correctAnswer": "$y'=\\dfrac{e^{x+y}-y\\sin(xy)}{x\\sin(xy)-e^{x+y}}$",
        "explanation": "#### （1）\n\n**答案：** $y'=\\dfrac{e^{x+y}-y\\sin(xy)}{x\\sin(xy)-e^{x+y}}$，在分母非零、方程确定可微隐函数的点成立。\n\n**解题思路：** 把 $y$ 看作 $x$ 的函数，对等式求导；含有 $y'$ 的项移到同一侧。\n\n**详细解答：** 链式法则给出 $(e^{x+y})'=e^{x+y}(1+y')$，而 $(xy)'=y+xy'$。因此\n\n$$\ne^{x+y}(1+y')-\\sin(xy)(y+xy')=0.\n$$\n\n展开并合并得到 $(e^{x+y}-x\\sin(xy))y'=y\\sin(xy)-e^{x+y}$，除以 $y'$ 的系数即得答案。求导时不能将 $y$ 当作常数。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "隐函数求导"
        ]
      },
      {
        "id": "m1-1992-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "方向导数与梯度",
        "type": "blank",
        "question": "【1992 考研数学一真题 · 第2题】\n（2）函数 $u = \\ln (x^{2} + y^{2} + z^{2})$ 在点 $M(1,2, - 2)$ 处的梯度grad $u|_{M} = \\_ .$",
        "correctAnswer": "$\\nabla u(M)=(2/9,4/9,-4/9)$",
        "explanation": "#### （2）\n\n**答案：** $\\nabla u(M)=(2/9,4/9,-4/9)$。\n\n**解题思路：** 梯度由三个一阶偏导数组成，先求一般表达式再代入点坐标。\n\n**详细解答：** 记 $r^2=x^2+y^2+z^2$。在 $r^2>0$ 时，\n\n$$\nu_x=\\frac{2x}{r^2},\\qquad u_y=\\frac{2y}{r^2},\\qquad u_z=\\frac{2z}{r^2}.\n$$\n\n点 $M$ 处 $r^2=1+4+4=9$，依次代入 $x=1,y=2,z=-2$，即得所列梯度。它是向量，第三个分量的负号来自 $z=-2$。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "方向导数与梯度"
        ]
      },
      {
        "id": "m1-1992-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "狄利克雷收敛定理",
        "type": "blank",
        "question": "【1992 考研数学一真题 · 第3题】\n（3）设 $f(x) = \\left\\{ \\begin{array}{ll} - 1, & -\\pi < x \\leqslant 0, \\\\ 1 + x^2, & 0 < x \\leqslant \\pi, \\end{array} \\right.$ 则其以 $2\\pi$ 为周期的傅里叶级数在点 $x = \\pi$ 处收敛于 ______。",
        "correctAnswer": "$\\pi^2/2$",
        "explanation": "#### （3）\n\n**答案：** $\\pi^2/2$。\n\n**解题思路：** 周期端点处的傅里叶级数和取周期延拓函数左右极限的平均值。\n\n**详细解答：** 此函数在一个周期内分段光滑，满足狄利克雷条件。在 $\\pi$ 左侧，$f(\\pi-)=1+\\pi^2$；越过 $\\pi$ 后由周期 $2\\pi$ 回到 $-\\pi$ 右侧，所以 $f(\\pi+)=f(-\\pi+)=-1$。收敛值为\n\n$$\n\\frac{f(\\pi-)+f(\\pi+)}2=\\frac{1+\\pi^2-1}2=\\frac{\\pi^2}2.\n$$\n\n这里不能只代入 $f(\\pi)$，因为周期端点是跳跃点。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "狄利克雷收敛定理"
        ]
      },
      {
        "id": "m1-1992-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一阶线性微分方程",
        "type": "blank",
        "question": "【1992 考研数学一真题 · 第4题】\n（4）微分方程 $y^\\prime +y\\tan x = \\cos x$ 的通解为 ______。",
        "correctAnswer": "$y=(x+C)\\cos x$",
        "explanation": "#### （4）\n\n**答案：** $y=(x+C)\\cos x$，$C$ 为任意常数。\n\n**解题思路：** 一阶线性方程用积分因子；也可发现乘以 $1/\\cos x$ 后成为乘积导数。\n\n**详细解答：** 在 $\\cos x\\ne0$ 的一个连通区间内，方程除以 $\\cos x$ 得\n\n$$\n\\frac{y'}{\\cos x}+\\frac{y\\sin x}{\\cos^2x}=1,\n\\qquad \\left(\\frac y{\\cos x}\\right)'=1.\n$$\n\n积分得 $y/\\cos x=x+C$。原方程含 $\\tan x$，通解应在避开 $\\cos x=0$ 的区间内理解。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "一阶线性微分方程"
        ]
      },
      {
        "id": "m1-1992-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "矩阵的秩与用初等变换求秩",
        "type": "blank",
        "question": "【1992 考研数学一真题 · 第5题】\n（5）设 $\\mathbf{A} = \\begin{bmatrix} a_{1}b_{1} & a_{1}b_{2} & \\dots & a_{1}b_{n}\\\\ a_{2}b_{1} & a_{2}b_{2} & \\dots & a_{2}b_{n}\\\\ \\vdots & \\vdots & & \\vdots \\\\ a_{n}b_{1} & a_{n}b_{2} & \\dots & a_{n}b_{n} \\end{bmatrix}$ ，其中 $a_i\\neq 0,b_i\\neq 0,i = 1,2,\\dots ,n$ ，则矩阵 $\\mathbf{A}$ 的秩\n\n$$\nr (\\mathbf {A}) = \\underline {{\\quad}}.\n$$",
        "correctAnswer": "$r(A)=1$",
        "explanation": "#### （5）\n\n**答案：** $r(A)=1$。\n\n**解题思路：** 矩阵每一行都是同一个非零向量的倍数，故行空间只有一维。\n\n**详细解答：** 令行向量 $b=(b_1,\\ldots,b_n)$，第 $i$ 行为 $a_i b$。所有行都属于 $\\operatorname{span}\\{b\\}$，所以 $r(A)\\le1$。由 $a_i,b_j$ 非零可知至少有一个矩阵元素非零，因此 $r(A)\\ge1$，两式合起来得到 $r(A)=1$。等价地，令列向量 $\\alpha=(a_1,\\ldots,a_n)^{\\mathrm T}$、$\\beta=(b_1,\\ldots,b_n)^{\\mathrm T}$，则 $A=\\alpha\\beta^{\\mathrm T}$ 是两个非零列向量的外积。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩阵的秩与用初等变换求秩"
        ]
      },
      {
        "id": "m1-1992-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "左极限、右极限与极限存在关系",
        "type": "choice",
        "question": "【1992 考研数学一真题 · 第6题】\n（1）当 $x\\to 1$ 时，函数 $\\frac{x^2 - 1}{x - 1}\\mathrm{e}^{\\frac{1}{x - 1}}$ 的极限（ ）.",
        "correctAnswer": "D",
        "explanation": "#### （1）\n\n**答案：** D，双侧极限不存在，也不是无穷大。\n\n**解题思路：** 消去 $x^2-1$ 的因子，然后分别看 $1/(x-1)$ 在左右两侧的符号。\n\n**详细解答：** 对 $x\\ne1$，原式等于 $(x+1)e^{1/(x-1)}$。$x\\to1^-$ 时指数趋于 $-\\infty$，原式趋于 $0$；$x\\to1^+$ 时指数趋于 $+\\infty$，原式趋于 $+\\infty$。左右极限不同，不能说极限为 $2$ 或 $0$；也不能说为无穷大，因为左侧没有发散到无穷大。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 等于2",
          "B. 等于0",
          "C. 为 $\\infty$",
          "D. 不存在但不是 $\\infty$"
        ],
        "keyPoints": [
          "左极限、右极限与极限存在关系"
        ]
      },
      {
        "id": "m1-1992-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "任意项级数：绝对收敛、条件收敛",
        "type": "choice",
        "question": "【1992 考研数学一真题 · 第7题】\n(2) 级数 $\\sum_{n=1}^{\\infty}(-1)^{n}(1-\\cos \\frac{\\alpha}{n})$ (常数 $\\alpha > 0$ )",
        "correctAnswer": "C",
        "explanation": "#### （2）\n\n**答案：** C，绝对收敛。\n\n**解题思路：** 去掉交错符号，利用 $1-\\cos t\\sim t^2/2$，与收敛的 $p$ 级数比较。\n\n**详细解答：** 对固定 $\\alpha>0$，当 $n\\to\\infty$ 时，\n\n$$\n\\frac{1-\\cos(\\alpha/n)}{1/n^2}\\longrightarrow\\frac{\\alpha^2}{2}>0.\n$$\n\n由极限比较判别法，$\\sum|(-1)^n(1-\\cos(\\alpha/n))|$ 与 $\\sum1/n^2$ 同敛散。后者 $p=2>1$，故绝对收敛。结论对任意固定正 $\\alpha$ 都成立，排除 A、B、D。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 发散",
          "B. 条件收敛",
          "C. 绝对收敛",
          "D. 收敛性与 $\\alpha$ 有关"
        ],
        "keyPoints": [
          "任意项级数：绝对收敛、条件收敛",
          "正项级数判别法：比较、比值、根值、积分",
          "几何级数、p 级数敛散性"
        ]
      },
      {
        "id": "m1-1992-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "空间曲线切线与法平面",
        "type": "choice",
        "question": "【1992 考研数学一真题 · 第8题】\n（3）在曲线 $x = t,y = -t^2,z = t^3$ 的所有切线中，与平面 $x + 2y + z = 4$ 平行的切线（ ）.",
        "correctAnswer": "B",
        "explanation": "#### （3）\n\n**答案：** B，只有两条。\n\n**解题思路：** 曲线切向量与平面法向量垂直，是切线方向平行于平面的条件。\n\n**详细解答：** 位置向量为 $r(t)=(t,-t^2,t^3)$，切向量为 $r'(t)=(1,-2t,3t^2)$，始终非零。平面法向量为 $n=(1,2,1)$，所以需\n\n$$\nr'(t)\\cdot n=1-4t+3t^2=(t-1)(3t-1)=0.\n$$\n\n仅有 $t=1,1/3$。两点的切向量不成比例（首分量都为 $1$，第二分量却不同），故对应两条不同切线。两点分别满足 $x+2y+z=0,4/27$，均不在所给平面上，所以切线不会包含于平面。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 只有1条",
          "B. 只有2条",
          "C. 至少3条",
          "D. 不存在"
        ],
        "keyPoints": [
          "空间曲线切线与法平面",
          "平面与直线、平面与平面、直线与直线的位置关系与夹角"
        ]
      },
      {
        "id": "m1-1992-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高阶导数",
        "type": "choice",
        "question": "【1992 考研数学一真题 · 第9题】\n（4）设 $f(x) = 3x^{3} + x^{2}|x|$ ，则使 $f^{(n)}(0)$ 存在的最高阶数 $n$ 为（ ）.",
        "correctAnswer": "C",
        "explanation": "#### （4）\n\n**答案：** C，最高为二阶。\n\n**解题思路：** 绝对值使左右两侧的三次多项式系数不同，应在零点用导数定义逐阶判断。\n\n**详细解答：** $x<0$ 时 $f(x)=2x^3$，$x>0$ 时 $f(x)=4x^3$，且 $f(0)=0$。由差商得 $f'(0)=0$；两侧 $f'(x)$ 分别为 $6x^2,12x^2$，因此 $f''(0)=\\lim_{h\\to0}f'(h)/h=0$。两侧 $f''(x)$ 分别为 $12x,24x$，故\n\n$$\n\\lim_{h\\to0^-}\\frac{f''(h)-f''(0)}h=12,\\qquad\n\\lim_{h\\to0^+}\\frac{f''(h)-f''(0)}h=24.\n$$\n\n三阶导数不存在，最高阶数为 $2$。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 0",
          "B. 1",
          "C. 2",
          "D. 3"
        ],
        "keyPoints": [
          "高阶导数",
          "分段函数求导"
        ]
      },
      {
        "id": "m1-1992-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "齐次线性方程组基础解系、通解、解空间",
        "type": "choice",
        "question": "【1992 考研数学一真题 · 第10题】\n（5）要使 $\\boldsymbol{\\xi}_{1} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}, \\boldsymbol{\\xi}_{2} = \\begin{pmatrix} 0 \\\\ 1 \\\\ -1 \\end{pmatrix}$ 都是线性方程组 $AX = 0$ 的解，只要系数矩阵 $\\mathbf{A}$ 为（ ）.",
        "correctAnswer": "A",
        "explanation": "#### （5）\n\n**答案：** A。\n\n**解题思路：** 解向量必须同时被系数矩阵消成零；核查选项矩阵对两个列向量的乘积。\n\n**详细解答：** A 的行向量 $(-2,1,1)$ 满足\n\n$$\n(-2,1,1)\\xi_1=-2+2=0,\\qquad\n(-2,1,1)\\xi_2=1-1=0.\n$$\n\nB 对 $\\xi_1$ 的第一分量为 $2-2=0$，但第二分量为 $2$，所以不符合；C 对 $\\xi_1$ 的第一分量为 $-1+4=3$；D 对 $\\xi_1$ 的第一分量为 $-2$。后三个选项均不能使两个向量同时成为解。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. (-2 1 1)",
          "B. $\\begin{pmatrix} 2 & 0 & -1 \\\\ 0 & 1 & 1 \\end{pmatrix}$",
          "C. $\\left( \\begin{array}{rrr} - 1 & 0 & 2\\\\ 0 & 1 & -1 \\end{array} \\right)$",
          "D. $\\begin{pmatrix} 0 & 1 & -1 \\\\ 4 & -2 & -2 \\\\ 0 & 1 & 1 \\end{pmatrix}$"
        ],
        "keyPoints": [
          "齐次线性方程组基础解系、通解、解空间"
        ]
      },
      {
        "id": "m1-1992-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第11题】\n（1）求 $\\lim_{x\\to 0}\\frac{\\mathrm{e}^x - \\sin x - 1}{1 - \\sqrt{1 - x^2}}.$",
        "correctAnswer": "$1$",
        "explanation": "#### （1）\n\n**答案：** $1$。\n\n**解题思路：** 分子常数项和一次项相消，必须保留到二次项；分母同样是二阶无穷小。\n\n**详细解答：** 在 $x\\to0$ 时，$e^x=1+x+x^2/2+o(x^2)$，$\\sin x=x+o(x^2)$，故分子为 $x^2/2+o(x^2)$。分母有理化为\n\n$$\n1-\\sqrt{1-x^2}=\\frac{x^2}{1+\\sqrt{1-x^2}}\\sim\\frac{x^2}{2}.\n$$\n\n两者之比趋于 $1$。不能把分子中的两项分别作一阶等价替换后相减，否则会丢失决定极限的二次项。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "等价无穷小求极限"
        ]
      },
      {
        "id": "m1-1992-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第12题】\n(2) 设 $z = f(\\mathrm{e}^{x}\\sin y, x^{2} + y^{2})$ ，其中 $f$ 具有二阶连续偏导数，求 $\\frac{\\partial^2 z}{\\partial x \\partial y}$ .",
        "correctAnswer": "所有 $f$ 的导数在 $(u,v)=(e^x\\sin y,x^2+y^2)$ 处取值，有；$\\frac12e^{2x}\\sin(2y)f_{11}+2e^x(y\\sin y+x\\cos y)f_{12}+e^x\\cos y\\,f_1+4xyf_{22}.$",
        "explanation": "#### （2）\n\n**答案：** 所有 $f$ 的导数在 $(u,v)=(e^x\\sin y,x^2+y^2)$ 处取值，有\n\n$$\nz_{xy}=\\frac12e^{2x}\\sin(2y)f_{11}+2e^x(y\\sin y+x\\cos y)f_{12}+e^x\\cos y\\,f_1+4xyf_{22}.\n$$\n\n**解题思路：** 引入中间变量 $u,v$，先用链式法则求 $z_x$，再对整个乘积求 $y$ 偏导。这里 $f_i$ 表示对第 $i$ 个自变量的偏导数，$f_{ij}$ 表示相应二阶偏导数。\n\n**详细解答：** $u_x=e^x\\sin y,u_y=e^x\\cos y,v_x=2x,v_y=2y$。于是 $z_x=f_1e^x\\sin y+2xf_2$，再求导得\n\n$$\nz_{xy}=(f_{11}u_y+f_{12}v_y)e^x\\sin y+f_1e^x\\cos y+2x(f_{21}u_y+f_{22}v_y).\n$$\n\n因 $f$ 具有二阶连续偏导数，$f_{21}=f_{12}$。代入 $u_y,v_y$ 并用 $\\sin y\\cos y=\\sin(2y)/2$ 合并，即得答案。第二次求导不能把 $f_1,f_2$ 看作常数。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1992-13",
        "paperQuestionNumber": 13,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "换元积分法（不定积分、定积分）",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第13题】\n(3) 设 $f(x) = \\begin{cases} 1 + x^2, & x \\leqslant 0, \\\\ \\mathrm{e}^{-x}, & x > 0, \\end{cases}$ 求 $\\int_{1}^{3} f(x - 2) \\, \\mathrm{d}x$ .",
        "correctAnswer": "$7/3-e^{-1}$",
        "explanation": "#### （3）\n\n**答案：** $7/3-e^{-1}$。\n\n**解题思路：** 令 $t=x-2$，把分段点移到零，再拆成两段积分。\n\n**详细解答：** $x=1,3$ 对应 $t=-1,1$，且 $\\mathrm dx=\\mathrm dt$，所以\n\n$$\n\\int_1^3f(x-2)\\,\\mathrm dx\n=\\int_{-1}^0(1+t^2)\\,\\mathrm dt+\\int_0^1e^{-t}\\,\\mathrm dt\n=\\left[t+\\frac{t^3}3\\right]_{-1}^0+[-e^{-t}]_0^1\n=\\frac43+1-e^{-1}.\n$$\n\n换元时积分上下限必须同步改变。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "换元积分法（不定积分、定积分）",
          "定积分概念与性质"
        ]
      },
      {
        "id": "m1-1992-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第14题】\n**原卷 四、（本题满分6分）**\n\n求微分方程 $y^{\\prime \\prime} + 2y^{\\prime} - 3y = \\mathrm{e}^{-3x}$ 的通解",
        "correctAnswer": "$y=C_1e^{-3x}+C_2e^x-\\frac14xe^{-3x}$",
        "explanation": "**答案：** $y=C_1e^{-3x}+C_2e^x-\\frac14xe^{-3x}$。\n\n**解题思路：** 通解是齐次通解加特解；右端指数对应齐次特征根，特解需要额外乘 $x$。\n\n**详细解答：** 齐次特征方程 $r^2+2r-3=(r+3)(r-1)=0$，故 $y_h=C_1e^{-3x}+C_2e^x$。因为 $-3$ 为单根，设 $y_p=axe^{-3x}$，则\n\n$$\ny_p'=a(1-3x)e^{-3x},\\quad y_p''=a(9x-6)e^{-3x}.\n$$\n\n代入左端得到 $-4ae^{-3x}$，与右端比较得 $a=-1/4$。相加得到通解，$C_1,C_2$ 为任意常数。若直接设 $y_p=ae^{-3x}$，它属于齐次解，代入左端恒为零，不能产生所给右端。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积"
        ]
      },
      {
        "id": "m1-1992-15",
        "paperQuestionNumber": 15,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高斯公式计算曲面积分",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第15题】\n**原卷 五、（本题满分8分）**\n\n计算曲面积分 $I = \\iint_{\\Sigma} (x^3 + az^2) \\, \\mathrm{d}y \\, \\mathrm{d}z + (y^3 + ax^2) \\, \\mathrm{d}z \\, \\mathrm{d}x + (z^3 + ay^2) \\, \\mathrm{d}x \\, \\mathrm{d}y$ ，其中 $a\\ne0$，$\\Sigma$ 为上半球面 $z = \\sqrt{a^2 - x^2 - y^2}$ 的上侧.",
        "correctAnswer": "当 $a\\ne0$ 时，；$I=\\frac{6\\pi|a|^5}{5}+\\frac{\\pi a^5}{4}.$；若 $a>0$，化为 $29\\pi a^5/20$；若 $a<0$，化为 $19\\pi|a|^5/20$",
        "explanation": "**答案：** 当 $a\\ne0$ 时，\n\n$$\nI=\\frac{6\\pi|a|^5}{5}+\\frac{\\pi a^5}{4}.\n$$\n\n若 $a>0$，化为 $29\\pi a^5/20$；若 $a<0$，化为 $19\\pi|a|^5/20$。\n\n**解题思路：** 第二类曲面积分可用高斯公式。上半球不是封闭曲面，先补底面，再减掉底面的通量。\n\n**详细解答：** 记向量场 $F=(x^3+az^2,y^3+ax^2,z^3+ay^2)$，它在半球体上光滑，散度为 $3(x^2+y^2+z^2)$。补上圆盘 $D:z=0,x^2+y^2\\le a^2$，法向量向下。上半球上侧就是半球体的外侧，高斯公式给出\n\n$$\nI+I_D=3\\iiint_\\Omega(x^2+y^2+z^2)\\,\\mathrm dV.\n$$\n\n球面方程中的半径是 $R=|a|$，因为 $x^2+y^2+z^2=a^2=R^2$；参数 $a$ 在向量场中仍保留原来的正负号。采用球坐标，$0\\le r\\le R,0\\le\\varphi\\le\\pi/2,0\\le\\theta\\le2\\pi$，体积元为 $r^2\\sin\\varphi\\,\\mathrm dr\\mathrm d\\varphi\\mathrm d\\theta$，故封闭通量为\n\n$$\n3\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{\\pi/2}\\sin\\varphi\\,\\mathrm d\\varphi\\int_0^Rr^4\\,\\mathrm dr\n=\\frac{6\\pi R^5}{5}=\\frac{6\\pi|a|^5}{5}.\n$$\n\n底面法向量为 $(0,0,-1)$，所以\n\n$$\nI_D=-a\\iint_Dy^2\\,\\mathrm dx\\mathrm dy\n=-a\\int_0^{2\\pi}\\sin^2\\theta\\,\\mathrm d\\theta\\int_0^Rr^3\\,\\mathrm dr\n=-\\frac{\\pi aR^4}{4}=-\\frac{\\pi a^5}{4}.\n$$\n\n因此 $I=6\\pi|a|^5/5-I_D=6\\pi|a|^5/5+\\pi a^5/4$。当 $a>0$ 时，底面通量为负，减去它会增加结果；当 $a<0$ 时底面通量为正。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "高斯公式计算曲面积分",
          "第二类曲面积分：概念、性质、计算",
          "三重积分计算：直角坐标、柱面坐标、球面坐标"
        ]
      },
      {
        "id": "m1-1992-16",
        "paperQuestionNumber": 16,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第16题】\n**原卷 六、（本题满分7分）**\n\n设 $f^{\\prime \\prime}(x) < 0, f(0) = 0$ ，证明：对任意的 $x_{1} > 0, x_{2} > 0$ ，有 $f(x_{1} + x_{2}) < f(x_{1}) + f(x_{2})$",
        "correctAnswer": "对任意 $x_1,x_2>0$，均有 $f(x_1+x_2)<f(x_1)+f(x_2)$",
        "explanation": "**答案：** 对任意 $x_1,x_2>0$，均有 $f(x_1+x_2)<f(x_1)+f(x_2)$。\n\n**解题思路：** $f''<0$ 表示 $f'$ 严格递减；比较两个长度相等、位置不同的区间上的函数增量。\n\n**详细解答：** 由对称性可设 $0<x_1\\le x_2$。在 $[0,x_1]$ 和 $[x_2,x_1+x_2]$ 上分别应用拉格朗日中值定理，存在 $\\xi_1\\in(0,x_1)$、$\\xi_2\\in(x_2,x_1+x_2)$ 使\n\n$$\nf(x_1)-f(0)=x_1f'(\\xi_1),\\qquad\nf(x_1+x_2)-f(x_2)=x_1f'(\\xi_2).\n$$\n\n$\\xi_1<\\xi_2$，所以 $f'(\\xi_1)>f'(\\xi_2)$。乘以正数 $x_1$ 并用 $f(0)=0$，得到 $f(x_1)>f(x_1+x_2)-f(x_2)$，移项即为所证。$x_1=x_2$ 时两个开区间仍前后分离，证明同样成立。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "凹凸性、拐点与函数图形描绘"
        ]
      },
      {
        "id": "m1-1992-17",
        "paperQuestionNumber": 17,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元函数最值及其简单应用",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第17题】\n**原卷 七、(本题满分8分)**\n\n在变力 $F = yz\\mathbf{i} + zx\\mathbf{j} + xy\\mathbf{k}$ 的作用下，质点由原点沿直线运动到椭球面 $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1$ 上第一卦限的点 $M(\\xi, \\eta, \\zeta)$ ，问：当 $\\xi, \\eta, \\zeta$ 取何值时，力 $F$ 所做的功 $W$ 最大？并求出 $W$ 的最大值.",
        "correctAnswer": "最大功为 $abc/(3\\sqrt3)$；在 $M=(a/\\sqrt3,b/\\sqrt3,c/\\sqrt3)$ 处取得，$a,b,c>0$",
        "explanation": "**答案：** 最大功为 $abc/(3\\sqrt3)$，在 $M=(a/\\sqrt3,b/\\sqrt3,c/\\sqrt3)$ 处取得，$a,b,c>0$。\n\n**解题思路：** 先沿给定直线参数化计算功，再用椭球约束下三项平方和为一的性质求乘积最大值。\n\n**详细解答：** 令 $x=\\xi t,y=\\eta t,z=\\zeta t$，$0\\le t\\le1$。则 $\\mathrm dx=\\xi\\mathrm dt$ 等，功为\n\n$$\nW=\\int_0^1(yz\\xi+zx\\eta+xy\\zeta)\\,\\mathrm dt\n=3\\xi\\eta\\zeta\\int_0^1t^2\\,\\mathrm dt=\\xi\\eta\\zeta.\n$$\n\n令 $u=\\xi/a,v=\\eta/b,w=\\zeta/c$，三个量非负且 $u^2+v^2+w^2=1$。由算术—几何平均不等式，$u^2v^2w^2\\le[(u^2+v^2+w^2)/3]^3=1/27$，故 $W=abcuvw\\le abc/(3\\sqrt3)$。等号当且仅当 $u=v=w=1/\\sqrt3$。这也说明所得点给出全局最大值，而不只是一个驻点；坐标面上的边界点功为零。\n\n这里把 $a,b,c$ 按惯例看作正的半轴长度。如果它们只是方程中的非零实参数，实际半轴长度为 $|a|,|b|,|c|$，第一卦限最大功对应的坐标应为 $(|a|,|b|,|c|)/\\sqrt3$，最大功为 $|abc|/(3\\sqrt3)$；证明中相应令 $u=\\xi/|a|$ 等即可。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元函数最值及其简单应用",
          "多元积分物理应用：质量、质心、形心、转动惯量、引力、功、流量",
          "第二类曲线积分：概念、性质、计算"
        ]
      },
      {
        "id": "m1-1992-18",
        "paperQuestionNumber": 18,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量线性表示",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第18题】\n**原卷 八、（本题满分7分）**\n\n设向量组 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性相关，向量组 $\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 线性无关，问：\n\n(1) $\\alpha_{1}$ 能否由 $\\alpha_{2}, \\alpha_{3}$ 线性表示？证明你的结论；  \n\n(2) $\\alpha_{4}$ 能否由 $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$ 线性表示？证明你的结论",
        "correctAnswer": "能，$\\alpha_1$ 可由 $\\alpha_2,\\alpha_3$ 线性表示；不能",
        "explanation": "#### （1）\n\n**答案：** 能，$\\alpha_1$ 可由 $\\alpha_2,\\alpha_3$ 线性表示。\n\n**解题思路：** 用线性相关的定义，并利用 $\\alpha_2,\\alpha_3$ 线性无关，证明相关式中 $\\alpha_1$ 的系数不能为零。\n\n**详细解答：** 由 $\\alpha_2,\\alpha_3,\\alpha_4$ 无关知其子组 $\\alpha_2,\\alpha_3$ 无关。另一方面，存在不全为零的 $c_1,c_2,c_3$ 使 $c_1\\alpha_1+c_2\\alpha_2+c_3\\alpha_3=0$。若 $c_1=0$，子组的无关性将迫使 $c_2=c_3=0$，矛盾。因此 $c_1\\ne0$，有 $\\alpha_1=-(c_2/c_1)\\alpha_2-(c_3/c_1)\\alpha_3$。\n\n#### （2）\n\n**答案：** 不能。\n\n**解题思路：** 第一问说明前三个向量张成的空间其实由 $\\alpha_2,\\alpha_3$ 张成，再用反证法。\n\n**详细解答：** 设 $\\alpha_4=d_1\\alpha_1+d_2\\alpha_2+d_3\\alpha_3$。把第一问得到的 $\\alpha_1=p\\alpha_2+q\\alpha_3$ 代入，则 $\\alpha_4=(d_1p+d_2)\\alpha_2+(d_1q+d_3)\\alpha_3$。移到一侧得到 $\\alpha_2,\\alpha_3,\\alpha_4$ 的非零线性关系（$\\alpha_4$ 的系数为 $1$），与题设无关性矛盾。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "向量线性表示",
          "向量组线性相关与线性无关：概念、性质、判别"
        ]
      },
      {
        "id": "m1-1992-19",
        "paperQuestionNumber": 19,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量线性表示",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第19题】\n**原卷 九、（本题满分7分）**\n\n设 3 阶矩阵 $A$ 的特征值为 $\\lambda_1=1,\\lambda_2=2,\\lambda_3=3$，对应的特征向量依次为\n\n$$\n\\xi_1=(1,1,1)^{\\mathrm T},\\quad \\xi_2=(1,2,4)^{\\mathrm T},\\quad \\xi_3=(1,3,9)^{\\mathrm T},\\quad \\beta=(1,1,3)^{\\mathrm T}.\n$$\n\n（1）将 $\\beta$ 用 $\\xi_1,\\xi_2,\\xi_3$ 线性表示。\n\n（2）求 $A^n\\beta$（$n$ 为自然数）。",
        "correctAnswer": "$\\beta=2\\xi_1-2\\xi_2+\\xi_3$；$\\begin{pmatrix}2-2^{n+1}+3^n\\\\2-2^{n+2}+3^{n+1}\\\\2-2^{n+3}+3^{n+2}\\end{pmatrix}.$",
        "explanation": "#### （1）\n\n**答案：** $\\beta=2\\xi_1-2\\xi_2+\\xi_3$。\n\n**解题思路：** 三个不同特征值对应的特征向量无关，构成三维空间的一组基；按坐标解出展开系数。\n\n**详细解答：** 设 $\\beta=c_1\\xi_1+c_2\\xi_2+c_3\\xi_3$，比较三个坐标得\n\n$$\nc_1+c_2+c_3=1,\\quad c_1+2c_2+3c_3=1,\\quad c_1+4c_2+9c_3=3.\n$$\n\n第二式减第一式得 $c_2+2c_3=0$；第三式减第一式得 $3c_2+8c_3=2$。前一式乘 $3$ 后相减，得 $2c_3=2$，因此 $c_3=1,c_2=-2,c_1=2$。\n\n#### （2）\n\n**答案：**\n\n$$\nA^n\\beta=\\begin{pmatrix}2-2^{n+1}+3^n\\\\2-2^{n+2}+3^{n+1}\\\\2-2^{n+3}+3^{n+2}\\end{pmatrix}.\n$$\n\n**解题思路：** 对特征向量重复作用 $A$，只会把对应特征值乘方，不需要先求整个矩阵 $A$。\n\n**详细解答：** 由 $A\\xi_i=\\lambda_i\\xi_i$，归纳得 $A^n\\xi_i=\\lambda_i^n\\xi_i$。利用第一问和线性性，\n\n$$\nA^n\\beta=2\\cdot1^n\\xi_1-2\\cdot2^n\\xi_2+3^n\\xi_3.\n$$\n\n代入三个向量并逐分量相加即得答案。$n=0$ 时得到 $(1,1,3)^{\\mathrm T}$，与 $A^0\\beta=\\beta$ 一致。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "向量线性表示",
          "方阵的幂与方阵乘积行列式",
          "特征值与特征向量概念和性质"
        ]
      },
      {
        "id": "m1-1992-20",
        "paperQuestionNumber": 20,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "概率加法、减法、乘法公式",
        "type": "blank",
        "question": "【1992 考研数学一真题 · 第20题】\n(1) 已知 $P(A) = P(B) = P(C) = \\frac{1}{4}, P(AB) = 0, P(AC) = P(BC) = \\frac{1}{12}$ , 则事件 $A, B, C$ 全不发生的概率为 ______。",
        "correctAnswer": "$5/12$",
        "explanation": "#### （1）\n\n**答案：** $5/12$。\n\n**解题思路：** “全不发生”是并事件的补事件，并事件概率用容斥公式。\n\n**详细解答：** 因 $A\\cap B\\cap C\\subseteq A\\cap B$，且 $P(A\\cap B)=0$，三重交概率也为零。于是\n\n$$\nP(A\\cup B\\cup C)=\\frac34-\\left(0+\\frac1{12}+\\frac1{12}\\right)+0=\\frac7{12}.\n$$\n\n所求为 $1-7/12=5/12$。题目没有给独立性，不能把三个“不发生”的概率直接相乘。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "概率加法、减法、乘法公式"
        ]
      },
      {
        "id": "m1-1992-21",
        "paperQuestionNumber": 21,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "随机变量函数的数学期望",
        "type": "blank",
        "question": "【1992 考研数学一真题 · 第21题】\n（2）设随机变量 $X$ 服从参数为1的指数分布，则数学期望 $E(X + \\mathrm{e}^{-2X}) =$ ______。",
        "correctAnswer": "$4/3$",
        "explanation": "#### （2）\n\n**答案：** $4/3$。\n\n**解题思路：** 期望具有线性性，指数分布均值已知，另一个函数的期望按密度积分。\n\n**详细解答：** 参数为 $1$ 的指数密度为 $e^{-x}$（$x>0$），所以 $E(X)=1$，并且\n\n$$\nE(e^{-2X})=\\int_0^{\\infty}e^{-2x}e^{-x}\\,\\mathrm dx=\\int_0^{\\infty}e^{-3x}\\,\\mathrm dx=\\frac13.\n$$\n\n故 $E(X+e^{-2X})=E(X)+E(e^{-2X})=4/3$。不能把 $E(e^{-2X})$ 换成 $e^{-2E(X)}$。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "随机变量函数的数学期望"
        ]
      },
      {
        "id": "m1-1992-22",
        "paperQuestionNumber": 22,
        "score": 6,
        "sectionName": "五、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "两个及多个随机变量简单函数的分布",
        "type": "analysis",
        "question": "【1992 考研数学一真题 · 第22题】\n**原卷 十一、(本题满分6分)**\n\n设随机变量 $X$ 与 $Y$ 独立， $X$ 服从正态分布 $N(\\mu, \\sigma^2)$ ， $Y$ 服从 $[- \\pi, \\pi]$ 上的均匀分布，试求 $Z = X + Y$ 的概率密度（计算结果用标准正态分布的分布函数 $\\Phi(x)$ 表示，其中 $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}} \\int_{-\\infty}^{x} \\mathrm{e}^{-\\frac{t^2}{2}} \\, \\mathrm{d}t$ ）.",
        "correctAnswer": "对任意 $z\\in\\mathbb R$，；$\\frac1{2\\pi}\\left[\\Phi\\left(\\frac{z+\\pi-\\mu}{\\sigma}\\right)-\\Phi\\left(\\frac{z-\\pi-\\mu}{\\sigma}\\right)\\right].$",
        "explanation": "**答案：** 对任意 $z\\in\\mathbb R$，\n\n$$\nf_Z(z)=\\frac1{2\\pi}\\left[\\Phi\\left(\\frac{z+\\pi-\\mu}{\\sigma}\\right)-\\Phi\\left(\\frac{z-\\pi-\\mu}{\\sigma}\\right)\\right].\n$$\n\n**解题思路：** 两个独立连续随机变量的和用密度卷积；利用均匀密度的有限支持缩短积分区间，再标准化成正态分布函数。\n\n**详细解答：** $f_X(x)=\\dfrac1{\\sigma\\sqrt{2\\pi}}e^{-(x-\\mu)^2/(2\\sigma^2)}$，$f_Y(y)=1/(2\\pi)$ 在 $[-\\pi,\\pi]$ 上成立、区间外为零，$\\sigma>0$。独立性使联合密度等于两个密度的乘积，因此\n\n$$\nf_Z(z)=\\int_{\\mathbb R}f_X(z-y)f_Y(y)\\,\\mathrm dy\n=\\frac1{2\\pi}\\int_{-\\pi}^{\\pi}\\frac1{\\sigma\\sqrt{2\\pi}}e^{-(z-y-\\mu)^2/(2\\sigma^2)}\\,\\mathrm dy.\n$$\n\n令 $t=(z-y-\\mu)/\\sigma$，则 $\\mathrm dy=-\\sigma\\mathrm dt$。$y=-\\pi$ 对应较大上限 $(z+\\pi-\\mu)/\\sigma$，$y=\\pi$ 对应较小下限 $(z-\\pi-\\mu)/\\sigma$；交换上下限吸收负号，就得到两个 $\\Phi$ 的差。",
        "difficulty": "中等",
        "tags": [
          "1992真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "两个及多个随机变量简单函数的分布"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1994",
    "year": 1994,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1994 早年真题",
    "title": "1994 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 22 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1994 年全国考研数学一完整原卷真题，包含填空 8 题、选择 5 题与解答 9 题（满分 100 分 · 22 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1994 年真题及答案解析 https://shuatigo.com/exams/math1/years/1994/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1994-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "blank",
        "question": "【1994 考研数学一真题 · 第1题】\n（1）$\\displaystyle\\lim_{x\\to0}\\cot x\\left(\\frac1{\\sin x}-\\frac1x\\right)=$ ______。",
        "correctAnswer": "$\\displaystyle\\frac16$",
        "explanation": "#### （1）\n\n**答案：** $\\displaystyle\\frac16$。\n\n**解题思路：** 先把括号内的两个分式通分，使相减产生的高阶小量 $x-\\sin x$ 显现出来。由于分母的主要部分为三阶小量，需要使用 $\\sin x$ 的三阶展开。\n\n**详细解答：** 利用 $\\cot x=\\cos x/\\sin x$，原式可写成\n\n$$\n\\cot x\\left(\\frac1{\\sin x}-\\frac1x\\right)\n=\\frac{\\cos x}{\\sin x}\\cdot\\frac{x-\\sin x}{x\\sin x}\n=\\frac{\\cos x(x-\\sin x)}{x\\sin^2x}.\n$$\n\n当 $x\\to0$ 时，泰勒公式给出\n\n$$\n\\sin x=x-\\frac{x^3}{6}+o(x^3),\\qquad\nx-\\sin x=\\frac{x^3}{6}+o(x^3).\n$$\n\n这里 $o(x^3)$ 表示除以 $x^3$ 后趋于零的余项。于是\n\n$$\n\\frac{\\cos x(x-\\sin x)}{x\\sin^2x}\n=\\cos x\\cdot\\frac{x-\\sin x}{x^3}\\cdot\\left(\\frac{x}{\\sin x}\\right)^2\n\\longrightarrow1\\cdot\\frac16\\cdot1=\\frac16.\n$$\n\n**易错点：** 在 $1/\\sin x-1/x$ 中，两个主要项相消，不能分别用 $\\sin x\\sim x$ 后直接把差写成零。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "等价无穷小求极限"
        ]
      },
      {
        "id": "m1-1994-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "曲面切平面与法线",
        "type": "blank",
        "question": "【1994 考研数学一真题 · 第2题】\n（2）曲面 $z-e^z+2xy=3$ 在点 $(1,2,0)$ 处的切平面方程为 ______。",
        "correctAnswer": "$2x+y-4=0$",
        "explanation": "#### （2）\n\n**答案：** 切平面方程为 $2x+y-4=0$。\n\n**解题思路：** 曲面由隐式方程给出，可把左端减去右端记为 $F(x,y,z)$。在曲面上一点，非零梯度 $\\nabla F$ 是切平面的法向量。\n\n**详细解答：** 令\n\n$$\nF(x,y,z)=z-e^z+2xy-3.\n$$\n\n首先验证 $F(1,2,0)=0-1+4-3=0$，所以所给点在曲面上。三个偏导数分别为\n\n$$\nF_x=2y,\\qquad F_y=2x,\\qquad F_z=1-e^z.\n$$\n\n在点 $(1,2,0)$ 处，\n\n$$\n\\nabla F(1,2,0)=(4,2,0)\\ne(0,0,0).\n$$\n\n因此可以使用隐式曲面的切平面公式：\n\n$$\nF_x(1,2,0)(x-1)+F_y(1,2,0)(y-2)+F_z(1,2,0)(z-0)=0.\n$$\n\n代入后得 $4(x-1)+2(y-2)=0$，约去公因子 $2$，得到\n\n$$\n2x+y-4=0.\n$$",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "曲面切平面与法线"
        ]
      },
      {
        "id": "m1-1994-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "blank",
        "question": "【1994 考研数学一真题 · 第3题】\n（3）设 $u=e^{-x}\\sin\\frac{x}{y}$，则 $\\displaystyle\\frac{\\partial^2u}{\\partial x\\partial y}$ 在点 $\\left(2,\\frac1\\pi\\right)$ 处的值为 ______。",
        "correctAnswer": "$\\displaystyle\\frac{\\pi^2}{e^2}$",
        "explanation": "#### （3）\n\n**答案：** $\\displaystyle\\frac{\\pi^2}{e^2}$。\n\n**解题思路：** 指数因子和三角因子都依赖 $x$，先对 $x$ 求导要使用乘积法则；随后对 $y$ 求导时，要同时处理 $1/y$ 和 $x/y$。所给点满足 $x/y=2\\pi$，最后可利用三角函数的特殊值。\n\n**详细解答：** 在 $y\\ne0$ 的区域内，$u=e^{-x}\\sin(x/y)$ 具有连续的二阶偏导数。先求\n\n$$\nu_x=e^{-x}\\left(-\\sin\\frac xy+\\frac1y\\cos\\frac xy\\right).\n$$\n\n对 $y$ 求导时，$e^{-x}$ 是常数，且\n\n$$\n\\frac{\\partial}{\\partial y}\\left(-\\sin\\frac xy\\right)\n=\\frac{x}{y^2}\\cos\\frac xy,\n$$\n\n$$\n\\frac{\\partial}{\\partial y}\\left(\\frac1y\\cos\\frac xy\\right)\n=-\\frac1{y^2}\\cos\\frac xy+\\frac{x}{y^3}\\sin\\frac xy.\n$$\n\n把两项相加，得\n\n$$\nu_{xy}=e^{-x}\\left[\\frac{x-1}{y^2}\\cos\\frac xy+\\frac{x}{y^3}\\sin\\frac xy\\right].\n$$\n\n代入 $x=2$、$y=1/\\pi$，有 $x/y=2\\pi$，从而\n\n$$\nu_{xy}\\left(2,\\frac1\\pi\\right)\n=e^{-2}\\left[(2-1)\\pi^2\\cos2\\pi+2\\pi^3\\sin2\\pi\\right]\n=\\frac{\\pi^2}{e^2}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1994-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二重积分计算：直角坐标、极坐标",
        "type": "blank",
        "question": "【1994 考研数学一真题 · 第4题】\n（4）设区域 $D$ 为 $x^2+y^2\\le R^2$，则 $\\displaystyle\\iint_D\\left(\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\right)\\,dx\\,dy=$ ______。",
        "correctAnswer": "$\\displaystyle\\frac{\\pi R^4}{4}\\left(\\frac1{a^2}+\\frac1{b^2}\\right)$",
        "explanation": "#### （4）\n\n**答案：** $\\displaystyle\\frac{\\pi R^4}{4}\\left(\\frac1{a^2}+\\frac1{b^2}\\right)$，其中题中分母要求 $a,b\\ne0$。\n\n**解题思路：** 区域 $D$ 是以原点为圆心的圆盘，交换 $x,y$ 后区域不变，因此 $x^2$ 与 $y^2$ 在该区域上的积分相等。先求二者之和，再按系数相加。\n\n**详细解答：** 记\n\n$$\nJ_x=\\iint_Dx^2\\,dx\\,dy,\\qquad J_y=\\iint_Dy^2\\,dx\\,dy.\n$$\n\n由圆盘的对称性，$J_x=J_y$。使用极坐标\n\n$$\nx=r\\cos\\theta,\\qquad y=r\\sin\\theta,\n$$\n\n则 $x^2+y^2=r^2$，面积元为 $dx\\,dy=r\\,dr\\,d\\theta$。圆盘半径为 $|R|$，区域范围为 $0\\le r\\le|R|$、$0\\le\\theta\\le2\\pi$。因此\n\n$$\nJ_x+J_y\n=\\iint_D(x^2+y^2)\\,dx\\,dy\n=\\int_0^{2\\pi}\\int_0^{|R|}r^3\\,dr\\,d\\theta\n=2\\pi\\cdot\\frac{|R|^4}{4}=\\frac{\\pi R^4}{2}.\n$$\n\n由 $J_x=J_y$ 得 $J_x=J_y=\\pi R^4/4$，所以\n\n$$\n\\iint_D\\left(\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\right)\\,dx\\,dy\n=\\frac{J_x}{a^2}+\\frac{J_y}{b^2}\n=\\frac{\\pi R^4}{4}\\left(\\frac1{a^2}+\\frac1{b^2}\\right).\n$$",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二重积分计算：直角坐标、极坐标",
          "二重积分概念与性质"
        ]
      },
      {
        "id": "m1-1994-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "方阵的幂与方阵乘积行列式",
        "type": "blank",
        "question": "【1994 考研数学一真题 · 第5题】\n（5）已知 $\\alpha=(1,2,3)$、$\\beta=\\left(1,\\frac12,\\frac13\\right)$，设 $A=\\alpha^T\\beta$，其中 $\\alpha^T$ 是 $\\alpha$ 的转置，则 $A^n=$ ______。",
        "correctAnswer": "$A^n=3^{n-1}A$",
        "explanation": "#### （5）\n\n**答案：** 对正整数 $n$，\n\n$$\nA^n=3^{n-1}A\n=3^{n-1}\\begin{pmatrix}\n1&\\frac12&\\frac13\\\\\n2&1&\\frac23\\\\\n3&\\frac32&1\n\\end{pmatrix}.\n$$\n\n**解题思路：** $A$ 是一个列向量与一个行向量的乘积。计算 $A^2$ 时，利用矩阵乘法的结合律，把中间的“行向量乘列向量”化为一个数，就能得到矩阵幂的递推关系。\n\n**详细解答：** $\\alpha^T$ 是 $3\\times1$ 列向量，$\\beta$ 是 $1\\times3$ 行向量，所以 $A=\\alpha^T\\beta$ 是 $3\\times3$ 矩阵，具体为\n\n$$\nA=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}\n\\begin{pmatrix}1&\\frac12&\\frac13\\end{pmatrix}\n=\\begin{pmatrix}\n1&\\frac12&\\frac13\\\\\n2&1&\\frac23\\\\\n3&\\frac32&1\n\\end{pmatrix}.\n$$\n\n反过来相乘，$\\beta\\alpha^T$ 是 $1\\times1$ 矩阵，即数\n\n$$\n\\beta\\alpha^T=1\\cdot1+\\frac12\\cdot2+\\frac13\\cdot3=3.\n$$\n\n于是\n\n$$\nA^2=(\\alpha^T\\beta)(\\alpha^T\\beta)\n=\\alpha^T(\\beta\\alpha^T)\\beta=3\\alpha^T\\beta=3A.\n$$\n\n$n=1$ 时 $A^n=3^{n-1}A$ 成立。若 $A^n=3^{n-1}A$，则\n\n$$\nA^{n+1}=A^nA=3^{n-1}A^2=3^nA.\n$$\n\n由数学归纳法，公式对所有正整数 $n$ 成立；若取 $n=0$，应另用 $A^0=I_3$。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "方阵的幂与方阵乘积行列式",
          "矩阵乘法及运算规律"
        ]
      },
      {
        "id": "m1-1994-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "定积分概念与性质",
        "type": "choice",
        "question": "【1994 考研数学一真题 · 第6题】\n（1）设\n\n$$\nM=\\int_{-\\pi/2}^{\\pi/2}\\frac{\\sin x}{1+x^2}\\cos^4x\\,dx,\\qquad\nN=\\int_{-\\pi/2}^{\\pi/2}(\\sin^3x+\\cos^4x)\\,dx,\n$$\n\n$$\nP=\\int_{-\\pi/2}^{\\pi/2}(x^2\\sin^3x-\\cos^4x)\\,dx,\n$$\n\n则有（　）。",
        "correctAnswer": "D",
        "explanation": "#### （1）\n\n**答案：** D，即 $P<M<N$。\n\n**解题思路：** 三个积分的上下限关于原点对称。先检查被积函数的奇偶性，奇函数在对称区间上的积分为零，剩下的正项便能决定大小关系。\n\n**详细解答：** $\\sin x$ 是奇函数，$1/(1+x^2)$ 与 $\\cos^4x$ 都是偶函数，因此\n\n$$\n\\frac{\\sin x}{1+x^2}\\cos^4x\n$$\n\n是奇函数，故 $M=0$。同理，$\\sin^3x$ 与 $x^2\\sin^3x$ 都是奇函数，在 $[-\\pi/2,\\pi/2]$ 上积分为零。记\n\n$$\nJ=\\int_{-\\pi/2}^{\\pi/2}\\cos^4x\\,dx.\n$$\n\n$\\cos^4x\\ge0$，且在区间内部为正，所以 $J>0$。于是\n\n$$\nN=J>0,\\qquad P=-J<0,\\qquad M=0,\n$$\n\n得到 $P<M<N$，选 D。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $N<P<M$",
          "B. $M<P<N$",
          "C. $N<M<P$",
          "D. $P<M<N$"
        ],
        "keyPoints": [
          "定积分概念与性质"
        ]
      },
      {
        "id": "m1-1994-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "偏导数概念与计算",
        "type": "choice",
        "question": "【1994 考研数学一真题 · 第7题】\n（2）二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处两个偏导数 $f_x'(x_0,y_0)$、$f_y'(x_0,y_0)$ 存在是 $f(x,y)$ 在该点连续的（　）。",
        "correctAnswer": "D",
        "explanation": "#### （2）\n\n**答案：** D，即两个偏导数存在既不是连续的充分条件，也不是连续的必要条件。\n\n**解题思路：** 充分条件要求“偏导数存在就一定连续”，必要条件要求“连续就一定有偏导数”。分别找一个反例，即可否定这两个方向。\n\n**详细解答：** 先说明条件不充分。定义\n\n$$\nf(x,y)=\\begin{cases}\n\\dfrac{xy}{x^2+y^2},&(x,y)\\ne(0,0),\\\\\n0,&(x,y)=(0,0).\n\\end{cases}\n$$\n\n沿两条坐标轴，$f(h,0)=f(0,h)=0$，所以由偏导数定义，\n\n$$\nf_x(0,0)=\\lim_{h\\to0}\\frac{f(h,0)-f(0,0)}h=0,\n$$\n\n$$\nf_y(0,0)=\\lim_{h\\to0}\\frac{f(0,h)-f(0,0)}h=0.\n$$\n\n但沿直线 $y=x$，当 $x\\ne0$ 时，\n\n$$\nf(x,x)=\\frac{x^2}{2x^2}=\\frac12.\n$$\n\n这条路径上的极限不是 $f(0,0)=0$，故函数在原点不连续。\n\n再说明条件不必要。取 $g(x,y)=|x|+|y|$。由于 $|x|+|y|\\to0$，它在原点连续，但\n\n$$\n\\frac{g(h,0)-g(0,0)}h=\\frac{|h|}{h}\n$$\n\n从右侧趋于 $1$、从左侧趋于 $-1$，所以 $g_x(0,0)$ 不存在；$g_y(0,0)$ 同样不存在。因此两种条件之间的两个蕴含方向都不成立，选 D。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 充分条件但非必要条件",
          "B. 必要条件但非充分条件",
          "C. 充分必要条件",
          "D. 既非充分条件又非必要条件"
        ],
        "keyPoints": [
          "偏导数概念与计算",
          "二元函数极限与连续性"
        ]
      },
      {
        "id": "m1-1994-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "任意项级数：绝对收敛、条件收敛",
        "type": "choice",
        "question": "【1994 考研数学一真题 · 第8题】\n（3）设常数 $\\lambda>0$，且级数 $\\displaystyle\\sum_{n=1}^\\infty a_n^2$ 收敛，则级数 $\\displaystyle\\sum_{n=1}^\\infty(-1)^n\\frac{|a_n|}{\\sqrt{n^2+\\lambda}}$（　）。",
        "correctAnswer": "C",
        "explanation": "#### （3）\n\n**答案：** C，原级数绝对收敛。\n\n**解题思路：** 已知 $\\sum a_n^2$ 收敛，应把绝对值项 $|a_n|/\\sqrt{n^2+\\lambda}$ 估计为两个平方项之和，再与已知收敛级数及 $p$ 级数 $\\sum1/n^2$ 比较。\n\n**详细解答：** 对任意实数 $u,v$，由 $(u-v)^2\\ge0$ 可得 $2uv\\le u^2+v^2$。取\n\n$$\nu=|a_n|,\\qquad v=\\frac1{\\sqrt{n^2+\\lambda}},\n$$\n\n便有\n\n$$\n0\\le\\frac{|a_n|}{\\sqrt{n^2+\\lambda}}\n\\le\\frac12\\left(a_n^2+\\frac1{n^2+\\lambda}\\right).\n$$\n\n由于 $\\lambda>0$，\n\n$$\n0<\\frac1{n^2+\\lambda}\\le\\frac1{n^2}.\n$$\n\n$\\sum1/n^2$ 收敛，所以由比较判别法，$\\sum1/(n^2+\\lambda)$ 收敛。题设又给出 $\\sum a_n^2$ 收敛，故上面的非负上界组成一个收敛级数，从而\n\n$$\n\\sum_{n=1}^{\\infty}\\left|(-1)^n\\frac{|a_n|}{\\sqrt{n^2+\\lambda}}\\right|\n=\\sum_{n=1}^{\\infty}\\frac{|a_n|}{\\sqrt{n^2+\\lambda}}<\\infty.\n$$\n\n这正是绝对收敛的定义，选 C。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 发散",
          "B. 条件收敛",
          "C. 绝对收敛",
          "D. 收敛性与 $\\lambda$ 有关"
        ],
        "keyPoints": [
          "任意项级数：绝对收敛、条件收敛",
          "几何级数、p 级数敛散性",
          "正项级数判别法：比较、比值、根值、积分"
        ]
      },
      {
        "id": "m1-1994-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "等价无穷小求极限",
        "type": "choice",
        "question": "【1994 考研数学一真题 · 第9题】\n（4）设\n\n$$\n\\lim_{x\\to0}\\frac{a\\tan x+b(1-\\cos x)}{c\\ln(1-2x)+d(1-e^{-x^2})}=2,\n\\qquad a^2+c^2\\ne0,\n$$\n\n则必有（　）。",
        "correctAnswer": "D",
        "explanation": "#### （4）\n\n**答案：** D，即必有 $a=-4c$。\n\n**解题思路：** $\\tan x$ 和 $\\ln(1-2x)$ 的首项是一次项，另两项从二次项开始。先确认分母的一次项不能消失，再比较分子与分母的一次项系数。\n\n**详细解答：** 在 $x=0$ 附近，\n\n$$\n\\tan x=x+O(x^3),\\qquad 1-\\cos x=\\frac{x^2}{2}+O(x^4),\n$$\n\n$$\n\\ln(1-2x)=-2x+O(x^2),\\qquad\n1-e^{-x^2}=x^2+O(x^4).\n$$\n\n若 $c=0$，由 $a^2+c^2\\ne0$ 得 $a\\ne0$。此时分子为 $ax+O(x^2)$。若 $d\\ne0$，分母为 $dx^2+O(x^4)$，商的主要部分是 $a/(dx)$，不可能趋于有限值 $2$；若 $d=0$，分母恒为零，商也不能具有题设极限。因此必有 $c\\ne0$。\n\n分子分母同除以 $x$，则\n\n$$\n\\lim_{x\\to0}\\frac{a\\tan x+b(1-\\cos x)}{c\\ln(1-2x)+d(1-e^{-x^2})}\n=\\frac{a}{-2c}=2,\n$$\n\n故 $a=-4c$，选 D。二次项的系数 $b,d$ 不影响这个极限，因而 A、B 不是必然结论；例如取 $c=1,a=-4,b=1,d=0$，极限仍为 $2$，但 $b\\ne\\pm4d$。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $b=4d$",
          "B. $b=-4d$",
          "C. $a=4c$",
          "D. $a=-4c$"
        ],
        "keyPoints": [
          "等价无穷小求极限",
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）"
        ]
      },
      {
        "id": "m1-1994-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量组线性相关与线性无关：概念、性质、判别",
        "type": "choice",
        "question": "【1994 考研数学一真题 · 第10题】\n（5）已知向量组 $\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$ 线性无关，则向量组（　）。",
        "correctAnswer": "C",
        "explanation": "#### （5）\n\n**答案：** C，该选项中的四个向量线性无关。\n\n**解题思路：** 原向量 $\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$ 线性无关，所以它们的线性组合等于零时，每个系数都必须为零。将候选向量组的线性关系按原向量展开，即可判断。\n\n**详细解答：** 对 C 中的向量，设\n\n$$\nk_1(\\alpha_1+\\alpha_2)+k_2(\\alpha_2+\\alpha_3)\n+k_3(\\alpha_3+\\alpha_4)+k_4(\\alpha_4-\\alpha_1)=0.\n$$\n\n合并同类向量，得\n\n$$\n(k_1-k_4)\\alpha_1+(k_1+k_2)\\alpha_2\n+(k_2+k_3)\\alpha_3+(k_3+k_4)\\alpha_4=0.\n$$\n\n由原向量组线性无关，有\n\n$$\nk_1-k_4=0,\\quad k_1+k_2=0,\\quad k_2+k_3=0,\\quad k_3+k_4=0.\n$$\n\n前三式依次给出 $k_4=k_1$、$k_2=-k_1$、$k_3=k_1$，代入第四式得到 $2k_1=0$。于是四个系数全部为零，因此 C 中的向量组线性无关。\n\n其他选项均有明确的非零系数关系：\n\n$$\n\\begin{aligned}\n\\text{A：}\\;&(\\alpha_1+\\alpha_2)-(\\alpha_2+\\alpha_3)\n+(\\alpha_3+\\alpha_4)-(\\alpha_4+\\alpha_1)=0;\\\\\n\\text{B：}\\;&(\\alpha_1-\\alpha_2)+(\\alpha_2-\\alpha_3)\n+(\\alpha_3-\\alpha_4)+(\\alpha_4-\\alpha_1)=0;\\\\\n\\text{D：}\\;&(\\alpha_1+\\alpha_2)-(\\alpha_2+\\alpha_3)\n+(\\alpha_3-\\alpha_4)+(\\alpha_4-\\alpha_1)=0.\n\\end{aligned}\n$$\n\n所以 A、B、D 的向量组都线性相关，唯一正确选项为 C。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\alpha_1+\\alpha_2,\\alpha_2+\\alpha_3,\\alpha_3+\\alpha_4,\\alpha_4+\\alpha_1$ 线性无关",
          "B. $\\alpha_1-\\alpha_2,\\alpha_2-\\alpha_3,\\alpha_3-\\alpha_4,\\alpha_4-\\alpha_1$ 线性无关",
          "C. $\\alpha_1+\\alpha_2,\\alpha_2+\\alpha_3,\\alpha_3+\\alpha_4,\\alpha_4-\\alpha_1$ 线性无关",
          "D. $\\alpha_1+\\alpha_2,\\alpha_2+\\alpha_3,\\alpha_3-\\alpha_4,\\alpha_4-\\alpha_1$ 线性无关"
        ],
        "keyPoints": [
          "向量组线性相关与线性无关：概念、性质、判别"
        ]
      },
      {
        "id": "m1-1994-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "参数方程求导",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第11题】\n（1）设\n\n$$\n\\begin{cases}\nx=\\cos(t^2),\\\\\ny=t\\cos(t^2)-\\displaystyle\\int_1^{t^2}\\frac{\\cos u}{2\\sqrt u}\\,du.\n\\end{cases}\n$$\n\n求 $\\displaystyle\\frac{dy}{dx}$、$\\displaystyle\\frac{d^2y}{dx^2}$ 在 $t=\\sqrt{\\frac\\pi2}$ 时的值。",
        "correctAnswer": "在 $t=\\sqrt{\\pi/2}$ 时，；$\\sqrt{\\frac\\pi2}$；$-\\frac1{\\sqrt{2\\pi}}.$",
        "explanation": "#### （1）\n\n**答案：** 在 $t=\\sqrt{\\pi/2}$ 时，\n\n$$\n\\frac{dy}{dx}=\\sqrt{\\frac\\pi2},\\qquad\n\\frac{d^2y}{dx^2}=-\\frac1{\\sqrt{2\\pi}}.\n$$\n\n**解题思路：** 对参数方程先分别求 $dx/dt$ 和 $dy/dt$，一阶导数是二者之比。求二阶导数时，仍需把对 $t$ 的导数除以 $dx/dt$，不能直接把 $d^2y/dt^2$ 当成 $d^2y/dx^2$。\n\n**详细解答：** 记所求参数值为 $t_0=\\sqrt{\\pi/2}$。在 $t_0$ 的足够小邻域内 $t>0$，所以 $\\sqrt{t^2}=t$。对 $x=\\cos(t^2)$ 求导，得\n\n$$\n\\frac{dx}{dt}=-2t\\sin(t^2).\n$$\n\n由变上限积分求导公式和链式法则，\n\n$$\n\\frac{d}{dt}\\int_1^{t^2}\\frac{\\cos u}{2\\sqrt u}\\,du\n=\\frac{\\cos(t^2)}{2\\sqrt{t^2}}\\cdot2t\n=\\cos(t^2).\n$$\n\n对 $y$ 中的乘积求导，再减去上述积分的导数，得到\n\n$$\n\\frac{dy}{dt}\n=\\cos(t^2)-2t^2\\sin(t^2)-\\cos(t^2)\n=-2t^2\\sin(t^2).\n$$\n\n在 $t_0$ 处，$\\sin(t_0^2)=1$，所以 $dx/dt=-2t_0\\ne0$，可在附近将 $y$ 看作 $x$ 的函数。于是\n\n$$\n\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=t,\n$$\n\n$$\n\\frac{d^2y}{dx^2}\n=\\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)\n=\\frac{d(dy/dx)/dt}{dx/dt}\n=-\\frac1{2t\\sin(t^2)}.\n$$\n\n代入 $t_0$ 后，\n\n$$\n\\left.\\frac{dy}{dx}\\right|_{t=t_0}=t_0=\\sqrt{\\frac\\pi2},\\qquad\n\\left.\\frac{d^2y}{dx^2}\\right|_{t=t_0}\n=-\\frac1{2\\sqrt{\\pi/2}}=-\\frac1{\\sqrt{2\\pi}}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "参数方程求导",
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1994-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "简单函数间接幂级数展开",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第12题】\n（2）将函数 $\\displaystyle f(x)=\\frac14\\ln\\frac{1+x}{1-x}+\\frac12\\arctan x-x$ 展开成 $x$ 的幂级数。",
        "correctAnswer": "$f(x)=\\sum_{n=1}^{\\infty}\\frac{x^{4n+1}}{4n+1}\n=\\frac{x^5}{5}+\\frac{x^9}{9}+\\frac{x^{13}}{13}+\\cdots,\n\\qquad -1<x<1.$",
        "explanation": "#### （2）\n\n**答案：**\n\n$$\nf(x)=\\sum_{n=1}^{\\infty}\\frac{x^{4n+1}}{4n+1}\n=\\frac{x^5}{5}+\\frac{x^9}{9}+\\frac{x^{13}}{13}+\\cdots,\n\\qquad -1<x<1.\n$$\n\n**解题思路：** 对数和反正切的导数都是有理函数。先求 $f'(x)$，把它整理成几何级数，再从 $0$ 到 $x$ 逐项积分；用 $f(0)=0$ 确定常数项。\n\n**详细解答：** 在 $|x|<1$ 时，函数有定义，且\n\n$$\n\\begin{aligned}\nf'(x)\n&=\\frac14\\left(\\frac1{1+x}+\\frac1{1-x}\\right)\n+\\frac1{2(1+x^2)}-1\\\\\n&=\\frac1{2(1-x^2)}+\\frac1{2(1+x^2)}-1\\\\\n&=\\frac1{1-x^4}-1.\n\\end{aligned}\n$$\n\n当 $|x|<1$ 时，$|x^4|<1$，由几何级数公式\n\n$$\n\\frac1{1-x^4}=\\sum_{n=0}^{\\infty}x^{4n},\n$$\n\n因此 $f'(x)=\\sum_{n=1}^{\\infty}x^{4n}$。幂级数在收敛区间内部可以逐项积分，又因为 $f(0)=0$，所以\n\n$$\nf(x)=\\int_0^xf'(t)\\,dt\n=\\sum_{n=1}^{\\infty}\\int_0^xt^{4n}\\,dt\n=\\sum_{n=1}^{\\infty}\\frac{x^{4n+1}}{4n+1}.\n$$\n\n端点需单独检查。$x=1$ 时得到 $\\sum1/(4n+1)$，由于 $1/(4n+1)\\ge1/(5n)$，它发散；$x=-1$ 时所有项都是 $-1/(4n+1)$，同样发散。因此收敛区间为 $(-1,1)$。\n\n**易错点：** 在 $x=-1$ 时，指数 $4n+1$ 始终为奇数，项的符号始终为负，不能按交错级数处理。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "简单函数间接幂级数展开",
          "幂级数性质：连续性、逐项求导、逐项积分",
          "幂级数收敛半径、收敛区间、收敛域"
        ]
      },
      {
        "id": "m1-1994-13",
        "paperQuestionNumber": 13,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "有理函数、三角函数有理式、简单无理函数积分",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第13题】\n（3）求不定积分 $\\displaystyle\\int\\frac{dx}{\\sin2x+2\\sin x}$。",
        "correctAnswer": "$\\frac18\\tan^2\\frac x2+\\frac14\\ln\\left|\\tan\\frac x2\\right|+C.$",
        "explanation": "#### （3）\n\n**答案：**\n\n$$\n\\int\\frac{dx}{\\sin2x+2\\sin x}\n=\\frac18\\tan^2\\frac x2+\\frac14\\ln\\left|\\tan\\frac x2\\right|+C.\n$$\n\n**解题思路：** 先用二倍角公式把分母化为 $2\\sin x(1+\\cos x)$，再用半角正切代换将三角函数转为有理函数。\n\n**详细解答：** 由 $\\sin2x=2\\sin x\\cos x$，\n\n$$\n\\sin2x+2\\sin x=2\\sin x(1+\\cos x).\n$$\n\n令 $t=\\tan(x/2)$，则\n\n$$\n\\sin x=\\frac{2t}{1+t^2},\\qquad\n1+\\cos x=\\frac2{1+t^2},\\qquad\ndx=\\frac2{1+t^2}\\,dt.\n$$\n\n代入可得\n\n$$\n\\begin{aligned}\n\\int\\frac{dx}{2\\sin x(1+\\cos x)}\n&=\\int\\frac{2\\,dt/(1+t^2)}{8t/(1+t^2)^2}\\\\\n&=\\frac14\\int\\frac{1+t^2}{t}\\,dt\\\\\n&=\\frac14\\int\\left(t+\\frac1t\\right)\\,dt\\\\\n&=\\frac{t^2}{8}+\\frac14\\ln|t|+C.\n\\end{aligned}\n$$\n\n将 $t=\\tan(x/2)$ 代回，即得到答案。被积函数在 $x=k\\pi$（$k$ 为整数）处没有定义，所得原函数在各个相邻奇点之间的开区间内成立，积分常数可随区间不同而不同。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "有理函数、三角函数有理式、简单无理函数积分"
        ]
      },
      {
        "id": "m1-1994-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "第二类曲面积分：概念、性质、计算",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第14题】\n计算曲面积分\n\n$$\n\\iint_S\\frac{x\\,dy\\,dz+z^2\\,dx\\,dy}{x^2+y^2+z^2},\n$$\n\n其中 $S$ 是由曲面 $x^2+y^2=R^2$ 及两平面 $z=R$、$z=-R$（$R>0$）所围成立体表面的外侧。",
        "correctAnswer": "$\\displaystyle\\frac{\\pi^2R}{2}$",
        "explanation": "**答案：** $\\displaystyle\\frac{\\pi^2R}{2}$。\n\n**解题思路：** 这是有方向的第二类曲面积分，积分面是圆柱的侧面、上底面和下底面的并。把它写成向量场的通量，分别依据各部分的外法向计算；上下底面的贡献恰好抵消。\n\n**详细解答：** 记向量场为\n\n$$\n\\boldsymbol F(x,y,z)=\\left(\\frac{x}{x^2+y^2+z^2},\\ 0,\\ \\frac{z^2}{x^2+y^2+z^2}\\right).\n$$\n\n题目积分就是 $\\boldsymbol F$ 穿过 $S$ 外侧的通量。把 $S$ 分成侧面 $S_0$、上底面 $S_+$ 和下底面 $S_-$。\n\n在上底面 $z=R$ 上，外单位法向为 $(0,0,1)$；在下底面 $z=-R$ 上，外单位法向为 $(0,0,-1)$。两者在 $xy$ 平面上的投影均为圆盘 $D_0:x^2+y^2\\le R^2$。于是\n\n$$\nI_+=\\iint_{D_0}\\frac{R^2}{x^2+y^2+R^2}\\,dx\\,dy,\n$$\n\n$$\nI_-=-\\iint_{D_0}\\frac{R^2}{x^2+y^2+R^2}\\,dx\\,dy,\n$$\n\n故 $I_++I_-=0$。\n\n侧面参数化为\n\n$$\n\\boldsymbol r(\\theta,z)=(R\\cos\\theta,R\\sin\\theta,z),\n\\qquad 0\\le\\theta\\le2\\pi,\\quad -R\\le z\\le R.\n$$\n\n计算参数曲面的有向面积向量：\n\n$$\n\\boldsymbol r_\\theta=(-R\\sin\\theta,R\\cos\\theta,0),\\qquad\n\\boldsymbol r_z=(0,0,1),\n$$\n\n$$\n\\boldsymbol r_\\theta\\times\\boldsymbol r_z=(R\\cos\\theta,R\\sin\\theta,0).\n$$\n\n该向量沿水平方向指向圆柱外侧，与题目方向一致。侧面上 $x^2+y^2+z^2=R^2+z^2$，因此\n\n$$\n\\begin{aligned}\nI_0\n&=\\int_{-R}^R\\int_0^{2\\pi}\n\\boldsymbol F(\\boldsymbol r)\\cdot\n(\\boldsymbol r_\\theta\\times\\boldsymbol r_z)\\,d\\theta\\,dz\\\\\n&=\\int_{-R}^R\\int_0^{2\\pi}\n\\frac{R^2\\cos^2\\theta}{R^2+z^2}\\,d\\theta\\,dz\\\\\n&=\\pi R^2\\int_{-R}^R\\frac{dz}{R^2+z^2}.\n\\end{aligned}\n$$\n\n其中用到了 $\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta=\\pi$。又因为 $R>0$，\n\n$$\n\\int_{-R}^R\\frac{dz}{R^2+z^2}\n=\\left[\\frac1R\\arctan\\frac zR\\right]_{-R}^R\n=\\frac1R\\left(\\frac\\pi4+\\frac\\pi4\\right)=\\frac\\pi{2R}.\n$$\n\n最终\n\n$$\nI=I_0+I_++I_-=\\pi R^2\\cdot\\frac\\pi{2R}=\\frac{\\pi^2R}{2}.\n$$\n\n**易错点：** 下底面的外法向向下，必须带负号；虽然两底面都有 $z^2=R^2$，它们的有向通量仍相互抵消。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "第二类曲面积分：概念、性质、计算",
          "两类曲面积分的关系"
        ]
      },
      {
        "id": "m1-1994-15",
        "paperQuestionNumber": 15,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第15题】\n设 $f(x)$ 具有二阶连续导数，$f(0)=0$、$f'(0)=1$，且\n\n$$\n[xy(x+y)-f(x)y]\\,dx+[f'(x)+x^2y]\\,dy=0\n$$\n\n为一全微分方程，求 $f(x)$ 及此全微分方程的通解。",
        "correctAnswer": "$f(x)=2\\cos x+\\sin x+x^2-2;$；原全微分方程的通解为；$C.=-2y\\sin x+y\\cos x+2xy+\\frac{x^2y^2}{2}$",
        "explanation": "**答案：**\n\n$$\nf(x)=2\\cos x+\\sin x+x^2-2;\n$$\n\n原全微分方程的通解为\n\n$$\n-2y\\sin x+y\\cos x+2xy+\\frac{x^2y^2}{2}=C.\n$$\n\n**解题思路：** 全微分方程的两个系数必须满足交叉偏导相等，由此得到关于 $f$ 的二阶常系数微分方程。求出满足初值的 $f$ 后，再找一个势函数 $F(x,y)$，使其全微分恰好等于原式。\n\n**详细解答：** 记\n\n$$\nP(x,y)=xy(x+y)-f(x)y=x^2y+xy^2-f(x)y,\n$$\n\n$$\nQ(x,y)=f'(x)+x^2y.\n$$\n\n由于 $f$ 有二阶连续导数，$P,Q$ 的相关偏导连续。原式为全微分方程，故 $P_y=Q_x$。分别计算：\n\n$$\nP_y=x^2+2xy-f(x),\\qquad Q_x=f''(x)+2xy.\n$$\n\n消去相同的 $2xy$，得到\n\n$$\nf''(x)+f(x)=x^2.\n$$\n\n对应的齐次方程 $f''+f=0$ 的通解是 $C_1\\cos x+C_2\\sin x$。右端为二次多项式，设特解为 $ax^2+bx+c$，代入后有\n\n$$\nax^2+bx+c+2a=x^2.\n$$\n\n比较系数，得 $a=1,b=0,c=-2$，所以\n\n$$\nf(x)=C_1\\cos x+C_2\\sin x+x^2-2.\n$$\n\n由 $f(0)=0$，得 $C_1-2=0$，即 $C_1=2$；对上式求导后代入 $f'(0)=1$，得 $C_2=1$。因此\n\n$$\nf(x)=2\\cos x+\\sin x+x^2-2,\\qquad\nf'(x)=-2\\sin x+\\cos x+2x.\n$$\n\n下面求势函数。要求 $F_y=Q$，对 $y$ 积分时把 $x$ 看作常数：\n\n$$\nF(x,y)=yf'(x)+\\frac{x^2y^2}{2}+h(x).\n$$\n\n这里“积分常数”可以是只依赖 $x$ 的函数 $h(x)$。再对 $x$ 求导，并用 $f''=x^2-f$：\n\n$$\nF_x=yf''(x)+xy^2+h'(x)\n=y[x^2-f(x)]+xy^2+h'(x).\n$$\n\n与 $P=y[x^2-f(x)]+xy^2$ 比较，为使 $F_x=P$，必须有 $h'(x)=0$。其常数可并入通解常数 $C$，故可取\n\n$$\nF(x,y)=yf'(x)+\\frac{x^2y^2}{2}.\n$$\n\n原方程即 $dF=0$，所以 $F=C$。代入 $f'(x)$，得到答案中的隐式通解。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
          "全微分方程"
        ]
      },
      {
        "id": "m1-1994-16",
        "paperQuestionNumber": 16,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "任意项级数：绝对收敛、条件收敛",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第16题】\n设 $f(x)$ 在点 $x=0$ 的某一邻域内具有二阶连续导数，且 $\\displaystyle\\lim_{x\\to0}\\frac{f(x)}x=0$，证明级数 $\\displaystyle\\sum_{n=1}^\\infty f\\left(\\frac1n\\right)$ 绝对收敛。",
        "correctAnswer": "级数 $\\displaystyle\\sum_{n=1}^{\\infty}f(1/n)$ 绝对收敛，即 $\\displaystyle\\sum_{n=1}^{\\infty}|f(1/n)|<\\infty$",
        "explanation": "**答案：** 级数 $\\displaystyle\\sum_{n=1}^{\\infty}f(1/n)$ 绝对收敛，即 $\\displaystyle\\sum_{n=1}^{\\infty}|f(1/n)|<\\infty$。\n\n**解题思路：** 给定极限能推出 $f(0)=f'(0)=0$，因此 $f(x)$ 的常数项和一次项都消失。利用二阶泰勒公式将 $|f(x)|$ 控制在常数倍的 $x^2$ 以内，再与收敛级数 $\\sum1/n^2$ 比较。\n\n**详细解答：** 由题设，$f$ 在原点附近有二阶连续导数，特别地在原点连续。因为\n\n$$\nf(x)=x\\cdot\\frac{f(x)}x\\longrightarrow0\\qquad(x\\to0),\n$$\n\n连续性给出 $f(0)=0$。再由导数定义，\n\n$$\nf'(0)=\\lim_{x\\to0}\\frac{f(x)-f(0)}x\n=\\lim_{x\\to0}\\frac{f(x)}x=0.\n$$\n\n取 $\\delta>0$，使闭区间 $[-\\delta,\\delta]$ 位于题设邻域内部。$f''$ 在该闭区间上连续，因此有界；取常数 $M\\ge0$，使 $|f''(x)|\\le M$。\n\n对 $|x|\\le\\delta$ 使用带拉格朗日余项的泰勒公式，有介于 $0$ 与 $x$ 之间的 $\\xi_x$，使\n\n$$\nf(x)=f(0)+f'(0)x+\\frac{f''(\\xi_x)}2x^2\n=\\frac{f''(\\xi_x)}2x^2.\n$$\n\n所以\n\n$$\n|f(x)|\\le\\frac M2x^2.\n$$\n\n取足够大的正整数 $N$，使 $1/N\\le\\delta$。当 $n\\ge N$ 时，$1/n\\le\\delta$，故\n\n$$\n0\\le|f(1/n)|\\le\\frac{M}{2n^2}.\n$$\n\n因为 $\\sum_{n=N}^{\\infty}1/n^2$ 收敛，比较判别法说明 $\\sum_{n=N}^{\\infty}|f(1/n)|$ 收敛。加上前面有限个项不改变敛散性，因此原级数绝对收敛。\n\n**易错点：** 即使 $f''(0)=0$，上述有界估计仍成立；不能把 $f(1/n)$ 与零作等价无穷小比较。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "任意项级数：绝对收敛、条件收敛",
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "几何级数、p 级数敛散性"
        ]
      },
      {
        "id": "m1-1994-17",
        "paperQuestionNumber": 17,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "定积分几何应用：面积、弧长、体积、侧面积",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第17题】\n已知点 $A$ 与 $B$ 的直角坐标分别为 $(1,0,0)$ 与 $(0,1,1)$。线段 $AB$ 绕 $z$ 轴旋转一周所围成的旋转曲面为 $S$。求由 $S$ 及两平面 $z=0$、$z=1$ 所围成的立体体积。",
        "correctAnswer": "$\\displaystyle V=\\frac{2\\pi}{3}$",
        "explanation": "**答案：** $\\displaystyle V=\\frac{2\\pi}{3}$。\n\n**解题思路：** 绕 $z$ 轴旋转时，高度 $z$ 不变，点到 $z$ 轴的距离是该高度截面圆的半径。先把线段上的点写成以 $z$ 为参数的坐标，再用“截面积对高度积分”计算体积。\n\n**详细解答：** 线段从 $A=(1,0,0)$ 到 $B=(0,1,1)$，可参数化为\n\n$$\nA+t(B-A)=(1-t,t,t),\\qquad0\\le t\\le1.\n$$\n\n由于第三个坐标等于 $t$，可直接令 $t=z$，所以线段上的点为 $(1-z,z,z)$，其中 $0\\le z\\le1$。该点到 $z$ 轴的距离平方为\n\n$$\nr(z)^2=(1-z)^2+z^2.\n$$\n\n旋转一周后，曲面在高度 $z$ 处形成半径 $r(z)$ 的圆，所围立体的水平截面是这个圆内的圆盘，其面积为\n\n$$\nA(z)=\\pi r(z)^2=\\pi[(1-z)^2+z^2].\n$$\n\n因此\n\n$$\n\\begin{aligned}\nV&=\\int_0^1A(z)\\,dz\n=\\pi\\int_0^1(1-2z+2z^2)\\,dz\\\\\n&=\\pi\\left[z-z^2+\\frac23z^3\\right]_0^1\n=\\frac{2\\pi}{3}.\n\\end{aligned}\n$$\n\n**易错点：** 旋转半径是 $\\sqrt{x^2+y^2}$，在本题中是 $\\sqrt{(1-z)^2+z^2}$，不能只取 $x=1-z$ 或 $y=z$。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "定积分几何应用：面积、弧长、体积、侧面积",
          "球面、二次曲面、柱面、旋转曲面"
        ]
      },
      {
        "id": "m1-1994-18",
        "paperQuestionNumber": 18,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "齐次线性方程组基础解系、通解、解空间",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第18题】\n设四元线性齐次方程组①为\n\n$$\n\\begin{cases}\nx_1+x_2=0,\\\\\nx_2-x_4=0.\n\\end{cases}\n$$\n\n又已知某线性齐次方程组②的通解为 $k_1(0,1,1,0)^T+k_2(-1,2,2,1)^T$。\n\n（1）求线性方程组①的基础解系；\n\n（2）问线性方程组①和②是否有非零公共解？若有，求出所有非零公共解；若没有，说明理由。",
        "correctAnswer": "方程组①的一个基础解系为；$\\eta_1=(0,0,1,0)^T$；$\\eta_2=(-1,1,0,1)^T.$；两个方程组有非零公共解，所有非零公共解为；$k(-1,1,1,1)^T,\\qquad k\\ne0.$",
        "explanation": "#### （1）\n\n**答案：** 方程组①的一个基础解系为\n\n$$\n\\eta_1=(0,0,1,0)^T,\\qquad\\eta_2=(-1,1,0,1)^T.\n$$\n\n**解题思路：** 从两个方程中解出受约束的变量，把其余变量选为自由变量。分别令一个自由变量为 $1$、另一个为 $0$，即可得到基础解系。\n\n**详细解答：** 方程组①为\n\n$$\nx_1+x_2=0,\\qquad x_2-x_4=0.\n$$\n\n它给出 $x_1=-x_2$、$x_4=x_2$，而 $x_2,x_3$ 可以自由取值。令 $x_2=s,x_3=t$，则任意解向量为\n\n$$\n(x_1,x_2,x_3,x_4)^T=(-s,s,t,s)^T\n=t(0,0,1,0)^T+s(-1,1,0,1)^T.\n$$\n\n这说明 $\\eta_1,\\eta_2$ 生成方程组①的全部解。若 $c_1\\eta_1+c_2\\eta_2=0$，比较第三个分量得 $c_1=0$，比较第二个分量得 $c_2=0$，因此二者线性无关。它们构成一个基础解系。\n\n#### （2）\n\n**答案：** 两个方程组有非零公共解，所有非零公共解为\n\n$$\nk(-1,1,1,1)^T,\\qquad k\\ne0.\n$$\n\n**解题思路：** 方程组②的全部解已给出。公共解必须既是②的解，又满足①的两个方程，因此把②的通解代入①，求其参数需要满足的条件。\n\n**详细解答：** 方程组②的任意解为\n\n$$\n\\begin{aligned}\nx&=k_1(0,1,1,0)^T+k_2(-1,2,2,1)^T\\\\\n&=(-k_2,k_1+2k_2,k_1+2k_2,k_2)^T.\n\\end{aligned}\n$$\n\n代入①的第一个方程：\n\n$$\nx_1+x_2=-k_2+(k_1+2k_2)=k_1+k_2=0.\n$$\n\n代入第二个方程：\n\n$$\nx_2-x_4=(k_1+2k_2)-k_2=k_1+k_2=0.\n$$\n\n因此两个方程给出同一个条件 $k_1=-k_2$。令 $k_2=k$，则 $k_1=-k$，通解变成\n\n$$\nx=(-k,k,k,k)^T=k(-1,1,1,1)^T.\n$$\n\n反过来，这些向量取自②的通解，且满足①的两个方程，因此都是公共解。$k=0$ 对应零解；排除它后，便得到全部非零公共解。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "齐次线性方程组基础解系、通解、解空间"
        ]
      },
      {
        "id": "m1-1994-19",
        "paperQuestionNumber": 19,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "伴随矩阵与用伴随矩阵求逆",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第19题】\n设 $A$ 为 $n$ 阶非零方阵，$A^*$ 是 $A$ 的伴随矩阵，$A^T$ 是 $A$ 的转置矩阵。当 $A^*=A^T$ 时，证明 $|A|\\ne0$。",
        "correctAnswer": "$|A|\\ne0$；在实矩阵范围内，事实上有 $|A|>0$",
        "explanation": "**答案：** $|A|\\ne0$；在实矩阵范围内，事实上有 $|A|>0$。\n\n**解题思路：** 伴随矩阵由代数余子式转置而成，故 $A^*=A^T$ 表示每个元素都等于自己的代数余子式。沿一个含非零元素的行展开行列式，它就变成实数平方和，因此严格大于零。\n\n**详细解答：** 设 $A=(a_{ij})$，记 $a_{ij}$ 的代数余子式为 $C_{ij}$，即删去第 $i$ 行、第 $j$ 列所得子式乘上 $(-1)^{i+j}$。按伴随矩阵的定义，\n\n$$\n(A^*)_{ji}=C_{ij},\\qquad(A^T)_{ji}=a_{ij}.\n$$\n\n由 $A^*=A^T$，得对所有 $i,j$ 都有 $C_{ij}=a_{ij}$。\n\n因为 $A$ 是非零矩阵，至少存在一个非零元素。取包含该元素的第 $i$ 行，按该行展开行列式：\n\n$$\n|A|=\\sum_{j=1}^na_{ij}C_{ij}\n=\\sum_{j=1}^na_{ij}^2.\n$$\n\n这一行的元素均为实数，每个平方非负，且至少一个平方严格为正，所以\n\n$$\n|A|>0.\n$$\n\n因此 $|A|\\ne0$，从而 $A$ 可逆，命题得证。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "伴随矩阵与用伴随矩阵求逆",
          "行列式计算：性质化简、按行按列展开"
        ]
      },
      {
        "id": "m1-1994-20",
        "paperQuestionNumber": 20,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "概率加法、减法、乘法公式",
        "type": "blank",
        "question": "【1994 考研数学一真题 · 第20题】\n（1）已知 $A$、$B$ 两个事件满足条件 $P(AB)=P(\\overline A\\,\\overline B)$，且 $P(A)=p$，则 $P(B)=$ ______。",
        "correctAnswer": "$P(B)=1-p$",
        "explanation": "#### （1）\n\n**答案：** $P(B)=1-p$。\n\n**解题思路：** “$A,B$ 都不发生”是“$A,B$ 至少有一个发生”的对立事件。用德摩根律和并事件概率公式，将题设条件改写为 $P(A)$ 与 $P(B)$ 的关系。\n\n**详细解答：** 题中的 $AB$ 表示 $A\\cap B$。由德摩根律，\n\n$$\n\\overline A\\cap\\overline B=\\overline{A\\cup B}.\n$$\n\n因此\n\n$$\n\\begin{aligned}\nP(\\overline A\\,\\overline B)\n&=1-P(A\\cup B)\\\\\n&=1-P(A)-P(B)+P(AB)\\\\\n&=1-p-P(B)+P(AB).\n\\end{aligned}\n$$\n\n题设说明它等于 $P(AB)$。两边消去 $P(AB)$，得 $1-p-P(B)=0$，所以 $P(B)=1-p$。\n\n**易错点：** 本题没有给出事件独立性，也不需要假定 $A,B$ 独立。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "概率加法、减法、乘法公式",
          "事件关系与运算"
        ]
      },
      {
        "id": "m1-1994-21",
        "paperQuestionNumber": 21,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "两个及多个随机变量简单函数的分布",
        "type": "blank",
        "question": "【1994 考研数学一真题 · 第21题】\n（2）设相互独立的两个随机变量 $X$、$Y$ 具有同一分布律，且 $X$ 的分布律为\n\n| $X$ | $0$ | $1$ |\n| --- | --- | --- |\n| $P$ | $\\frac12$ | $\\frac12$ |\n\n则随机变量 $Z=\\max\\{X,Y\\}$ 的分布律为 ______。",
        "correctAnswer": "$P\\{Z=0\\}=\\frac14$；$P\\{Z=1\\}=\\frac34$",
        "explanation": "#### （2）\n\n**答案：** $Z=\\max\\{X,Y\\}$ 的分布律为\n\n| $Z$ | $0$ | $1$ |\n| --- | --- | --- |\n| $P$ | $\\frac14$ | $\\frac34$ |\n\n**解题思路：** $X,Y$ 都只能取 $0$ 或 $1$，最大值也只能取这两个值。最大值等于 $0$ 要求两个变量同时为 $0$，此时可使用独立性相乘；其余情况的最大值都是 $1$。\n\n**详细解答：** 因为 $Y$ 与 $X$ 同分布，\n\n$$\nP(X=0)=P(Y=0)=\\frac12,\n\\qquad P(X=1)=P(Y=1)=\\frac12.\n$$\n\n事件 $\\{Z=0\\}$ 等价于 $\\{X=0,Y=0\\}$，由独立性得\n\n$$\nP(Z=0)=P(X=0)P(Y=0)=\\frac12\\cdot\\frac12=\\frac14.\n$$\n\n当 $X,Y$ 至少有一个为 $1$ 时，$Z=1$，该事件是 $\\{Z=0\\}$ 的对立事件。因此\n\n$$\nP(Z=1)=1-P(Z=0)=1-\\frac14=\\frac34.\n$$\n\n两个概率之和为 $1$，得到所列分布律。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "两个及多个随机变量简单函数的分布"
        ]
      },
      {
        "id": "m1-1994-22",
        "paperQuestionNumber": 22,
        "score": 6,
        "sectionName": "五、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "数学期望及基本性质",
        "type": "analysis",
        "question": "【1994 考研数学一真题 · 第22题】\n已知随机变量 $(X,Y)$ 服从二维正态分布，且 $X$ 和 $Y$ 分别服从正态分布 $N(1,3^2)$ 和 $N(0,4^2)$，$X$ 与 $Y$ 的相关系数 $\\rho_{XY}=-\\frac12$。设 $Z=\\frac X3+\\frac Y2$。\n\n（1）求 $Z$ 的数学期望 $E(Z)$ 和方差 $D(Z)$；\n\n（2）求 $X$ 与 $Z$ 的相关系数 $\\rho_{XZ}$；\n\n（3）问 $X$ 与 $Z$ 是否相互独立？为什么？",
        "correctAnswer": "$\\displaystyle E(Z)=\\frac13$；$D(Z)=3$",
        "explanation": "#### （1）\n\n**答案：** $\\displaystyle E(Z)=\\frac13$，$D(Z)=3$。\n\n**解题思路：** 数学期望具有线性性。方差除了两个单独的方差项，还有协方差项，需先由给定相关系数求出 $\\operatorname{Cov}(X,Y)$。\n\n**详细解答：** 由边缘分布 $X\\sim N(1,3^2)$、$Y\\sim N(0,4^2)$，可知\n\n$$\nE(X)=1,\\quad D(X)=9,\\qquad E(Y)=0,\\quad D(Y)=16.\n$$\n\n相关系数与协方差的关系为\n\n$$\n\\operatorname{Cov}(X,Y)=\\rho_{XY}\\sqrt{D(X)}\\sqrt{D(Y)}.\n$$\n\n代入数据，得\n\n$$\n\\operatorname{Cov}(X,Y)=-\\frac12\\cdot3\\cdot4=-6.\n$$\n\n对 $Z=X/3+Y/2$，期望为\n\n$$\nE(Z)=\\frac13E(X)+\\frac12E(Y)=\\frac13\\cdot1+\\frac12\\cdot0=\\frac13.\n$$\n\n使用公式 $D(aX+bY)=a^2D(X)+b^2D(Y)+2ab\\operatorname{Cov}(X,Y)$，有\n\n$$\n\\begin{aligned}\nD(Z)\n&=\\frac19\\cdot9+\\frac14\\cdot16\n+2\\cdot\\frac13\\cdot\\frac12\\cdot(-6)\\\\\n&=1+4-2=3.\n\\end{aligned}\n$$\n\n**易错点：** $X,Y$ 的相关系数不是零，计算方差时不能省略协方差项。\n\n#### （2）\n\n**答案：** $\\rho_{XZ}=0$。\n\n**解题思路：** 先用协方差对线性组合的线性性求 $\\operatorname{Cov}(X,Z)$，再除以两个标准差。两个协方差贡献恰好抵消。\n\n**详细解答：** 由题设的方差和相关系数，先得\n\n$$\n\\operatorname{Cov}(X,Y)=-\\frac12\\cdot3\\cdot4=-6.\n$$\n\n再由 $Z=X/3+Y/2$，\n\n$$\n\\begin{aligned}\n\\operatorname{Cov}(X,Z)\n&=\\operatorname{Cov}\\left(X,\\frac X3+\\frac Y2\\right)\\\\\n&=\\frac13\\operatorname{Cov}(X,X)+\\frac12\\operatorname{Cov}(X,Y)\\\\\n&=\\frac13D(X)+\\frac12\\operatorname{Cov}(X,Y)\\\\\n&=\\frac13\\cdot9+\\frac12\\cdot(-6)=0.\n\\end{aligned}\n$$\n\n同时 $D(X)=9$，而\n\n$$\nD(Z)=\\frac19\\cdot9+\\frac14\\cdot16+\\frac13\\cdot(-6)=3.\n$$\n\n两个方差均为正，所以相关系数有定义，且\n\n$$\n\\rho_{XZ}=\\frac{\\operatorname{Cov}(X,Z)}{\\sqrt{D(X)}\\sqrt{D(Z)}}\n=\\frac0{3\\sqrt3}=0.\n$$\n\n#### （3）\n\n**答案：** $X$ 与 $Z$ 相互独立。\n\n**解题思路：** 零相关对一般随机变量不能直接推出独立，但对联合正态随机变量可以。需要先确认 $(X,Z)$ 仍然是二维正态向量，再使用这一性质。\n\n**详细解答：** 由 $Z=X/3+Y/2$，有\n\n$$\n\\begin{pmatrix}X\\\\Z\\end{pmatrix}\n=\\begin{pmatrix}1&0\\\\\\frac13&\\frac12\\end{pmatrix}\n\\begin{pmatrix}X\\\\Y\\end{pmatrix}.\n$$\n\n变换矩阵的行列式为 $1/2\\ne0$。题设 $(X,Y)$ 服从二维正态分布，对它作这样的可逆线性变换，所得 $(X,Z)$ 仍服从二维正态分布。\n\n题设给出 $\\operatorname{Cov}(X,Y)=(-1/2)\\cdot3\\cdot4=-6$，所以\n\n$$\n\\operatorname{Cov}(X,Z)=\\frac13D(X)+\\frac12\\operatorname{Cov}(X,Y)\n=\\frac13\\cdot9+\\frac12\\cdot(-6)=0.\n$$\n\n又有 $D(X)=9$、$D(Z)=1+4-2=3$，因此 $(X,Z)$ 的协方差矩阵是\n\n$$\n\\begin{pmatrix}9&0\\\\0&3\\end{pmatrix}.\n$$\n\n二维正态分布在协方差为零时，其联合密度可分解为两个边缘正态密度的乘积，即 $f_{X,Z}(x,z)=f_X(x)f_Z(z)$。这是独立的密度判据，所以 $X$ 与 $Z$ 相互独立。",
        "difficulty": "中等",
        "tags": [
          "1994真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "数学期望及基本性质",
          "方差、标准差及基本性质",
          "相关系数及基本性质"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1995",
    "year": 1995,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1995 早年真题",
    "title": "1995 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 22 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1995 年全国考研数学一完整原卷真题，包含填空 7 题、选择 5 题与解答 10 题（满分 100 分 · 22 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1995 年真题及答案解析 https://shuatigo.com/exams/math1/years/1995/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1995-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "两个重要极限及其应用",
        "type": "blank",
        "question": "【1995 考研数学一真题 · 第1题】\n(1) $\\lim_{x\\to 0}(1 + 3x)^{\\frac{2}{\\sin x}} = \\underline{\\quad}$",
        "correctAnswer": "$\\mathrm e^6$",
        "explanation": "#### （1）\n\n**答案：** $\\mathrm e^6$。\n\n**解题思路：** 底数趋于 $1$，指数的绝对值趋于无穷，属于幂指函数极限。先取对数，把幂转化为乘积，再用 $\\ln(1+t)\\sim t$ 和 $\\sin x\\sim x$ 求极限。\n\n**详细解答：** 在 $x=0$ 的充分小邻域内，$1+3x>0$。设\n$$\nv(x)=(1+3x)^{2/\\sin x}.\n$$\n则\n$$\n\\ln v(x)\n=\\frac{2\\ln(1+3x)}{\\sin x}\n=6\\frac{\\ln(1+3x)}{3x}\\frac{x}{\\sin x}.\n$$\n由两个基本极限\n$$\n\\lim_{x\\to0}\\frac{\\ln(1+3x)}{3x}=1,\n\\qquad\n\\lim_{x\\to0}\\frac{x}{\\sin x}=1,\n$$\n得到 $\\ln v(x)\\to6$。指数函数连续，因此\n$$\n\\boxed{\\lim_{x\\to0}(1+3x)^{2/\\sin x}=\\mathrm e^6}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "两个重要极限及其应用"
        ]
      },
      {
        "id": "m1-1995-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "积分上限函数及其求导",
        "type": "blank",
        "question": "【1995 考研数学一真题 · 第2题】\n(2) $\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{x^2}^{0}x\\cos t^2\\mathrm{d}t = \\underline{\\quad}$",
        "correctAnswer": "$-\\int_0^{x^2}\\cos(t^2)\\,\\mathrm dt-2x^2\\cos(x^4).$",
        "explanation": "#### （2）\n\n**答案：**\n$$\n-\\int_0^{x^2}\\cos(t^2)\\,\\mathrm dt-2x^2\\cos(x^4).\n$$\n\n**解题思路：** 被积函数中的 $x$ 是积分变量 $t$ 以外的参数，可以先提出积分号。积分下限 $x^2$ 也依赖 $x$，所以要同时使用乘积求导和变上限积分求导。\n\n**详细解答：** 先调换积分上下限：\n$$\n\\int_{x^2}^{0}x\\cos(t^2)\\,\\mathrm dt\n=-x\\int_0^{x^2}\\cos(t^2)\\,\\mathrm dt.\n$$\n记\n$$\nH(s)=\\int_0^s\\cos(t^2)\\,\\mathrm dt.\n$$\n被积函数连续，由微积分基本定理，$H'(s)=\\cos(s^2)$。再用复合函数求导：\n$$\n\\frac{\\mathrm d}{\\mathrm dx}H(x^2)\n=H'(x^2)\\cdot2x\n=2x\\cos(x^4).\n$$\n因而\n$$\n\\begin{aligned}\n\\frac{\\mathrm d}{\\mathrm dx}\\int_{x^2}^{0}x\\cos(t^2)\\,\\mathrm dt\n&=\\frac{\\mathrm d}{\\mathrm dx}\\bigl[-xH(x^2)\\bigr]\\\\\n&=-H(x^2)-x\\cdot2x\\cos(x^4)\\\\\n&=\\boxed{-\\int_0^{x^2}\\cos(t^2)\\,\\mathrm dt-2x^2\\cos(x^4)}.\n\\end{aligned}\n$$\n\n**易错点：** 不能只对积分限求导而漏掉前面的 $x$；代入 $t=x^2$ 后，$t^2=x^4$。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1995-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "数量积、向量积、混合积",
        "type": "blank",
        "question": "【1995 考研数学一真题 · 第3题】\n（3）设 $(a\\times b)\\cdot c = 2$ ，则 $[(a + b)\\times (b + c)]\\cdot (c + a) = .$ ______。",
        "correctAnswer": "$4$",
        "explanation": "#### （3）\n\n**答案：** $4$。\n\n**解题思路：** 先利用叉积、点积的分配律展开混合积。叉积与其中任一因子垂直，因此含重复向量的混合积为零；剩下两项用混合积的循环不变性化成题设给出的量。\n\n**详细解答：** 由于 $b\\times b=0$，\n$$\n(a+b)\\times(b+c)=a\\times b+a\\times c+b\\times c.\n$$\n与 $c+a$ 作点积，得\n$$\n\\begin{aligned}\n[(a+b)\\times(b+c)]\\cdot(c+a)\n={}&(a\\times b)\\cdot c+(a\\times b)\\cdot a\\\\\n&+(a\\times c)\\cdot c+(a\\times c)\\cdot a\\\\\n&+(b\\times c)\\cdot c+(b\\times c)\\cdot a.\n\\end{aligned}\n$$\n其中中间四个含重复向量的混合积均为零，所以原式等于\n$$\n(a\\times b)\\cdot c+(b\\times c)\\cdot a.\n$$\n混合积的三个因子作循环轮换时数值不变，故\n$$\n(b\\times c)\\cdot a=(a\\times b)\\cdot c=2.\n$$\n最终得到\n$$\n\\boxed{[(a+b)\\times(b+c)]\\cdot(c+a)=2+2=4}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "数量积、向量积、混合积"
        ]
      },
      {
        "id": "m1-1995-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数收敛半径、收敛区间、收敛域",
        "type": "blank",
        "question": "【1995 考研数学一真题 · 第4题】\n(4) 幂级数 $\\sum_{n=1}^{\\infty} \\frac{n}{2^n + (-3)^n} x^{2n-1}$ 的收敛半径 $R =$ ______。",
        "correctAnswer": "$R=\\sqrt3$",
        "explanation": "#### （4）\n\n**答案：** $R=\\sqrt3$。\n\n**解题思路：** 级数的幂是 $x^{2n-1}$，相邻项之间的幂次相差 $2$。直接对级数的一般项使用比值判别法，能够同时处理系数和这个幂次，避免误把系数比值的倒数 $3$ 当成收敛半径。\n\n**详细解答：** 对固定的 $x\\ne0$，令\n$$\nv_n(x)=\\frac{n}{2^n+(-3)^n}x^{2n-1}.\n$$\n注意 $2^n+(-3)^n\\ne0$，且\n$$\n2^n+(-3)^n=3^n\\left[\\left(\\frac23\\right)^n+(-1)^n\\right].\n$$\n于是\n$$\n\\begin{aligned}\n\\left|\\frac{v_{n+1}(x)}{v_n(x)}\\right|\n&=\\frac{n+1}{n}\n \\left|\\frac{2^n+(-3)^n}{2^{n+1}+(-3)^{n+1}}\\right||x|^2\\\\\n&=\\frac{n+1}{n}\\cdot\\frac13\n \\frac{\\left|(\\frac23)^n+(-1)^n\\right|}\n {\\left|(\\frac23)^{n+1}+(-1)^{n+1}\\right|}|x|^2.\n\\end{aligned}\n$$\n由于 $(2/3)^n\\to0$，分子、分母中的绝对值均趋于 $1$，因此上述比值趋于 $|x|^2/3$。比值判别法给出：\n\n- 当 $|x|<\\sqrt3$ 时，比值极限小于 $1$，级数绝对收敛；$x=0$ 时各项都为零，也收敛。\n- 当 $|x|>\\sqrt3$ 时，比值极限大于 $1$，级数发散。\n\n故\n$$\n\\boxed{R=\\sqrt3}.\n$$\n如果进一步考察端点 $x=\\pm\\sqrt3$，一般项的绝对值为\n$$\n|v_n(x)|=\\frac{n}{\\sqrt3\\,|(\\frac23)^n+(-1)^n|},\n$$\n它不趋于零，所以两个端点都发散。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "幂级数收敛半径、收敛区间、收敛域"
        ]
      },
      {
        "id": "m1-1995-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "逆矩阵：概念、性质、可逆条件",
        "type": "blank",
        "question": "【1995 考研数学一真题 · 第5题】\n（5）设3阶方阵 $\\mathbf{A},\\mathbf{B}$ 满足关系式 $A^{-1}BA = 6A + BA$ ，且 $\\mathbf{A} = \\begin{bmatrix} \\frac{1}{3} & 0 & 0\\\\ 0 & \\frac{1}{4} & 0\\\\ 0 & 0 & \\frac{1}{7} \\end{bmatrix}$ 则 $\\boldsymbol {B} = \\underline{\\quad}$",
        "correctAnswer": "$B=\\begin{pmatrix} 3&0&0\\\\ 0&2&0\\\\ 0&0&1 \\end{pmatrix}.$",
        "explanation": "#### （5）\n\n**答案：**\n$$\nB=\\begin{pmatrix}\n3&0&0\\\\\n0&2&0\\\\\n0&0&1\n\\end{pmatrix}.\n$$\n\n**解题思路：** 用矩阵乘法消去题设中的 $A^{-1}$，再把含 $B$ 的两项移到同一边。由于 $A$ 是对角矩阵，$E-A$ 的逆矩阵可以逐个对角元求倒数。\n\n**详细解答：** $A$ 的三个对角元均非零，因此 $A$ 可逆。由\n$$\nA^{-1}BA=6A+BA\n$$\n先左乘 $A$，得到\n$$\nBA=6A^2+ABA.\n$$\n再右乘 $A^{-1}$，得到\n$$\nB=6A+AB.\n$$\n这里 $E$ 表示三阶单位矩阵。移项并提取左因子：\n$$\n(E-A)B=6A.\n$$\n计算\n$$\nE-A=\\begin{pmatrix}\n\\frac23&0&0\\\\\n0&\\frac34&0\\\\\n0&0&\\frac67\n\\end{pmatrix},\n\\qquad\n(E-A)^{-1}=\\begin{pmatrix}\n\\frac32&0&0\\\\\n0&\\frac43&0\\\\\n0&0&\\frac76\n\\end{pmatrix}.\n$$\n因此\n$$\n\\begin{aligned}\nB&=6(E-A)^{-1}A\\\\\n&=6\\begin{pmatrix}\n\\frac32\\cdot\\frac13&0&0\\\\\n0&\\frac43\\cdot\\frac14&0\\\\\n0&0&\\frac76\\cdot\\frac17\n\\end{pmatrix}\\\\\n&=\\boxed{\\begin{pmatrix}3&0&0\\\\0&2&0\\\\0&0&1\\end{pmatrix}}.\n\\end{aligned}\n$$\n\n**易错点：** 矩阵乘法一般不能交换顺序。本题得到的是 $(E-A)B=6A$，应在等式两边左乘 $(E-A)^{-1}$。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "逆矩阵：概念、性质、可逆条件"
        ]
      },
      {
        "id": "m1-1995-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "平面与直线、平面与平面、直线与直线的位置关系与夹角",
        "type": "choice",
        "question": "【1995 考研数学一真题 · 第6题】\n(1) 设有直线 $L: \\left\\{ \\begin{array}{l} x + 3y + 2z + 1 = 0, \\\\ 2x - y - 10z + 3 = 0 \\end{array} \\right.$ 及平面 $\\pi: 4x - 2y + z - 2 = 0$ ，则直线 $L(\\quad)$ .",
        "correctAnswer": "C",
        "explanation": "#### （1）\n\n**答案：** C，直线 $L$ 垂直于平面 $\\pi$。\n\n**解题思路：** 直线是两个平面的交线，其方向向量与两个平面的法向量都垂直，所以可取这两个法向量的叉积。再与平面 $\\pi$ 的法向量比较。\n\n**详细解答：** 定义直线 $L$ 的两个平面的法向量分别为\n$$\nn_1=(1,3,2),\\qquad n_2=(2,-1,-10).\n$$\n它们不平行，因此交线的一个非零方向向量为\n$$\n\\begin{aligned}\ns=n_1\\times n_2\n&=\\bigl(3(-10)-2(-1),\\;2\\cdot2-1(-10),\\;1(-1)-3\\cdot2\\bigr)\\\\\n&=(-28,14,-7).\n\\end{aligned}\n$$\n平面 $\\pi:4x-2y+z-2=0$ 的法向量为 $n=(4,-2,1)$，且\n$$\ns=-7n.\n$$\n因此 $L$ 的方向就是平面的法线方向，故\n$$\n\\boxed{L\\perp\\pi},\n$$\n应选 C。平行于平面或位于平面内要求方向向量与法向量垂直，斜交则既不平行也不垂直，均不符合本题的向量关系。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 平行于 $\\pi$",
          "B. 在 $\\pi$ 上",
          "C. 垂直于 $\\pi$",
          "D. 与 $\\pi$ 斜交"
        ],
        "keyPoints": [
          "平面与直线、平面与平面、直线与直线的位置关系与夹角",
          "数量积、向量积、混合积"
        ]
      },
      {
        "id": "m1-1995-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "choice",
        "question": "【1995 考研数学一真题 · 第7题】\n(2) 设在 $[0,1]$ 上 $f''(x) > 0$ ，则 $f'(0), f'(1), f(1) - f(0)$ 或 $f(0) - f(1)$ 的大小顺序为（ ）.",
        "correctAnswer": "B",
        "explanation": "#### （2）\n\n**答案：** B，即\n$$\nf'(1)>f(1)-f(0)>f'(0).\n$$\n\n**解题思路：** $f''>0$ 表明 $f'$ 严格递增；而 $f(1)-f(0)$ 是区间长度为 $1$ 时的割线斜率，可以通过拉格朗日中值定理写成区间内部某点的导数。\n\n**详细解答：** 因为 $f$ 在 $[0,1]$ 上连续、在 $(0,1)$ 上可导，拉格朗日中值定理保证存在 $c\\in(0,1)$，使\n$$\nf(1)-f(0)=f'(c)(1-0)=f'(c).\n$$\n另一方面，对 $0\\le x_1<x_2\\le1$，对 $f'$ 应用中值定理，存在 $\\eta\\in(x_1,x_2)$，使\n$$\nf'(x_2)-f'(x_1)=f''(\\eta)(x_2-x_1)>0.\n$$\n所以 $f'$ 严格递增。由 $0<c<1$，\n$$\nf'(0)<f'(c)<f'(1).\n$$\n代回 $f'(c)=f(1)-f(0)$，便得到选项 B。\n\nA、C 均与上述严格不等式矛盾。D 中的中间量是 $f(0)-f(1)$，题设并不保证它处于两个端点导数之间。例如 $f(x)=x^2$ 满足 $f''=2>0$，但 $f(0)-f(1)=-1<f'(0)=0$，所以 D 不成立。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $f^{\\prime}(1) > f^{\\prime}(0) > f(1) - f(0)$",
          "B. $f^{\\prime}(1) > f(1) - f(0) > f^{\\prime}(0)$",
          "C. $f(1) - f(0) > f'(1) > f'(0)$",
          "D. $f^{\\prime}(1) > f(0) - f(1) > f^{\\prime}(0)$"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "导数与函数单调性、极值"
        ]
      },
      {
        "id": "m1-1995-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "分段函数求导",
        "type": "choice",
        "question": "【1995 考研数学一真题 · 第8题】\n（3）设 $f(x)$ 可导， $F(x) = f(x)(1 + |\\sin x|)$ ，则 $f(0) = 0$ 是 $F(x)$ 在 $x = 0$ 处可导的（ ）.",
        "correctAnswer": "A",
        "explanation": "#### （3）\n\n**答案：** A，$f(0)=0$ 是 $F(x)=f(x)(1+|\\sin x|)$ 在 $x=0$ 处可导的充分必要条件。\n\n**解题思路：** $|\\sin x|$ 在 $0$ 附近左右两侧的表达式不同，不能直接在 $0$ 处套乘积求导公式。分别计算左右导数，检查它们何时相等。\n\n**详细解答：** 因为 $f$ 可导，所以 $f$ 在 $0$ 处连续，且 $F(0)=f(0)$。在 $0$ 的充分小邻域内，$\\sin x$ 与 $x$ 同号。\n\n当 $x>0$ 时，$|\\sin x|=\\sin x$，于是\n$$\n\\begin{aligned}\nF'_+(0)\n&=\\lim_{x\\to0^+}\\frac{f(x)(1+\\sin x)-f(0)}{x}\\\\\n&=\\lim_{x\\to0^+}\\left[\n\\frac{f(x)-f(0)}{x}+f(x)\\frac{\\sin x}{x}\\right]\\\\\n&=f'(0)+f(0).\n\\end{aligned}\n$$\n当 $x<0$ 时，$|\\sin x|=-\\sin x$，于是\n$$\n\\begin{aligned}\nF'_-(0)\n&=\\lim_{x\\to0^-}\\frac{f(x)(1-\\sin x)-f(0)}{x}\\\\\n&=\\lim_{x\\to0^-}\\left[\n\\frac{f(x)-f(0)}{x}-f(x)\\frac{\\sin x}{x}\\right]\\\\\n&=f'(0)-f(0).\n\\end{aligned}\n$$\n左右导数都存在，$F$ 在 $0$ 处可导当且仅当它们相等，即\n$$\nf'(0)+f(0)=f'(0)-f(0)\n\\quad\\Longleftrightarrow\\quad f(0)=0.\n$$\n所以既有必要性，也有充分性；当 $f(0)=0$ 时还有 $F'(0)=f'(0)$。因此应选 A，其余三个选项对充分性或必要性的判断均不正确。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 充分必要条件",
          "B. 充分条件但非必要条件",
          "C. 必要条件但非充分条件",
          "D. 既非充分条件又非必要条件"
        ],
        "keyPoints": [
          "分段函数求导",
          "导数概念与几何意义（切线、法线）"
        ]
      },
      {
        "id": "m1-1995-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "交错级数与莱布尼茨判别法",
        "type": "choice",
        "question": "【1995 考研数学一真题 · 第9题】\n（4）设 $u_{n} = (-1)^{n}\\ln \\left(1 + \\frac{1}{\\sqrt{n}}\\right)$ 则级数（ ）.",
        "correctAnswer": "C",
        "explanation": "#### （4）\n\n**答案：** C，$\\sum_{n=1}^{\\infty}u_n$ 收敛，而 $\\sum_{n=1}^{\\infty}u_n^2$ 发散。\n\n**解题思路：** 第一个级数有交错符号，可检查莱布尼茨判别法的条件；平方以后符号消失，需要把正项级数与已知级数比较。这里 $\\ln(1+t)\\sim t$ 能确定平方项的数量级。\n\n**详细解答：** 令\n$$\nb_n=\\ln\\left(1+\\frac1{\\sqrt n}\\right).\n$$\n$b_n>0$，且 $1/\\sqrt n$ 随 $n$ 递减；由于对数函数严格递增，$b_n$ 也随 $n$ 递减。此外，\n$$\n\\lim_{n\\to\\infty}b_n=\\ln1=0.\n$$\n所以交错级数\n$$\n\\sum_{n=1}^{\\infty}u_n=\\sum_{n=1}^{\\infty}(-1)^n b_n\n$$\n满足莱布尼茨判别法的条件，收敛。\n\n再看平方项。由 $\\lim_{t\\to0}\\ln(1+t)/t=1$，\n$$\n\\lim_{n\\to\\infty}\\frac{u_n^2}{1/n}\n=\\lim_{n\\to\\infty}\n\\left[\\frac{\\ln(1+1/\\sqrt n)}{1/\\sqrt n}\\right]^2\n=1.\n$$\n这是有限的正数，故正项级数的极限比较判别法说明，$\\sum u_n^2$ 与调和级数 $\\sum1/n$ 同敛散。调和级数发散，所以 $\\sum u_n^2$ 发散。两个判定合起来只能选 C。\n\n补充看第一个级数的绝对收敛性：\n$$\n\\frac{|u_n|}{1/\\sqrt n}\\longrightarrow1.\n$$\n因为 $\\sum1/\\sqrt n$ 是指数 $p=1/2\\le1$ 的发散 $p$ 级数，故 $\\sum|u_n|$ 发散，$\\sum u_n$ 是条件收敛。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\sum_{n=1}^{\\infty} u_n$ 与 $\\sum_{n=1}^{\\infty} u_n^2$ 都收敛",
          "B. $\\sum_{n=1}^{\\infty} u_n$ 与 $\\sum_{n=1}^{\\infty} u_n^2$ 都发散",
          "C. $\\sum_{n=1}^{\\infty} u_n$ 收敛而 $\\sum_{n=1}^{\\infty} u_n^2$ 发散",
          "D. $\\sum_{n=1}^{\\infty} u_n$ 发散而 $\\sum_{n=1}^{\\infty} u_n^2$ 收敛"
        ],
        "keyPoints": [
          "交错级数与莱布尼茨判别法",
          "正项级数判别法：比较、比值、根值、积分",
          "几何级数、p 级数敛散性"
        ]
      },
      {
        "id": "m1-1995-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "初等变换与初等矩阵",
        "type": "choice",
        "question": "【1995 考研数学一真题 · 第10题】\n（5）设\n\n$$\nA=\\begin{pmatrix}a_{11}&a_{12}&a_{13}\\\\a_{21}&a_{22}&a_{23}\\\\a_{31}&a_{32}&a_{33}\\end{pmatrix},\\quad\nB=\\begin{pmatrix}a_{21}&a_{22}&a_{23}\\\\a_{11}&a_{12}&a_{13}\\\\a_{31}+a_{11}&a_{32}+a_{12}&a_{33}+a_{13}\\end{pmatrix},\n$$\n\n$$\nP_1=\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix},\\quad P_2=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\1&0&1\\end{pmatrix}.\n$$\n\n则必有（ ）。",
        "correctAnswer": "C",
        "explanation": "#### （5）\n\n**答案：** C，即 $P_1P_2A=B$。\n\n**解题思路：** $B$ 是由 $A$ 的行变换得到的，所以初等矩阵应乘在 $A$ 的左边。先完成第三行的加法，再交换前两行；先执行的变换对应靠近 $A$ 的矩阵。\n\n**详细解答：** 把 $A$ 的三行依次记为 $r_1,r_2,r_3$。题设中的 $B$ 的三行是\n$$\nr_2,\\qquad r_1,\\qquad r_3+r_1.\n$$\n左乘\n$$\nP_2=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\1&0&1\\end{pmatrix}\n$$\n相当于作行变换 $r_3\\leftarrow r_3+r_1$，所以 $P_2A$ 的三行是\n$$\nr_1,\\qquad r_2,\\qquad r_3+r_1.\n$$\n再左乘\n$$\nP_1=\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix}\n$$\n交换前两行，第三行不变，于是\n$$\nP_1(P_2A)\n=\\begin{pmatrix}r_2\\\\r_1\\\\r_3+r_1\\end{pmatrix}\n=B.\n$$\n因此应选 C。\n\n如果先交换再作加法，则 $P_2P_1A$ 的第三行变为 $r_3+r_2$，一般不等于所需的 $r_3+r_1$，所以 D 不成立。右乘初等矩阵执行的是列变换，A、B 也不是对任意 $A$ 都成立的关系。例如取 $A=\\operatorname{diag}(1,2,3)$，题设的 $B$ 为\n$$\nB=\\begin{pmatrix}0&2&0\\\\1&0&0\\\\1&0&3\\end{pmatrix},\n$$\n而\n$$\nAP_1P_2=\\begin{pmatrix}0&1&0\\\\2&0&0\\\\3&0&3\\end{pmatrix},\n\\qquad\nAP_2P_1=\\begin{pmatrix}0&1&0\\\\2&0&0\\\\0&3&3\\end{pmatrix},\n$$\n均与 $B$ 不同。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $AP_1P_2=B$",
          "B. $AP_2P_1=B$",
          "C. $P_1P_2A=B$",
          "D. $P_2P_1A=B$"
        ],
        "keyPoints": [
          "初等变换与初等矩阵"
        ]
      },
      {
        "id": "m1-1995-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第11题】\n（1）设 $u = f(x,y,z),\\varphi (x^2,\\mathrm{e}^y,z) = 0,y = \\sin x$ ，其中 $f,\\varphi$ 都具有一阶连续的偏导数，且 $\\frac{\\partial\\varphi}{\\partial z}\\neq 0$ 求 $\\frac{\\mathrm{d}u}{\\mathrm{d}x}$",
        "correctAnswer": "$f_x+f_y\\cos x\n-\\frac{f_z}{\\varphi_3}\n\\left(2x\\varphi_1+\\mathrm e^{\\sin x}\\cos x\\,\\varphi_2\\right).$；这里 $f_x,f_y,f_z$ 在 $(x,\\sin x,z(x))$ 处取值，$\\varphi_i$ 表示 $\\varphi$ 对第 $i$ 个自变量的偏导数，在 $(x^2,\\mathrm e^{\\sin x},z(x))$ 处取值",
        "explanation": "#### （1）\n\n**答案：**\n$$\n\\boxed{\\frac{\\mathrm du}{\\mathrm dx}\n=f_x+f_y\\cos x\n-\\frac{f_z}{\\varphi_3}\n\\left(2x\\varphi_1+\\mathrm e^{\\sin x}\\cos x\\,\\varphi_2\\right)}.\n$$\n这里 $f_x,f_y,f_z$ 在 $(x,\\sin x,z(x))$ 处取值，$\\varphi_i$ 表示 $\\varphi$ 对第 $i$ 个自变量的偏导数，在 $(x^2,\\mathrm e^{\\sin x},z(x))$ 处取值。\n\n**解题思路：** $y=\\sin x$ 已经给出 $y$ 对 $x$ 的依赖；$\\varphi_3\\ne0$ 使隐函数方程能够在局部确定 $z$。先对隐函数方程求导算出 $z'(x)$，再对 $u=f(x,y,z)$ 使用多元复合函数的链式法则。\n\n**详细解答：** 由 $y=\\sin x$，\n$$\ny'(x)=\\cos x.\n$$\n由于 $\\varphi$ 具有连续的一阶偏导数且 $\\varphi_3\\ne0$，隐函数定理保证在所讨论点附近可把 $z$ 视为关于前两个自变量的可微函数。因此沿题设关系，$z=z(x)$ 可导。\n\n对\n$$\n\\varphi(x^2,\\mathrm e^{y(x)},z(x))=0\n$$\n求导时，要分别对三个自变量求导：\n$$\n\\varphi_1\\cdot2x\n+\\varphi_2\\cdot\\mathrm e^y y'\n+\\varphi_3 z'=0.\n$$\n代入 $y=\\sin x$、$y'=\\cos x$，并利用 $\\varphi_3\\ne0$，得\n$$\nz'\n=-\\frac{2x\\varphi_1+\\mathrm e^{\\sin x}\\cos x\\,\\varphi_2}{\\varphi_3}.\n$$\n最后，\n$$\n\\frac{\\mathrm du}{\\mathrm dx}\n=f_x\\cdot1+f_y y'+f_z z'.\n$$\n将 $y'$、$z'$ 代入，即得答案。\n\n**易错点：** $\\varphi$ 的第一个自变量是 $x^2$，其导数为 $2x$；第二个自变量是 $\\mathrm e^{\\sin x}$，其导数为 $\\mathrm e^{\\sin x}\\cos x$，不能漏掉任一层链式因子。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数",
          "隐函数存在定理与多元隐函数偏导"
        ]
      },
      {
        "id": "m1-1995-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二重积分概念与性质",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第12题】\n（2）设函数 $f(x)$ 在区间 $[0,1]$ 上连续，并设 $\\int_0^1 f(x)\\mathrm{d}x = A$ ，求 $\\int_0^1\\mathrm{d}x\\int_x^1 f(x)f(y)\\mathrm{d}y.$",
        "correctAnswer": "$\\dfrac{A^2}{2}$",
        "explanation": "#### （2）\n\n**答案：** $\\dfrac{A^2}{2}$。\n\n**解题思路：** 被积函数能够写成 $f(x)f(y)$，内积分可用 $f$ 的积分函数表示。另一种方法是利用三角形区域及被积函数关于 $x,y$ 的对称性，把积分补成整个单位正方形上的积分。\n\n**详细解答：** 记所求积分为\n$$\nI=\\int_0^1\\mathrm dx\\int_x^1 f(x)f(y)\\,\\mathrm dy.\n$$\n\n方法一：令\n$$\nF(x)=\\int_0^x f(t)\\,\\mathrm dt.\n$$\n由于 $f$ 连续，$F'(x)=f(x)$，且 $F(0)=0$、$F(1)=A$。内积分时 $f(x)$ 与积分变量 $y$ 无关，故\n$$\n\\int_x^1f(x)f(y)\\,\\mathrm dy\n=f(x)\\bigl[F(1)-F(x)\\bigr]\n=f(x)\\bigl[A-F(x)\\bigr].\n$$\n从而\n$$\n\\begin{aligned}\nI\n&=A\\int_0^1f(x)\\,\\mathrm dx-\\int_0^1f(x)F(x)\\,\\mathrm dx\\\\\n&=A^2-\\frac12\\int_0^1\\frac{\\mathrm d}{\\mathrm dx}\\bigl[F(x)^2\\bigr]\\,\\mathrm dx\\\\\n&=A^2-\\frac12\\bigl[F(1)^2-F(0)^2\\bigr]\\\\\n&=\\boxed{\\frac{A^2}{2}}.\n\\end{aligned}\n$$\n\n方法二：原积分区域是\n$$\nD_1=\\{(x,y):0\\le x\\le y\\le1\\}.\n$$\n交换 $x,y$ 后，它变成\n$$\nD_2=\\{(x,y):0\\le y\\le x\\le1\\}.\n$$\n被积函数满足 $f(x)f(y)=f(y)f(x)$，所以两个三角形上的积分相等。它们组成单位正方形 $[0,1]^2$，公共边 $x=y$ 的面积为零，对二重积分没有影响。因此\n$$\n\\begin{aligned}\n2I\n&=\\int_0^1\\mathrm dx\\int_0^1f(x)f(y)\\,\\mathrm dy\\\\\n&=\\left(\\int_0^1f(x)\\,\\mathrm dx\\right)\n  \\left(\\int_0^1f(y)\\,\\mathrm dy\\right)\n=A^2.\n\\end{aligned}\n$$\n也得到 $I=A^2/2$。这两个方法都不要求 $f(x)$ 非负。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二重积分概念与性质",
          "二重积分计算：直角坐标、极坐标",
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1995-13",
        "paperQuestionNumber": 13,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "第一类曲面积分：概念、性质、计算",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第13题】\n（1）计算曲面积分 $\\iint_{\\Sigma} z \\, \\mathrm{d}S$ ，其中 $\\Sigma$ 为锥面 $z = \\sqrt{x^2 + y^2}$ 在柱体 $x^2 + y^2 \\leqslant 2x$ 内的部分.",
        "correctAnswer": "$\\dfrac{32\\sqrt2}{9}$",
        "explanation": "#### （1）\n\n**答案：** $\\dfrac{32\\sqrt2}{9}$。\n\n**解题思路：** 这是第一类曲面积分，先将锥面投影到 $xOy$ 平面，并把面积元 $\\mathrm dS$ 化为平面面积元。投影区域是 $x^2+y^2\\le2x$，用极坐标后边界为 $r=2\\cos\\theta$，积分较简单。\n\n**详细解答：** 锥面是函数图形\n$$\nz=\\sqrt{x^2+y^2},\n$$\n其投影区域为\n$$\nD=\\{(x,y):x^2+y^2\\le2x\\}\n=\\{(x,y):(x-1)^2+y^2\\le1\\}.\n$$\n在 $(x,y)\\ne(0,0)$ 处，\n$$\nz_x=\\frac{x}{\\sqrt{x^2+y^2}},\\qquad\nz_y=\\frac{y}{\\sqrt{x^2+y^2}},\n$$\n所以\n$$\n\\mathrm dS=\\sqrt{1+z_x^2+z_y^2}\\,\\mathrm dx\\,\\mathrm dy\n=\\sqrt2\\,\\mathrm dx\\,\\mathrm dy.\n$$\n锥顶对应的单个点面积为零，不影响积分；也可以去掉锥顶附近的小片后取极限。因此\n$$\n\\iint_\\Sigma z\\,\\mathrm dS\n=\\sqrt2\\iint_D\\sqrt{x^2+y^2}\\,\\mathrm dx\\,\\mathrm dy.\n$$\n作极坐标变换\n$$\nx=r\\cos\\theta,\\qquad y=r\\sin\\theta,\\qquad\n\\mathrm dx\\,\\mathrm dy=r\\,\\mathrm dr\\,\\mathrm d\\theta.\n$$\n区域不等式化为 $r^2\\le2r\\cos\\theta$。当 $r>0$ 时，它要求 $\\cos\\theta\\ge0$，并有 $r\\le2\\cos\\theta$，所以可取\n$$\n-\\frac\\pi2\\le\\theta\\le\\frac\\pi2,\\qquad\n0\\le r\\le2\\cos\\theta.\n$$\n注意 $\\sqrt{x^2+y^2}=r$，还需乘上 Jacobian 中的 $r$，故\n$$\n\\begin{aligned}\n\\iint_\\Sigma z\\,\\mathrm dS\n&=\\sqrt2\\int_{-\\pi/2}^{\\pi/2}\\mathrm d\\theta\n  \\int_0^{2\\cos\\theta}r^2\\,\\mathrm dr\\\\\n&=\\frac{8\\sqrt2}{3}\\int_{-\\pi/2}^{\\pi/2}\\cos^3\\theta\\,\\mathrm d\\theta\\\\\n&=\\frac{16\\sqrt2}{3}\\int_0^{\\pi/2}\\cos^3\\theta\\,\\mathrm d\\theta.\n\\end{aligned}\n$$\n最后一次积分令 $s=\\sin\\theta$，则\n$$\n\\int_0^{\\pi/2}\\cos^3\\theta\\,\\mathrm d\\theta\n=\\int_0^1(1-s^2)\\,\\mathrm ds\n=1-\\frac13=\\frac23.\n$$\n所以\n$$\n\\boxed{\\iint_\\Sigma z\\,\\mathrm dS=\\frac{32\\sqrt2}{9}}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "第一类曲面积分：概念、性质、计算",
          "二重积分计算：直角坐标、极坐标"
        ]
      },
      {
        "id": "m1-1995-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "傅里叶级数展开：周期区间、正弦级数、余弦级数",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第14题】\n（2）将函数 $f(x) = x - 1(0\\leqslant x\\leqslant 2)$ 展开成周期为4的余弦级数.",
        "correctAnswer": "在 $0\\le x\\le2$ 上，；$\\boxed{x-1=-\\frac8{\\pi^2}\n\\sum_{k=0}^{\\infty}\\frac1{(2k+1)^2}\n\\cos\\frac{(2k+1)\\pi x}{2}}.$；该余弦级数对应的周期为 $4$",
        "explanation": "#### （2）\n\n**答案：** 在 $0\\le x\\le2$ 上，\n$$\n\\boxed{x-1=-\\frac8{\\pi^2}\n\\sum_{k=0}^{\\infty}\\frac1{(2k+1)^2}\n\\cos\\frac{(2k+1)\\pi x}{2}}.\n$$\n该余弦级数对应的周期为 $4$。\n\n**解题思路：** 区间长度是 $2$，要得到周期为 $4$ 的余弦级数，应先把 $f(x)=x-1$ 从 $[0,2]$ 偶延拓到 $[-2,2]$，再作周期延拓。余弦系数通过分部积分计算，结果只有奇数项非零。\n\n**详细解答：** 偶延拓后，在 $[-2,2]$ 上的函数为\n$$\nF(x)=|x|-1,\n$$\n再令 $F(x+4)=F(x)$。这是周期 $2L=4$、$L=2$ 的偶函数，所以正弦系数全为零，傅里叶级数的形式是\n$$\n\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos\\frac{n\\pi x}{2}.\n$$\n系数公式为\n$$\na_0=\\frac2L\\int_0^L f(x)\\,\\mathrm dx,\n\\qquad\na_n=\\frac2L\\int_0^L f(x)\\cos\\frac{n\\pi x}{L}\\,\\mathrm dx.\n$$\n代入 $L=2$，\n$$\na_0=\\int_0^2(x-1)\\,\\mathrm dx\n=\\left[\\frac{x^2}{2}-x\\right]_0^2=0.\n$$\n对 $n\\ge1$，记 $c=n\\pi/2$。分部积分得\n$$\n\\begin{aligned}\na_n\n&=\\int_0^2(x-1)\\cos(cx)\\,\\mathrm dx\\\\\n&=\\left[\\frac{(x-1)\\sin(cx)}c\\right]_0^2\n -\\frac1c\\int_0^2\\sin(cx)\\,\\mathrm dx\\\\\n&=\\frac1{c^2}\\bigl[\\cos(cx)\\bigr]_0^2\\\\\n&=\\frac4{n^2\\pi^2}\\bigl[(-1)^n-1\\bigr].\n\\end{aligned}\n$$\n边界项为零是因为 $\\sin0=\\sin(n\\pi)=0$。因此\n$$\na_n=\n\\begin{cases}\n-\\dfrac8{n^2\\pi^2},&n\\text{ 为奇数},\\\\\n0,&n\\text{ 为偶数}.\n\\end{cases}\n$$\n代入级数，并将奇数指标写成 $n=2k+1$，得到答案。\n\n偶延拓后的周期函数连续且分段光滑，傅里叶级数在每一点收敛到函数值。特别地，$x=0$ 处的值为 $-1$，$x=2$ 处左右周期连接值均为 $1$，所以答案中的等式在区间两端也成立。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "傅里叶级数展开：周期区间、正弦级数、余弦级数"
        ]
      },
      {
        "id": "m1-1995-15",
        "paperQuestionNumber": 15,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分方程简单应用",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第15题】\n**原卷 五、（本题满分7分）**\n\n设曲线 $L$ 位于 $xOy$ 平面的第一象限内， $L$ 上任一点 $M$ 处的切线与 $y$ 轴总相交，交点记为 $A$ . 已知 $|\\overline{MA}| = |\\overline{OA}|$ ，且 $L$ 过点 $\\left(\\frac{3}{2}, \\frac{3}{2}\\right)$ ，求 $L$ 的方程.",
        "correctAnswer": "第一象限内的曲线为；$x^2+y^2=3x,\\qquad x>0,\\ y>0$；也就是；$\\boxed{y=\\sqrt{3x-x^2},\\qquad0<x<3}.$",
        "explanation": "**答案：** 第一象限内的曲线为\n$$\n\\boxed{x^2+y^2=3x,\\qquad x>0,\\ y>0},\n$$\n也就是\n$$\n\\boxed{y=\\sqrt{3x-x^2},\\qquad0<x<3}.\n$$\n\n**解题思路：** 先用切线斜率写出交点 $A$ 的坐标，把长度相等转成含 $y'$ 的方程。平方后 $(y')^2$ 项相消；令 $z=y^2$，就能化成一阶线性微分方程，最后用经过的点确定常数。\n\n**详细解答：** 设曲线上一点为 $M=(x,y)$，其中 $x>0,y>0$。因为切线与 $y$ 轴相交，它不能是直线 $x=\\text{常数}$，可记其斜率为 $p=y'(x)$。切线方程为\n$$\nY-y=p(X-x).\n$$\n令 $X=0$，得到交点\n$$\nA=(0,y-xp).\n$$\n于是\n$$\n|MA|=\\sqrt{x^2+(xp)^2}=x\\sqrt{1+p^2},\n\\qquad\n|OA|=|y-xp|.\n$$\n题设要求这两个非负长度相等，平方得\n$$\nx^2(1+p^2)=(y-xp)^2\n=y^2-2xyp+x^2p^2.\n$$\n消去 $x^2p^2$，并代回 $p=y'$：\n$$\n2xyy'-y^2+x^2=0.\n$$\n令 $z=y^2$，则 $z'=2yy'$，方程化为\n$$\nxz'-z+x^2=0,\n\\qquad\nz'-\\frac1xz=-x.\n$$\n由于 $x>0$，两边除以 $x$ 后可写成\n$$\n\\frac{z'}x-\\frac{z}{x^2}=-1,\n\\qquad\n\\left(\\frac zx\\right)'=-1.\n$$\n积分得到\n$$\n\\frac zx=-x+C,\\qquad z=Cx-x^2.\n$$\n即 $y^2=Cx-x^2$。代入曲线经过的点 $(3/2,3/2)$：\n$$\n\\frac94=C\\cdot\\frac32-\\frac94,\n$$\n解得 $C=3$。第一象限要求取正平方根，且 $3x-x^2>0$，于是 $0<x<3$，得到所述曲线。\n\n还需检查平方运算没有引入不符合长度条件的点。对所得曲线，\n$$\np=\\frac{3-2x}{2y},\n\\qquad\ny-xp=\\frac{3x}{2y}>0,\n$$\n而\n$$\n4y^2+(3-2x)^2\n=4(3x-x^2)+(3-2x)^2=9.\n$$\n所以\n$$\n|MA|=x\\sqrt{1+p^2}=\\frac{3x}{2y}=|OA|.\n$$\n原几何条件确实满足。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分方程简单应用",
          "导数概念与几何意义（切线、法线）",
          "简单变量代换解微分方程"
        ]
      },
      {
        "id": "m1-1995-16",
        "paperQuestionNumber": 16,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "平面曲线积分与路径无关条件",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第16题】\n**原卷 六、（本题满分8分）**\n\n设函数 $Q(x,y)$ 在 $xOy$ 平面上具有一阶连续偏导数，曲线积分 $\\int_{L}2xy\\mathrm{d}x + Q(x,y)\\mathrm{d}y$ 与路径无关，并且对任意 $t$ 恒有 $\\int_{(0,0)}^{(t,1)}2xy\\mathrm{d}x + Q(x,y)\\mathrm{d}y = \\int_{(0,0)}^{(1,t)}2xy\\mathrm{d}x + Q(x,y)\\mathrm{d}y$ ，求 $Q(x,y)$",
        "correctAnswer": "$x^2+2y-1$",
        "explanation": "**答案：** $Q(x,y)=x^2+2y-1$。\n\n**解题思路：** 路径无关首先限制 $Q$ 的偏导数，能确定其中关于 $x$ 的部分。然后沿坐标轴组成的折线计算两条积分，把关于任意 $t$ 的等式化成一元积分等式，再对 $t$ 求导。\n\n**详细解答：** 记\n$$\nP(x,y)=2xy.\n$$\n$P,Q$ 在整个平面上具有连续的一阶偏导数。路径无关意味着微分形式是全微分，因此\n$$\nQ_x=P_y=2x.\n$$\n对 $x$ 积分，得到\n$$\nQ(x,y)=x^2+\\varphi(y),\n$$\n其中 $\\varphi$ 是只依赖 $y$ 的函数。\n\n由于积分与路径无关，到 $(t,1)$ 的路径可选为\n$$\n(0,0)\\longrightarrow(t,0)\\longrightarrow(t,1).\n$$\n第一段 $y=0$、$\\mathrm dy=0$，积分为零；第二段 $x=t$、$\\mathrm dx=0$。因此\n$$\nI_1(t)=\\int_0^1[t^2+\\varphi(y)]\\,\\mathrm dy\n=t^2+\\int_0^1\\varphi(y)\\,\\mathrm dy.\n$$\n同理，到 $(1,t)$ 的路径可选为\n$$\n(0,0)\\longrightarrow(1,0)\\longrightarrow(1,t),\n$$\n得到\n$$\nI_2(t)=\\int_0^t[1+\\varphi(y)]\\,\\mathrm dy\n=t+\\int_0^t\\varphi(y)\\,\\mathrm dy.\n$$\n这些写法对负的 $t$ 也成立，因为定积分的上下限同时记录了线段的方向。\n\n题设说 $I_1(t)=I_2(t)$ 对所有 $t$ 都成立，所以\n$$\nt^2+\\int_0^1\\varphi(y)\\,\\mathrm dy\n=t+\\int_0^t\\varphi(y)\\,\\mathrm dy.\n$$\n$\\varphi$ 连续，可以使用微积分基本定理对 $t$ 求导：\n$$\n2t=1+\\varphi(t),\n$$\n故 $\\varphi(t)=2t-1$。于是\n$$\n\\boxed{Q(x,y)=x^2+2y-1}.\n$$\n验证原条件：取势函数\n$$\nU(x,y)=x^2y+y^2-y.\n$$\n有 $U_x=2xy$、$U_y=x^2+2y-1$，因此线积分与路径无关；又\n$$\nU(t,1)-U(0,0)=t^2,\\qquad\nU(1,t)-U(0,0)=t+t^2-t=t^2.\n$$\n两个积分确实对任意 $t$ 相等。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "平面曲线积分与路径无关条件",
          "二元函数全微分的原函数",
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-1995-17",
        "paperQuestionNumber": 17,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第17题】\n**原卷 七、(本题满分8分)**\n\n设函数 $f(x), g(x)$ 在 $[a, b]$ 上存在二阶导数，并且 $g''(x) \\neq 0, f(a) = f(b) = g(a) = g(b) = 0$ ，试证：\n\n（1）在开区间 $(a,b)$ 内 $g(x)\\neq 0$   \n\n（2）在开区间 $(a,b)$ 内至少存在一点 $\\xi$ ，使 $\\frac{f(\\xi)}{g(\\xi)} = \\frac{f''(\\xi)}{g''(\\xi)}.$",
        "correctAnswer": "对所有 $x\\in(a,b)$，都有 $g(x)\\ne0$；见步骤；$\\frac{f''(\\xi)}{g''(\\xi)}.$",
        "explanation": "#### （1）\n\n**答案：** 对所有 $x\\in(a,b)$，都有 $g(x)\\ne0$。\n\n**解题思路：** 如果 $g$ 在端点之外还有一个零点，连续两次使用罗尔定理就会产生 $g''$ 的零点，与题设矛盾。\n\n**详细解答：** 反设存在 $c\\in(a,b)$，使 $g(c)=0$。结合 $g(a)=g(b)=0$，分别在 $[a,c]$、$[c,b]$ 上使用罗尔定理，得到\n$$\n\\xi_1\\in(a,c),\\qquad \\xi_2\\in(c,b),\n$$\n满足\n$$\ng'(\\xi_1)=0,\\qquad g'(\\xi_2)=0.\n$$\n这里 $g$ 存在二阶导数，因而具有罗尔定理所需的连续性和可导性；特别地，$g'$ 在 $[\\xi_1,\\xi_2]$ 上连续、在其内部可导。再对 $g'$ 使用罗尔定理，存在\n$$\n\\eta\\in(\\xi_1,\\xi_2)\\subset(a,b),\n$$\n使\n$$\ng''(\\eta)=0.\n$$\n这与 $g''(x)\\ne0$ 矛盾。因此假设不成立，得到\n$$\n\\boxed{g(x)\\ne0\\quad(a<x<b)}.\n$$\n\n#### （2）\n\n**答案：** 至少存在 $\\xi\\in(a,b)$，使\n$$\n\\frac{f(\\xi)}{g(\\xi)}=\\frac{f''(\\xi)}{g''(\\xi)}.\n$$\n\n**解题思路：** 先把要证明的比例关系交叉相乘，变成 $fg''-f''g=0$。它正好是 $fg'-f'g$ 的导数，因为中间的 $f'g'$ 两项会相消；而端点条件能保证这个辅助函数在两端都为零。\n\n**详细解答：** 构造\n$$\n\\varphi(x)=f(x)g'(x)-f'(x)g(x).\n$$\n由 $f(a)=g(a)=0$ 及 $f(b)=g(b)=0$，\n$$\n\\varphi(a)=0,\\qquad \\varphi(b)=0.\n$$\n题设中 $f,g$ 存在二阶导数，保证 $\\varphi$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导。根据罗尔定理，存在 $\\xi\\in(a,b)$，使 $\\varphi'(\\xi)=0$。\n\n逐项使用乘积求导：\n$$\n\\begin{aligned}\n\\varphi'(x)\n&=f'(x)g'(x)+f(x)g''(x)\n -f''(x)g(x)-f'(x)g'(x)\\\\\n&=f(x)g''(x)-f''(x)g(x).\n\\end{aligned}\n$$\n所以\n$$\nf(\\xi)g''(\\xi)-f''(\\xi)g(\\xi)=0.\n$$\n由第（1）问，$g(\\xi)\\ne0$；由题设，$g''(\\xi)\\ne0$。故可以除以 $g(\\xi)g''(\\xi)$，得到\n$$\n\\boxed{\\frac{f(\\xi)}{g(\\xi)}\n=\\frac{f''(\\xi)}{g''(\\xi)}}.\n$$\n\n**易错点：** 交叉相乘得到的等式还需确认两个分母均不为零，才可写回题目要求的比例关系。第（1）问正是为这一点提供依据。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）"
        ]
      },
      {
        "id": "m1-1995-18",
        "paperQuestionNumber": 18,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "实对称矩阵的相似对角矩阵",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第18题】\n**原卷 八、（本题满分7分）**\n\n设3阶实对称矩阵 $\\mathbf{A}$ 的特征值为 $\\lambda_{1} = -1, \\lambda_{2} = \\lambda_{3} = 1$ ，对应于 $\\lambda_{1}$ 的特征向量为 $\\xi_{1} = (0,1,1)^{\\mathrm{T}}$ ，求 $\\mathbf{A}$",
        "correctAnswer": "$\\boxed{A=\\begin{pmatrix}\n1&0&0\\\\\n0&0&-1\\\\\n0&-1&0\n\\end{pmatrix}}.$",
        "explanation": "**答案：**\n$$\n\\boxed{A=\\begin{pmatrix}\n1&0&0\\\\\n0&0&-1\\\\\n0&-1&0\n\\end{pmatrix}}.\n$$\n\n**解题思路：** 实对称矩阵可以正交对角化，不同特征值的特征向量彼此正交。因此特征值 $1$ 的二维特征空间，就是给定向量 $(0,1,1)^{\\mathrm T}$ 的正交补。选取这个平面内两个线性无关的向量，组成特征向量矩阵，即可由对角化关系求 $A$。\n\n**详细解答：** 设 $\\xi=(x_1,x_2,x_3)^{\\mathrm T}$ 是特征值 $1$ 对应的特征向量。由于 $A$ 实对称，且 $1\\ne-1$，有\n$$\n\\xi_1^{\\mathrm T}\\xi=0\n\\quad\\Longrightarrow\\quad x_2+x_3=0.\n$$\n实对称矩阵的特征空间维数等于对应特征值的重数，所以特征值 $1$ 的特征空间为二维。上述正交补也是二维平面，故它恰好就是该特征空间。可取一组基\n$$\n\\xi_2=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\n\\qquad\n\\xi_3=\\begin{pmatrix}0\\\\1\\\\-1\\end{pmatrix}.\n$$\n这三个特征向量线性无关。令\n$$\nP=(\\xi_1,\\xi_2,\\xi_3)\n=\\begin{pmatrix}0&1&0\\\\1&0&1\\\\1&0&-1\\end{pmatrix},\n\\qquad\nD=\\begin{pmatrix}-1&0&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}.\n$$\n各列分别满足 $A\\xi_j=\\lambda_j\\xi_j$，所以 $AP=PD$，从而 $A=PDP^{-1}$。这里\n$$\nP^{-1}=\\begin{pmatrix}\n0&\\frac12&\\frac12\\\\\n1&0&0\\\\\n0&\\frac12&-\\frac12\n\\end{pmatrix},\n\\qquad\nPD=\\begin{pmatrix}\n0&1&0\\\\\n-1&0&1\\\\\n-1&0&-1\n\\end{pmatrix}.\n$$\n逐行相乘得到\n$$\nA=\n\\begin{pmatrix}\n0&1&0\\\\\n-1&0&1\\\\\n-1&0&-1\n\\end{pmatrix}\n\\begin{pmatrix}\n0&\\frac12&\\frac12\\\\\n1&0&0\\\\\n0&\\frac12&-\\frac12\n\\end{pmatrix}\n=\n\\boxed{\\begin{pmatrix}\n1&0&0\\\\\n0&0&-1\\\\\n0&-1&0\n\\end{pmatrix}}.\n$$\n直接检查可得 $A\\xi_1=-\\xi_1$、$A\\xi_2=\\xi_2$、$A\\xi_3=\\xi_3$，并且所得矩阵确为实对称矩阵。\n\n另一种较简洁的表示是：把 $\\xi_1$ 单位化为 $u=(0,1/\\sqrt2,1/\\sqrt2)^{\\mathrm T}$。$A$ 将 $u$ 方向的分量变号、保持其正交补内的分量，因此\n$$\nA=E-2uu^{\\mathrm T}\n=\\begin{pmatrix}1&0&0\\\\0&0&-1\\\\0&-1&0\\end{pmatrix}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "实对称矩阵的相似对角矩阵",
          "实对称矩阵特征值、特征向量性质"
        ]
      },
      {
        "id": "m1-1995-19",
        "paperQuestionNumber": 19,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "行列式概念与基本性质",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第19题】\n**原卷 九、（本题满分6分）**\n\n设 $\\mathbf{A}$ 是 $n$ 阶矩阵，满足 $\\mathbf{A}\\mathbf{A}^{\\mathrm{T}} = \\mathbf{E}$ （ $\\mathbf{E}$ 为 $n$ 阶单位矩阵， $\\mathbf{A}^{\\mathrm{T}}$ 为 $\\mathbf{A}$ 的转置矩阵）， $|\\mathbf{A}| < 0$ ，求 $|\\mathbf{A} + \\mathbf{E}|$ .",
        "correctAnswer": "0=|A+E|",
        "explanation": "**答案：** $|A+E|=0$。\n\n**解题思路：** 先对 $AA^{\\mathrm T}=E$ 取行列式，结合符号条件确定 $|A|=-1$。再利用 $E=AA^{\\mathrm T}$ 把 $A+E$ 提取出左因子 $A$，并利用转置不改变行列式，得到所求行列式等于自身的相反数。\n\n**详细解答：** $A$、$A^{\\mathrm T}$、$E$ 都是 $n$ 阶矩阵。由行列式的乘积性质与转置性质，\n$$\n|A|\\,|A^{\\mathrm T}|=|E|=1,\n\\qquad\n|A^{\\mathrm T}|=|A|.\n$$\n因此 $|A|^2=1$，即 $|A|=\\pm1$。由题设 $|A|<0$，可确定\n$$\n|A|=-1.\n$$\n记 $d=|A+E|$。利用 $E=AA^{\\mathrm T}$，\n$$\nA+E=A+AA^{\\mathrm T}=A(E+A^{\\mathrm T}).\n$$\n于是\n$$\n\\begin{aligned}\nd\n&=|A|\\,|E+A^{\\mathrm T}|\\\\\n&=-|(E+A)^{\\mathrm T}|\\\\\n&=-|E+A|=-d.\n\\end{aligned}\n$$\n所以 $2d=0$，得到\n$$\n\\boxed{|A+E|=0}.\n$$\n\n**易错点：** 正交矩阵的特征值不一定全是实数。本题使用行列式恒等式即可完成证明，无需作这种额外假设。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "行列式概念与基本性质",
          "正交矩阵"
        ]
      },
      {
        "id": "m1-1995-20",
        "paperQuestionNumber": 20,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "矩及基本性质",
        "type": "blank",
        "question": "【1995 考研数学一真题 · 第20题】\n（1）设 $X$ 表示10次独立重复射击命中目标的次数，每次射中目标的命中率为0.4，则 $X^2$ 的数学期望 $E(X^2) = \\_$",
        "correctAnswer": "$E(X^2)=18.4$",
        "explanation": "#### （1）\n\n**答案：** $E(X^2)=18.4$。\n\n**解题思路：** $X$ 是独立重复试验中的成功次数，服从二项分布。二项分布的均值和方差容易计算，再由方差定义把二阶原点矩 $E(X^2)$ 表示出来。\n\n**详细解答：** 每次射击可看成一次伯努利试验：命中为成功，成功概率为 $p=0.4$。共 $n=10$ 次，各次相互独立，所以\n$$\nX\\sim B(10,0.4).\n$$\n二项分布的均值和方差分别为\n$$\nE(X)=np=10\\times0.4=4,\n$$\n$$\nD(X)=np(1-p)=10\\times0.4\\times0.6=2.4.\n$$\n由方差定义\n$$\nD(X)=E\\bigl[(X-E(X))^2\\bigr]\n=E(X^2)-[E(X)]^2,\n$$\n可得\n$$\n\\boxed{E(X^2)=D(X)+[E(X)]^2=2.4+4^2=18.4}.\n$$\n\n**易错点：** $E(X^2)$ 一般不等于 $[E(X)]^2$，两者之差就是方差。本题这两个量相差 $2.4$。",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩及基本性质",
          "常见分布数字特征：0—1、二项、几何、超几何、泊松、均匀、正态、指数"
        ]
      },
      {
        "id": "m1-1995-21",
        "paperQuestionNumber": 21,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "概率加法、减法、乘法公式",
        "type": "blank",
        "question": "【1995 考研数学一真题 · 第21题】\n（2）设 $X$ 和 $Y$ 为两个随机变量，且 $P\\{X \\geqslant 0, Y \\geqslant 0\\} = \\frac{3}{7}, P\\{X \\geqslant 0\\} = P\\{Y \\geqslant 0\\} = \\frac{4}{7}$ ，则 $P\\{\\max(X, Y) \\geqslant 0\\} = \\_$",
        "correctAnswer": "$\\dfrac57$",
        "explanation": "#### （2）\n\n**答案：** $\\dfrac57$。\n\n**解题思路：** 两个数的最大值非负，等价于其中至少一个数非负。因此所求事件是两个事件的并集，应使用概率的加法公式，而不能假定 $X,Y$ 独立。\n\n**详细解答：** 令\n$$\nA=\\{X\\ge0\\},\\qquad B=\\{Y\\ge0\\}.\n$$\n题设给出\n$$\nP(A)=P(B)=\\frac47,\\qquad P(A\\cap B)=\\frac37.\n$$\n逐点判断事件：若 $X\\ge0$ 或 $Y\\ge0$，则 $\\max(X,Y)\\ge0$；若两者都小于 $0$，则最大值也小于 $0$。所以\n$$\n\\{\\max(X,Y)\\ge0\\}=A\\cup B.\n$$\n由并事件的概率公式，\n$$\n\\begin{aligned}\nP\\{\\max(X,Y)\\ge0\\}\n&=P(A)+P(B)-P(A\\cap B)\\\\\n&=\\frac47+\\frac47-\\frac37\\\\\n&=\\boxed{\\frac57}.\n\\end{aligned}\n$$",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "概率加法、减法、乘法公式",
          "事件关系与运算"
        ]
      },
      {
        "id": "m1-1995-22",
        "paperQuestionNumber": 22,
        "score": 6,
        "sectionName": "五、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "一维随机变量函数的分布",
        "type": "analysis",
        "question": "【1995 考研数学一真题 · 第22题】\n**原卷 十一、（本题满分6分）**\n\n设随机变量 $X$ 的概率密度为 $f_{X}(x) = \\left\\{ \\begin{array}{ll}\\mathrm{e}^{-x}, & x\\geqslant 0,\\\\ 0, & x <   0, \\end{array} \\right.$ 求随机变量 $Y = \\mathrm{e}^{X}$ 的概率密度 $f_{Y}(y)$",
        "correctAnswer": "$\\begin{cases}\n\\dfrac1{y^2},&y\\ge1,\\\\\n0,&y<1.\n\\end{cases}$",
        "explanation": "**答案：**\n$$\n\\boxed{\nf_Y(y)=\n\\begin{cases}\n\\dfrac1{y^2},&y\\ge1,\\\\\n0,&y<1.\n\\end{cases}}\n$$\n\n**解题思路：** $X$ 的取值范围为 $[0,\\infty)$，而 $y=\\mathrm e^x$ 严格递增，所以 $Y$ 的取值范围为 $[1,\\infty)$。先求 $Y$ 的分布函数，再求导，能同时正确处理变换和取值范围。\n\n**详细解答：** 对任意实数 $y$，\n$$\nF_Y(y)=P(Y\\le y)=P(\\mathrm e^X\\le y).\n$$\n当 $y<1$ 时，$X\\ge0$ 几乎必然成立，故 $\\mathrm e^X\\ge1$，于是\n$$\nF_Y(y)=0.\n$$\n当 $y\\ge1$ 时，由指数函数严格递增，\n$$\n\\{\\mathrm e^X\\le y\\}=\\{X\\le\\ln y\\}.\n$$\n此时 $\\ln y\\ge0$，所以\n$$\n\\begin{aligned}\nF_Y(y)\n&=\\int_0^{\\ln y}\\mathrm e^{-x}\\,\\mathrm dx\\\\\n&=\\bigl[-\\mathrm e^{-x}\\bigr]_0^{\\ln y}\\\\\n&=1-\\mathrm e^{-\\ln y}\n=1-\\frac1y.\n\\end{aligned}\n$$\n从而\n$$\nF_Y(y)=\n\\begin{cases}\n0,&y<1,\\\\\n1-\\dfrac1y,&y\\ge1.\n\\end{cases}\n$$\n在 $y>1$ 上求导，得 $f_Y(y)=1/y^2$；在 $y<1$ 上求导，得 $f_Y(y)=0$。密度在单个点 $y=1$ 的取值不影响概率，可以按答案的方式定义。\n\n也可以用一维单调变量变换公式核对：当 $y>1$ 时，反函数为 $x=\\ln y$，其导数为 $1/y$，故\n$$\nf_Y(y)=f_X(\\ln y)\\left|\\frac{\\mathrm d}{\\mathrm dy}\\ln y\\right|\n=\\mathrm e^{-\\ln y}\\frac1y=\\frac1{y^2}.\n$$\n最后检查归一性：\n$$\n\\int_{-\\infty}^{\\infty}f_Y(y)\\,\\mathrm dy\n=\\int_1^\\infty\\frac1{y^2}\\,\\mathrm dy\n=\\left[-\\frac1y\\right]_1^\\infty=1.\n$$",
        "difficulty": "中等",
        "tags": [
          "1995真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "一维随机变量函数的分布"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1996",
    "year": 1996,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1996 早年真题",
    "title": "1996 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 22 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1996 年全国考研数学一完整原卷真题，包含填空 7 题、选择 5 题与解答 10 题（满分 100 分 · 22 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1996 年真题及答案解析 https://shuatigo.com/exams/math1/years/1996/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1996-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "两个重要极限及其应用",
        "type": "blank",
        "question": "【1996 考研数学一真题 · 第1题】\n（1）设 $\\lim_{x\\to \\infty}\\left(\\frac{x + 2a}{x - a}\\right)^x = 8$ ，则 $a = \\_$",
        "correctAnswer": "$a=\\ln 2$",
        "explanation": "#### （1）\n\n**答案：** $a=\\ln 2$。\n\n**解题思路：** 底数趋于 $1$、指数趋于无穷，是指数型极限。先对幂取对数，把问题转成对数函数在 $0$ 附近的展开，再恢复指数。\n\n**详细解答：** 对固定的实数 $a$，当 $x$ 充分大时，$x+2a$ 与 $x-a$ 都为正，可以取对数。利用\n\n$$\n\\ln(1+t)=t+O(t^2)\\qquad(t\\to0),\n$$\n\n有\n\n$$\n\\begin{aligned}\nx\\ln\\frac{x+2a}{x-a}\n&=x\\left[\\ln\\left(1+\\frac{2a}{x}\\right)-\\ln\\left(1-\\frac{a}{x}\\right)\\right]\\\\\n&=x\\left[\\frac{2a}{x}+\\frac{a}{x}+O\\left(\\frac1{x^2}\\right)\\right]\n\\longrightarrow3a.\n\\end{aligned}\n$$\n\n由指数函数的连续性，题设极限为 $\\mathrm e^{3a}$。因此\n\n$$\n\\mathrm e^{3a}=8,\n\\qquad 3a=\\ln8=3\\ln2,\n\\qquad a=\\ln2.\n$$",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "两个重要极限及其应用"
        ]
      },
      {
        "id": "m1-1996-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "平面方程及其求法",
        "type": "blank",
        "question": "【1996 考研数学一真题 · 第2题】\n（2）设一平面经过原点及点 $(6, -3, 2)$ ，且与平面 $4x - y + 2z = 8$ 垂直，则此平面方程为 ______。",
        "correctAnswer": "$2x+2y-3z=0$",
        "explanation": "#### （2）\n\n**答案：** 所求平面为 $2x+2y-3z=0$。\n\n**解题思路：** 平面经过原点，所以常数项为 $0$；经过另一给定点，给出一个关于法向量的方程。两个平面垂直等价于它们的法向量垂直，再列一个方程即可确定法向量方向。\n\n**详细解答：** 设所求平面的非零法向量为 $\\boldsymbol n=(A,B,C)$。由于平面经过原点，其方程可写成\n\n$$\nAx+By+Cz=0.\n$$\n\n代入平面上的点 $(6,-3,2)$，得到\n\n$$\n6A-3B+2C=0.\n$$\n\n已知平面 $4x-y+2z=8$ 的法向量为 $(4,-1,2)$。两平面垂直，因此\n\n$$\n\\boldsymbol n\\cdot(4,-1,2)=4A-B+2C=0.\n$$\n\n两式相减得 $2A-2B=0$，即 $B=A$；代回第二式得 $3A+2C=0$，即 $C=-3A/2$。若 $A=0$，则 $B=C=0$，与法向量非零矛盾，故可把平面方程除以 $A$，再乘以 $2$，得到\n\n$$\n\\boxed{2x+2y-3z=0}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "平面方程及其求法",
          "数量积、向量积、混合积"
        ]
      },
      {
        "id": "m1-1996-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
        "type": "blank",
        "question": "【1996 考研数学一真题 · 第3题】\n（3）微分方程 $y^{\\prime \\prime} - 2y^{\\prime} + 2y = \\mathrm{e}^{x}$ 的通解为 ______。",
        "correctAnswer": "$y=\\mathrm e^x(C_1\\cos x+C_2\\sin x)+\\mathrm e^x,$",
        "explanation": "#### （3）\n\n**答案：**\n\n$$\ny=\\mathrm e^x(C_1\\cos x+C_2\\sin x)+\\mathrm e^x,\n\\qquad C_1,C_2\\in\\mathbb R.\n$$\n\n**解题思路：** 常系数非齐次线性微分方程的通解，是对应齐次方程的通解加上非齐次方程的一个特解。右端为 $\\mathrm e^x$，可尝试同样形式的特解。\n\n**详细解答：** 对应齐次方程为\n\n$$\ny''-2y'+2y=0.\n$$\n\n其特征方程及特征根为\n\n$$\nr^2-2r+2=0,\n\\qquad r=1\\pm\\mathrm i.\n$$\n\n共轭复根 $\\alpha\\pm\\beta\\mathrm i$ 对应的实数解为 $\\mathrm e^{\\alpha x}\\cos\\beta x$ 和 $\\mathrm e^{\\alpha x}\\sin\\beta x$，所以齐次通解为\n\n$$\ny_h=\\mathrm e^x(C_1\\cos x+C_2\\sin x).\n$$\n\n因为 $r=1$ 不是特征根，设特解 $y_p=K\\mathrm e^x$。此时 $y_p'=y_p''=K\\mathrm e^x$，代入原方程得\n\n$$\nK\\mathrm e^x-2K\\mathrm e^x+2K\\mathrm e^x=\\mathrm e^x,\n$$\n\n所以 $K=1$。将 $y_h$ 与 $y_p$ 相加，即得所求通解。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积"
        ]
      },
      {
        "id": "m1-1996-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "方向导数与梯度",
        "type": "blank",
        "question": "【1996 考研数学一真题 · 第4题】\n（4）函数 $u = \\ln (x + \\sqrt{y^2 + z^2})$ 在点 $A(1,0,1)$ 处沿点 $A$ 指向点 $B(3, - 2,2)$ 方向的方向导数为 ______。",
        "correctAnswer": "$\\dfrac12$",
        "explanation": "#### （4）\n\n**答案：** 方向导数为 $\\dfrac12$。\n\n**解题思路：** 函数在该点附近可微，沿单位向量的方向导数等于梯度与该单位向量的点积。先求梯度，再把 $\\overrightarrow{AB}$ 单位化。\n\n**详细解答：** 记 $s=\\sqrt{y^2+z^2}$，则 $u=\\ln(x+s)$。在 $A(1,0,1)$ 处，$s=1$、$x+s=2>0$，各偏导数在其邻域内连续。由链式法则，\n\n$$\nu_x=\\frac1{x+s},\\qquad\nu_y=\\frac{y}{s(x+s)},\\qquad\nu_z=\\frac{z}{s(x+s)}.\n$$\n\n因此\n\n$$\n\\nabla u(A)=\\left(\\frac12,0,\\frac12\\right).\n$$\n\n由 $A$ 指向 $B(3,-2,2)$ 的向量及其长度为\n\n$$\n\\overrightarrow{AB}=(2,-2,1),\\qquad\n|\\overrightarrow{AB}|=\\sqrt{4+4+1}=3.\n$$\n\n相应单位向量为 $\\boldsymbol e=(2/3,-2/3,1/3)$，故\n\n$$\n\\frac{\\partial u}{\\partial\\boldsymbol e}(A)\n=\\nabla u(A)\\cdot\\boldsymbol e\n=\\frac12\\cdot\\frac23+0\\cdot\\left(-\\frac23\\right)+\\frac12\\cdot\\frac13\n=\\frac12.\n$$\n\n**易错点：** 若直接用 $(2,-2,1)$ 与梯度点乘，会得到 $3/2$；方向导数公式中的方向向量必须是单位向量。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "方向导数与梯度"
        ]
      },
      {
        "id": "m1-1996-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "矩阵的秩与用初等变换求秩",
        "type": "blank",
        "question": "【1996 考研数学一真题 · 第5题】\n（5）设 $\\mathbf{A}$ 是 $4\\times 3$ 矩阵，且 $\\mathbf{A}$ 的秩 $r(\\mathbf{A}) = 2$ ，而 $\\boldsymbol {B} = \\left( \\begin{array}{rrr}1 & 0 & 2\\\\ 0 & 2 & 0\\\\ -1 & 0 & 3 \\end{array} \\right)$ ，则 $r(\\mathbf{AB}) =$ ______。",
        "correctAnswer": "$r(AB)=2$",
        "explanation": "#### （5）\n\n**答案：** $r(AB)=2$。\n\n**解题思路：** $A$ 是 $4\\times3$ 矩阵，右乘可逆的 $3\\times3$ 矩阵不会改变秩。因此先判断 $B$ 是否可逆。\n\n**详细解答：** 沿 $B$ 的第二行展开行列式，得到\n\n$$\n\\det B\n=2\\begin{vmatrix}1&2\\\\-1&3\\end{vmatrix}\n=2[1\\cdot3-2\\cdot(-1)]\n=10\\ne0.\n$$\n\n所以 $B$ 可逆。矩阵乘积的秩不超过任一因子的秩，故 $r(AB)\\le r(A)$。另一方面，\n\n$$\nA=(AB)B^{-1},\n$$\n\n又有 $r(A)\\le r(AB)$。两不等式合起来得\n\n$$\nr(AB)=r(A)=2.\n$$",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩阵的秩与用初等变换求秩"
        ]
      },
      {
        "id": "m1-1996-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二元函数全微分的原函数",
        "type": "choice",
        "question": "【1996 考研数学一真题 · 第6题】\n(1) 已知 $\\frac{(x + ay)\\mathrm{d}x + y\\mathrm{d}y}{(x + y)^2}$ 为某函数的全微分，则 $a$ 等于（ ）.",
        "correctAnswer": "D",
        "explanation": "#### （1）\n\n**答案：** 选 **D**，即 $a=2$。\n\n**解题思路：** 二元函数的全微分写成 $P\\,\\mathrm dx+Q\\,\\mathrm dy$ 时，在偏导数连续的区域内必须满足 $P_y=Q_x$。本题两系数为有理函数，在 $x+y\\ne0$ 的区域内可直接求偏导数。\n\n**详细解答：** 令\n\n$$\nP(x,y)=\\frac{x+ay}{(x+y)^2},\\qquad\nQ(x,y)=\\frac{y}{(x+y)^2}.\n$$\n\n由商的求导法则，\n\n$$\nP_y=\\frac{a(x+y)-2(x+ay)}{(x+y)^3},\n\\qquad Q_x=\\frac{-2y}{(x+y)^3}.\n$$\n\n因此 $P_y=Q_x$ 要求\n\n$$\na(x+y)-2(x+ay)=-2y,\n$$\n\n整理后是\n\n$$\n(a-2)(x-y)=0.\n$$\n\n这是区域内关于 $x,y$ 的恒等式，并非只要求在直线 $x=y$ 上成立，所以必须有 $a=2$。\n\n还可验证此值确实可行：取\n\n$$\nF(x,y)=\\ln|x+y|+\\frac{x}{x+y},\n$$\n\n则在 $x+y\\ne0$ 时，\n\n$$\nF_x=\\frac1{x+y}+\\frac{y}{(x+y)^2}\n=\\frac{x+2y}{(x+y)^2},\n\\qquad\nF_y=\\frac1{x+y}-\\frac{x}{(x+y)^2}\n=\\frac{y}{(x+y)^2}.\n$$\n\n故题中表达式在 $a=2$ 时正是 $\\mathrm dF$，选 D。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. -1",
          "B. 0",
          "C. 1",
          "D. 2"
        ],
        "keyPoints": [
          "二元函数全微分的原函数"
        ]
      },
      {
        "id": "m1-1996-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与函数单调性、极值",
        "type": "choice",
        "question": "【1996 考研数学一真题 · 第7题】\n（2）设 $f(x)$ 有二阶连续导数，且 $f^{\\prime}(0) = 0,\\lim_{x\\to 0}\\frac{f^{\\prime\\prime}(x)}{|x|} = 1$ ，则（ ）.",
        "correctAnswer": "B",
        "explanation": "#### （2）\n\n**答案：** 选 **B**，$f(0)$ 是 $f(x)$ 的严格局部极小值。\n\n**解题思路：** 已知极限为正，说明 $0$ 两侧的 $f''(x)$ 都为正。再结合 $f'(0)=0$，可确定一阶导数在左边为负、右边为正，从而判断极值。\n\n**详细解答：** 由\n\n$$\n\\lim_{x\\to0}\\frac{f''(x)}{|x|}=1>0,\n$$\n\n存在 $\\delta>0$，使 $0<|x|<\\delta$ 时 $f''(x)/|x|>0$，即 $f''(x)>0$。又因 $f''$ 连续且 $f''(x)\\to0$，有 $f''(0)=0$。\n\n由于 $f'(0)=0$，由微积分基本定理，当 $0<x<\\delta$ 时，\n\n$$\nf'(x)=f'(0)+\\int_0^x f''(t)\\,\\mathrm dt>0;\n$$\n\n当 $-\\delta<x<0$ 时，\n\n$$\nf'(x)=f'(0)-\\int_x^0 f''(t)\\,\\mathrm dt<0.\n$$\n\n所以 $f$ 在 $0$ 的左侧严格递减、右侧严格递增，$f(0)$ 为严格局部极小值。二阶导数在两侧均为正，曲线凹凸性没有改变，$(0,f(0))$ 不是拐点，因此选 B。\n\n**易错点：** $f''(0)=0$ 本身不能判断极值或拐点，需要检查 $0$ 两侧导数的符号。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $f(0)$ 是 $f(x)$ 的极大值",
          "B. $f(0)$ 是 $f(x)$ 的极小值",
          "C. $(0, f(0))$ 是曲线 $y = f(x)$ 的拐点",
          "D. $f(0)$ 不是 $f(x)$ 的极值， $(0,f(0))$ 也不是曲线 $y = f(x)$ 的拐点"
        ],
        "keyPoints": [
          "导数与函数单调性、极值",
          "凹凸性、拐点与函数图形描绘"
        ]
      },
      {
        "id": "m1-1996-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "任意项级数：绝对收敛、条件收敛",
        "type": "choice",
        "question": "【1996 考研数学一真题 · 第8题】\n(3) 设 $a_{n} > 0 (n = 1,2,\\dots)$ , 且 $\\sum_{n=1}^{\\infty} a_{n}$ 收敛, 常数 $\\lambda \\in \\left(0, \\frac{\\pi}{2}\\right)$ , 则级数 $\\sum_{n=1}^{\\infty} (-1)^{n} \\left(n \\tan \\frac{\\lambda}{n}\\right) a_{2n}$ .",
        "correctAnswer": "A",
        "explanation": "#### （3）\n\n**答案：** 选 **A**，级数绝对收敛。\n\n**解题思路：** 题设正项级数收敛，因此偶数项子级数也收敛。乘在 $a_{2n}$ 前的正系数 $n\\tan(\\lambda/n)$ 趋于有限的正数，故取绝对值后可用比较判别法。\n\n**详细解答：** 因为 $a_n>0$ 且 $\\sum_{n=1}^{\\infty}a_n$ 收敛，偶数项部分和满足\n\n$$\n\\sum_{n=1}^{N}a_{2n}\\le\\sum_{k=1}^{2N}a_k,\n$$\n\n所以正项级数 $\\sum_{n=1}^{\\infty}a_{2n}$ 收敛。\n\n由 $0<\\lambda<\\pi/2$，每个 $\\tan(\\lambda/n)$ 都有定义且为正。利用 $\\tan t/t\\to1$，有\n\n$$\nn\\tan\\frac{\\lambda}{n}\n=\\lambda\\frac{\\tan(\\lambda/n)}{\\lambda/n}\n\\longrightarrow\\lambda.\n$$\n\n因此存在 $N_0$，使 $n\\ge N_0$ 时 $0<n\\tan(\\lambda/n)\\le2\\lambda$。于是\n\n$$\n\\left|(-1)^n\\left(n\\tan\\frac{\\lambda}{n}\\right)a_{2n}\\right|\n\\le2\\lambda a_{2n}\\qquad(n\\ge N_0).\n$$\n\n比较判别法说明绝对值级数收敛，加上有限个初始项也不影响收敛性，故原级数绝对收敛，选 A。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 绝对收敛",
          "B. 条件收敛",
          "C. 发散",
          "D. 收敛性与 $\\lambda$ 有关"
        ],
        "keyPoints": [
          "任意项级数：绝对收敛、条件收敛",
          "正项级数判别法：比较、比值、根值、积分"
        ]
      },
      {
        "id": "m1-1996-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "无穷小与无穷大（概念、关系、性质、比较）",
        "type": "choice",
        "question": "【1996 考研数学一真题 · 第9题】\n（4）设 $f(x)$ 有连续导数， $f(0) = 0, f'(0) \\neq 0, F(x) = \\int_{0}^{x} (x^2 - t^2) f(t) \\, \\mathrm{d}t$ ，且当 $x \\to 0$ 时， $F'(x)$ 与 $x^k$ 是同阶无穷小，则 $k$ 等于（ ）.",
        "correctAnswer": "C",
        "explanation": "#### （4）\n\n**答案：** 选 **C**，$k=3$。\n\n**解题思路：** 先对变上限积分求导。端点处 $x^2-t^2$ 为 $0$，求导后只剩 $2x\\int_0^x f(t)\\,\\mathrm dt$。再用 $f(0)=0$、$f'(0)\\ne0$ 确定其最低阶非零项。\n\n**详细解答：** 把积分拆开，得\n\n$$\nF(x)=x^2\\int_0^x f(t)\\,\\mathrm dt-\\int_0^x t^2f(t)\\,\\mathrm dt.\n$$\n\n由于 $f$ 连续，微积分基本定理及乘积求导法则给出\n\n$$\nF'(x)=2x\\int_0^x f(t)\\,\\mathrm dt+x^2f(x)-x^2f(x)\n=2x\\int_0^x f(t)\\,\\mathrm dt.\n$$\n\n当 $x\\to0$ 时，$\\int_0^x f(t)\\,\\mathrm dt$ 和 $x^2$ 都趋于 $0$。对 $x\\ne0$ 使用洛必达法则，并结合导数定义，\n\n$$\n\\begin{aligned}\n\\lim_{x\\to0}\\frac{F'(x)}{x^3}\n&=2\\lim_{x\\to0}\\frac{\\int_0^x f(t)\\,\\mathrm dt}{x^2}\\\\\n&=2\\lim_{x\\to0}\\frac{f(x)}{2x}\n=\\lim_{x\\to0}\\frac{f(x)-f(0)}{x}\n=f'(0)\\ne0.\n\\end{aligned}\n$$\n\n即 $F'(x)=f'(0)x^3+o(x^3)$。比值趋于有限非零常数，说明 $F'(x)$ 与 $x^3$ 是同阶无穷小，故 $k=3$。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 1",
          "B. 2",
          "C. 3",
          "D. 4"
        ],
        "keyPoints": [
          "无穷小与无穷大（概念、关系、性质、比较）",
          "积分上限函数及其求导",
          "洛必达法则求未定式极限"
        ]
      },
      {
        "id": "m1-1996-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "行列式计算：性质化简、按行按列展开",
        "type": "choice",
        "question": "【1996 考研数学一真题 · 第10题】\n（5）4阶行列式 $\\left| \\begin{array}{cccc}a_{1} & 0 & 0 & b_{1}\\\\ 0 & a_{2} & b_{2} & 0\\\\ 0 & b_{3} & a_{3} & 0\\\\ b_{4} & 0 & 0 & a_{4} \\end{array} \\right|$ 的值等于（ ）.",
        "correctAnswer": "D",
        "explanation": "#### （5）\n\n**答案：** 选 **D**，行列式为\n\n$$\n(a_2a_3-b_2b_3)(a_1a_4-b_1b_4).\n$$\n\n**解题思路：** 非零元素只连接第 $1,4$ 行列和第 $2,3$ 行列。把行、列按相同次序重排，可分成两个 $2\\times2$ 方块，行列式便是两方块行列式的乘积。\n\n**详细解答：** 同时把行和列的顺序改为 $1,4,2,3$，矩阵成为\n\n$$\n\\begin{pmatrix}\na_1&b_1&0&0\\\\\nb_4&a_4&0&0\\\\\n0&0&a_2&b_2\\\\\n0&0&b_3&a_3\n\\end{pmatrix}.\n$$\n\n行和列使用同一个排列，两次排列产生的符号相乘为 $1$，因此行列式的值不变。上式是分块对角矩阵，故\n\n$$\n\\det\n=\\begin{vmatrix}a_1&b_1\\\\b_4&a_4\\end{vmatrix}\n\\begin{vmatrix}a_2&b_2\\\\b_3&a_3\\end{vmatrix}\n=(a_1a_4-b_1b_4)(a_2a_3-b_2b_3),\n$$\n\n对应选项 D。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $a_{1}a_{2}a_{3}a_{4} - b_{1}b_{2}b_{3}b_{4}$",
          "B. $a_{1}a_{2}a_{3}a_{4} + b_{1}b_{2}b_{3}b_{4}$",
          "C. $(a_{1}a_{2} - b_{1}b_{2})(a_{3}a_{4} - b_{3}b_{4})$",
          "D. $(a_{2}a_{3} - b_{2}b_{3})(a_{1}a_{4} - b_{1}b_{4})$"
        ],
        "keyPoints": [
          "行列式计算：性质化简、按行按列展开",
          "分块矩阵及其运算"
        ]
      },
      {
        "id": "m1-1996-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "定积分几何应用：面积、弧长、体积、侧面积",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第11题】\n（1）求心形线 $r = a(1 + \\cos \\theta)$ 的全长，其中 $a > 0$ 是常数",
        "correctAnswer": "心形线的全长为 $L=8a$",
        "explanation": "#### （1）\n\n**答案：** 心形线的全长为 $L=8a$。\n\n**解题思路：** 极坐标曲线 $r=r(\\theta)$ 的弧长微元为 $\\sqrt{r^2+(r')^2}\\,\\mathrm d\\theta$。心形线在 $0\\le\\theta\\le2\\pi$ 上完整描绘一周，再利用关于极轴的对称性计算。\n\n**详细解答：** 由\n\n$$\nr=a(1+\\cos\\theta),\\qquad r'=-a\\sin\\theta,\n$$\n\n得到\n\n$$\n\\begin{aligned}\nr^2+(r')^2\n&=a^2[(1+\\cos\\theta)^2+\\sin^2\\theta]\\\\\n&=2a^2(1+\\cos\\theta)\n=4a^2\\cos^2\\frac\\theta2.\n\\end{aligned}\n$$\n\n由于 $a>0$，弧长微元中的平方根为 $2a|\\cos(\\theta/2)|$，所以\n\n$$\n\\begin{aligned}\nL&=\\int_0^{2\\pi}2a\\left|\\cos\\frac\\theta2\\right|\\,\\mathrm d\\theta\\\\\n&=2\\int_0^\\pi2a\\cos\\frac\\theta2\\,\\mathrm d\\theta\n=4a\\left[2\\sin\\frac\\theta2\\right]_0^\\pi\n=8a.\n\\end{aligned}\n$$\n\n**易错点：** $\\sqrt{\\cos^2(\\theta/2)}=|\\cos(\\theta/2)|$；只有在 $[0,\\pi]$ 上才能直接去掉绝对值。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "定积分几何应用：面积、弧长、体积、侧面积"
        ]
      },
      {
        "id": "m1-1996-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "极限存在准则：单调有界、夹逼",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第12题】\n（2）设 $x_{1} = 10, x_{n + 1} = \\sqrt{6 + x_{n}} (n = 1,2,\\dots)$ ，试证数列 $\\{x_{n}\\}$ 极限存在，并求此极限.",
        "correctAnswer": "见步骤；$3=\\displaystyle\\lim_{n\\to\\infty}x_n$",
        "explanation": "#### （2）\n\n**答案：** 数列极限存在，且 $\\displaystyle\\lim_{n\\to\\infty}x_n=3$。\n\n**解题思路：** 不能先假定数列收敛再解极限方程。先证明它有下界且单调递减，用单调有界定理确认收敛，最后取极限。\n\n**详细解答：** 首先证明 $x_n>3$。初始项 $x_1=10>3$；若 $x_n>3$，则\n\n$$\nx_{n+1}=\\sqrt{6+x_n}>\\sqrt9=3.\n$$\n\n因此数学归纳法说明所有项都大于 $3$。\n\n对任意 $x>3$，有\n\n$$\nx^2-(6+x)=(x-3)(x+2)>0.\n$$\n\n因 $x>0$，两边可比较平方根，得到 $\\sqrt{6+x}<x$。代入 $x=x_n$，可知\n\n$$\nx_{n+1}<x_n.\n$$\n\n所以数列严格递减并以下界 $3$ 为界，由单调有界定理，存在有限极限 $L\\ge3$。平方根函数连续，对递推式取极限，得到\n\n$$\nL=\\sqrt{6+L},\\qquad\nL^2-L-6=(L-3)(L+2)=0.\n$$\n\n两个代数根为 $3$ 和 $-2$，而 $L\\ge3$，故 $L=3$。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "极限存在准则：单调有界、夹逼"
        ]
      },
      {
        "id": "m1-1996-13",
        "paperQuestionNumber": 13,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "第二类曲面积分：概念、性质、计算",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第13题】\n(1) 计算曲面积分 $\\iint_{S} (2x + z) \\, \\mathrm{d}y \\, \\mathrm{d}z + z \\, \\mathrm{d}x \\, \\mathrm{d}y$ ，其中 $S$ 为有向曲面 $z = x^2 + y^2 (0 \\leqslant z \\leqslant 1)$ ，其法向量与 $z$ 轴正向的夹角为锐角.",
        "correctAnswer": "曲面积分等于 $-\\dfrac\\pi2$",
        "explanation": "#### （1）\n\n**答案：** 曲面积分等于 $-\\dfrac\\pi2$。\n\n**解题思路：** 这是第二类曲面积分，也就是向量场的通量。曲面为图形 $z=x^2+y^2$，法向量的 $z$ 分量为正，应取上侧；投影区域是单位圆盘。化为二重积分后，利用奇函数在对称区域上的积分为 $0$。\n\n**详细解答：** 记\n\n$$\n\\boldsymbol F=(P,Q,R)=(2x+z,0,z).\n$$\n\n曲面满足 $z=x^2+y^2$、$0\\le z\\le1$，其在 $xy$ 平面上的投影是\n\n$$\nD=\\{(x,y):x^2+y^2\\le1\\}.\n$$\n\n对图形曲面 $z=g(x,y)$，上侧的有向面积元为\n\n$$\n\\boldsymbol n\\,\\mathrm dS=(-g_x,-g_y,1)\\,\\mathrm dx\\,\\mathrm dy.\n$$\n\n这里 $g_x=2x$、$g_y=2y$，所以原积分为\n\n$$\n\\begin{aligned}\nI&=\\iint_D[-2x(2x+z)+z]_{z=x^2+y^2}\\,\\mathrm dx\\,\\mathrm dy\\\\\n&=\\iint_D[-3x^2+y^2-2x(x^2+y^2)]\\,\\mathrm dx\\,\\mathrm dy.\n\\end{aligned}\n$$\n\n区域 $D$ 关于 $y$ 轴对称，而 $x(x^2+y^2)$ 关于 $x$ 为奇函数，因此它的积分为 $0$。又因圆盘在交换 $x,y$ 后不变，\n\n$$\n\\iint_Dx^2\\,\\mathrm dx\\,\\mathrm dy\n=\\iint_Dy^2\\,\\mathrm dx\\,\\mathrm dy.\n$$\n\n用极坐标 $x=r\\cos\\theta$、$y=r\\sin\\theta$，其中 $0\\le r\\le1$、$0\\le\\theta\\le2\\pi$，面积元为 $r\\,\\mathrm dr\\,\\mathrm d\\theta$，于是\n\n$$\n\\iint_D(x^2+y^2)\\,\\mathrm dx\\,\\mathrm dy\n=\\int_0^{2\\pi}\\int_0^1r^3\\,\\mathrm dr\\,\\mathrm d\\theta\n=\\frac\\pi2.\n$$\n\n故 $\\iint_Dx^2=\\iint_Dy^2=\\pi/4$，最终\n\n$$\nI=-3\\cdot\\frac\\pi4+\\frac\\pi4=-\\frac\\pi2.\n$$\n\n**易错点：** 题设取上侧，投影公式中的 $P$ 项应为 $-Pg_x$。若改成下侧，整个积分的符号都会反转。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "第二类曲面积分：概念、性质、计算",
          "二重积分计算：直角坐标、极坐标"
        ]
      },
      {
        "id": "m1-1996-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第14题】\n（2）设变换 $\\left\\{ \\begin{array}{l} u = x - 2y, \\\\ v = x + ay \\end{array} \\right.$ 可把方程 $6\\frac{\\partial^2z}{\\partial x^2} + \\frac{\\partial^2z}{\\partial x\\partial y} - \\frac{\\partial^2z}{\\partial y^2} = 0$ 化简为 $\\frac{\\partial^2z}{\\partial u\\partial v} = 0$ ，求常数 $a$ ，其中 $z = z(x,y)$ 有二阶连续的偏导数.",
        "correctAnswer": "$a=3$",
        "explanation": "#### （2）\n\n**答案：** $a=3$。\n\n**解题思路：** 用链式法则把 $x,y$ 的二阶偏导数改写为 $u,v$ 的二阶偏导数。要只保留混合偏导项，其他系数必须为 $0$，而混合项系数和变量变换的雅可比行列式必须非零。\n\n**详细解答：** 变换为 $u=x-2y$、$v=x+ay$。把变换后的函数仍简记为 $z=z(u,v)$，由链式法则，\n\n$$\n\\frac\\partial{\\partial x}=\\frac\\partial{\\partial u}+\\frac\\partial{\\partial v},\n\\qquad\n\\frac\\partial{\\partial y}=-2\\frac\\partial{\\partial u}+a\\frac\\partial{\\partial v}.\n$$\n\n因二阶偏导数连续，混合偏导数可以交换次序；再次求导，得到\n\n$$\n\\begin{aligned}\nz_{xx}&=z_{uu}+2z_{uv}+z_{vv},\\\\\nz_{xy}&=-2z_{uu}+(a-2)z_{uv}+az_{vv},\\\\\nz_{yy}&=4z_{uu}-4az_{uv}+a^2z_{vv}.\n\\end{aligned}\n$$\n\n代入原方程 $6z_{xx}+z_{xy}-z_{yy}=0$，逐项合并系数，得到\n\n$$\n\\begin{aligned}\n&(6-2-4)z_{uu}+[12+(a-2)+4a]z_{uv}+(6+a-a^2)z_{vv}=0,\\\\\n&(5a+10)z_{uv}+(-a^2+a+6)z_{vv}=0.\n\\end{aligned}\n$$\n\n要求 $z_{vv}$ 的系数为 $0$，故\n\n$$\n-a^2+a+6=-(a-3)(a+2)=0,\n$$\n\n候选值是 $a=3$ 或 $a=-2$。但变量变换的雅可比行列式为\n\n$$\n\\frac{\\partial(u,v)}{\\partial(x,y)}\n=\\begin{vmatrix}1&-2\\\\1&a\\end{vmatrix}=a+2.\n$$\n\n若 $a=-2$，则 $u=v$，变换退化，混合项系数也变为 $0$，无法得到两个独立变量的方程。取 $a=3$ 时，雅可比行列式为 $5\\ne0$，方程成为\n\n$$\n25z_{uv}=0,\n$$\n\n与 $z_{uv}=0$ 等价。因此 $a=3$。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1996-15",
        "paperQuestionNumber": 15,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数和函数计算与数项级数求和",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第15题】\n**原卷 五、（本题满分7分）**\n\n求级数 $\\sum_{n = 2}^{\\infty}\\frac{1}{(n^{2} - 1)2^{n}}$ 的和.",
        "correctAnswer": "$\\sum_{n=2}^{\\infty}\\frac1{(n^2-1)2^n}\n=\\frac58-\\frac34\\ln2.$",
        "explanation": "**答案：**\n\n$$\n\\sum_{n=2}^{\\infty}\\frac1{(n^2-1)2^n}\n=\\frac58-\\frac34\\ln2.\n$$\n\n**解题思路：** 把 $1/(n^2-1)$ 拆成分母为 $n-1$ 和 $n+1$ 的两项，再调整求和下标，使其能使用对数级数 $\\sum x^n/n=-\\ln(1-x)$。\n\n**详细解答：** 对 $|x|<1$，由几何级数\n\n$$\n\\frac1{1-x}=\\sum_{k=0}^{\\infty}x^k\n$$\n\n在收敛区间内逐项积分，得到\n\n$$\n\\sum_{m=1}^{\\infty}\\frac{x^m}{m}=-\\ln(1-x).\n$$\n\n定义\n\n$$\nS(x)=\\sum_{n=2}^{\\infty}\\frac{x^n}{n^2-1},\\qquad 0<x<1.\n$$\n\n此级数绝对收敛，可以拆分和调整下标。由\n\n$$\n\\frac1{n^2-1}=\\frac12\\left(\\frac1{n-1}-\\frac1{n+1}\\right),\n$$\n\n得\n\n$$\nS(x)=\\frac12\\left(\\sum_{n=2}^{\\infty}\\frac{x^n}{n-1}\n-\\sum_{n=2}^{\\infty}\\frac{x^n}{n+1}\\right).\n$$\n\n第一项令 $m=n-1$，第二项令 $m=n+1$，分别得到\n\n$$\n\\sum_{n=2}^{\\infty}\\frac{x^n}{n-1}\n=x\\sum_{m=1}^{\\infty}\\frac{x^m}{m}\n=-x\\ln(1-x),\n$$\n\n$$\n\\begin{aligned}\n\\sum_{n=2}^{\\infty}\\frac{x^n}{n+1}\n&=\\frac1x\\sum_{m=3}^{\\infty}\\frac{x^m}{m}\\\\\n&=\\frac1x\\left[-\\ln(1-x)-x-\\frac{x^2}{2}\\right].\n\\end{aligned}\n$$\n\n因此\n\n$$\nS(x)=\\left(\\frac1{2x}-\\frac x2\\right)\\ln(1-x)+\\frac12+\\frac x4.\n$$\n\n题中每一项的 $2^{-n}$ 对应 $x=1/2$，代入得到\n\n$$\nS\\left(\\frac12\\right)\n=\\left(1-\\frac14\\right)\\ln\\frac12+\\frac12+\\frac18\n=\\frac58-\\frac34\\ln2.\n$$\n\n**易错点：** 第二个和从 $m=3$ 开始，必须从完整对数级数中扣去 $m=1,2$ 两项 $x$ 与 $x^2/2$。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "幂级数和函数计算与数项级数求和",
          "幂级数性质：连续性、逐项求导、逐项积分"
        ]
      },
      {
        "id": "m1-1996-16",
        "paperQuestionNumber": 16,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分方程简单应用",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第16题】\n**原卷 六、（本题满分7分）**\n\n设对任意的 $x > 0$ ，曲线 $y = f(x)$ 上点 $(x, f(x))$ 处的切线在 $y$ 轴上的截距等于 $\\frac{1}{x} \\int_{0}^{x} f(t) \\, \\mathrm{d}t$ ，求 $f(x)$ 的一般表达式.",
        "correctAnswer": "$f(x)=C_1\\ln x+C_2,\\qquad x>0,$",
        "explanation": "**答案：**\n\n$$\nf(x)=C_1\\ln x+C_2,\\qquad x>0,\n$$\n\n其中 $C_1,C_2$ 是任意实常数。\n\n**解题思路：** 先由切线方程写出纵截距，再利用题设得到含积分的等式。乘以 $x$ 后求导可消去积分，转成微分方程；求得函数后，还要回代原等式，检查求导有没有引入多余解。\n\n**详细解答：** 用 $(X,Y)$ 表示切线上的点。曲线在 $(x,f(x))$ 处的切线方程为\n\n$$\nY-f(x)=f'(x)(X-x).\n$$\n\n令 $X=0$，得到纵截距 $Y=f(x)-xf'(x)$。故题设条件是\n\n$$\nf(x)-xf'(x)=\\frac1x\\int_0^x f(t)\\,\\mathrm dt.\n$$\n\n因 $x>0$，两边乘以 $x$，得\n\n$$\nxf(x)-x^2f'(x)=\\int_0^x f(t)\\,\\mathrm dt.\\tag{1}\n$$\n\n这里 $f$ 可导，因而在 $x>0$ 处连续。由原等式还可写成\n\n$$\nf'(x)=\\frac{xf(x)-\\int_0^x f(t)\\,\\mathrm dt}{x^2},\n$$\n\n右侧在 $x>0$ 上可导，所以可以继续求 $f''$。对式（1）求导，利用微积分基本定理，得到\n\n$$\nf(x)+xf'(x)-2xf'(x)-x^2f''(x)=f(x).\n$$\n\n整理并除以 $-x$，有\n\n$$\nf'(x)+xf''(x)=0,\n\\qquad [xf'(x)]'=0.\n$$\n\n积分后得 $xf'(x)=C_1$，故 $f'(x)=C_1/x$。再次积分，得到\n\n$$\nf(x)=C_1\\ln x+C_2.\n$$\n\n最后验证原条件。虽然 $\\ln t$ 在 $t=0$ 处无定义，但 $\\lim_{t\\to0^+}t\\ln t=0$，所以相应广义积分收敛，且\n\n$$\n\\begin{aligned}\n\\int_0^x f(t)\\,\\mathrm dt\n&=C_1[t\\ln t-t]_0^x+C_2x\\\\\n&=C_1(x\\ln x-x)+C_2x.\n\\end{aligned}\n$$\n\n于是\n\n$$\n\\frac1x\\int_0^x f(t)\\,\\mathrm dt\n=C_1\\ln x-C_1+C_2\n=f(x)-xf'(x).\n$$\n\n任意 $C_1,C_2$ 均满足原条件，所求一般表达式如上。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分方程简单应用",
          "积分上限函数及其求导",
          "可降阶微分方程：\\(y^{(n)}=f(x)\\)、\\(y''=f(x,y')\\)、\\(y''=f(y,y')\\)"
        ]
      },
      {
        "id": "m1-1996-17",
        "paperQuestionNumber": 17,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第17题】\n**原卷 七、(本题满分8分)**\n\n设 $f(x)$ 在 $[0,1]$ 上具有二阶导数，且满足条件： $|f(x)| \\leqslant a, |f''(x)| \\leqslant b$ ，其中 $a, b$ 都是非负常数， $c$ 为 $(0,1)$ 内任意一点.\n\n(1) 写出 $f(x)$ 在点 $x = c$ 处带拉格朗日余项的一阶泰勒公式；  \n\n（2）证明： $\\left|f^{\\prime}(c)\\right|\\leqslant 2a + \\frac{b}{2}.$",
        "correctAnswer": "在 $x=c$ 处带拉格朗日余项的一阶泰勒公式为；$f(x)=f(c)+f'(c)(x-c)+\\frac12f''(\\xi_x)(x-c)^2,$；对每个 $c\\in(0,1)$，均有 $\\displaystyle|f'(c)|\\le2a+\\frac b2$",
        "explanation": "#### （1）\n\n**答案：** 在 $x=c$ 处带拉格朗日余项的一阶泰勒公式为\n\n$$\nf(x)=f(c)+f'(c)(x-c)+\\frac12f''(\\xi_x)(x-c)^2,\n$$\n\n其中 $x\\in[0,1]$，$x\\ne c$ 时，$\\xi_x$ 位于 $x$ 与 $c$ 之间。\n\n**解题思路：** 一阶泰勒多项式保留常数项和一次项，余项用二阶导数表示。这样题设对 $f''$ 的界可以直接用于估计余项。\n\n**详细解答：** 以 $c$ 为展开点，一阶泰勒多项式为\n\n$$\nT_1(x)=f(c)+f'(c)(x-c).\n$$\n\n由于 $f$ 在所涉区间内具有二阶导数，拉格朗日余项为\n\n$$\nR_1(x)=\\frac{f''(\\xi_x)}{2!}(x-c)^2\n=\\frac12f''(\\xi_x)(x-c)^2.\n$$\n\n因此 $f(x)=T_1(x)+R_1(x)$，即所写公式。余项中的 $\\xi_x$ 随 $x$ 而变化；当 $x=c$ 时，公式两边都等于 $f(c)$。\n\n#### （2）\n\n**答案：** 对每个 $c\\in(0,1)$，均有 $\\displaystyle|f'(c)|\\le2a+\\frac b2$。\n\n**解题思路：** 分别在泰勒公式中取两端点 $x=0,1$，再相减，便能消去 $f(c)$，且 $f'(c)$ 的系数变为 $1$。随后使用函数值和二阶导数的已知上界。\n\n**详细解答：** 对 $x=0$ 和 $x=1$ 分别应用第（1）问的公式，存在 $\\xi_0\\in(0,c)$、$\\xi_1\\in(c,1)$，使\n\n$$\nf(0)=f(c)-cf'(c)+\\frac{c^2}{2}f''(\\xi_0),\n$$\n\n$$\nf(1)=f(c)+(1-c)f'(c)+\\frac{(1-c)^2}{2}f''(\\xi_1).\n$$\n\n后一式减去前一式，再解出 $f'(c)$，得到\n\n$$\nf'(c)=f(1)-f(0)+\\frac{c^2}{2}f''(\\xi_0)\n-\\frac{(1-c)^2}{2}f''(\\xi_1).\n$$\n\n取绝对值并使用三角不等式及题设条件，得\n\n$$\n\\begin{aligned}\n|f'(c)|\n&\\le|f(1)|+|f(0)|+\\frac{c^2}{2}|f''(\\xi_0)|\n+\\frac{(1-c)^2}{2}|f''(\\xi_1)|\\\\\n&\\le2a+\\frac b2[c^2+(1-c)^2].\n\\end{aligned}\n$$\n\n因 $0<c<1$，有\n\n$$\nc^2+(1-c)^2=1-2c(1-c)\\le1.\n$$\n\n又 $b\\ge0$，所以 $|f'(c)|\\le2a+b/2$，证明完成。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）"
        ]
      },
      {
        "id": "m1-1996-18",
        "paperQuestionNumber": 18,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "矩阵乘法及运算规律",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第18题】\n**原卷 八、（本题满分6分）**\n\n设 $\\mathbf{A} = \\mathbf{E} - \\boldsymbol{\\xi}\\boldsymbol{\\xi}^{\\mathrm{T}}$ ，其中 $\\boldsymbol{E}$ 是 $n$ 阶单位矩阵， $\\boldsymbol{\\xi}$ 是 $n$ 维非零列向量， $\\boldsymbol{\\xi}^{\\mathrm{T}}$ 是 $\\boldsymbol{\\xi}$ 的转置，证明：\n\n(1) $A^2 = A$ 的充分必要条件是 $\\xi^{\\mathrm{T}}\\xi = 1$   \n\n（2）当 $\\boldsymbol{\\xi}^{\\mathrm{T}}\\boldsymbol {\\xi} = 1$ 时， $\\mathbf{A}$ 是不可逆矩阵",
        "correctAnswer": "$A^2=A$ 当且仅当 $\\xi^{\\mathrm T}\\xi=1$；当 $\\xi^{\\mathrm T}\\xi=1$ 时，矩阵 $A$ 不可逆",
        "explanation": "#### （1）\n\n**答案：** $A^2=A$ 当且仅当 $\\xi^{\\mathrm T}\\xi=1$。\n\n**解题思路：** $\\xi$ 为 $n\\times1$ 列向量，$\\xi^{\\mathrm T}\\xi$ 是一个标量，而 $\\xi\\xi^{\\mathrm T}$ 是 $n\\times n$ 矩阵。利用这个标量化简外积矩阵的平方，再分别证明充分性和必要性。\n\n**详细解答：** 令\n\n$$\nk=\\xi^{\\mathrm T}\\xi,\\qquad B=\\xi\\xi^{\\mathrm T}.\n$$\n\n由矩阵乘法的结合律，\n\n$$\nB^2=\\xi\\xi^{\\mathrm T}\\xi\\xi^{\\mathrm T}\n=\\xi(\\xi^{\\mathrm T}\\xi)\\xi^{\\mathrm T}\n=kB.\n$$\n\n因此 $A=E-B$ 满足\n\n$$\nA^2=E-2B+B^2=E+(k-2)B,\n\\qquad A^2-A=(k-1)B.\n$$\n\n若 $k=1$，则 $A^2-A=0$，充分性成立。\n\n反过来，若 $A^2=A$，则 $(k-1)B=0$。因为 $\\xi\\ne0$，存在分量 $\\xi_j\\ne0$，矩阵 $B$ 的第 $j$ 个对角元素为 $\\xi_j^2\\ne0$。上述矩阵等式的第 $(j,j)$ 个元素给出\n\n$$\n(k-1)\\xi_j^2=0,\n$$\n\n只能有 $k=1$，必要性成立。故结论得证。\n\n#### （2）\n\n**答案：** 当 $\\xi^{\\mathrm T}\\xi=1$ 时，矩阵 $A$ 不可逆。\n\n**解题思路：** 要证明矩阵不可逆，只需找出一个非零向量使 $A$ 乘它后为零。本题外积的构造直接提示使用 $\\xi$ 本身。\n\n**详细解答：** 在 $\\xi^{\\mathrm T}\\xi=1$ 的条件下，\n\n$$\nA\\xi=(E-\\xi\\xi^{\\mathrm T})\\xi\n=\\xi-\\xi(\\xi^{\\mathrm T}\\xi)\n=\\xi-\\xi=0.\n$$\n\n而题设 $\\xi\\ne0$，所以齐次方程 $Ax=0$ 有非零解。若 $A$ 可逆，在 $A\\xi=0$ 两边左乘 $A^{-1}$ 会得到 $\\xi=0$，与题设矛盾。因此 $A$ 不可逆。\n\n也可理解为：$\\xi$ 是 $A$ 对应特征值 $0$ 的特征向量；若 $v$ 满足 $\\xi^{\\mathrm T}v=0$，则\n\n$$\nAv=v-\\xi(\\xi^{\\mathrm T}v)=v.\n$$\n\n与 $\\xi$ 正交的子空间维数为 $n-1$，所以其余特征值均为 $1$，$A$ 的秩为 $n-1$，行列式为 $0$。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩阵乘法及运算规律",
          "逆矩阵：概念、性质、可逆条件"
        ]
      },
      {
        "id": "m1-1996-19",
        "paperQuestionNumber": 19,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "二次型的秩",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第19题】\n**原卷 九、（本题满分8分）**\n\n已知二次型 $f(x_{1},x_{2},x_{3}) = 5x_{1}^{2} + 5x_{2}^{2} + cx_{3}^{2} - 2x_{1}x_{2} + 6x_{1}x_{3} - 6x_{2}x_{3}$ 的秩为2.\n\n（1）求参数 $c$ 的值及此二次型对应矩阵的特征值；  \n\n（2）指出方程 $f(x_{1},x_{2},x_{3}) = 1$ 表示何种二次曲面.",
        "correctAnswer": "特征值 $0,4,9$；$f(x_1,x_2,x_3)=1$ 表示椭圆柱面；轴线方向 $(-1,1,2)$",
        "explanation": "#### （1）\n\n**答案：** $c=3$；对应矩阵的特征值为 $0,4,9$。\n\n**解题思路：** 二次型的交叉项系数等于对称矩阵相应元素的两倍，先正确写出矩阵。三阶矩阵秩为 $2$，行列式必须为 $0$；还需检查二阶子式非零，确保所得参数确实使秩等于 $2$。\n\n**详细解答：** 令 $X=(x_1,x_2,x_3)^{\\mathrm T}$，则 $f=X^{\\mathrm T}AX$，其中\n\n$$\nA=\\begin{pmatrix}\n5&-1&3\\\\\n-1&5&-3\\\\\n3&-3&c\n\\end{pmatrix}.\n$$\n\n例如 $6x_1x_3$ 对应 $a_{13}=a_{31}=3$，而 $-6x_2x_3$ 对应 $a_{23}=a_{32}=-3$。\n\n由秩为 $2$，有 $\\det A=0$。沿第一行展开，\n\n$$\n\\begin{aligned}\n\\det A\n&=5(5c-9)+(-c+9)+3(3-15)\\\\\n&=24c-72=0,\n\\end{aligned}\n$$\n\n得到 $c=3$。此时 $\\det A=0$，故秩不超过 $2$；同时左上角二阶子式\n\n$$\n\\begin{vmatrix}5&-1\\\\-1&5\\end{vmatrix}=25-1=24\\ne0,\n$$\n\n故秩至少为 $2$，所以秩确实等于 $2$。\n\n将 $c=3$ 代入，特征方程为\n\n$$\n\\begin{aligned}\n\\det(\\lambda E-A)\n&=\\begin{vmatrix}\n\\lambda-5&1&-3\\\\\n1&\\lambda-5&3\\\\\n-3&3&\\lambda-3\n\\end{vmatrix}\\\\\n&=(\\lambda-5)[(\\lambda-5)(\\lambda-3)-9]\n-(\\lambda+6)-9(\\lambda-4)\\\\\n&=\\lambda^3-13\\lambda^2+36\\lambda\n=\\lambda(\\lambda-4)(\\lambda-9)=0.\n\\end{aligned}\n$$\n\n因此特征值为 $0,4,9$。\n\n#### （2）\n\n**答案：** 方程 $f(x_1,x_2,x_3)=1$ 表示椭圆柱面，其轴线方向为 $(-1,1,2)$。\n\n**解题思路：** 实对称矩阵可通过正交变换对角化，正交变换只旋转或反射坐标轴。两个正特征值和一个零特征值意味着标准方程是一个椭圆，而沿零特征值对应方向可以任意延伸。\n\n**详细解答：** 对 $c=3$ 时的矩阵 $A$，可取对应 $0,4,9$ 的单位特征向量为\n\n$$\ne_0=\\frac1{\\sqrt6}(-1,1,2)^{\\mathrm T},\\qquad\ne_4=\\frac1{\\sqrt2}(1,1,0)^{\\mathrm T},\\qquad\ne_9=\\frac1{\\sqrt3}(1,-1,1)^{\\mathrm T}.\n$$\n\n直接相乘可验证 $Ae_0=0$、$Ae_4=4e_4$、$Ae_9=9e_9$，且三个向量互相正交。令正交矩阵 $Q=(e_0,e_4,e_9)$，作变换 $X=QY$，其中 $Y=(y_1,y_2,y_3)^{\\mathrm T}$，则\n\n$$\nf=X^{\\mathrm T}AX\n=Y^{\\mathrm T}Q^{\\mathrm T}AQY\n=4y_2^2+9y_3^2.\n$$\n\n所以曲面方程化为\n\n$$\n\\frac{y_2^2}{(1/2)^2}+\\frac{y_3^2}{(1/3)^2}=1,\n\\qquad y_1\\in\\mathbb R.\n$$\n\n在每个固定 $y_1$ 的截面上，都是半轴长为 $1/2$、$1/3$ 的椭圆，而 $y_1$ 无任何限制。因此这是沿 $y_1$ 轴延伸的椭圆柱面；回到原坐标，其轴线为 $X=te_0$，方向即 $(-1,1,2)$。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二次型的秩",
          "矩阵特征值计算",
          "正交变换化二次型为标准形"
        ]
      },
      {
        "id": "m1-1996-20",
        "paperQuestionNumber": 20,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "全概率公式与贝叶斯公式",
        "type": "blank",
        "question": "【1996 考研数学一真题 · 第20题】\n（1）设工厂 $A$ 和工厂 $B$ 的产品的次品率分别为 $1\\%$ 和 $2\\%$ ，现从由 $A$ 厂和 $B$ 厂的产品分别占 $60\\%$ 和 $40\\%$ 的一批产品中随机抽取一件，发现是次品，则该次品属于 $A$ 厂生产的概率为 ______。",
        "correctAnswer": "$\\dfrac37$",
        "explanation": "#### （1）\n\n**答案：** 该次品由 $A$ 厂生产的概率为 $\\dfrac37$。\n\n**解题思路：** “已发现是次品”改变了抽样条件，需要计算条件概率。先用全概率公式求抽到次品的总概率，再用贝叶斯公式求其来自 $A$ 厂的概率。\n\n**详细解答：** 设 $H_A$ 表示“抽到 $A$ 厂产品”，$H_B$ 表示“抽到 $B$ 厂产品”，$D$ 表示“抽到次品”。题设给出\n\n$$\nP(H_A)=0.6,\\quad P(H_B)=0.4,\\quad\nP(D\\mid H_A)=0.01,\\quad P(D\\mid H_B)=0.02.\n$$\n\n$H_A,H_B$ 是互斥且覆盖全部产品的两种来源，由全概率公式，\n\n$$\nP(D)=P(H_A)P(D\\mid H_A)+P(H_B)P(D\\mid H_B)\n=0.006+0.008=0.014.\n$$\n\n抽到 $A$ 厂次品的概率是 $P(H_A\\cap D)=0.6\\times0.01=0.006$，因此\n\n$$\nP(H_A\\mid D)\n=\\frac{P(H_A\\cap D)}{P(D)}\n=\\frac{0.006}{0.014}=\\frac37.\n$$",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "全概率公式与贝叶斯公式"
        ]
      },
      {
        "id": "m1-1996-21",
        "paperQuestionNumber": 21,
        "score": 3,
        "sectionName": "四、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "随机变量函数的数学期望",
        "type": "blank",
        "question": "【1996 考研数学一真题 · 第21题】\n（2）设 $\\xi, \\eta$ 是两个相互独立且均服从正态分布 $N\\left(0, \\left(\\frac{1}{\\sqrt{2}}\\right)^2\\right)$ 的随机变量，则随机变量 $|\\xi - \\eta|$ 的数学期望 $E(|\\xi - \\eta|) =$ ______。",
        "correctAnswer": "$\\displaystyle E(|\\xi-\\eta|)=\\sqrt{\\frac2\\pi}=\\frac2{\\sqrt{2\\pi}}$",
        "explanation": "#### （2）\n\n**答案：** $\\displaystyle E(|\\xi-\\eta|)=\\sqrt{\\frac2\\pi}=\\frac2{\\sqrt{2\\pi}}$。\n\n**解题思路：** 独立正态随机变量的差仍是正态随机变量，方差等于两方差之和。先确定差的分布，再用密度的对称性计算绝对值的期望。\n\n**详细解答：** 令 $W=\\xi-\\eta$。两变量的均值均为 $0$，方差均为 $1/2$，所以\n\n$$\nE(W)=0-0=0,\n$$\n\n$$\n\\operatorname{Var}(W)\n=\\operatorname{Var}(\\xi)+\\operatorname{Var}(\\eta)\n=\\frac12+\\frac12=1.\n$$\n\n这里使用了独立性，因而协方差为 $0$。由独立正态变量线性组合的性质，$W\\sim N(0,1)$，其密度为\n\n$$\n\\varphi(w)=\\frac1{\\sqrt{2\\pi}}\\mathrm e^{-w^2/2}.\n$$\n\n函数 $|w|\\varphi(w)$ 为偶函数，故\n\n$$\nE(|W|)=\\frac2{\\sqrt{2\\pi}}\\int_0^{\\infty}w\\mathrm e^{-w^2/2}\\,\\mathrm dw.\n$$\n\n令 $v=w^2/2$，则 $\\mathrm dv=w\\,\\mathrm dw$，积分上下限仍为 $0$ 和 $\\infty$，所以\n\n$$\n\\int_0^{\\infty}w\\mathrm e^{-w^2/2}\\,\\mathrm dw\n=\\int_0^{\\infty}\\mathrm e^{-v}\\,\\mathrm dv\n=[-\\mathrm e^{-v}]_0^{\\infty}=1.\n$$\n\n因此 $E(|\\xi-\\eta|)=2/\\sqrt{2\\pi}$。\n\n**易错点：** 正态分布记号的第二个参数是方差，本题每个变量的方差为 $(1/\\sqrt2)^2=1/2$。",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "随机变量函数的数学期望",
          "两个及多个随机变量简单函数的分布"
        ]
      },
      {
        "id": "m1-1996-22",
        "paperQuestionNumber": 22,
        "score": 6,
        "sectionName": "五、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维离散型随机变量：联合、边缘、条件分布",
        "type": "analysis",
        "question": "【1996 考研数学一真题 · 第22题】\n**原卷 十一、（本题满分6分）**\n\n设 $\\xi,\\eta$ 相互独立且均服从 $P\\{\\xi=i\\}=1/3$（$i=1,2,3$）的分布，$X=\\max\\{\\xi,\\eta\\}$，$Y=\\min\\{\\xi,\\eta\\}$。\n\n（1）写出二维随机变量 $(X,Y)$ 的分布律，填下表。\n\n| $Y\\backslash X$ | 1 | 2 | 3 |\n| --- | --- | --- | --- |\n| 1 |  |  |  |\n| 2 |  |  |  |\n| 3 |  |  |  |\n\n（2）求 $E(X)$。",
        "correctAnswer": "$(X,Y)$ 的联合分布律为；见解析；$E(X)=\\dfrac{22}{9}$",
        "explanation": "#### （1）\n\n**答案：** $(X,Y)$ 的联合分布律为\n\n| $Y\\backslash X$ | 1 | 2 | 3 |\n| --- | --- | --- | --- |\n| 1 | $1/9$ | $2/9$ | $2/9$ |\n| 2 | $0$ | $1/9$ | $2/9$ |\n| 3 | $0$ | $0$ | $1/9$ |\n\n**解题思路：** 原随机变量 $\\xi,\\eta$ 的有序取值对共有 $3\\times3=9$ 种，且等概率。将每个有序对变成“最大值、最小值”，统计落到表格各位置的对数。\n\n**详细解答：** 因为 $\\xi,\\eta$ 相互独立且分别以 $1/3$ 的概率取 $1,2,3$，所以对任意 $i,j\\in\\{1,2,3\\}$，\n\n$$\nP(\\xi=i,\\eta=j)=P(\\xi=i)P(\\eta=j)=\\frac19.\n$$\n\n对联合取值 $(X,Y)=(x,y)$ 分三种情况：\n\n- 当 $x=y$ 时，必须有 $(\\xi,\\eta)=(x,x)$，仅一种有序对，所以概率为 $1/9$。\n- 当 $x>y$ 时，有 $(\\xi,\\eta)=(x,y)$ 和 $(y,x)$ 两种互斥情形，所以概率为 $2/9$。\n- 当 $x<y$ 时，最大值小于最小值不可能发生，所以概率为 $0$。\n\n例如 $(X,Y)=(3,1)$ 对应 $(\\xi,\\eta)=(3,1)$ 或 $(1,3)$，故相应格子为 $2/9$。据此填写得到上表。三个对角格子的概率共 $3/9$，三个非零非对角格子的概率共 $6/9$，总和为 $1$。\n\n#### （2）\n\n**答案：** $E(X)=\\dfrac{22}{9}$。\n\n**解题思路：** 求 $X$ 的期望只需它的边缘分布。联合表中每列固定一个 $X$ 的值，所以按列对所有 $Y$ 的概率求和。\n\n**详细解答：** 从第（1）问的联合分布律，\n\n$$\n\\begin{aligned}\nP(X=1)&=\\frac19+0+0=\\frac19,\\\\\nP(X=2)&=\\frac29+\\frac19+0=\\frac39,\\\\\nP(X=3)&=\\frac29+\\frac29+\\frac19=\\frac59.\n\\end{aligned}\n$$\n\n三者之和为 $1$。由离散随机变量的期望公式，\n\n$$\nE(X)=\\sum_{x=1}^{3}xP(X=x)\n=1\\cdot\\frac19+2\\cdot\\frac39+3\\cdot\\frac59\n=\\frac{1+6+15}{9}=\\frac{22}{9}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1996真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二维离散型随机变量：联合、边缘、条件分布",
          "两个及多个随机变量简单函数的分布",
          "数学期望及基本性质"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1997",
    "year": 1997,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1997 早年真题",
    "title": "1997 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 22 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1997 年全国考研数学一完整原卷真题，包含填空 5 题、选择 5 题与解答 12 题（满分 100 分 · 22 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1997 年真题及答案解析 https://shuatigo.com/exams/math1/years/1997/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1997-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "等价无穷小求极限",
        "type": "blank",
        "question": "【1997 考研数学一真题 · 第1题】\n(1) $\\lim_{x\\to 0}\\frac{3\\sin{x} + x^{2}\\cos{\\frac{1}{x}}}{(1 + \\cos{x})\\ln(1 + x)} = \\underline{\\quad}.$",
        "correctAnswer": "$3/2$",
        "explanation": "#### （1）\n\n**答案：** $3/2$。\n\n**解题思路：** 分子中的振荡项不能直接求 $\\cos(1/x)$ 的极限，但乘上 $x$ 后可以用夹逼定理；其余部分使用两个基本等价无穷小。\n\n**详细解答：** 当 $x\\to0$ 时，$1+\\cos x\\to2$，$\\ln(1+x)/x\\to1$，$\\sin x/x\\to1$。把分子、分母同时除以 $x$，得到\n\n$$\n\\frac{3\\sin x+x^2\\cos(1/x)}{(1+\\cos x)\\ln(1+x)}\n=\\frac{3\\sin x/x+x\\cos(1/x)}{(1+\\cos x)\\,[\\ln(1+x)/x]}.\n$$\n\n由 $|x\\cos(1/x)|\\le |x|\\to0$，分子趋于 $3$，分母趋于 $2$，所以极限为 $3/2$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "等价无穷小求极限",
          "极限存在准则：单调有界、夹逼"
        ]
      },
      {
        "id": "m1-1997-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数收敛半径、收敛区间、收敛域",
        "type": "blank",
        "question": "【1997 考研数学一真题 · 第2题】\n(2) 设幂级数 $\\sum_{n=0}^{\\infty} a_n x^n$ 的收敛半径为 3, 则幂级数 $\\sum_{n=1}^{\\infty} n a_n (x - 1)^{n+1}$ 的收敛区间为 ______。",
        "correctAnswer": "$(-2,4)$",
        "explanation": "#### （2）\n\n**答案：** 收敛的开区间为 $(-2,4)$；仅由收敛半径不能判断两个端点。\n\n**解题思路：** 令 $t=x-1$，把新级数写成原幂级数导数乘上 $t^2$。逐项求导保持收敛半径。\n\n**详细解答：** 记 $G(t)=\\sum_{n=0}^{\\infty}a_nt^n$，其收敛半径为 $3$。在 $|t|<3$ 内可逐项求导，因此\n\n$$\n\\sum_{n=1}^{\\infty}na_nt^{n+1}=t^2G'(t).\n$$\n\n导数级数的半径仍为 $3$；乘以 $t^2$ 不改变半径。故新级数在 $|x-1|<3$ 收敛，即 $-2<x<4$，在 $|x-1|>3$ 发散。$x=-2,4$ 对应 $t=\\mp3$，端点敛散性需要知道具体的 $a_n$ 才能判断。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "幂级数收敛半径、收敛区间、收敛域",
          "幂级数性质：连续性、逐项求导、逐项积分"
        ]
      },
      {
        "id": "m1-1997-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "参数方程求导",
        "type": "blank",
        "question": "【1997 考研数学一真题 · 第3题】\n(3) 对数螺线 $\\rho = \\mathrm{e}^{\\theta}$ 在点 $(\\rho, \\theta) = \\left(\\mathrm{e}^{\\frac{\\pi}{2}}, \\frac{\\pi}{2}\\right)$ 处的切线的直角坐标方程为 ______。",
        "correctAnswer": "$y=-x+e^{\\pi/2}$",
        "explanation": "#### （3）\n\n**答案：** $y=-x+e^{\\pi/2}$。\n\n**解题思路：** 先把极坐标曲线改写为参数曲线，再由两个坐标对参数的导数求切线斜率。\n\n**详细解答：** 极坐标与直角坐标的关系给出\n\n$$\nx=e^\\theta\\cos\\theta,\\qquad y=e^\\theta\\sin\\theta.\n$$\n\n在 $\\theta=\\pi/2$ 时，切点是 $(0,e^{\\pi/2})$。又\n\n$$\n\\frac{dx}{d\\theta}=e^\\theta(\\cos\\theta-\\sin\\theta),\\qquad\n\\frac{dy}{d\\theta}=e^\\theta(\\sin\\theta+\\cos\\theta).\n$$\n\n切点处 $dx/d\\theta=-e^{\\pi/2}\\ne0$，故斜率为 $-1$。点斜式为 $y-e^{\\pi/2}=-x$，整理即得答案。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "参数方程求导",
          "导数概念与几何意义（切线、法线）"
        ]
      },
      {
        "id": "m1-1997-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "齐次线性方程组非零解判定",
        "type": "blank",
        "question": "【1997 考研数学一真题 · 第4题】\n(4) 设 $\\mathbf{A} = \\begin{pmatrix} 1 & 2 & -2 \\\\ 4 & t & 3 \\\\ 3 & -1 & 1 \\end{pmatrix}$ , $\\mathbf{B}$ 为 3 阶非零矩阵, 且 $\\mathbf{AB} = \\mathbf{0}$ , 则 $t =$ ______.",
        "correctAnswer": "$t=-3$",
        "explanation": "#### （4）\n\n**答案：** $t=-3$。\n\n**解题思路：** $B\\ne0$ 意味着它至少有一个非零列；$AB=0$ 使该列成为齐次方程 $Ax=0$ 的非零解，从而 $A$ 必须奇异。\n\n**详细解答：** 若 $b$ 是 $B$ 的非零列，则 $Ab=0$。三阶方阵的齐次方程有非零解当且仅当行列式为零。按第一行展开，\n\n$$\n|A|=(t+3)-2(4-9)-2(-4-3t)=7t+21.\n$$\n\n令 $7t+21=0$，得 $t=-3$。此时 $A$ 确有非零零空间向量，将其作为 $B$ 的一列、其余列取零，即能构造非零 $B$ 满足 $AB=0$。\n\n还可以从秩的角度说明。$AB=0$ 表示 $B$ 的所有列向量都属于 $A$ 的零空间，因此\n\n$$\nr(B)\\le\\dim\\ker A=3-r(A).\n$$\n\n因为 $B\\ne0$，至少有一个非零列，故 $r(B)\\ge1$，从而 $r(A)\\le2$。三阶方阵的秩小于 $3$ 就意味着行列式为 $0$，再次得到 $7t+21=0$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "齐次线性方程组非零解判定",
          "行列式计算：性质化简、按行按列展开"
        ]
      },
      {
        "id": "m1-1997-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "全概率公式与贝叶斯公式",
        "type": "blank",
        "question": "【1997 考研数学一真题 · 第5题】\n(5) 袋中有 50 个乒乓球, 其中 20 个是黄球, 30 个是白球. 今有两人依次随机地从袋中各取一球, 取后不放回, 则第二人取得黄球的概率是 ______。",
        "correctAnswer": "$2/5$",
        "explanation": "#### （5）\n\n**答案：** $2/5$。\n\n**解题思路：** 按第一个人拿到黄球或白球分成两个互斥且穷尽的情形，使用全概率公式。\n\n**详细解答：** 记 $H_1$ 为第一人取黄球，$W_1$ 为第一人取白球，$H_2$ 为第二人取黄球。则\n\n$$\nP(H_1)=\\frac{20}{50},\\quad P(W_1)=\\frac{30}{50},\\quad\nP(H_2\\mid H_1)=\\frac{19}{49},\\quad P(H_2\\mid W_1)=\\frac{20}{49}.\n$$\n\n所以\n\n$$\nP(H_2)=\\frac{20}{50}\\frac{19}{49}+\\frac{30}{50}\\frac{20}{49}\n=\\frac{980}{2450}=\\frac25.\n$$\n\n不放回使两次取球不独立，不能把条件概率都写成 $20/50$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "全概率公式与贝叶斯公式"
        ]
      },
      {
        "id": "m1-1997-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二元函数极限与连续性",
        "type": "choice",
        "question": "【1997 考研数学一真题 · 第6题】\n（1）二元函数 $f(x,y) = \\left\\{ \\begin{array}{ll} \\frac{xy}{x^2 + y^2}, & (x,y)\\neq (0,0),\\\\ 0, & (x,y) = (0,0) \\end{array} \\right.$ 在点 $(0,0)$ 处（ ）。",
        "correctAnswer": "C",
        "explanation": "#### （1）\n\n**答案：** C；不连续，但两个偏导数都存在并等于 $0$。\n\n**解题思路：** 连续性要求沿所有路径趋近原点都得到同一极限；偏导数则只考察坐标轴方向，二者需要分别检查。\n\n**详细解答：** 沿 $y=x\\ne0$，$f(x,x)=1/2$；沿 $y=-x\\ne0$，$f(x,-x)=-1/2$。两条路径给出不同极限，所以二元极限不存在，原点不连续。另一方面，$f(h,0)=f(0,h)=f(0,0)=0$，于是\n\n$$\nf_x(0,0)=\\lim_{h\\to0}\\frac{f(h,0)-f(0,0)}h=0,\n\\qquad f_y(0,0)=0.\n$$\n\n故选择 C。这个例子说明偏导数存在不能推出连续。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 连续，偏导数存在",
          "B. 连续，偏导数不存在",
          "C. 不连续, 偏导数存在",
          "D. 不连续, 偏导数不存在"
        ],
        "keyPoints": [
          "二元函数极限与连续性",
          "偏导数概念与计算"
        ]
      },
      {
        "id": "m1-1997-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "定积分概念与性质",
        "type": "choice",
        "question": "【1997 考研数学一真题 · 第7题】\n(2) 设在区间 $[a, b]$ 上 $f(x) > 0, f'(x) < 0, f''(x) > 0$ . 令 $S_{1} = \\int_{a}^{b} f(x) \\mathrm{d}x, S_{2} = f(b)(b - a)$ , $S_{3} = \\frac{1}{2} [f(a) + f(b)] (b - a)$ , 则( )",
        "correctAnswer": "B",
        "explanation": "#### （2）\n\n**答案：** B；$S_2<S_1<S_3$。\n\n**解题思路：** 单调递减使右端点矩形低于曲线；$f''>0$ 使曲线低于连接两端点的弦，故积分低于梯形面积。\n\n**详细解答：** 因 $f'<0$，对 $a<x<b$ 有 $f(x)>f(b)$，积分得 $S_1>f(b)(b-a)=S_2$。又 $f''>0$，函数严格凸，故\n\n$$\nf(x)<\\frac{b-x}{b-a}f(a)+\\frac{x-a}{b-a}f(b),\\qquad a<x<b.\n$$\n\n积分右侧，两个系数的积分均为 $(b-a)/2$，得到\n\n$$\nS_1<\\frac{f(a)+f(b)}2(b-a)=S_3.\n$$\n\n两次比较都为严格不等式，所以选 B。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $S_{1} < S_{2} < S_{3}$",
          "B. $S_{2} < S_{1} < S_{3}$",
          "C. $S_{3} < S_{1} < S_{2}$",
          "D. S_{2} <   S_{3} <   S_{1}"
        ],
        "keyPoints": [
          "定积分概念与性质",
          "导数与函数单调性、极值",
          "凹凸性、拐点与函数图形描绘"
        ]
      },
      {
        "id": "m1-1997-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "积分上限函数及其求导",
        "type": "choice",
        "question": "【1997 考研数学一真题 · 第8题】\n(3) 设 $F(x) = \\int_{x}^{x + 2\\pi}\\mathrm{e}^{\\sin t}\\sin t\\mathrm{d}t$ ，则 $F(x)$ ( )",
        "correctAnswer": "A",
        "explanation": "#### （3）\n\n**答案：** A；$F(x)$ 为正常数。\n\n**解题思路：** 被积函数具有 $2\\pi$ 周期，完整周期积分与起点无关；再将正、负半周期配对判断符号。\n\n**详细解答：** 令 $g(t)=e^{\\sin t}\\sin t$，则 $g(t+2\\pi)=g(t)$。变上限求导给出\n\n$$\nF'(x)=g(x+2\\pi)-g(x)=0,\n$$\n\n所以 $F$ 为常数。把一个周期取为 $[-\\pi,\\pi]$，负半区间用 $t=-u$ 换元，得到\n\n$$\nF(x)=\\int_0^\\pi(e^{\\sin t}-e^{-\\sin t})\\sin t\\,dt.\n$$\n\n在 $0<t<\\pi$ 内，$\\sin t>0$ 且 $e^{\\sin t}>e^{-\\sin t}$，故积分严格为正。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 为正常数",
          "B. 为负常数",
          "C. 恒为零",
          "D. 不为常数"
        ],
        "keyPoints": [
          "积分上限函数及其求导",
          "换元积分法（不定积分、定积分）"
        ]
      },
      {
        "id": "m1-1997-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "非齐次线性方程组有解判定",
        "type": "choice",
        "question": "【1997 考研数学一真题 · 第9题】\n(4) 设 $\\boldsymbol{\\alpha}_{1} = \\begin{pmatrix} a_{1} \\\\ a_{2} \\\\ a_{3} \\end{pmatrix}, \\boldsymbol{\\alpha}_{2} = \\begin{pmatrix} b_{1} \\\\ b_{2} \\\\ b_{3} \\end{pmatrix}, \\boldsymbol{\\alpha}_{3} = \\begin{pmatrix} c_{1} \\\\ c_{2} \\\\ c_{3} \\end{pmatrix}$ , 则三条直线 $a_{1}x + b_{1}y + c_{1} = 0, a_{2}x + b_{2}y + c_{2} = 0$ , $a_{3}x + b_{3}y + c_{3} = 0$ (其中 $a_{i}^{2} + b_{i}^{2} \\neq 0, i = 1, 2, 3$ ) 交于一点的充要条件是( )",
        "correctAnswer": "D",
        "explanation": "#### （4）\n\n**答案：** D；三列向量相关，而前两列无关。\n\n**解题思路：** 三条直线交于一个唯一点，等价于三个方程、两个未知数的线性方程组有唯一解；用系数矩阵和增广矩阵的秩表示。\n\n**详细解答：** 令 $M=(\\alpha_1,\\alpha_2)$，方程组为 $M(x,y)^T=-\\alpha_3$。有唯一解的条件是\n\n$$\nr(M)=r(M,-\\alpha_3)=2.\n$$\n\n$r(M)=2$ 表示 $\\alpha_1,\\alpha_2$ 无关；增广矩阵有三列而秩为 $2$，表示 $\\alpha_1,\\alpha_2,\\alpha_3$ 相关。这正是 D。A 只要求三列相关，例如 $x=0,x=1,x=2$ 的三条直线满足该条件，却没有公共点。C 只保证相容，例如三个方程都为 $x=0$ 时秩均为 $1$，有无穷多个公共点。B 的增广秩为 $3$，大于两列系数矩阵的秩，不可能相容。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$ 线性相关",
          "B. $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$ 线性无关",
          "C. 秩 $r(\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3) =$ 秩 $r(\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2)$",
          "D. $\\boldsymbol{\\alpha}_{1},\\boldsymbol{\\alpha}_{2},\\boldsymbol{\\alpha}_{3}$ 线性相关， $\\boldsymbol{\\alpha}_{1},\\boldsymbol{\\alpha}_{2}$ 线性无关"
        ],
        "keyPoints": [
          "非齐次线性方程组有解判定",
          "向量组线性相关与线性无关：概念、性质、判别"
        ]
      },
      {
        "id": "m1-1997-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "方差、标准差及基本性质",
        "type": "choice",
        "question": "【1997 考研数学一真题 · 第10题】\n(5) 设两个相互独立的随机变量 $X$ 和 $Y$ 的方差分别为 4 和 2, 则随机变量 $3X - 2Y$ 的方差是 ( )",
        "correctAnswer": "D",
        "explanation": "#### （5）\n\n**答案：** D；方差为 $44$。\n\n**解题思路：** 独立性令协方差为零；线性组合的方差中系数要平方。\n\n**详细解答：** 一般公式为\n\n$$\nD(aX+bY)=a^2D(X)+b^2D(Y)+2ab\\operatorname{Cov}(X,Y).\n$$\n\n由独立性 $\\operatorname{Cov}(X,Y)=0$，代入 $a=3,b=-2$，得 $D(3X-2Y)=9\\times4+4\\times2=44$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 8",
          "B. 16",
          "C. 28",
          "D. 44"
        ],
        "keyPoints": [
          "方差、标准差及基本性质"
        ]
      },
      {
        "id": "m1-1997-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "三重积分计算：直角坐标、柱面坐标、球面坐标",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第11题】\n(1) 计算 $I = \\iiint_{\\Omega} (x^2 + y^2) \\, \\mathrm{d}v$ ，其中 $\\Omega$ 为平面曲线 $\\left\\{ \\begin{array}{l} y^2 = 2z, \\\\ x = 0 \\end{array} \\right.$ ，绕 $z$ 轴旋转一周形成的曲面与平面 $z = 8$ 所围成的区域.",
        "correctAnswer": "$1024\\pi/3$",
        "explanation": "#### （1）\n\n**答案：** $1024\\pi/3$。\n\n**解题思路：** 绕 $z$ 轴旋转形成旋转抛物面，区域和被积函数都含 $x^2+y^2$，用柱坐标最直接。\n\n**详细解答：** 旋转曲面为 $x^2+y^2=2z$。区域可写成 $0\\le z\\le8$、$x^2+y^2\\le2z$。令 $x=r\\cos\\theta,y=r\\sin\\theta$，体积元为 $r\\,dr\\,d\\theta\\,dz$，范围为 $0\\le r\\le\\sqrt{2z}$、$0\\le\\theta\\le2\\pi$。因此\n\n$$\nI=\\int_0^8\\int_0^{2\\pi}\\int_0^{\\sqrt{2z}}r^3\\,dr\\,d\\theta\\,dz\n=2\\pi\\int_0^8\\frac{(2z)^2}{4}\\,dz\n=2\\pi\\frac{8^3}{3}=\\frac{1024\\pi}{3}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "三重积分计算：直角坐标、柱面坐标、球面坐标",
          "球面、二次曲面、柱面、旋转曲面"
        ]
      },
      {
        "id": "m1-1997-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "斯托克斯公式计算曲线积分",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第12题】\n(2) 计算曲线积分 $\\oint_{C} (z - y) \\, \\mathrm{d}x + (x - z) \\, \\mathrm{d}y + (x - y) \\, \\mathrm{d}z$ , 其中 $C$ 是曲线 $\\left\\{ \\begin{array}{l} x^2 + y^2 = 1, \\\\ x - y + z = 2, \\end{array} \\right.$ 从 $z$ 轴正向往 $z$ 轴负向看, $C$ 的方向是顺时针的.",
        "correctAnswer": "$-2\\pi$",
        "explanation": "#### （2）\n\n**答案：** $-2\\pi$。\n\n**解题思路：** 闭曲线是平面与圆柱的交线，用 Stokes 公式把线积分化为平面片上的通量。顺时针方向对应向下的法向量。\n\n**详细解答：** 记向量场 $V=(z-y,x-z,x-y)$，逐分量计算旋度：\n\n$$\n\\nabla\\times V=\n\\left(\\frac{\\partial(x-y)}{\\partial y}-\\frac{\\partial(x-z)}{\\partial z},\n\\frac{\\partial(z-y)}{\\partial z}-\\frac{\\partial(x-y)}{\\partial x},\n\\frac{\\partial(x-z)}{\\partial x}-\\frac{\\partial(z-y)}{\\partial y}\\right)\n=(0,0,2).\n$$\n\n取平面片 $z=2-x+y$、$x^2+y^2\\le1$。从上方看边界顺时针，所以有向面积元是 $(z_x,z_y,-1)\\,dx\\,dy=(-1,1,-1)\\,dx\\,dy$。由 Stokes 公式，\n\n$$\nI=\\iint_{x^2+y^2\\le1}(0,0,2)\\cdot(-1,1,-1)\\,dx\\,dy\n=-2\\pi.\n$$\n\n也可参数化为 $x=\\cos t,y=\\sin t,z=2-\\cos t+\\sin t$，按顺时针取 $t:2\\pi\\to0$，积分化为 $\\int_{2\\pi}^0(3\\cos^2t-\\sin^2t-2\\sin t-2\\cos t)\\,dt=-2\\pi$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "斯托克斯公式计算曲线积分"
        ]
      },
      {
        "id": "m1-1997-13",
        "paperQuestionNumber": 13,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分方程简单应用",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第13题】\n(3) 在某一人群中推广新技术是通过其中已掌握新技术的人进行的. 设该人群的总人数为 $N$ , 在 $t = 0$ 时刻已掌握新技术的人数为 $x_0$ , 在任意时刻 $t$ 已掌握新技术的人数为 $x(t)$ (将 $x(t)$ 视为连续可微变量), 其变化率与已掌握新技术人数和未掌握新技术人数之积成正比, 比例常数 $k > 0$ , 求 $x(t)$ .",
        "correctAnswer": "$x(t)=\\dfrac{Nx_0e^{kNt}}{N-x_0+x_0e^{kNt}}$",
        "explanation": "#### （3）\n\n**答案：** $x(t)=\\dfrac{Nx_0e^{kNt}}{N-x_0+x_0e^{kNt}}$。\n\n**解题思路：** 变化率正比于两类人数之积，建立 Logistic 方程；它是可分离变量方程，初始人数确定积分常数。\n\n**详细解答：** 未掌握人数为 $N-x(t)$，故 $x'=kx(N-x)$、$x(0)=x_0$。若 $0<x_0<N$，分离并作部分分式：\n\n$$\n\\frac{dx}{x(N-x)}=k\\,dt,\n\\qquad \\frac1{x(N-x)}=\\frac1N\\left(\\frac1x+\\frac1{N-x}\\right).\n$$\n\n积分得 $\\ln[x/(N-x)]=kNt+C$。代入初值得 $e^C=x_0/(N-x_0)$，因此\n\n$$\n\\frac{x}{N-x}=\\frac{x_0}{N-x_0}e^{kNt},\n\\qquad x(t)=\\frac{Nx_0e^{kNt}}{N-x_0+x_0e^{kNt}}.\n$$\n\n若 $x_0=0$ 或 $N$，分别是平衡解 $x\\equiv0$ 或 $N$，同一最终公式仍适用。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分方程简单应用",
          "变量可分离方程"
        ]
      },
      {
        "id": "m1-1997-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "曲面切平面与法线",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第14题】\n(1) 设直线 $l: \\left\\{ \\begin{array}{l} x + y + b = 0, \\\\ x + ay - z - 3 = 0 \\end{array} \\right.$ 在平面 $\\pi$ 上，而平面 $\\pi$ 与曲面 $z = x^2 + y^2$ 相切于点 $(1, -2, 5)$ ，求 $a, b$ 之值.",
        "correctAnswer": "$a=-5,b=-2$",
        "explanation": "#### （1）\n\n**答案：** $a=-5,b=-2$。\n\n**解题思路：** 先求给定曲面的切平面。直线在该平面内，需要其方向与法向量垂直，并且直线上任意一点都满足平面方程。\n\n**详细解答：** 令 $F=x^2+y^2-z$，切点法向量为 $(2,-4,-1)$，故\n\n$$\n\\pi:\\ 2(x-1)-4(y+2)-(z-5)=0,\n\\quad 2x-4y-z-5=0.\n$$\n\n直线的两个定义平面法向量为 $(1,1,0)$ 和 $(1,a,-1)$，其叉积给出方向 $(-1,1,a-1)$。与切平面法向量点乘为零：$-2-4-(a-1)=0$，得 $a=-5$。此时直线上 $y=-x-b$、$z=6x+5b-3$。代入 $\\pi$，左侧成为\n\n$$\n2x-4(-x-b)-(6x+5b-3)-5=-b-2.\n$$\n\n恒等于零要求 $b=-2$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "曲面切平面与法线",
          "平面与直线、平面与平面、直线与直线的位置关系与夹角"
        ]
      },
      {
        "id": "m1-1997-15",
        "paperQuestionNumber": 15,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数齐次线性微分方程",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第15题】\n(2) 设函数 $f(u)$ 具有二阶连续导数, 而 $z = f(\\mathrm{e}^{x}\\sin y)$ 满足方程 $\\frac{\\partial^2z}{\\partial x^2} + \\frac{\\partial^2z}{\\partial y^2} = \\mathrm{e}^{2x}z$ , 求 $f(u)$ .",
        "correctAnswer": "$f(u)=C_1e^u+C_2e^{-u}$，$C_1,C_2$ 为任意常数",
        "explanation": "#### （2）\n\n**答案：** $f(u)=C_1e^u+C_2e^{-u}$，$C_1,C_2$ 为任意常数。\n\n**解题思路：** 对复合函数使用二阶链式法则，两个二阶偏导中的 $f'$ 项抵消，偏微分方程就化成 $f$ 的常系数常微分方程。\n\n**详细解答：** 令 $u=e^x\\sin y$，则 $u_x=u$、$u_y=e^x\\cos y$、$u_{xx}=u$、$u_{yy}=-u$。所以\n\n$$\nz_{xx}=f''(u)u^2+f'(u)u,\n\\qquad z_{yy}=f''(u)e^{2x}\\cos^2y-f'(u)u.\n$$\n\n相加得 $z_{xx}+z_{yy}=e^{2x}f''(u)$。代入题设等式并除以恒正的 $e^{2x}$，得到 $f''(u)-f(u)=0$。特征方程为 $r^2-1=0$，两个根 $r=\\pm1$，故通解如上。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数齐次线性微分方程",
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1997-16",
        "paperQuestionNumber": 16,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "积分上限函数及其求导",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第16题】\n**原卷 五、(本题满分6分)**\n\n设 $f(x)$ 连续, $\\varphi(x) = \\int_{0}^{1} f(xt) \\, \\mathrm{d}t$ , 且 $\\lim_{x \\to 0} \\frac{f(x)}{x} = A$ (A 为常数), 求 $\\varphi'(x)$ 并讨论 $\\varphi'(x)$ 在 $x = 0$ 处的连续性.",
        "correctAnswer": "$\\varphi'(x)=\\begin{cases}\n\\dfrac{xf(x)-\\int_0^xf(u)\\,du}{x^2},&x\\ne0,\\\\[4pt]\nA/2,&x=0,\n\\end{cases}$；且 $\\varphi'$ 在 $0$ 连续",
        "explanation": "**答案：**\n\n$$\n\\varphi'(x)=\\begin{cases}\n\\dfrac{xf(x)-\\int_0^xf(u)\\,du}{x^2},&x\\ne0,\\\\[4pt]\nA/2,&x=0,\n\\end{cases}\n$$\n\n且 $\\varphi'$ 在 $0$ 连续。\n\n**解题思路：** $f$ 只假设连续，不能直接对 $f(xt)$ 在积分号下求导。先换元得到变上限积分；零点单独按导数定义处理。\n\n**详细解答：** 因 $f(x)/x\\to A$，$f(x)\\to0$，连续性给出 $f(0)=0$，故 $\\varphi(0)=0$。$x\\ne0$ 时令 $u=xt$，则\n\n$$\n\\varphi(x)=\\frac1x\\int_0^xf(u)\\,du.\n$$\n\n积分基本定理和商法则给出答案中的第一支。零点导数为\n\n$$\n\\varphi'(0)=\\lim_{x\\to0}\\frac{\\int_0^xf(u)\\,du}{x^2}.\n$$\n\n这是 $0/0$ 型，分子可导且导数为连续函数 $f(x)$，分母导数为 $2x$；由洛必达法则得极限为 $A/2$。最后\n\n$$\n\\lim_{x\\to0}\\varphi'(x)\n=\\lim_{x\\to0}\\left[\\frac{f(x)}x-\\frac{\\int_0^xf(u)\\,du}{x^2}\\right]\n=A-A/2=A/2=\\varphi'(0),\n$$\n\n所以导函数在零点连续。换元和上述极限同样适用于 $x<0$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "积分上限函数及其求导",
          "洛必达法则求未定式极限",
          "换元积分法（不定积分、定积分）"
        ]
      },
      {
        "id": "m1-1997-17",
        "paperQuestionNumber": 17,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "极限存在准则：单调有界、夹逼",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第17题】\n**原卷 六、(本题满分8分)**\n\n设 $a_1 = 2, a_{n+1} = \\frac{1}{2}\\left(a_n + \\frac{1}{a_n}\\right) (n = 1, 2, \\dots)$ , 证明:\n\n(1) $\\lim_{n\\to \\infty}a_n$ 存在；  \n\n(2) 级数 $\\sum_{n=1}^{\\infty}\\left(\\frac{a_{n}}{a_{n+1}}-1\\right)$ 收敛.",
        "correctAnswer": "见步骤；$1=\\lim a_n$；所给级数收敛",
        "explanation": "#### （1）\n\n**答案：** 极限存在，且 $\\lim a_n=1$。\n\n**解题思路：** 用算术几何平均不等式建立下界，再计算相邻项之差证明递减，应用单调有界准则。\n\n**详细解答：** $a_1=2>0$，递推保持各项为正。由 $(a_n+1/a_n)/2\\ge1$，所有项 $a_n\\ge1$。于是\n\n$$\na_{n+1}-a_n=\\frac{1-a_n^2}{2a_n}\\le0.\n$$\n\n数列递减且下界为 $1$，故极限 $L\\ge1$ 存在。因 $1/a_n$ 的极限为 $1/L$，在递推式中取极限得 $2L=L+1/L$，即 $L^2=1$。结合 $L\\ge1$ 得 $L=1$。\n\n#### （2）\n\n**答案：** 所给级数收敛。\n\n**解题思路：** 把通项写成相邻项之差，并用分母至少为 $1$ 比较一个望远镜级数。\n\n**详细解答：** 由上一问的 $a_n\\ge a_{n+1}\\ge1$，\n\n$$\n0\\le\\frac{a_n}{a_{n+1}}-1\n=\\frac{a_n-a_{n+1}}{a_{n+1}}\n\\le a_n-a_{n+1}.\n$$\n\n右侧前 $m$ 项和为 $a_1-a_{m+1}=2-a_{m+1}\\to1$，因此 $\\sum(a_n-a_{n+1})$ 收敛。正项级数比较判别法说明所给级数也收敛。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "极限存在准则：单调有界、夹逼",
          "正项级数判别法：比较、比值、根值、积分"
        ]
      },
      {
        "id": "m1-1997-18",
        "paperQuestionNumber": 18,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "内积、施密特正交规范化、规范正交基",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第18题】\n(1) 设 $\\boldsymbol{B}$ 是秩为 2 的 $5 \\times 4$ 矩阵, $\\boldsymbol{\\alpha}_{1} = (1,1,2,3)^{\\mathrm{T}}, \\boldsymbol{\\alpha}_{2} = (-1,1,4,-1)^{\\mathrm{T}}, \\boldsymbol{\\alpha}_{3} = (5,-1,-8,9)^{\\mathrm{T}}$ 是齐次线性方程组 $\\boldsymbol{Bx} = \\mathbf{0}$ 的解向量, 求 $\\boldsymbol{Bx} = \\mathbf{0}$ 的解空间的一个标准正交基.",
        "correctAnswer": "一个标准正交基为；$\\gamma_1=\\frac{(1,1,2,3)^T}{\\sqrt{15}}$；$\\gamma_2=\\frac{(-2,1,5,-3)^T}{\\sqrt{39}}.$",
        "explanation": "#### （1）\n\n**答案：** 一个标准正交基为\n\n$$\n\\gamma_1=\\frac{(1,1,2,3)^T}{\\sqrt{15}},\\qquad\n\\gamma_2=\\frac{(-2,1,5,-3)^T}{\\sqrt{39}}.\n$$\n\n**解题思路：** 四个未知数减去矩阵秩 $2$，零空间维数为 $2$。选两个独立解向量作基础解系，再施密特正交化、单位化。\n\n**详细解答：** $\\alpha_1,\\alpha_2$ 不成比例，故独立，又都是 $Bx=0$ 的解，正好张成二维零空间。计算\n\n$$\n\\alpha_1^T\\alpha_1=15,\\quad\n\\alpha_2^T\\alpha_1=-1+1+8-3=5.\n$$\n\n消去 $\\alpha_2$ 沿 $\\alpha_1$ 的投影，得到\n\n$$\n\\beta_2=\\alpha_2-\\frac5{15}\\alpha_1\n=\\frac23(-2,1,5,-3)^T.\n$$\n\n$(1,1,2,3)\\cdot(-2,1,5,-3)=-2+1+10-9=0$；两向量的模分别为 $\\sqrt{15}$、$\\sqrt{39}$，单位化即得答案。第三个给定解无需再加入，因为零空间维数已为 $2$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "内积、施密特正交规范化、规范正交基",
          "齐次线性方程组基础解系、通解、解空间"
        ]
      },
      {
        "id": "m1-1997-19",
        "paperQuestionNumber": 19,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "特征值与特征向量概念和性质",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第19题】\n(2) 已知 $\\boldsymbol{\\xi} = \\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\end{pmatrix}$ 是矩阵 $\\mathbf{A} = \\begin{pmatrix} 2 & -1 & 2 \\\\ 5 & a & 3 \\\\ -1 & b & -2 \\end{pmatrix}$ 的一个特征向量.\n\n（I）试确定参数 $a, b$ 及特征向量 $\\boldsymbol{\\xi}$ 所对应的特征值；\n\n（Ⅱ）问 $\\mathbf{A}$ 能否相似于对角阵?说明理由.",
        "correctAnswer": "$a=-3,b=0$，对应特征值 $\\lambda=-1$；$A$ 不能相似对角化",
        "explanation": "#### （2）（I）\n\n**答案：** $a=-3,b=0$，对应特征值 $\\lambda=-1$。\n\n**解题思路：** 特征向量的定义是 $A\\xi=\\lambda\\xi$，直接逐分量比较即可确定全部参数。\n\n**详细解答：** 矩阵乘法给出\n\n$$\nA(1,1,-1)^T=(-1,a+2,b+1)^T\n=\\lambda(1,1,-1)^T.\n$$\n\n第一分量得 $\\lambda=-1$，第二分量得 $a+2=-1$，第三分量得 $b+1=1$。解出 $a=-3,b=0$。\n\n#### （2）（II）\n\n**答案：** $A$ 不能相似对角化。\n\n**解题思路：** 重特征值本身不是障碍，关键是能否找到三个独立特征向量；计算特征空间的维数。\n\n**详细解答：** 代入参数后，在 $\\lambda I-A$ 的第三行展开，得\n\n$$\n|\\lambda I-A|\n=(\\lambda+2)[(\\lambda-2)(\\lambda+3)+5]+(2\\lambda+3)\n=\\lambda^3+3\\lambda^2+3\\lambda+1=(\\lambda+1)^3.\n$$\n\n唯一特征值为 $-1$，代数重数为 $3$。将 $-I-A$ 行化简得到\n\n$$\n-I-A=\n\\begin{pmatrix}-3&1&-2\\\\-5&2&-3\\\\1&0&1\\end{pmatrix}\n\\sim\\begin{pmatrix}1&0&1\\\\0&1&1\\\\0&0&0\\end{pmatrix}.\n$$\n\n具体的行变换可以这样做：先保持第三行不变，作 $R_1\\leftarrow R_1+3R_3$、$R_2\\leftarrow R_2+5R_3$，前两行变为 $(0,1,1)$、$(0,2,2)$；再作 $R_2\\leftarrow R_2-2R_1$，第二行成为零行。最后把非零行排在前面，就得到上面的阶梯形矩阵。\n\n秩为 $2$，零空间维数只有 $3-2=1$，所以只有一个独立特征向量，不能组成三维基，故不能对角化。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "特征值与特征向量概念和性质",
          "矩阵可相似对角化判定",
          "矩阵特征值计算"
        ]
      },
      {
        "id": "m1-1997-20",
        "paperQuestionNumber": 20,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "逆矩阵：概念、性质、可逆条件",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第20题】\n**原卷 八、(本题满分5分)**\n\n设 $\\mathbf{A}$ 是 $n$ 阶可逆方阵, 将 $\\mathbf{A}$ 的第 $i$ 行和第 $j$ 行对换后得到的矩阵记为 $\\mathbf{B}$ .\n\n(1) 证明 $\\boldsymbol{B}$ 可逆；  \n\n(2) 求 $AB^{-1}$ .",
        "correctAnswer": "$B$ 可逆；$AB^{-1}=P$（$P$ 为交换单位矩阵第 $i,j$ 行所得的初等矩阵）",
        "explanation": "#### （1）\n\n**答案：** $B$ 可逆。\n\n**解题思路：** 交换两行使行列式变号，不会把非零行列式变成零。\n\n**详细解答：** 设 $P$ 是将单位矩阵第 $i,j$ 行交换得到的初等矩阵，则 $B=PA$、$|P|=-1$。因 $A$ 可逆，$|A|\\ne0$，所以 $|B|=|P||A|=-|A|\\ne0$，故 $B$ 可逆。\n\n#### （2）\n\n**答案：** $AB^{-1}=P$，即交换单位矩阵第 $i,j$ 行所得的矩阵。\n\n**解题思路：** 由 $B=PA$ 求乘积的逆，注意逆矩阵的乘法顺序。\n\n**详细解答：** 两次交换同一对行恢复原状，所以 $P^2=I$、$P^{-1}=P$。于是 $B^{-1}=A^{-1}P^{-1}=A^{-1}P$，从而 $AB^{-1}=AA^{-1}P=P$。$P$ 的第 $i$ 行为 $e_j^T$、第 $j$ 行为 $e_i^T$，其余行为单位矩阵对应行。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "逆矩阵：概念、性质、可逆条件",
          "初等变换与初等矩阵"
        ]
      },
      {
        "id": "m1-1997-21",
        "paperQuestionNumber": 21,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "常见离散分布：0—1、二项、几何、超几何、泊松",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第21题】\n**原卷 九、(本题满分7分)**\n\n从学校乘汽车到火车站的途中有3个交通岗,假设在各个交通岗遇到红灯的事件是相互独立的,并且概率都是 $\\frac{2}{5}$ . 设 $X$ 为途中遇到红灯的次数,求随机变量 $X$ 的分布律、分布函数和数学期望.",
        "correctAnswer": "$X\\sim B(3,2/5)$，$P(X=0,1,2,3)$ 依次为 $27/125,54/125,36/125,8/125$；$F(x)=\\begin{cases}\n0,&x<0,\\\\27/125,&0\\le x<1,\\\\81/125,&1\\le x<2,\\\\117/125,&2\\le x<3,\\\\1,&x\\ge3.\n\\end{cases}$；$E(X)=6/5$",
        "explanation": "#### 分布律\n\n**答案：** $X\\sim B(3,2/5)$，$P(X=0,1,2,3)$ 依次为 $27/125,54/125,36/125,8/125$。\n\n**解题思路：** 三个交通岗可看作三次相互独立、同成功概率的伯努利试验，遇红灯次数服从二项分布。\n\n**详细解答：** 恰有 $k$ 个红灯时，选这些交通岗的方式有 $\\binom3k$ 种，每种发生概率为 $(2/5)^k(3/5)^{3-k}$。因此\n\n$$\nP(X=k)=\\binom3k\\left(\\frac25\\right)^k\\left(\\frac35\\right)^{3-k},\\qquad k=0,1,2,3.\n$$\n\n逐一代入得到四个概率；它们相加为 $(27+54+36+8)/125=1$。\n\n#### 分布函数\n\n**答案：**\n\n$$\nF(x)=\\begin{cases}\n0,&x<0,\\\\27/125,&0\\le x<1,\\\\81/125,&1\\le x<2,\\\\117/125,&2\\le x<3,\\\\1,&x\\ge3.\n\\end{cases}\n$$\n\n**解题思路：** 离散分布函数是累计概率 $P(X\\le x)$，在每个整数取值点增加对应概率。\n\n**详细解答：** $0\\le x<1$ 时只累计 $X=0$，为 $27/125$；$1\\le x<2$ 时累计前两项，为 $(27+54)/125=81/125$；$2\\le x<3$ 时再加 $36/125$，得 $117/125$。$x<0$ 时事件不可能，$x\\ge3$ 时必然发生。等号包含在每段左端，保证分布函数右连续。\n\n#### 数学期望\n\n**答案：** $E(X)=6/5$。\n\n**解题思路：** 用二项分布均值公式，或把总次数拆成三个红灯事件的指示变量。\n\n**详细解答：** 令 $I_j$ 在第 $j$ 岗遇红灯时为 $1$，否则为 $0$。则 $X=I_1+I_2+I_3$，各 $E(I_j)=2/5$，由期望线性性得 $E(X)=3\\times2/5=6/5$。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "常见离散分布：0—1、二项、几何、超几何、泊松",
          "分布函数概念与性质",
          "常见分布数字特征：0—1、二项、几何、超几何、泊松、均匀、正态、指数"
        ]
      },
      {
        "id": "m1-1997-22",
        "paperQuestionNumber": 22,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "矩估计法：一阶矩、二阶矩",
        "type": "analysis",
        "question": "【1997 考研数学一真题 · 第22题】\n**原卷 十、(本题满分5分)**\n\n设总体 $X$ 的概率密度为\n\n$$\nf (x) = \\left\\{ \\begin{array}{l l} (\\theta + 1) x ^ {\\theta}, & 0 <   x <   1, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n其中 $\\theta > -1$ 是未知参数, $X_{1}, X_{2}, \\dots, X_{n}$ 是来自总体 $X$ 的一个容量为 $n$ 的简单随机样本, 分别用矩估计法和极大似然估计法求 $\\theta$ 的估计量.",
        "correctAnswer": "$\\widehat\\theta_{\\mathrm M}=(2\\overline X-1)/(1-\\overline X)$；$\\widehat\\theta_{\\mathrm{ML}}=-1-n/\\sum_{i=1}^n\\ln X_i$",
        "explanation": "#### 矩估计\n\n**答案：** $\\widehat\\theta_{\\mathrm M}=(2\\overline X-1)/(1-\\overline X)$。\n\n**解题思路：** 一个未知参数可用一阶矩确定；先计算总体均值，再令其等于样本均值。\n\n**详细解答：** 参数 $\\theta>-1$ 保证密度可积。均值为\n\n$$\nE(X)=\\int_0^1x(\\theta+1)x^\\theta\\,dx\n=\\frac{\\theta+1}{\\theta+2}.\n$$\n\n令 $\\overline X=(\\theta+1)/(\\theta+2)$，整理为 $\\theta(\\overline X-1)=1-2\\overline X$，解得所列估计量。样本位于 $(0,1)$ 时 $0<\\overline X<1$，且 $\\widehat\\theta_{\\mathrm M}+1=\\overline X/(1-\\overline X)>0$，满足参数限制。\n\n#### 极大似然估计\n\n**答案：** $\\widehat\\theta_{\\mathrm{ML}}=-1-n/\\sum_{i=1}^n\\ln X_i$。\n\n**解题思路：** 独立样本的联合密度是各密度之积；取对数把乘积化为和，求导确定最大点。\n\n**详细解答：** 对 $0<x_i<1$，\n\n$$\nL(\\theta)=(\\theta+1)^n\\prod_{i=1}^nx_i^\\theta,\n\\quad \\ell(\\theta)=n\\ln(\\theta+1)+\\theta\\sum_{i=1}^n\\ln x_i.\n$$\n\n因为每个 $\\ln x_i<0$，$S=\\sum\\ln x_i<0$。令 $\\ell'=n/(\\theta+1)+S=0$，得 $\\widehat\\theta=-1-n/S>-1$。又 $\\ell''=-n/(\\theta+1)^2<0$，对数似然严格凹，此驻点为唯一最大点。把观察值替换为随机样本即得估计量。",
        "difficulty": "中等",
        "tags": [
          "1997真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩估计法：一阶矩、二阶矩",
          "最大似然估计法"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1998",
    "year": 1998,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1998 早年真题",
    "title": "1998 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 23 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1998 年全国考研数学一完整原卷真题，包含填空 5 题、选择 5 题与解答 13 题（满分 100 分 · 23 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1998 年真题及答案解析 https://shuatigo.com/exams/math1/years/1998/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1998-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "blank",
        "question": "【1998 考研数学一真题 · 第1题】\n(1) $\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} + \\sqrt{1 - x} - 2}{x^2} = \\underline{\\quad}$ .",
        "correctAnswer": "$-\\dfrac14$",
        "explanation": "#### （1）\n\n**答案：** $-\\dfrac14$。\n\n**解题思路：** 分母是 $x^2$，而两个根式相加后一次项抵消，所以应将根式展开到二次项，找出分子中 $x^2$ 的系数。\n\n**详细解答：** 在 $x=0$ 的邻域内，两个根式都有定义。利用二阶泰勒展开\n\n$$\n(1+u)^{1/2}=1+\\frac12u-\\frac18u^2+o(u^2),\n$$\n\n分别代入 $u=x$ 和 $u=-x$，得到\n\n$$\n\\sqrt{1+x}=1+\\frac{x}{2}-\\frac{x^2}{8}+o(x^2),\\qquad\n\\sqrt{1-x}=1-\\frac{x}{2}-\\frac{x^2}{8}+o(x^2).\n$$\n\n相加再减去 $2$，常数项和一次项都抵消，故\n\n$$\n\\frac{\\sqrt{1+x}+\\sqrt{1-x}-2}{x^2}\n=\\frac{-x^2/4+o(x^2)}{x^2}\n=-\\frac14+o(1).\n$$\n\n令 $x\\to0$，所求极限为 $-1/4$。\n\n也可用洛必达法则。分子、分母均趋于 $0$，在去掉 $0$ 的充分小邻域内可导且分母导数 $2x\\ne0$，于是\n\n$$\n\\begin{aligned}\n\\lim_{x\\to0}\\frac{\\sqrt{1+x}+\\sqrt{1-x}-2}{x^2}\n&=\\frac14\\lim_{x\\to0}\\frac{\\sqrt{1-x}-\\sqrt{1+x}}{x\\sqrt{1-x^2}}\\\\\n&=\\frac14\\lim_{x\\to0}\\frac{-2}{(\\sqrt{1-x}+\\sqrt{1+x})\\sqrt{1-x^2}}\n=-\\frac14.\n\\end{aligned}\n$$\n\n第二行使用了分子有理化。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "洛必达法则求未定式极限"
        ]
      },
      {
        "id": "m1-1998-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "blank",
        "question": "【1998 考研数学一真题 · 第2题】\n(2) 设 $z = \\frac{1}{x} f(xy) + y\\varphi(x + y)$ , $f, \\varphi$ 具有二阶连续导数, 则 $\\frac{\\partial^2z}{\\partial x\\partial y} =$ ______.",
        "correctAnswer": "$yf''(xy)+\\varphi'(x+y)+y\\varphi''(x+y)$",
        "explanation": "#### （2）\n\n**答案：**\n\n$$\n\\frac{\\partial^2z}{\\partial x\\partial y}\n=yf''(xy)+\\varphi'(x+y)+y\\varphi''(x+y),\\qquad x\\ne0.\n$$\n\n**解题思路：** 先对 $y$ 求偏导，可以直接消去第一项中的 $1/x$，再对 $x$ 求导，计算更短。题设的二阶连续导数保证两种混合偏导的求导次序可以交换。\n\n**详细解答：** 对 $y$ 求导时将 $x$ 当作常数。第一项使用复合函数求导法则，第二项使用乘积法则：\n\n$$\n\\frac{\\partial z}{\\partial y}\n=\\frac1x f'(xy)\\,x+\\varphi(x+y)+y\\varphi'(x+y)\n=f'(xy)+\\varphi(x+y)+y\\varphi'(x+y).\n$$\n\n再对 $x$ 求导，此时 $y$ 当作常数，且 $\\partial(xy)/\\partial x=y$、$\\partial(x+y)/\\partial x=1$，所以\n\n$$\n\\frac{\\partial}{\\partial x}\\left(\\frac{\\partial z}{\\partial y}\\right)\n=yf''(xy)+\\varphi'(x+y)+y\\varphi''(x+y).\n$$\n\n这就是所求混合偏导。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1998-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "第一类曲线积分：概念、性质、计算",
        "type": "blank",
        "question": "【1998 考研数学一真题 · 第3题】\n(3) 设 $l$ 为椭圆 $\\frac{x^2}{4} + \\frac{y^2}{3} = 1$ , 其周长记为 $a$ , 则 $\\oint_{l} (2xy + 3x^2 + 4y^2) \\, \\mathrm{d}s =$ ______.",
        "correctAnswer": "$12a$",
        "explanation": "#### （3）\n\n**答案：** $12a$。\n\n**解题思路：** 椭圆关于坐标轴对称，可先消去关于一个坐标为奇函数的 $2xy$；剩下的 $3x^2+4y^2$ 恰好是椭圆方程左端的 $12$ 倍。\n\n**详细解答：** 第一类曲线积分中的 $\\mathrm ds$ 是弧长元素，不带方向符号。椭圆关于 $y$ 轴对称，将曲线上一点 $(x,y)$ 与 $(-x,y)$ 配对，弧长元素相同，而 $2xy$ 的值互为相反数。因此\n\n$$\n\\oint_l2xy\\,\\mathrm ds=0.\n$$\n\n在椭圆 $l$ 上，每一点都满足 $x^2/4+y^2/3=1$，从而\n\n$$\n3x^2+4y^2=12\\left(\\frac{x^2}{4}+\\frac{y^2}{3}\\right)=12.\n$$\n\n故所求积分为\n\n$$\n\\oint_l(2xy+3x^2+4y^2)\\,\\mathrm ds\n=12\\oint_l\\mathrm ds=12a.\n$$\n\n这里 $\\oint_l\\mathrm ds$ 就是椭圆的周长。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "第一类曲线积分：概念、性质、计算"
        ]
      },
      {
        "id": "m1-1998-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "特征值与特征向量概念和性质",
        "type": "blank",
        "question": "【1998 考研数学一真题 · 第4题】\n(4) 设 $\\mathbf{A}$ 为 $n$ 阶矩阵, $|\\mathbf{A}| \\neq 0, \\mathbf{A}^{*}$ 为 $\\mathbf{A}$ 的伴随矩阵, $\\mathbf{E}$ 为 $n$ 阶单位矩阵. 若 $\\mathbf{A}$ 有特征值 $\\lambda$ , 则 $(\\mathbf{A}^{*})^{2} + \\mathbf{E}$ 必有特征值 ______。",
        "correctAnswer": "$\\left(\\dfrac{|A|}{\\lambda}\\right)^2+1$",
        "explanation": "#### （4）\n\n**答案：** $\\left(\\dfrac{|A|}{\\lambda}\\right)^2+1$。\n\n**解题思路：** 用同一个特征向量依次考察 $A$、伴随矩阵 $A^*$ 以及 $(A^*)^2+E$ 的作用。关键关系是 $A^*=|A|A^{-1}$。\n\n**详细解答：** 取对应于特征值 $\\lambda$ 的非零特征向量 $\\alpha$，则\n\n$$\nA\\alpha=\\lambda\\alpha,\\qquad\\alpha\\ne0.\n$$\n\n由 $|A|\\ne0$ 可知 $A$ 可逆，因此 $\\lambda\\ne0$。等式两边左乘 $A^{-1}$，得到\n\n$$\nA^{-1}\\alpha=\\frac1\\lambda\\alpha.\n$$\n\n伴随矩阵满足 $AA^*=|A|E$，所以\n\n$$\nA^*\\alpha=|A|A^{-1}\\alpha=\\frac{|A|}{\\lambda}\\alpha.\n$$\n\n再次作用 $A^*$，再加上 $E\\alpha=\\alpha$，可得\n\n$$\n\\bigl[(A^*)^2+E\\bigr]\\alpha\n=\\left[\\left(\\frac{|A|}{\\lambda}\\right)^2+1\\right]\\alpha.\n$$\n\n因 $\\alpha\\ne0$，括号中的数正是该矩阵必有的一个特征值。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "特征值与特征向量概念和性质",
          "伴随矩阵与用伴随矩阵求逆"
        ]
      },
      {
        "id": "m1-1998-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维连续型随机变量：联合密度、边缘密度、条件密度",
        "type": "blank",
        "question": "【1998 考研数学一真题 · 第5题】\n(5) 设平面区域 $D$ 由曲线 $y = \\frac{1}{x}$ 及直线 $y = 0, x = 1, x = \\mathrm{e}^2$ 所围成，二维随机变量 $(X,Y)$ 在区域 $D$ 上服从均匀分布，则 $(X,Y)$ 关于 $X$ 的边缘概率密度在 $x = 2$ 处的值为 ______.",
        "correctAnswer": "$f_X(2)=\\dfrac14$",
        "explanation": "#### （5）\n\n**答案：** $f_X(2)=\\dfrac14$。\n\n**解题思路：** 平面区域上的均匀分布密度等于区域面积的倒数。先求面积，再沿固定 $x$ 的竖直截面将联合密度对 $y$ 积分。\n\n**详细解答：** 区域可表示为\n\n$$\nD=\\{(x,y):1\\le x\\le\\mathrm e^2,\\ 0\\le y\\le1/x\\}.\n$$\n\n它的面积是\n\n$$\n|D|=\\int_1^{\\mathrm e^2}\\int_0^{1/x}\\mathrm dy\\,\\mathrm dx\n=\\int_1^{\\mathrm e^2}\\frac1x\\,\\mathrm dx\n=[\\ln x]_1^{\\mathrm e^2}=2.\n$$\n\n所以区域内部的联合密度为 $f_{X,Y}(x,y)=1/2$，区域外为 $0$。当 $1<x<\\mathrm e^2$ 时，固定 $x$ 所允许的 $y$ 范围为 $0<y<1/x$，故\n\n$$\nf_X(x)=\\int_{-\\infty}^{+\\infty}f_{X,Y}(x,y)\\,\\mathrm dy\n=\\int_0^{1/x}\\frac12\\,\\mathrm dy=\\frac1{2x}.\n$$\n\n因为 $1<2<\\mathrm e^2$，代入 $x=2$ 即得 $f_X(2)=1/4$。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二维连续型随机变量：联合密度、边缘密度、条件密度",
          "二维均匀分布"
        ]
      },
      {
        "id": "m1-1998-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "积分上限函数及其求导",
        "type": "choice",
        "question": "【1998 考研数学一真题 · 第6题】\n(1) 设 $f(x)$ 连续, 则 $\\frac{\\mathrm{d}}{\\mathrm{d}x} \\int_{0}^{x} t f\\left(x^{2} - t^{2}\\right) \\mathrm{d}t = (\\quad)$",
        "correctAnswer": "A",
        "explanation": "#### （1）\n\n**答案：** A，即 $xf(x^2)$。\n\n**解题思路：** $f$ 只有连续性，不能直接对 $f(x^2-t^2)$ 求导。用 $u=x^2-t^2$ 换元，把参数 $x$ 移到积分上限，再使用变上限积分求导公式。\n\n**详细解答：** 令\n\n$$\nF(x)=\\int_0^x t f(x^2-t^2)\\,\\mathrm dt.\n$$\n\n换元 $u=x^2-t^2$，有 $\\mathrm du=-2t\\,\\mathrm dt$；端点 $t=0$ 对应 $u=x^2$，$t=x$ 对应 $u=0$。因此\n\n$$\nF(x)=-\\frac12\\int_{x^2}^0 f(u)\\,\\mathrm du\n=\\frac12\\int_0^{x^2}f(u)\\,\\mathrm du.\n$$\n\n这个等式对负的 $x$ 也成立，因为定积分自身包含端点的方向。由 $f$ 连续，函数 $G(s)=\\int_0^s f(u)\\,\\mathrm du$ 满足 $G'(s)=f(s)$。再用复合函数求导法则：\n\n$$\nF'(x)=\\frac12G'(x^2)\\cdot2x=xf(x^2).\n$$\n\n所以选 A。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $xf(x^2)$",
          "B. $-xf(x^{2})$",
          "C. $2xf(x^{2})$",
          "D. $-2xf(x^{2})$"
        ],
        "keyPoints": [
          "积分上限函数及其求导",
          "换元积分法（不定积分、定积分）"
        ]
      },
      {
        "id": "m1-1998-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "分段函数求导",
        "type": "choice",
        "question": "【1998 考研数学一真题 · 第7题】\n(2) 函数 $f(x)=(x^2-x-2)|x^3-x|$ 不可导点的个数是（）",
        "correctAnswer": "B",
        "explanation": "#### （2）\n\n**答案：** B，不可导点共有 $2$ 个，分别为 $x=0,1$。\n\n**解题思路：** 绝对值内的多项式只有在零点处可能造成不可导，但另一个因子的零点可能消去折角。因此先找候选点，再逐点计算左右导数。\n\n**详细解答：** 记 $p(x)=x^2-x-2=(x-2)(x+1)$、$q(x)=x^3-x=x(x-1)(x+1)$，则 $f(x)=p(x)|q(x)|$。当 $q(x)\\ne0$ 时，$q$ 在该点附近符号不变，$|q|$ 等于 $q$ 或 $-q$，所以 $f$ 可导。仅需检查 $q$ 的零点 $-1,0,1$。\n\n在这些点上 $f(x_0)=0$，可考察差商 $f(x_0+h)/h$。\n\n当 $x_0=-1$ 时，\n\n$$\n\\frac{f(-1+h)}h\n=\\frac{p(-1+h)}h\\,|q(-1+h)|\n=(h-3)|q(-1+h)|\\longrightarrow0.\n$$\n\n故左右导数都为 $0$，此处可导。\n\n当 $x_0=0$ 时，$p(h)\\to-2$，且\n\n$$\n\\frac{|q(h)|}{h}=\\frac{|h|}{h}|h^2-1|.\n$$\n\n于是左导数为 $(-2)(-1)=2$，右导数为 $(-2)(1)=-2$，两者不等。\n\n当 $x_0=1$ 时，$p(1+h)\\to-2$，且\n\n$$\n\\frac{|q(1+h)|}{h}\n=\\frac{|h|}{h}|(1+h)(2+h)|.\n$$\n\n所以左导数为 $(-2)(-2)=4$，右导数为 $(-2)(2)=-4$，也不相等。最终只有 $0,1$ 两个不可导点，选 B。\n\n**易错点：** $|x^3-x|$ 在 $-1$ 处有折角，但乘上同时为零的 $x^2-x-2$ 后，乘积在此处已经可导。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 3",
          "B. 2",
          "C. 1",
          "D. 0"
        ],
        "keyPoints": [
          "分段函数求导"
        ]
      },
      {
        "id": "m1-1998-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一阶线性微分方程",
        "type": "choice",
        "question": "【1998 考研数学一真题 · 第8题】\n(3) 已知函数 $y = y(x)$ 在任意点 $x$ 处的增量 $\\Delta y = \\frac{y\\Delta x}{1 + x^2} + \\alpha$ , 且当 $\\Delta x \\to 0$ 时, $\\alpha$ 是 $\\Delta x$ 的高阶无穷小, $y(0) = \\pi$ , 则 $y(1)$ 等于( )",
        "correctAnswer": "D",
        "explanation": "#### （3）\n\n**答案：** D，即 $y(1)=\\pi\\mathrm e^{\\pi/4}$。\n\n**解题思路：** “增量等于一次项加高阶无穷小”正是可导的定义。先从增量式得到微分方程，再利用初值求常数。\n\n**详细解答：** 因 $\\alpha=o(\\Delta x)$，有 $\\alpha/\\Delta x\\to0$。将增量式除以 $\\Delta x$，取极限：\n\n$$\ny'(x)=\\lim_{\\Delta x\\to0}\\frac{\\Delta y}{\\Delta x}\n=\\frac{y(x)}{1+x^2}.\n$$\n\n这是一阶线性方程 $y'-y/(1+x^2)=0$。取积分因子 $\\mathrm e^{-\\arctan x}$，因为 $(\\arctan x)'=1/(1+x^2)$，有\n\n$$\n\\frac{\\mathrm d}{\\mathrm dx}\\left(y\\mathrm e^{-\\arctan x}\\right)\n=\\mathrm e^{-\\arctan x}\\left(y'-\\frac{y}{1+x^2}\\right)=0.\n$$\n\n所以 $y\\mathrm e^{-\\arctan x}=C$，即 $y=C\\mathrm e^{\\arctan x}$。代入 $y(0)=\\pi$ 得 $C=\\pi$，于是\n\n$$\ny(1)=\\pi\\mathrm e^{\\arctan1}=\\pi\\mathrm e^{\\pi/4}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $2\\pi$",
          "B. $\\pi$",
          "C. $\\mathrm{e}^{\\frac{\\pi}{4}}$",
          "D. $\\pi \\mathrm{e}^{\\frac{\\pi}{4}}$"
        ],
        "keyPoints": [
          "一阶线性微分方程",
          "导数概念与几何意义（切线、法线）"
        ]
      },
      {
        "id": "m1-1998-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "平面与直线、平面与平面、直线与直线的位置关系与夹角",
        "type": "choice",
        "question": "【1998 考研数学一真题 · 第9题】\n(4) 设矩阵 $\\left( \\begin{array}{lll}a_{1} & b_{1} & c_{1}\\\\ a_{2} & b_{2} & c_{2}\\\\ a_{3} & b_{3} & c_{3} \\end{array} \\right)$ 是满秩的, 则直线 $\\frac{x - a_3}{a_1 - a_2} = \\frac{y - b_3}{b_1 - b_2} = \\frac{z - c_3}{c_1 - c_2}$ 与直线 $\\frac{x - a_1}{a_2 - a_3} = \\frac{y - b_1}{b_2 - b_3} = \\frac{z - c_1}{c_2 - c_3}$",
        "correctAnswer": "A",
        "explanation": "#### （4）\n\n**答案：** A，两条直线相交于一点 $v_1-v_2+v_3$。\n\n**解题思路：** 把矩阵的三行看成空间向量，用参数方程表示两条直线。满秩说明三行线性无关，比较它们的系数就能确定交点是否存在、是否唯一。\n\n**详细解答：** 设\n\n$$\nv_i=(a_i,b_i,c_i),\\qquad i=1,2,3.\n$$\n\n题中矩阵满秩，故 $v_1,v_2,v_3$ 线性无关，特别地 $v_1-v_2\\ne0$、$v_2-v_3\\ne0$。两条直线写成参数形式为\n\n$$\nl_1:\\ r=v_3+t(v_1-v_2),\\qquad\nl_2:\\ r=v_1+s(v_2-v_3).\n$$\n\n若有交点，就应有\n\n$$\nt v_1-t v_2+v_3=v_1+s v_2-s v_3.\n$$\n\n将右边移到左边，利用三个向量的线性无关性，得到\n\n$$\nt-1=0,\\qquad -t-s=0,\\qquad 1+s=0.\n$$\n\n这组条件的唯一解为 $t=1,s=-1$。代入任一直线，交点均为 $v_1-v_2+v_3$，即\n\n$$\n(a_1-a_2+a_3,\\ b_1-b_2+b_3,\\ c_1-c_2+c_3).\n$$\n\n参数解唯一，所以两直线不重合，恰相交于一个点。选 A。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 相交于一点",
          "B. 重合",
          "C. 平行但不重合",
          "D. 异面"
        ],
        "keyPoints": [
          "平面与直线、平面与平面、直线与直线的位置关系与夹角"
        ]
      },
      {
        "id": "m1-1998-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "事件独立性与独立重复试验",
        "type": "choice",
        "question": "【1998 考研数学一真题 · 第10题】\n(5) 设 $A, B$ 是两个随机事件，且 $0 < P(A) < 1, P(B) > 0, P(B \\mid A) = P(B \\mid \\overline{A})$ ，则必有（）",
        "correctAnswer": "C",
        "explanation": "#### （5）\n\n**答案：** C，即 $P(AB)=P(A)P(B)$，事件 $A,B$ 相互独立。\n\n**解题思路：** $A$ 和 $\\overline A$ 划分了全部可能结果；$B$ 在两部分的条件概率相同，说明是否发生 $A$ 不影响 $B$ 的概率。用全概率公式把这一点写成等式。\n\n**详细解答：** 由 $0<P(A)<1$，两个条件概率都有定义。记其共同值为\n\n$$\nq=P(B\\mid A)=P(B\\mid\\overline A).\n$$\n\n全概率公式给出\n\n$$\nP(B)=P(A)q+P(\\overline A)q\n=[P(A)+P(\\overline A)]q=q.\n$$\n\n再由条件概率的定义，\n\n$$\nP(AB)=P(A)P(B\\mid A)=P(A)q=P(A)P(B),\n$$\n\n所以 C 必然成立，D 不成立。\n\n又因 $P(B)>0$，有 $P(A\\mid B)=P(A)$、$P(\\overline A\\mid B)=1-P(A)$。这两个值仅当 $P(A)=1/2$ 时相等：若取 $P(A)=1/2$，B 不成立；若取 $P(A)=1/3$，A 不成立。两种取值都符合题设，因此 A、B 都不是必然结论。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $P(A\\mid B) = P(\\overline{A}\\mid B).$",
          "B. $P(A\\mid B)\\neq P(\\overline{A}\\mid B).$",
          "C. $P(AB) = P(A)P(B)$",
          "D. $P(AB)\\neq P(A)P(B).$"
        ],
        "keyPoints": [
          "事件独立性与独立重复试验",
          "全概率公式与贝叶斯公式"
        ]
      },
      {
        "id": "m1-1998-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "空间曲线参数方程、一般方程与投影",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第11题】\n**原卷 三、(本题满分5分)**\n\n求直线 $l: \\frac{x - 1}{1} = \\frac{y}{1} = \\frac{z - 1}{-1}$ 在平面 $\\pi : x - y + 2z - 1 = 0$ 上的投影直线 $l_{0}$ 的方程, 并求 $l_{0}$ 绕 $y$ 轴旋转一周所成曲面的方程.",
        "correctAnswer": "$\\frac{x-2}{4}=\\frac{y-1}{2}=\\frac{z}{-1}$；$0=4x^2-17y^2+4z^2+2y-1$",
        "explanation": "#### （1）投影直线\n\n**答案：**\n\n$$\nl_0:\\ \\frac{x-2}{4}=\\frac{y-1}{2}=\\frac{z}{-1},\n$$\n\n**解题思路：** 找到两个不同的投影点即可确定本题的投影直线。其中直线与平面的交点投影后位置不变，再求另一点的垂足。\n\n**详细解答：** 先求投影直线。原直线的参数方程为\n\n$$\nx=1+t,\\qquad y=t,\\qquad z=1-t.\n$$\n\n代入平面 $x-y+2z-1=0$，得到\n\n$$\n(1+t)-t+2(1-t)-1=2-2t=0,\n$$\n\n故 $t=1$，交点为 $M_1=(2,1,0)$。\n\n再取原直线上的点 $M_0=(1,0,1)$。平面的法向量为 $n=(1,-1,2)$，过 $M_0$ 的垂线为\n\n$$\n(x,y,z)=(1,0,1)+s(1,-1,2).\n$$\n\n把 $x=1+s,y=-s,z=1+2s$ 代入平面方程，得 $2+6s=0$，所以 $s=-1/3$。垂足是\n\n$$\nM_2=\\left(\\frac23,\\frac13,\\frac13\\right).\n$$\n\n两个投影点不同，且\n\n$$\n\\overrightarrow{M_2M_1}\n=\\left(\\frac43,\\frac23,-\\frac13\\right)=\\frac13(4,2,-1),\n$$\n\n所以 $l_0$ 的方程就是答案中的点向式。它也等价于\n\n$$\n\\begin{cases}\nx-y+2z-1=0,\\\\\nx-3y-2z+1=0.\n\\end{cases}\n$$\n\n#### （2）旋转曲面\n\n**答案：** $4x^2-17y^2+4z^2+2y-1=0$。\n\n**解题思路：** 点绕 $y$ 轴旋转时，$y$ 坐标不变，到 $y$ 轴的距离保持不变。用 $y$ 表示投影直线上点的其余坐标，再令旋转后的半径与母线上点的半径相等。\n\n**详细解答：** 在投影直线 $l_0$ 上，用 $y$ 作参数：由 $(y-1)/2=(x_0-2)/4=z_0/(-1)$，得到\n\n$$\nx_0=2y,\\qquad z_0=\\frac{1-y}{2}.\n$$\n\n该点绕 $y$ 轴旋转所形成的圆，其平面高度仍为 $y$，半径平方为 $x_0^2+z_0^2$。因此圆上的点 $(x,y,z)$ 满足\n\n$$\nx^2+z^2=x_0^2+z_0^2\n=4y^2+\\frac{(1-y)^2}{4}.\n$$\n\n两边乘以 $4$ 并展开整理，得到\n\n$$\n4x^2+4z^2=17y^2-2y+1,\n$$\n\n即所求曲面方程。母线上的 $y$ 能取任意实数，所以这个方程描述了旋转产生的整个曲面。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "空间曲线参数方程、一般方程与投影",
          "球面、二次曲面、柱面、旋转曲面"
        ]
      },
      {
        "id": "m1-1998-12",
        "paperQuestionNumber": 12,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二元函数全微分的原函数",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第12题】\n**原卷 四、(本题满分6分)**\n\n确定常数 $\\lambda$ ，使在右半平面 $x > 0$ 上的向量 $A(x,y) = 2xy(x^4 +y^2)^{\\lambda}i - x^2 (x^4 +y^2)^{\\lambda}j$ 为某二元函数 $u(x,y)$ 的梯度，并求 $u(x,y)$",
        "correctAnswer": "$-\\arctan(y/x^2)+C$；其中 $x>0$，$C$ 为任意常数",
        "explanation": "#### （1）确定常数\n\n**答案：** $\\lambda=-1$。\n\n**解题思路：** 若向量场是梯度，则它的两个分量应分别为 $u_x,u_y$，必须满足混合偏导相等。用 $P_y=Q_x$ 确定 $\\lambda$，再在第（2）问构造函数验证其可行性。\n\n**详细解答：** 记 $S=x^4+y^2$，以及\n\n$$\nP=2xyS^\\lambda,\\qquad Q=-x^2S^\\lambda.\n$$\n\n在 $x>0$ 上，$S>0$，所以对任何实数 $\\lambda$，这两个分量都具有连续偏导。若 $P=u_x,Q=u_y$，则必须有 $P_y=Q_x$。计算得\n\n$$\nP_y=2xS^\\lambda+4\\lambda xy^2S^{\\lambda-1},\n$$\n\n$$\nQ_x=-2xS^\\lambda-4\\lambda x^5S^{\\lambda-1}.\n$$\n\n相减后提取公因子：\n\n$$\nP_y-Q_x\n=4xS^{\\lambda-1}\\bigl[S+\\lambda(y^2+x^4)\\bigr]\n=4x(1+\\lambda)S^\\lambda.\n$$\n\n因为 $x>0,S^\\lambda>0$，该式恒为 $0$ 当且仅当 $\\lambda=-1$。\n\n#### （2）求势函数\n\n**答案：** $u(x,y)=-\\arctan(y/x^2)+C$，其中 $x>0$，$C$ 为任意常数。\n\n**解题思路：** 将 $\\lambda=-1$ 代入向量场，先对第二个分量按 $y$ 积分。由于偏积分的“常数”可能依赖 $x$，还需对结果按 $x$ 求导，与第一个分量比较以确定它。\n\n**详细解答：** 此时 $P=2xy/(x^4+y^2)$、$Q=-x^2/(x^4+y^2)$。先对 $y$ 积分，由 $u_y=Q$ 得\n\n$$\nu(x,y)=-\\arctan\\frac{y}{x^2}+h(x).\n$$\n\n这里 $x$ 在对 $y$ 积分时当作常数，故积分常数允许是 $x$ 的函数。对 $x$ 求偏导：\n\n$$\nu_x=-\\frac1{1+y^2/x^4}\\left(-\\frac{2y}{x^3}\\right)+h'(x)\n=\\frac{2xy}{x^4+y^2}+h'(x).\n$$\n\n为了使 $u_x=P$，必须有 $h'(x)=0$，所以 $h(x)=C$。得到的函数同时满足 $u_x=P,u_y=Q$，也就直接证明了 $\\lambda=-1$ 确实可行。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二元函数全微分的原函数"
        ]
      },
      {
        "id": "m1-1998-13",
        "paperQuestionNumber": 13,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分方程简单应用",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第13题】\n**原卷 五、(本题满分6分)**\n\n从船上向海中沉放某种探测器, 按探测要求, 需确定仪器的下沉深度 $y$ (从海平面算起) 与下沉速度 $v$ 之间的函数关系. 设仪器在重力作用下, 从海平面由静止开始铅直下沉, 在下沉过程中还受到阻力和浮力的作用. 设仪器的质量为 $m$ , 体积为 $B$ , 海水比重为 $\\rho$ , 仪器所受的阻力与下沉速度成正比, 比例系数为 $k (k > 0)$ . 试建立 $y$ 与 $v$ 所满足的微分方程, 并求出函数关系式 $y = y(v)$ .",
        "correctAnswer": "取向下为正方向，$g$ 为重力加速度；并记 $F=mg-B\\rho$；见步骤；$mv\\frac{\\mathrm dv}{\\mathrm dy}=F-kv$；$y=0\\text{ 时 }v=0.$；从静止开始下沉须有 $F=mg-B\\rho>0$；此时；$y(v)=-\\frac{m}{k}v-\\frac{mF}{k^2}\\ln\\left(1-\\frac{kv}{F}\\right),\n\\qquad 0\\le v<\\frac{F}{k}.$",
        "explanation": "#### （1）建立微分方程\n\n**答案：** 取向下为正方向，$g$ 为重力加速度，并记 $F=mg-B\\rho$。所满足的方程及初始条件为\n\n$$\nmv\\frac{\\mathrm dv}{\\mathrm dy}=F-kv,\\qquad y=0\\text{ 时 }v=0.\n$$\n\n**解题思路：** 先按牛顿第二定律写出随时间的运动方程，再用 $v=\\mathrm dy/\\mathrm dt$ 将加速度改写成 $v\\,\\mathrm dv/\\mathrm dy$，从而消去时间变量。\n\n**详细解答：** 按题中“海水比重”表示单位体积海水重量的记号，体积为 $B$ 的仪器所受浮力为 $B\\rho$，方向向上。下沉时阻力为 $kv$，也向上。以向下为正方向，受力合成给出\n\n$$\nm\\frac{\\mathrm dv}{\\mathrm dt}=mg-B\\rho-kv=F-kv.\n$$\n\n又有 $\\mathrm dy/\\mathrm dt=v$，因此在下沉的运动阶段用链式法则可写成\n\n$$\n\\frac{\\mathrm dv}{\\mathrm dt}=\\frac{\\mathrm dv}{\\mathrm dy}\\frac{\\mathrm dy}{\\mathrm dt}\n=v\\frac{\\mathrm dv}{\\mathrm dy}.\n$$\n\n这便得到 $mv\\,\\mathrm dv/\\mathrm dy=F-kv$。从静止开始，初始加速度为 $F/m$，实际向下运动要求 $F>0$。\n\n#### （2）求深度与速度的函数关系\n\n**答案：** 从静止开始下沉须有 $F=mg-B\\rho>0$；此时\n\n$$\ny(v)=-\\frac{m}{k}v-\\frac{mF}{k^2}\\ln\\left(1-\\frac{kv}{F}\\right),\n\\qquad 0\\le v<\\frac{F}{k}.\n$$\n\n**解题思路：** 由所建方程分离变量，将 $y$ 对 $v$ 的导数写成 $mv/(F-kv)$。先确定运动中 $F-kv>0$，再积分，并利用 $v=0$ 时 $y=0$ 确定常数。\n\n**详细解答：** 为说明取值范围，对时间方程 $m\\,\\mathrm dv/\\mathrm dt=F-kv$ 求解：令 $w=F-kv$，则 $\\mathrm dw/\\mathrm dt=-(k/m)w$，且 $w(0)=F$。因此 $w(t)=F\\mathrm e^{-kt/m}$，还原后得\n\n$$\nv(t)=\\frac Fk\\left(1-\\mathrm e^{-kt/m}\\right),\\qquad t\\ge0,\n$$\n\n故任意有限时间内 $0\\le v<F/k$，分母 $F-kv$ 为正。分离变量，并直接利用 $y(0)=0$ 写成定积分：\n\n$$\ny(v)=m\\int_0^v\\frac{w}{F-kw}\\,\\mathrm dw.\n$$\n\n这里 $w$ 是积分变量。将被积函数拆为\n\n$$\n\\frac{w}{F-kw}=-\\frac1k+\\frac{F}{k(F-kw)},\n$$\n\n于是\n\n$$\n\\begin{aligned}\ny(v)\n&=-\\frac mkv-\\frac{mF}{k^2}[\\ln(F-kw)]_0^v\\\\\n&=-\\frac mkv-\\frac{mF}{k^2}\\ln\\frac{F-kv}{F}.\n\\end{aligned}\n$$\n\n代回 $F=mg-B\\rho$ 即得答案。$v=F/k$ 是逐渐趋近的终极速度，对应深度趋于无穷大，不能作为有限深度时的速度代入对数。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分方程简单应用",
          "变量可分离方程",
          "一阶线性微分方程"
        ]
      },
      {
        "id": "m1-1998-14",
        "paperQuestionNumber": 14,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高斯公式计算曲面积分",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第14题】\n**原卷 六、(本题满分7分)**\n\n计算 $\\iint_{\\Sigma} \\frac{ax \\, \\mathrm{d}y \\, \\mathrm{d}z + (z + a)^2 \\, \\mathrm{d}x \\, \\mathrm{d}y}{(x^2 + y^2 + z^2)^{\\frac{1}{2}}}$ , 其中 $\\Sigma$ 为下半球面 $z = -\\sqrt{a^2 - x^2 - y^2}$ 的上侧, $a$ 为大于零的常数.",
        "correctAnswer": "$-\\dfrac12\\pi a^3$",
        "explanation": "**答案：** $-\\dfrac12\\pi a^3$。\n\n**解题思路：** 在半球面上 $\\sqrt{x^2+y^2+z^2}=a$，可先把分母提出。给半球补上圆盘形成闭曲面，再用高斯公式。下半球的“上侧”朝向球体内部，因此闭曲面的通量要取外法向通量的负值。\n\n**详细解答：** 记原积分为 $I$。由半球面方程，\n\n$$\nI=\\frac1a J,\\qquad\nJ=\\iint_\\Sigma ax\\,\\mathrm dy\\,\\mathrm dz+(z+a)^2\\,\\mathrm dx\\,\\mathrm dy.\n$$\n\n令 $\\Omega=\\{x^2+y^2+z^2\\le a^2,\\ z\\le0\\}$，在其顶部补上圆盘\n\n$$\n\\Sigma_0:\\ z=0,\\quad x^2+y^2\\le a^2,\n$$\n\n并取圆盘的下侧。球面上侧的法向量 $z$ 分量为正，指向 $\\Omega$ 内部；圆盘下侧也指向内部，所以 $\\Sigma+\\Sigma_0$ 构成完整的内向闭曲面。\n\n取向量场 $\\boldsymbol F=(ax,0,(z+a)^2)$，它在 $\\Omega$ 上具有连续偏导，散度为\n\n$$\n\\operatorname{div}\\boldsymbol F\n=\\frac{\\partial(ax)}{\\partial x}+\\frac{\\partial(z+a)^2}{\\partial z}\n=a+2(z+a)=2z+3a.\n$$\n\n高斯公式通常对应外法向，这里取内法向，故\n\n$$\n\\iint_{\\Sigma+\\Sigma_0}\\boldsymbol F\\cdot\\boldsymbol n\\,\\mathrm dS\n=-\\iiint_\\Omega(2z+3a)\\,\\mathrm dV.\n$$\n\n下半球体积为 $2\\pi a^3/3$。求 $z$ 的积分时，按高度 $z$ 切片：$-a\\le z\\le0$，每一片为半径 $\\sqrt{a^2-z^2}$ 的圆盘，面积为 $\\pi(a^2-z^2)$，所以\n\n$$\n\\iiint_\\Omega z\\,\\mathrm dV\n=\\pi\\int_{-a}^0z(a^2-z^2)\\,\\mathrm dz\n=\\pi\\left[\\frac{a^2z^2}{2}-\\frac{z^4}{4}\\right]_{-a}^0\n=-\\frac{\\pi a^4}{4}.\n$$\n\n于是内向闭曲面的通量为\n\n$$\n-2\\left(-\\frac{\\pi a^4}{4}\\right)-3a\\cdot\\frac{2\\pi a^3}{3}\n=-\\frac32\\pi a^4.\n$$\n\n圆盘 $\\Sigma_0$ 的单位法向量为 $(0,0,-1)$；在圆盘上 $z=0$，故其通量为\n\n$$\n\\iint_{\\Sigma_0}\\boldsymbol F\\cdot\\boldsymbol n\\,\\mathrm dS\n=\\iint_{x^2+y^2\\le a^2}(-a^2)\\,\\mathrm dx\\,\\mathrm dy\n=-\\pi a^4.\n$$\n\n从闭曲面通量中减去圆盘部分，得到\n\n$$\nJ=-\\frac32\\pi a^4-(-\\pi a^4)=-\\frac12\\pi a^4,\n\\qquad I=\\frac Ja=-\\frac12\\pi a^3.\n$$\n\n**易错点：** 下半球的上侧是内向，若把它误认为外向，积分的符号就会颠倒。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "高斯公式计算曲面积分",
          "第二类曲面积分：概念、性质、计算",
          "三重积分计算：直角坐标、柱面坐标、球面坐标"
        ]
      },
      {
        "id": "m1-1998-15",
        "paperQuestionNumber": 15,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "定积分概念与性质",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第15题】\n**原卷 七、(本题满分6分)**\n\n求 $\\lim_{n\\to \\infty}\\left(\\frac{\\sin\\frac{\\pi}{n}}{n + 1} +\\frac{\\sin\\frac{2\\pi}{n}}{n + \\frac{1}{2}} +\\dots +\\frac{\\sin\\pi}{n + \\frac{1}{n}}\\right)$",
        "correctAnswer": "$\\dfrac2\\pi$",
        "explanation": "**答案：** $\\dfrac2\\pi$。\n\n**解题思路：** 第 $i$ 项的分母为 $n+1/i$，虽然不是统一的 $n$，但都介于 $n$ 和 $n+1$ 之间。用夹逼将原和式转化为 $\\sin(\\pi x)$ 在 $[0,1]$ 上的黎曼和。\n\n**详细解答：** 将题中和式记为\n\n$$\nb_n=\\sum_{i=1}^n\\frac{\\sin(\\pi i/n)}{n+1/i}.\n$$\n\n当 $1\\le i\\le n$ 时，有 $n<n+1/i\\le n+1$，而 $0\\le\\pi i/n\\le\\pi$，所以每个分子都非负。由此可逐项比较：\n\n$$\n\\frac1{n+1}\\sum_{i=1}^n\\sin\\frac{\\pi i}{n}\n\\le b_n\\le\n\\frac1n\\sum_{i=1}^n\\sin\\frac{\\pi i}{n}.\n$$\n\n设 $R_n=\\frac1n\\sum_{i=1}^n\\sin(\\pi i/n)$。它是把 $[0,1]$ 分为 $n$ 个等长小区间、在右端点 $i/n$ 取函数值的黎曼和。因为 $\\sin(\\pi x)$ 在 $[0,1]$ 上连续，\n\n$$\n\\lim_{n\\to\\infty}R_n=\\int_0^1\\sin(\\pi x)\\,\\mathrm dx\n=\\left[-\\frac{\\cos(\\pi x)}\\pi\\right]_0^1=\\frac2\\pi.\n$$\n\n下界为 $\\frac n{n+1}R_n$，其极限也为 $2/\\pi$。根据夹逼定理，$b_n$ 的极限为 $2/\\pi$。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "定积分概念与性质",
          "极限存在准则：单调有界、夹逼"
        ]
      },
      {
        "id": "m1-1998-16",
        "paperQuestionNumber": 16,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "正项级数判别法：比较、比值、根值、积分",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第16题】\n**原卷 八、(本题满分5分)**\n\n设正项数列 $\\{a_{n}\\}$ 单调减少，且 $\\sum_{n = 1}^{\\infty}(-1)^{n}a_{n}$ 发散，试问级数 $\\sum_{n = 1}^{\\infty}\\left(\\frac{1}{a_n + 1}\\right)^n$ 是否收敛？并说明理由.",
        "correctAnswer": "级数 $\\displaystyle\\sum_{n=1}^\\infty\\left(\\frac1{a_n+1}\\right)^n$ 收敛",
        "explanation": "**答案：** 级数 $\\displaystyle\\sum_{n=1}^\\infty\\left(\\frac1{a_n+1}\\right)^n$ 收敛。\n\n**解题思路：** 正项单调数列一定有非负极限。原交错级数发散，结合莱布尼茨判别法可排除极限为 $0$ 的可能；这样新级数的根值极限就严格小于 $1$。\n\n**详细解答：** 因为 $a_n>0$ 且单调减少，数列有下界 $0$，由单调有界定理，其极限存在。记\n\n$$\n\\lim_{n\\to\\infty}a_n=A,\\qquad A\\ge0.\n$$\n\n若 $A=0$，则 $a_n$ 单调趋于 $0$，莱布尼茨判别法说明交错级数 $\\sum_{n=1}^\\infty(-1)^na_n$ 收敛，这与题设矛盾。因此 $A>0$。\n\n令新级数的通项为 $u_n=(1/(1+a_n))^n>0$。用根值判别法，\n\n$$\n\\lim_{n\\to\\infty}\\sqrt[n]{u_n}\n=\\lim_{n\\to\\infty}\\frac1{1+a_n}\n=\\frac1{1+A}<1.\n$$\n\n根值极限小于 $1$，故 $\\sum u_n$ 收敛。还可以直接比较：由于单调递减数列的各项满足 $a_n\\ge A$，\n\n$$\n0<u_n\\le\\left(\\frac1{1+A}\\right)^n,\n$$\n\n右边构成公比 $1/(1+A)<1$ 的几何级数，比较判别法同样得到收敛。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "正项级数判别法：比较、比值、根值、积分",
          "极限存在准则：单调有界、夹逼",
          "交错级数与莱布尼茨判别法"
        ]
      },
      {
        "id": "m1-1998-17",
        "paperQuestionNumber": 17,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第17题】\n**原卷 九、(本题满分6分)**\n\n设 $y = f(x)$ 是区间 $[0,1]$ 上的任一非负连续函数.\n\n(1) 试证存在 $x_0 \\in (0,1)$ , 使得在区间 $[0, x_0]$ 上以 $f(x_0)$ 为高的矩形面积, 等于在区间 $[x_0,1]$ 上以 $y = f(x)$ 为曲边的梯形面积.  \n\n(2) 又设 $f(x)$ 在区间 $(0,1)$ 内可导，且 $f^{\\prime}(x) > -\\frac{2f(x)}{x}$ ，证明（1）中的 $x_0$ 是唯一的.",
        "correctAnswer": "见步骤；$\\int_{x_0}^1f(t)\\,\\mathrm dt,$；即题中矩形面积等于曲边梯形面积",
        "explanation": "#### （1）\n\n**答案：** 存在 $x_0\\in(0,1)$，使\n\n$$\nx_0f(x_0)=\\int_{x_0}^1f(t)\\,\\mathrm dt,\n$$\n\n即题中矩形面积等于曲边梯形面积。\n\n**解题思路：** 先把面积条件翻译成一个方程，再构造两端值相同的辅助函数，使其导数恰好等于这个方程的左右差。罗尔定理可以保证零点出现在开区间内，包括 $f$ 恒为零等边界情况。\n\n**详细解答：** 因 $f$ 非负连续，在区间 $[0,x]$ 上以 $f(x)$ 为高的矩形面积为 $xf(x)$；在 $[x,1]$ 上的曲边梯形面积为 $\\int_x^1f(t)\\,\\mathrm dt$。\n\n令\n\n$$\nH(x)=-x\\int_x^1f(t)\\,\\mathrm dt,\\qquad0\\le x\\le1.\n$$\n\n由 $f$ 连续，$H$ 在 $[0,1]$ 上连续、在 $(0,1)$ 上可导。又有 $H(0)=0$ 和 $H(1)=0$，满足罗尔定理的全部条件。因此存在 $x_0\\in(0,1)$ 使 $H'(x_0)=0$。\n\n使用乘积法则以及 $\\frac{\\mathrm d}{\\mathrm dx}\\int_x^1f(t)\\,\\mathrm dt=-f(x)$，得到\n\n$$\nH'(x)=-\\int_x^1f(t)\\,\\mathrm dt+xf(x).\n$$\n\n于是 $H'(x_0)=0$ 正好给出 $x_0f(x_0)=\\int_{x_0}^1f(t)\\,\\mathrm dt$，存在性得证。\n\n#### （2）\n\n**答案：** 在额外条件 $f'(x)>-2f(x)/x$ 下，上述 $x_0$ 唯一。\n\n**解题思路：** 将两面积之差记为 $\\varphi(x)$，给定的不等式正好保证它的导数严格为正。严格递增函数最多有一个零点，再结合第（1）问的存在性即可。\n\n**详细解答：** 定义\n\n$$\n\\varphi(x)=xf(x)-\\int_x^1f(t)\\,\\mathrm dt.\n$$\n\n根据第（1）问，$\\varphi$ 在 $(0,1)$ 中至少有一个零点。在 $0<x<1$ 内，$f$ 可导，所以\n\n$$\n\\varphi'(x)=f(x)+xf'(x)+f(x)=2f(x)+xf'(x).\n$$\n\n由于 $x>0$，将题设不等式乘以 $x$ 不改变方向，可得 $xf'(x)>-2f(x)$，即 $\\varphi'(x)>0$。\n\n对任意 $0<x_1<x_2<1$，由拉格朗日中值定理，存在 $c\\in(x_1,x_2)$ 使\n\n$$\n\\varphi(x_2)-\\varphi(x_1)=\\varphi'(c)(x_2-x_1)>0.\n$$\n\n所以 $\\varphi$ 严格递增，不可能在两个不同点同时为 $0$。结合存在性，其零点 $x_0$ 恰有一个。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "导数与函数单调性、极值",
          "定积分几何应用：面积、弧长、体积、侧面积"
        ]
      },
      {
        "id": "m1-1998-18",
        "paperQuestionNumber": 18,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "正交变换化二次型为标准形",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第18题】\n**原卷 十、(本题满分6分)**\n\n已知二次曲面方程 $x^{2} + ay^{2} + z^{2} + 2bxy + 2xz + 2yz = 4$ 可以经过正交变换\n\n$$\n\\left( \\begin{array}{c} x \\\\ y \\\\ z \\end{array} \\right) = \\boldsymbol {P} \\left( \\begin{array}{c} \\xi \\\\ \\eta \\\\ \\zeta \\end{array} \\right)\n$$\n\n化为椭圆柱面方程 $\\eta^2 + 4\\zeta^2 = 4$ ，求 $a, b$ 的值和正交矩阵 $\\boldsymbol{P}$",
        "correctAnswer": "$a=3,b=1$；见步骤；$P=\\begin{pmatrix}\n-1/\\sqrt2&1/\\sqrt3&1/\\sqrt6\\\\\n0&-1/\\sqrt3&2/\\sqrt6\\\\\n1/\\sqrt2&1/\\sqrt3&1/\\sqrt6\n\\end{pmatrix}.$",
        "explanation": "#### （1）求常数 $a,b$\n\n**答案：** $a=3,b=1$。\n\n**解题思路：** 实对称二次型在正交变换下的标准形系数就是特征值。目标方程确定特征值为 $0,1,4$，用迹和行列式这两个不变量求 $a,b$。\n\n**详细解答：** 令 $X=(x,y,z)^{\\mathrm T}$，原方程左边为 $X^{\\mathrm T}AX$，其中\n\n$$\nA=\\begin{pmatrix}1&b&1\\\\b&a&1\\\\1&1&1\\end{pmatrix}.\n$$\n\n交叉项系数 $2b,2,2$ 分别给出对称位置上的元素 $b,1,1$。令 $U=(\\xi,\\eta,\\zeta)^{\\mathrm T}$，由 $X=PU$ 和 $P^{\\mathrm T}P=E$，目标标准形要求\n\n$$\nP^{\\mathrm T}AP=\\operatorname{diag}(0,1,4).\n$$\n\n正交相似不改变特征值、迹和行列式，因此\n\n$$\na+2=\\operatorname{tr}A=0+1+4=5,\n$$\n\n得 $a=3$。按第一行展开行列式：\n\n$$\n|A|=(a-1)-b(b-1)+(b-a)=-(b-1)^2.\n$$\n\n又 $|A|=0\\cdot1\\cdot4=0$，故 $b=1$。第（2）问构造出的正交矩阵将验证这组参数确实可行。\n\n#### （2）求正交矩阵 $P$\n\n**答案：** 一个满足要求的正交矩阵为\n\n$$\nP=\\begin{pmatrix}\n-1/\\sqrt2&1/\\sqrt3&1/\\sqrt6\\\\\n0&-1/\\sqrt3&2/\\sqrt6\\\\\n1/\\sqrt2&1/\\sqrt3&1/\\sqrt6\n\\end{pmatrix}.\n$$\n\n**解题思路：** 正交矩阵的列应是二次型矩阵的单位特征向量。因为 $\\xi,\\eta,\\zeta$ 的系数依次为 $0,1,4$，按这一顺序选取特征向量并归一化。\n\n**详细解答：** 代入 $a=3,b=1$ 后，二次型矩阵为\n\n$$\nA=\\begin{pmatrix}1&1&1\\\\1&3&1\\\\1&1&1\\end{pmatrix}.\n$$\n\n解 $A\\alpha=0$，第一行给出 $x+y+z=0$，第二行减去第一行给出 $2y=0$，于是可取特征向量 $(-1,0,1)^{\\mathrm T}$。\n\n解 $(A-E)\\alpha=0$，第一行给出 $y+z=0$，第三行给出 $x+y=0$，可取 $(1,-1,1)^{\\mathrm T}$。\n\n解 $(A-4E)\\alpha=0$，第一行和第三行相减给出 $x=z$，第一行再给出 $y=2x$，可取 $(1,2,1)^{\\mathrm T}$。\n\n这三个向量两两内积为 $0$，长度分别为 $\\sqrt2,\\sqrt3,\\sqrt6$。归一化后得到\n\n$$\nu_0=\\frac{(-1,0,1)^{\\mathrm T}}{\\sqrt2},\\quad\nu_1=\\frac{(1,-1,1)^{\\mathrm T}}{\\sqrt3},\\quad\nu_4=\\frac{(1,2,1)^{\\mathrm T}}{\\sqrt6}.\n$$\n\n取 $P=(u_0,u_1,u_4)$，则 $P^{\\mathrm T}P=E$。又 $Au_0=0$、$Au_1=u_1$、$Au_4=4u_4$，从而 $P^{\\mathrm T}AP=\\operatorname{diag}(0,1,4)$，原方程化为 $\\eta^2+4\\zeta^2=4$。\n\n**易错点：** $P$ 的列顺序对应 $\\xi,\\eta,\\zeta$ 的顺序。若交换特征向量的列而不交换新变量，得到的标准形系数顺序也会改变。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "正交变换化二次型为标准形"
        ]
      },
      {
        "id": "m1-1998-19",
        "paperQuestionNumber": 19,
        "score": 4,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量组线性相关与线性无关：概念、性质、判别",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第19题】\n**原卷 十一、(本题满分4分)**\n\n设 $\\mathbf{A}$ 是 $n$ 阶矩阵, 若存在正整数 $k$ , 使线性方程组 $A^k x = 0$ 有解向量 $\\alpha$ , 且 $A^{k-1} \\alpha \\neq 0$ . 证明: 向量组 $\\alpha, A \\alpha, \\dots, A^{k-1} \\alpha$ 是线性无关的.",
        "correctAnswer": "$\\alpha,A\\alpha,\\ldots,A^{k-1}\\alpha$ 线性无关",
        "explanation": "**答案：** $\\alpha,A\\alpha,\\ldots,A^{k-1}\\alpha$ 线性无关。\n\n**解题思路：** 从任意线性关系出发，利用 $A^k\\alpha=0$ 消去高次幂项。先乘 $A^{k-1}$ 得到第一个系数为零，再依次降低所乘幂次，逐个证明所有系数为零。\n\n**详细解答：** 题设说明 $A^k\\alpha=0$，且 $A^{k-1}\\alpha\\ne0$。对所有整数 $j\\ge k$，都有\n\n$$\nA^j\\alpha=A^{j-k}(A^k\\alpha)=0.\n$$\n\n设存在一条线性关系\n\n$$\nc_0\\alpha+c_1A\\alpha+\\cdots+c_{k-1}A^{k-1}\\alpha=0.\n$$\n\n两边左乘 $A^{k-1}$。除第一项外，其余项的幂次至少为 $k$，都变为零，故\n\n$$\nc_0A^{k-1}\\alpha=0.\n$$\n\n由于 $A^{k-1}\\alpha$ 是非零向量，$c_0=0$。\n\n当 $k\\ge2$ 时，再对剩下的关系左乘 $A^{k-2}$，仅留下 $c_1A^{k-1}\\alpha=0$，于是 $c_1=0$。\n\n一般地，若已知 $c_0,\\ldots,c_{r-1}$ 全为零，对剩余关系左乘 $A^{k-1-r}$，得到\n\n$$\nc_rA^{k-1}\\alpha+\n\\sum_{i=r+1}^{k-1}c_iA^{k-1-r+i}\\alpha=0.\n$$\n\n和式中的幂次均至少为 $k$，所以这些项为零，进而 $c_r=0$。依次进行至 $r=k-1$，得到所有系数为零。按线性无关的定义，向量组线性无关。$k=1$ 时结论就是非零向量 $\\alpha$ 本身线性无关，同样成立。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "向量组线性相关与线性无关：概念、性质、判别",
          "方阵的幂与方阵乘积行列式"
        ]
      },
      {
        "id": "m1-1998-20",
        "paperQuestionNumber": 20,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "齐次线性方程组基础解系、通解、解空间",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第20题】\n**原卷 十二、(本题满分5分)**\n\n已知线性方程组\n\n$$\n\\left( \\begin{array}{l} I \\end{array} \\right) \\left\\{ \\begin{array}{c} a _ {11} x _ {1} + a _ {12} x _ {2} + \\dots + a _ {1, 2 n} x _ {2 n} = 0, \\\\ a _ {21} x _ {1} + a _ {22} x _ {2} + \\dots + a _ {2, 2 n} x _ {2 n} = 0, \\\\ \\dots \\dots \\\\ a _ {n 1} x _ {1} + a _ {n 2} x _ {2} + \\dots + a _ {n, 2 n} x _ {2 n} = 0 \\end{array} \\right.\n$$\n\n的一个基础解系为 $(b_{11}, b_{12}, \\dots, b_{1,2n})^{\\mathrm{T}}, (b_{21}, b_{22}, \\dots, b_{2,2n})^{\\mathrm{T}}, \\dots, (b_{n1}, b_{n2}, \\dots, b_{n,2n})^{\\mathrm{T}}$ . 试写出线性方程组\n\n$$\n\\left( \\begin{array}{c} \\text {I I} \\end{array} \\right) \\left\\{ \\begin{array}{l} b _ {11} y _ {1} + b _ {12} y _ {2} + \\dots + b _ {1, 2 n} y _ {2 n} = 0, \\\\ b _ {21} y _ {1} + b _ {22} y _ {2} + \\dots + b _ {2, 2 n} y _ {2 n} = 0, \\\\ \\dots \\dots \\\\ b _ {n 1} y _ {1} + b _ {n 2} y _ {2} + \\dots + b _ {n, 2 n} y _ {2 n} = 0 \\end{array} \\right.\n$$\n\n的通解，并说明理由",
        "correctAnswer": "方程组（II）的通解为；$Y=\\sum_{i=1}^n c_i(a_{i1},a_{i2},\\ldots,a_{i,2n})^{\\mathrm T},\n\\qquad c_1,\\ldots,c_n\\in\\mathbb R.$",
        "explanation": "**答案：** 方程组（II）的通解为\n\n$$\nY=\\sum_{i=1}^n c_i(a_{i1},a_{i2},\\ldots,a_{i,2n})^{\\mathrm T},\n\\qquad c_1,\\ldots,c_n\\in\\mathbb R.\n$$\n\n**解题思路：** 方程组（I）的基础解系与它的每个系数行向量都正交。因此（I）的系数行向量转置后，都是（II）的解。再比较秩和解空间维数，证明这些解已经覆盖全部解。\n\n**详细解答：** 记方程组（I）的系数矩阵为 $A=(a_{ij})_{n\\times2n}$，其基础解系中的向量为\n\n$$\n\\beta_i=(b_{i1},b_{i2},\\ldots,b_{i,2n})^{\\mathrm T},\\qquad i=1,\\ldots,n.\n$$\n\n将这些向量作为列组成矩阵 $B=(\\beta_1,\\ldots,\\beta_n)$，则 $B$ 的大小是 $2n\\times n$。每个 $\\beta_i$ 都是 $AX=0$ 的解，所以\n\n$$\nAB=0.\n$$\n\n基础解系包含 $n$ 个线性无关向量，故 $r(B)=n$，而 $AX=0$ 的解空间维数为 $n$。根据齐次方程组的维数公式，\n\n$$\n2n-r(A)=n,\\qquad r(A)=n.\n$$\n\n方程组（II）的第 $i$ 行恰为 $\\beta_i^{\\mathrm T}$，因此它可写为\n\n$$\nB^{\\mathrm T}Y=0.\n$$\n\n将 $AB=0$ 转置得 $B^{\\mathrm T}A^{\\mathrm T}=0$，所以 $A^{\\mathrm T}$ 的每个列向量，亦即 $A$ 的每个行向量的转置，都是（II）的解。\n\n由于 $r(A^{\\mathrm T})=r(A)=n$，$A^{\\mathrm T}$ 的这 $n$ 个列向量线性无关。另一方面，$r(B^{\\mathrm T})=r(B)=n$，（II）的解空间维数为\n\n$$\n2n-r(B^{\\mathrm T})=n.\n$$\n\n因此已经找出的 $n$ 个线性无关解恰好构成（II）的一组基础解系，任意解均为它们的线性组合，得到答案中的通解，也可简写为 $Y=A^{\\mathrm T}c$，其中 $c\\in\\mathbb R^n$。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "齐次线性方程组基础解系、通解、解空间",
          "矩阵的秩与行列向量组的秩"
        ]
      },
      {
        "id": "m1-1998-21",
        "paperQuestionNumber": 21,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "方差、标准差及基本性质",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第21题】\n**原卷 十三、(本题满分6分)**\n\n设两个随机变量 $X, Y$ 相互独立，且都服从均值为0，方差为 $\\frac{1}{2}$ 的正态分布，求随机变量 $|X - Y|$ 的方差.",
        "correctAnswer": "$1-\\dfrac2\\pi$",
        "explanation": "**答案：** $\\operatorname{Var}(|X-Y|)=1-\\dfrac2\\pi$。\n\n**解题思路：** 独立正态变量之差仍服从正态分布，先确定 $Z=X-Y$ 的分布。绝对值的二次矩与 $Z$ 的二次矩相同，只需另外计算 $E|Z|$，再使用方差公式。\n\n**详细解答：** 令 $Z=X-Y$。独立正态变量的线性组合仍为正态变量，而且\n\n$$\nE(Z)=E(X)-E(Y)=0,\n$$\n\n$$\n\\operatorname{Var}(Z)\n=\\operatorname{Var}(X)+\\operatorname{Var}(Y)-2\\operatorname{Cov}(X,Y)\n=\\frac12+\\frac12=1.\n$$\n\n最后一步使用独立性给出的协方差为零。因此 $Z\\sim N(0,1)$，密度为 $\\frac1{\\sqrt{2\\pi}}\\mathrm e^{-z^2/2}$。\n\n利用密度关于 $0$ 对称，\n\n$$\nE|Z|=\\frac2{\\sqrt{2\\pi}}\\int_0^{+\\infty}z\\mathrm e^{-z^2/2}\\,\\mathrm dz.\n$$\n\n令 $t=z^2/2$，则 $\\mathrm dt=z\\,\\mathrm dz$，上下限仍为 $0,+\\infty$，所以\n\n$$\nE|Z|=\\frac2{\\sqrt{2\\pi}}\\int_0^{+\\infty}\\mathrm e^{-t}\\,\\mathrm dt\n=\\frac2{\\sqrt{2\\pi}}=\\sqrt{\\frac2\\pi}.\n$$\n\n又因为 $|Z|^2=Z^2$，\n\n$$\nE(|Z|^2)=E(Z^2)=\\operatorname{Var}(Z)+[E(Z)]^2=1.\n$$\n\n由 $\\operatorname{Var}(W)=E(W^2)-[E(W)]^2$，得到\n\n$$\n\\operatorname{Var}(|X-Y|)=1-\\left(\\sqrt{\\frac2\\pi}\\right)^2\n=1-\\frac2\\pi.\n$$",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "方差、标准差及基本性质",
          "两个及多个随机变量简单函数的分布"
        ]
      },
      {
        "id": "m1-1998-22",
        "paperQuestionNumber": 22,
        "score": 4,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "正态总体的常用抽样分布",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第22题】\n**原卷 十四、(本题满分4分)**\n\n从正态总体 $N(3.4,6^2)$ 中抽取容量为 $n$ 的样本，如果要求其样本均值位于区间（1.4，5.4）内的概率不小于0.95，问样本容量 $n$ 至少应取多大？\n\n附表：标准正态分布表 $\\Phi (z) = \\int_{-\\infty}^{z}\\frac{1}{\\sqrt{2\\pi}}\\mathrm{e}^{-\\frac{t^2}{2}}\\mathrm{d}t$\n\n| $z$ | 1.28 | 1.645 | 1.96 | 2.33 |\n| --- | --- | --- | --- | --- |\n| $\\Phi(z)$ | 0.900 | 0.950 | 0.975 | 0.990 |",
        "correctAnswer": "样本容量至少为 $n=35$",
        "explanation": "**答案：** 样本容量至少为 $n=35$。\n\n**解题思路：** 正态总体的样本均值具有精确的正态分布，标准差由 $6$ 缩小为 $6/\\sqrt n$。要求的区间关于总体均值 $3.4$ 对称，标准化后转化为标准正态变量落在中心区间的概率。\n\n**详细解答：** 设样本为 $X_1,\\ldots,X_n$，各样本独立同分布于 $N(3.4,6^2)$。样本均值\n\n$$\n\\overline X=\\frac1n\\sum_{i=1}^nX_i\n\\sim N\\left(3.4,\\frac{36}{n}\\right).\n$$\n\n令 $Z=(\\overline X-3.4)/(6/\\sqrt n)$，则 $Z\\sim N(0,1)$。因为区间端点与 $3.4$ 的距离都是 $2$，\n\n$$\n\\begin{aligned}\nP(1.4<\\overline X<5.4)\n&=P\\left(-\\frac{\\sqrt n}{3}<Z<\\frac{\\sqrt n}{3}\\right)\\\\\n&=2\\Phi\\left(\\frac{\\sqrt n}{3}\\right)-1.\n\\end{aligned}\n$$\n\n这里利用了标准正态分布的对称性 $\\Phi(-z)=1-\\Phi(z)$。所求条件等价于\n\n$$\n\\Phi\\left(\\frac{\\sqrt n}{3}\\right)\\ge0.975.\n$$\n\n标准正态分位数 $\\Phi(1.96)\\approx0.975$，且 $\\Phi$ 严格递增，故按这一分位数计算，需\n\n$$\n\\frac{\\sqrt n}{3}\\ge1.96,\n\\qquad n\\ge(3\\times1.96)^2=34.5744.\n$$\n\n样本容量只能取正整数，应向上取整为 $35$。此时 $\\sqrt{35}/3\\approx1.972$，高于 $1.96$；而 $\\sqrt{34}/3\\approx1.944$，低于 $1.96$，故最小整数确为 $35$。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "正态总体的常用抽样分布",
          "上侧 α 分位数及查表"
        ]
      },
      {
        "id": "m1-1998-23",
        "paperQuestionNumber": 23,
        "score": 4,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "单个正态总体均值假设检验",
        "type": "analysis",
        "question": "【1998 考研数学一真题 · 第23题】\n**原卷 十五、(本题满分4分)**\n\n设某次考试的考生成绩服从正态分布，从中随机地抽取36位考生的成绩，算得平均成绩为66.5分，标准差为15分。问在显著性水平0.05下，是否可以认为这次考试全体考生的平均成绩为70分？并给出检验过程。\n\n附表： $t$ 分布表\n\n$$\nP \\left\\{t (n) \\leqslant t _ {p} (n) \\right\\} = p\n$$\n\n| 自由度 $n$ | $t_{0.95}(n)$ | $t_{0.975}(n)$ |\n| --- | --- | --- |\n| 35 | 1.6896 | 2.0301 |\n| 36 | 1.6883 | 2.0281 |",
        "correctAnswer": "在显著性水平 $0.05$ 下不能拒绝 $H_0:\\mu=70$；本样本没有足够证据认为总体平均成绩与 $70$ 分不同",
        "explanation": "**答案：** 在显著性水平 $0.05$ 下不能拒绝 $H_0:\\mu=70$；本样本没有足够证据认为总体平均成绩与 $70$ 分不同。\n\n**解题思路：** 总体正态、总体方差未知，样本给出了标准差，因此采用单样本 $t$ 检验。“平均成绩为 $70$ 分”的备择是“不同于 $70$ 分”，应使用双侧拒绝域。\n\n**详细解答：** 设总体为 $N(\\mu,\\sigma^2)$，其中 $\\mu,\\sigma^2$ 未知。提出假设\n\n$$\nH_0:\\mu=70,\\qquad H_1:\\mu\\ne70.\n$$\n\n样本量 $n=36$，样本均值 $\\overline x=66.5$，样本标准差 $s=15$。设 $S$ 是由样本计算的标准差，则在 $H_0$ 成立时，统计量\n\n$$\nT=\\frac{\\overline X-70}{S/\\sqrt n}\\sim t(n-1)=t(35).\n$$\n\n自由度为 $n-1=35$，是因为样本方差用样本均值估计总体均值后损失了一个自由度。\n\n显著性水平 $\\alpha=0.05$ 的双侧检验将概率平均分到两端，每端为 $0.025$。由 $t$ 分布对称性和 $t_{0.975}(35)=2.0301$，拒绝域为\n\n$$\n|T|>2.0301.\n$$\n\n将样本数据代入统计量，得到观测值\n\n$$\nt_{\\mathrm{obs}}=\\frac{66.5-70}{15/\\sqrt{36}}\n=\\frac{-3.5}{2.5}=-1.4.\n$$\n\n因 $|t_{\\mathrm{obs}}|=1.4<2.0301$，观测值未落入拒绝域，所以不能拒绝 $H_0$。按此检验，可以保留平均成绩为 $70$ 分的假设；这一结论表示样本差异未达到显著水平，并不证明总体均值必然恰好等于 $70$ 分。",
        "difficulty": "中等",
        "tags": [
          "1998真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "单个正态总体均值假设检验"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-1999",
    "year": 1999,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "1999 早年真题",
    "title": "1999 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 21 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "1999 年全国考研数学一完整原卷真题，包含填空 5 题、选择 5 题与解答 11 题（满分 100 分 · 21 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：1999 年真题及答案解析 https://shuatigo.com/exams/math1/years/1999/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-1999-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "blank",
        "question": "【1999 考研数学一真题 · 第1题】\n(1) $\\lim_{x\\to 0}\\left(\\frac{1}{x^2} -\\frac{1}{x\\tan x}\\right) = \\underline{\\quad}$",
        "correctAnswer": "$\\displaystyle\\frac13$",
        "explanation": "#### （1）\n\n**答案：** $\\displaystyle\\frac13$。\n\n**解题思路：** 两个分式分别发散，不能分开求极限。通分后分子是 $\\tan x-x$，一次项相消，需要保留三次项；分母也是三阶无穷小。\n\n**详细解答：** 当 $x\\ne0$ 且充分接近 $0$ 时，\n\n$$\n\\frac1{x^2}-\\frac1{x\\tan x}\n=\\frac{\\tan x-x}{x^2\\tan x}\n=\\frac{\\tan x-x}{x^3}\\cdot\\frac{x}{\\tan x}.\n$$\n\n使用泰勒展开 $\\tan x=x+\\frac{x^3}{3}+o(x^3)$，得到\n\n$$\n\\frac{\\tan x-x}{x^3}=\\frac13+o(1)\\longrightarrow\\frac13.\n$$\n\n又由 $\\tan x/x\\to1$，知 $x/\\tan x\\to1$。故所求极限为 $\\frac13\\cdot1=\\frac13$。\n\n**易错点：** 仅用 $\\tan x\\sim x$ 不能确定两个相近量之差的主项；本题必须展开到三次项。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）"
        ]
      },
      {
        "id": "m1-1999-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "积分上限函数及其求导",
        "type": "blank",
        "question": "【1999 考研数学一真题 · 第2题】\n(2) $\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{0}^{x}\\sin (x - t)^{2}\\mathrm{d}t = \\underline{\\quad}$",
        "correctAnswer": "$\\sin(x^2)$",
        "explanation": "#### （2）\n\n**答案：** $\\sin(x^2)$。\n\n**解题思路：** $x$ 同时出现在积分上限和被积函数中。先令 $u=x-t$，把被积函数变为仅含积分变量的形式，再用微积分基本定理。\n\n**详细解答：** 固定 $x$，令 $u=x-t$，则 $\\mathrm dt=-\\mathrm du$；当 $t=0$ 时 $u=x$，当 $t=x$ 时 $u=0$。所以\n\n$$\n\\int_0^x\\sin\\bigl((x-t)^2\\bigr)\\,\\mathrm dt\n=\\int_x^0\\sin(u^2)(-\\mathrm du)\n=\\int_0^x\\sin(u^2)\\,\\mathrm du.\n$$\n\n因为 $\\sin(u^2)$ 连续，变上限积分的导数等于上限处的被积函数，故\n\n$$\n\\frac{\\mathrm d}{\\mathrm dx}\\int_0^x\\sin\\bigl((x-t)^2\\bigr)\\,\\mathrm dt\n=\\sin(x^2).\n$$",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "积分上限函数及其求导",
          "换元积分法（不定积分、定积分）"
        ]
      },
      {
        "id": "m1-1999-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积",
        "type": "blank",
        "question": "【1999 考研数学一真题 · 第3题】\n(3) $y^{\\prime \\prime} - 4y = \\mathrm{e}^{2x}$ 的通解为 $y =$ ______。",
        "correctAnswer": "$y=C_1\\mathrm e^{-2x}+C_2\\mathrm e^{2x}+\\frac14x\\mathrm e^{2x},$",
        "explanation": "#### （3）\n\n**答案：**\n\n$$\ny=C_1\\mathrm e^{-2x}+C_2\\mathrm e^{2x}+\\frac14x\\mathrm e^{2x},\n$$\n\n其中 $C_1,C_2$ 为任意常数。\n\n**解题思路：** 非齐次线性方程的通解等于齐次方程通解加一个特解。右端 $\\mathrm e^{2x}$ 已经是齐次方程的解，因此试探特解时要额外乘一个 $x$。\n\n**详细解答：** 齐次方程 $y''-4y=0$ 的特征方程为 $r^2-4=0$，有不同实根 $-2,2$，所以\n\n$$\ny_h=C_1\\mathrm e^{-2x}+C_2\\mathrm e^{2x}.\n$$\n\n因为 $2$ 是特征方程的单根，设特解为 $y_p=kx\\mathrm e^{2x}$。逐次求导得\n\n$$\ny_p'=k(1+2x)\\mathrm e^{2x},\\qquad\n y_p''=k(4+4x)\\mathrm e^{2x}.\n$$\n\n代入非齐次方程：\n\n$$\ny_p''-4y_p=k(4+4x)\\mathrm e^{2x}-4kx\\mathrm e^{2x}\n=4k\\mathrm e^{2x}=\\mathrm e^{2x}.\n$$\n\n于是 $k=\\frac14$，将 $y_h$ 与 $y_p$ 相加即得答案。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积"
        ]
      },
      {
        "id": "m1-1999-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "矩阵特征值计算",
        "type": "blank",
        "question": "【1999 考研数学一真题 · 第4题】\n(4) 设 $n$ 阶矩阵 $\\mathbf{A}$ 的元素全为 1 , 则 $\\mathbf{A}$ 的 $n$ 个特征值是 ______。",
        "correctAnswer": "一个 $n$，$n-1$ 个 $0$",
        "explanation": "#### （4）\n\n**答案：** 特征值为一个 $n$ 和 $n-1$ 个 $0$。\n\n**解题思路：** 每行全是 $1$，所以矩阵乘一个列向量时，每个分量都变为该向量的分量之和。直接找全 $n$ 个线性无关的特征向量，便可确定所有特征值。\n\n**详细解答：** 记 $\\boldsymbol e=(1,\\ldots,1)^{\\mathrm T}\\in\\mathbb R^n$。任取 $\\boldsymbol v=(v_1,\\ldots,v_n)^{\\mathrm T}$，有\n\n$$\n\\mathbf A\\boldsymbol v=(v_1+\\cdots+v_n)\\boldsymbol e.\n$$\n\n取 $\\boldsymbol v=\\boldsymbol e$，得 $\\mathbf A\\boldsymbol e=n\\boldsymbol e$，因此 $n$ 是特征值。\n\n若 $v_1+\\cdots+v_n=0$，则 $\\mathbf A\\boldsymbol v=0$。这个齐次方程只有一个独立约束，解空间的维数为 $n-1$；当 $n\\ge2$ 时，可取基向量 $\\boldsymbol e_1-\\boldsymbol e_n,\\ldots,\\boldsymbol e_{n-1}-\\boldsymbol e_n$。\n\n向量 $\\boldsymbol e$ 不在该零空间中，它与上述基向量共组成 $n$ 个线性无关的特征向量。因此特征值 $n$ 的重数为 $1$，特征值 $0$ 的重数为 $n-1$。当 $n=1$ 时，只有特征值 $1$。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩阵特征值计算"
        ]
      },
      {
        "id": "m1-1999-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "概率加法、减法、乘法公式",
        "type": "blank",
        "question": "【1999 考研数学一真题 · 第5题】\n(5) 设两两相互独立的三事件 $A, B$ 和 $C$ 满足条件: $ABC = \\emptyset$ , $P(A) = P(B) = P(C) < \\frac{1}{2}$ , 且已知 $P(A \\cup B \\cup C) = \\frac{9}{16}$ , 则 $P(A) = \\_$ .",
        "correctAnswer": "$P(A)=\\displaystyle\\frac14$",
        "explanation": "#### （5）\n\n**答案：** $P(A)=\\displaystyle\\frac14$。\n\n**解题思路：** 用三事件容斥公式展开并集概率。两两独立使两个事件的交集概率为 $p^2$；三事件交集为空，其概率为 $0$。\n\n**详细解答：** 令 $p=P(A)=P(B)=P(C)$。由两两独立，\n\n$$\nP(A\\cap B)=P(A\\cap C)=P(B\\cap C)=p^2.\n$$\n\n由 $A\\cap B\\cap C=\\varnothing$，知 $P(A\\cap B\\cap C)=0$。容斥公式给出\n\n$$\nP(A\\cup B\\cup C)=3p-3p^2+0=\\frac9{16}.\n$$\n\n整理为\n\n$$\np^2-p+\\frac3{16}=0,\n\\qquad\\left(p-\\frac14\\right)\\left(p-\\frac34\\right)=0.\n$$\n\n代数根为 $\\frac14$ 和 $\\frac34$。题设要求 $p<\\frac12$，故只保留 $p=\\frac14$。\n\n**易错点：** 两两独立不等于三事件相互独立，不能把三事件交集概率写成 $p^3$。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "概率加法、减法、乘法公式",
          "事件独立性与独立重复试验"
        ]
      },
      {
        "id": "m1-1999-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "原函数与不定积分概念",
        "type": "choice",
        "question": "【1999 考研数学一真题 · 第6题】\n（1）设 $f(x)$ 是连续函数， $F(x)$ 是 $f(x)$ 的原函数，则( )",
        "correctAnswer": "A",
        "explanation": "#### （1）\n\n**答案：** A。连续奇函数的任意原函数都是偶函数。\n\n**解题思路：** 原函数之间可相差任意常数。将原函数写成“常数加从 $0$ 开始的积分”，检查奇偶性；对于其余必然性判断，给出反例。\n\n**详细解答：** 由 $F'=f$ 和 $f$ 连续，有\n\n$$\nF(x)=F(0)+\\int_0^xf(t)\\,\\mathrm dt.\n$$\n\n当 $f$ 为奇函数时，$f(-u)=-f(u)$。令 $t=-u$，得\n\n$$\n\\int_0^{-x}f(t)\\,\\mathrm dt\n=-\\int_0^xf(-u)\\,\\mathrm du\n=\\int_0^xf(u)\\,\\mathrm du.\n$$\n\n所以 $F(-x)=F(x)$，A 正确；常数 $F(0)$ 不破坏偶性。\n\nB 不成立：取偶函数 $f(x)=1$，其原函数 $F(x)=x+1$ 不是奇函数。\n\nC 不成立：$f(x)=1$ 是周期函数，但原函数 $F(x)=x$ 没有正周期。\n\nD 不成立：$f(x)=x$ 单调增加，但原函数 $F(x)=\\frac12x^2$ 在 $(-\\infty,0)$ 上单调减少。因此只有 A 必然成立。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 当 $f(x)$ 是奇函数时, $F(x)$ 必是偶函数",
          "B. 当 $f(x)$ 是偶函数时, $F(x)$ 必是奇函数",
          "C. 当 $f(x)$ 是周期函数时， $F(x)$ 必是周期函数",
          "D. 当 $f(x)$ 是单调增函数时， $F(x)$ 必是单调增函数"
        ],
        "keyPoints": [
          "原函数与不定积分概念",
          "函数的四大基本性质（有界、单调、周期、奇偶）"
        ]
      },
      {
        "id": "m1-1999-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "分段函数求导",
        "type": "choice",
        "question": "【1999 考研数学一真题 · 第7题】\n(2) 设 $f(x) = \\begin{cases} \\frac{1 - \\cos x}{\\sqrt{x}}, & x > 0, \\\\ x^2 g(x), & x \\leqslant 0, \\end{cases}$ 其中 $g(x)$ 是有界函数, 则 $f(x)$ 在 $x = 0$ 处 ( )",
        "correctAnswer": "D",
        "explanation": "#### （2）\n\n**答案：** D。$f$ 在 $x=0$ 处可导，且 $f'(0)=0$。\n\n**解题思路：** 分段定义要分别计算左右差商。右侧使用 $1-\\cos x\\sim\\frac12x^2$，左侧只需利用 $g$ 有界。\n\n**详细解答：** 由定义，$f(0)=0$。存在常数 $M>0$，使 $|g(x)|\\le M$。当 $x\\to0^-$ 时，\n\n$$\n|f(x)|=|x^2g(x)|\\le Mx^2\\longrightarrow0.\n$$\n\n当 $x\\to0^+$ 时，$1-\\cos x=\\frac12x^2+o(x^2)$，所以\n\n$$\nf(x)=\\frac{1-\\cos x}{\\sqrt x}\n=\\frac12x^{3/2}+o(x^{3/2})\\longrightarrow0.\n$$\n\n两侧极限都等于 $f(0)$，故函数连续。继续按导数定义计算：\n\n$$\n\\lim_{x\\to0^+}\\frac{f(x)-f(0)}x\n=\\lim_{x\\to0^+}\\frac{1-\\cos x}{x^{3/2}}\n=\\lim_{x\\to0^+}\\left(\\frac12\\sqrt x+o(\\sqrt x)\\right)=0.\n$$\n\n左侧有\n\n$$\n\\left|\\frac{f(x)-f(0)}x\\right|=|xg(x)|\\le M|x|\\longrightarrow0.\n$$\n\n左右差商极限相同，故 $f'(0)=0$，选 D。无须假定 $g$ 在 $0$ 处连续或可导。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 极限不存在",
          "B. 极限存在，但不连续",
          "C. 连续, 但不可导",
          "D. 可导"
        ],
        "keyPoints": [
          "分段函数求导",
          "等价无穷小求极限"
        ]
      },
      {
        "id": "m1-1999-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "狄利克雷收敛定理",
        "type": "choice",
        "question": "【1999 考研数学一真题 · 第8题】\n(3) 设 $f(x) = \\begin{cases} x, & 0 \\leqslant x \\leqslant \\frac{1}{2}, \\\\ 2 - 2x, & \\frac{1}{2} < x < 1, \\end{cases} \\quad S(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} a_n \\cos n\\pi x, -\\infty < x < +\\infty$ , 其中 $a_n = 2\\int_0^1 f(x) \\cos n\\pi x \\, \\mathrm{d}x, (n = 0,1,2,\\dots)$ , 则 $S\\left(-\\frac{5}{2}\\right)$ 等于（ ）",
        "correctAnswer": "C",
        "explanation": "#### （3）\n\n**答案：** C。$S(-\\frac52)=\\displaystyle\\frac34$。\n\n**解题思路：** 区间 $[0,1]$ 上的余弦级数对应 $f$ 的偶延拓、周期为 $2$ 的延拓。将所求点移至 $\\frac12$，再用傅里叶级数在跳跃点的收敛定理取左右极限的平均值。\n\n**详细解答：** 级数只含 $\\cos(n\\pi x)$，各项均为偶函数，且以 $2$ 为周期。题设函数分段光滑，只有有限个跳跃点，其偶周期延拓满足傅里叶级数收敛条件；级数在每点收敛于延拓函数左右极限的平均值。\n\n利用周期性及偶性，\n\n$$\nS\\left(-\\frac52\\right)=S\\left(-\\frac12\\right)=S\\left(\\frac12\\right).\n$$\n\n在 $x=\\frac12$ 的左侧使用 $f(x)=x$，右侧使用 $f(x)=2-2x$，故\n\n$$\nf\\left(\\frac12-0\\right)=\\frac12,\n\\qquad f\\left(\\frac12+0\\right)=2-2\\cdot\\frac12=1.\n$$\n\n因此\n\n$$\nS\\left(\\frac12\\right)=\\frac{\\frac12+1}{2}=\\frac34.\n$$\n\n**易错点：** 虽然 $f(\\frac12)=\\frac12$，但跳跃点处的级数和取左右极限平均值，不能直接取该点的函数值。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\frac{1}{2}$",
          "B. $-\\frac{1}{2}$",
          "C. $\\frac{3}{4}$",
          "D. $-\\frac{3}{4}$"
        ],
        "keyPoints": [
          "狄利克雷收敛定理",
          "傅里叶级数展开：周期区间、正弦级数、余弦级数"
        ]
      },
      {
        "id": "m1-1999-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "矩阵的秩与用初等变换求秩",
        "type": "choice",
        "question": "【1999 考研数学一真题 · 第9题】\n(4) 设 $\\mathbf{A}$ 是 $m \\times n$ 矩阵, $\\mathbf{B}$ 是 $n \\times m$ 矩阵, 则( )",
        "correctAnswer": "B",
        "explanation": "#### （4）\n\n**答案：** B。当 $m>n$ 时，$|\\mathbf A\\mathbf B|=0$。\n\n**解题思路：** $\\mathbf A\\mathbf B$ 是 $m$ 阶方阵，乘积的秩不超过两个因子的秩。若秩小于 $m$，行列式必为 $0$。\n\n**详细解答：** 因为 $\\mathbf A$ 为 $m\\times n$ 矩阵，$\\mathbf B$ 为 $n\\times m$ 矩阵，所以乘积为 $m\\times m$。秩满足\n\n$$\nr(\\mathbf A\\mathbf B)\\le\\min\\{r(\\mathbf A),r(\\mathbf B)\\}\\le n.\n$$\n\n当 $m>n$ 时，$r(\\mathbf A\\mathbf B)<m$，乘积不可逆，故行列式为 $0$。这证明 B 正确、A 错误。\n\n当 $n>m$ 时，取\n\n$$\n\\mathbf A=(I_m\\ \\ 0),\\qquad\n\\mathbf B=\\begin{pmatrix}I_m\\\\0\\end{pmatrix},\n$$\n\n零块补足到题设维数，便有 $\\mathbf A\\mathbf B=I_m$，行列式为 $1$；若改取 $\\mathbf A=0$，乘积行列式为 $0$。因此 C、D 所说的“必有”均不成立。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 当 $m > n$ 时, 必有行列式 $|\\mathbf{A}\\mathbf{B}| \\neq 0$",
          "B. 当 $m > n$ 时, 必有行列式 $|\\mathbf{A}\\mathbf{B}| = 0$",
          "C. 当 $n > m$ 时, 必有行列式 $|\\mathbf{A}\\mathbf{B}| \\neq 0$",
          "D. 当 $n > m$ 时, 必有行列式 $|\\mathbf{A}\\mathbf{B}| = 0$"
        ],
        "keyPoints": [
          "矩阵的秩与用初等变换求秩"
        ]
      },
      {
        "id": "m1-1999-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "两个及多个随机变量简单函数的分布",
        "type": "choice",
        "question": "【1999 考研数学一真题 · 第10题】\n(5) 设两个相互独立的随机变量 $X$ 和 $Y$ 分别服从正态分布 $N(0,1)$ 和 $N(1,1)$ , 则( )",
        "correctAnswer": "B",
        "explanation": "#### （5）\n\n**答案：** B。$P\\{X+Y\\le1\\}=\\displaystyle\\frac12$。\n\n**解题思路：** 独立正态变量的线性组合仍服从正态分布。先计算和、差的均值和方差，再利用正态分布关于均值对称。\n\n**详细解答：** 题设给出 $E(X)=0$、$E(Y)=1$、$D(X)=D(Y)=1$。独立使协方差为 $0$，所以\n\n$$\nX+Y\\sim N(1,2),\\qquad X-Y\\sim N(-1,2).\n$$\n\n记标准正态分布函数为 $\\Phi$。将和变量标准化，得\n\n$$\nP(X+Y\\le1)=P\\left(\\frac{X+Y-1}{\\sqrt2}\\le0\\right)\n=\\Phi(0)=\\frac12.\n$$\n\n其余三项为\n\n$$\nP(X+Y\\le0)=\\Phi\\left(-\\frac1{\\sqrt2}\\right)<\\frac12,\n$$\n\n$$\nP(X-Y\\le0)=\\Phi\\left(\\frac1{\\sqrt2}\\right)>\\frac12,\n\\qquad P(X-Y\\le1)=\\Phi(\\sqrt2)>\\frac12.\n$$\n\n因此仅 B 正确。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $P\\{X + Y\\leqslant 0\\} = \\frac{1}{2}$",
          "B. $P\\{X + Y \\leqslant 1\\} = \\frac{1}{2}$",
          "C. $P\\{X - Y \\leqslant 0\\} = \\frac{1}{2}$",
          "D. $P\\{X - Y \\leqslant 1\\} = \\frac{1}{2}$"
        ],
        "keyPoints": [
          "两个及多个随机变量简单函数的分布",
          "常见连续分布：均匀、正态、指数"
        ]
      },
      {
        "id": "m1-1999-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "隐函数存在定理与多元隐函数偏导",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第11题】\n**原卷 三、(本题满分5分)**\n\n设 $y = y(x), z = z(x)$ 是由方程 $z = xf(x + y)$ 和 $F(x, y, z) = 0$ 所确定的函数，其中 $f$ 和 $F$ 分别具有一阶连续导数和一阶连续偏导数，求 $\\frac{\\mathrm{d}z}{\\mathrm{d}x}$ .",
        "correctAnswer": "在 $F_y+xf'F_z\\ne0$ 的点，；$\\frac{(f+xf')F_y-xf'F_x}{F_y+xf'F_z}.$；这里 $f=f(x+y)$、$f'=f'(x+y)$，$F_x,F_y,F_z$ 均在 $(x,y(x),z(x))$ 处取值",
        "explanation": "**答案：** 在 $F_y+xf'F_z\\ne0$ 的点，\n\n$$\n\\frac{\\mathrm dz}{\\mathrm dx}\n=\\frac{(f+xf')F_y-xf'F_x}{F_y+xf'F_z}.\n$$\n\n这里 $f=f(x+y)$、$f'=f'(x+y)$，$F_x,F_y,F_z$ 均在 $(x,y(x),z(x))$ 处取值。\n\n**解题思路：** $y,z$ 均随 $x$ 变化。分别对两条关系用乘积求导法则及多元复合函数链式法则，得到关于 $y',z'$ 的线性方程，再消去 $y'$。\n\n**详细解答：** 对 $z=xf(x+y)$ 求导，注意 $(x+y)'=1+y'$，得\n\n$$\nz'=f+xf'(1+y')=f+xf'+xf'y'.\n$$\n\n对 $F(x,y(x),z(x))=0$ 求导，得\n\n$$\nF_x+F_yy'+F_zz'=0.\n$$\n\n第一式乘以 $F_y$ 后，将第二式的 $F_yy'=-F_x-F_zz'$ 代入：\n\n$$\nF_yz'=(f+xf')F_y+xf'F_yy'\n=(f+xf')F_y-xf'F_x-xf'F_zz'.\n$$\n\n移项得\n\n$$\n(F_y+xf'F_z)z'=(f+xf')F_y-xf'F_x.\n$$\n\n当 $F_y+xf'F_z\\ne0$ 时，两边相除即得答案。这个非零条件也就是两条隐函数关系关于未知量 $y,z$ 的雅可比行列式非零条件。分母为 $0$ 时，不能直接使用该分式，需要分析具体的函数关系。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "隐函数存在定理与多元隐函数偏导",
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-1999-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "格林公式",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第12题】\n**原卷 四、(本题满分5分)**\n\n求 $I = \\int_{L}[\\mathrm{e}^{x}\\sin y - b(x + y)]\\mathrm{d}x + (\\mathrm{e}^{x}\\cos y - ax)\\mathrm{d}y,$ 其中 $a,b$ 为正的常数， $L$ 为从点 $A(2a,0)$ 沿曲线 $y = \\sqrt{2ax - x^2}$ 到点 $O(0,0)$ 的弧.",
        "correctAnswer": "$I=2a^2b+\\frac\\pi2(b-a)a^2\n=\\left(2+\\frac\\pi2\\right)a^2b-\\frac\\pi2a^3.$",
        "explanation": "**答案：**\n\n$$\nI=2a^2b+\\frac\\pi2(b-a)a^2\n=\\left(2+\\frac\\pi2\\right)a^2b-\\frac\\pi2a^3.\n$$\n\n**解题思路：** 两个偏导数中的指数三角函数项会相消，适合用格林公式。补上从 $O$ 到 $A$ 的线段组成闭曲线，再从闭合积分中减掉该线段的积分。\n\n**详细解答：** 记\n\n$$\nP=\\mathrm e^x\\sin y-b(x+y),\\qquad Q=\\mathrm e^x\\cos y-ax.\n$$\n\n原弧满足 $(x-a)^2+y^2=a^2$、$y\\ge0$，即圆心 $(a,0)$、半径 $a$ 的上半圆，从右端 $A(2a,0)$ 走向左端 $O(0,0)$。补上线段 $\\overline{OA}$，方向由 $O$ 到 $A$，便组成上半圆区域 $D$ 的逆时针边界。\n\n因为 $P,Q$ 在该区域上具有连续偏导数，格林公式给出\n\n$$\n\\oint_{L+\\overline{OA}}P\\,\\mathrm dx+Q\\,\\mathrm dy\n=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm dx\\,\\mathrm dy.\n$$\n\n这里\n\n$$\n\\frac{\\partial Q}{\\partial x}=\\mathrm e^x\\cos y-a,\n\\qquad\\frac{\\partial P}{\\partial y}=\\mathrm e^x\\cos y-b,\n$$\n\n差值为常数 $b-a$。区域面积为 $\\frac12\\pi a^2$，所以闭合积分为 $\\frac\\pi2(b-a)a^2$。\n\n在线段 $\\overline{OA}$ 上，$y=0$、$\\mathrm dy=0$，且 $x$ 从 $0$ 到 $2a$，故\n\n$$\n\\int_{\\overline{OA}}P\\,\\mathrm dx+Q\\,\\mathrm dy\n=\\int_0^{2a}(-bx)\\,\\mathrm dx\n=-b\\left[\\frac{x^2}{2}\\right]_0^{2a}=-2a^2b.\n$$\n\n由“闭合积分等于原弧积分加补线段积分”，得到\n\n$$\nI=\\frac\\pi2(b-a)a^2-(-2a^2b),\n$$\n\n即所求结果。闭合方向与补线段的积分方向必须保持一致。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "格林公式",
          "第二类曲线积分：概念、性质、计算"
        ]
      },
      {
        "id": "m1-1999-13",
        "paperQuestionNumber": 13,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分方程简单应用",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第13题】\n**原卷 五、(本题满分6分)**\n\n设函数 $y(x)(x \\geqslant 0)$ 二阶可导且 $y'(x) > 0, y(0) = 1$ . 过曲线 $y = y(x)$ 上任意一点 $P(x,y)$ 作该曲线的切线及 $x$ 轴的垂线, 上述两直线与 $x$ 轴所围成的三角形的面积记为 $S_{1}$ , 区间 $[0,x]$ 上以 $y = y(x)$ 为曲边的曲边梯形面积记为 $S_{2}$ , 并设 $2S_{1} - S_{2}$ 恒为 1 , 求此曲线 $y = y(x)$ 的方程.",
        "correctAnswer": "$y(x)=\\mathrm e^x$，$x\\ge0$",
        "explanation": "**答案：** $y(x)=\\mathrm e^x$，$x\\ge0$。\n\n**解题思路：** 用切线与 $x$ 轴的交点确定三角形面积，把曲边梯形面积写成积分。对面积关系求导得到微分方程；再用原关系在 $x=0$ 处确定初始斜率。\n\n**详细解答：** 由 $y'(x)>0$ 和 $y(0)=1$，知 $y(x)\\ge1>0$。过 $P(x,y)$ 的切线为\n\n$$\nY-y=y'(X-x).\n$$\n\n![切线与曲边梯形示意图](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/1999/1aa3b742c339223ec61e681acd2c86cf7224fbdb69f33ac6c06f5c657f19505c.jpg)\n\n令 $Y=0$，得切线与 $x$ 轴的交点 $Q(x-y/y',0)$。垂足为 $T(x,0)$，三角形的底边长为 $QT=y/y'$，高为 $PT=y$，因此\n\n$$\nS_1=\\frac12\\cdot\\frac y{y'}\\cdot y=\\frac{y^2}{2y'},\n\\qquad S_2=\\int_0^xy(t)\\,\\mathrm dt.\n$$\n\n题设关系化为\n\n$$\n\\frac{y^2}{y'}-\\int_0^xy(t)\\,\\mathrm dt=1.\\tag{1}\n$$\n\n先令 $x=0$，代入 $y(0)=1$ 得 $1/y'(0)=1$，故 $y'(0)=1$。\n\n对式（1）求导，商的求导法则及微积分基本定理给出\n\n$$\n\\frac{2y(y')^2-y^2y''}{(y')^2}-y=0.\n$$\n\n乘以 $(y')^2$ 并整理，得 $y(y')^2-y^2y''=0$；因 $y>0$，可约去 $y$，得到 $yy''=(y')^2$。于是\n\n$$\n\\left(\\frac{y'}y\\right)'=\\frac{yy''-(y')^2}{y^2}=0.\n$$\n\n因此 $y'/y$ 是常数，代入 $y'(0)=y(0)=1$，知该常数为 $1$，即 $y'=y$。因为 $y>0$，积分得 $\\ln y=x+C$；由 $y(0)=1$ 得 $C=0$，所以 $y=\\mathrm e^x$。\n\n检验原关系：此时 $S_1=\\frac12\\mathrm e^x$、$S_2=\\mathrm e^x-1$，确有 $2S_1-S_2=1$，且初值及 $y'>0$ 均满足。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分方程简单应用",
          "定积分几何应用：面积、弧长、体积、侧面积",
          "可降阶微分方程：\\(y^{(n)}=f(x)\\)、\\(y''=f(x,y')\\)、\\(y''=f(y,y')\\)"
        ]
      },
      {
        "id": "m1-1999-14",
        "paperQuestionNumber": 14,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "函数最值及其应用",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第14题】\n**原卷 六、(本题满分6分)**\n\n试证：当 $x > 0$ 时， $(x^{2} - 1)\\ln x\\geqslant (x - 1)^{2}$",
        "correctAnswer": "对所有 $x>0$，$(x^2-1)\\ln x\\ge(x-1)^2$；等号仅在 $x=1$ 时成立",
        "explanation": "**答案：** 对所有 $x>0$，$(x^2-1)\\ln x\\ge(x-1)^2$，等号仅在 $x=1$ 时成立。\n\n**解题思路：** 将两边作差，证明差函数的最小值为 $0$。一阶导数不容易直接判号，可继续考察二阶导数，并用三阶导数确定二阶导数的最小值。\n\n**详细解答：** 定义 $F(x)=(x^2-1)\\ln x-(x-1)^2$，$x>0$。有 $F(1)=0$。逐次求导得\n\n$$\nF'(x)=2x\\ln x+\\frac{x^2-1}{x}-2(x-1)\n=2x\\ln x-x+2-\\frac1x,\n$$\n\n$$\nF''(x)=2\\ln x+1+\\frac1{x^2},\\qquad\nF'''(x)=\\frac2x-\\frac2{x^3}=\\frac{2(x^2-1)}{x^3}.\n$$\n\n因为 $x>0$，分母 $x^3$ 为正，故 $F'''<0$ 在 $(0,1)$ 上成立，$F'''>0$ 在 $(1,+\\infty)$ 上成立。于是 $F''$ 先减少后增加，最小值为\n\n$$\nF''(1)=2>0.\n$$\n\n由 $F''>0$ 知 $F'$ 严格增加。又 $F'(1)=0$，故\n\n$$\nF'(x)<0\\quad(0<x<1),\\qquad F'(x)>0\\quad(x>1).\n$$\n\n因此 $F$ 在 $1$ 左侧严格减少，右侧严格增加，其全局最小值为 $F(1)=0$。所以 $F(x)\\ge0$，所需不等式成立；严格单调性说明只有 $x=1$ 取等号。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "函数最值及其应用",
          "导数与函数单调性、极值"
        ]
      },
      {
        "id": "m1-1999-15",
        "paperQuestionNumber": 15,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "定积分物理应用：功、引力、压力",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第15题】\n**原卷 七、(本题满分6分)**\n\n为清除井底的污泥, 用缆绳将抓斗放入井底, 抓起污泥后提出井口. 已知井深 $30 \\mathrm{~m}$ , 抓斗自重 $400 \\mathrm{~N}$ , 缆绳每米重 $50 \\mathrm{~N}$ , 抓斗抓起的污泥重 $2000 \\mathrm{~N}$ , 提升速度为 $3 \\mathrm{~m} / \\mathrm{s}$ , 在提升过程中, 污泥以 $20 \\mathrm{~N} / \\mathrm{s}$ 的速率从抓斗缝隙中漏掉. 现将抓起污泥的抓斗提升至井口, 问克服重力需作多少焦耳的功?\n\n（说明：① $1\\mathrm{N} \\times 1\\mathrm{m} = 1\\mathrm{J}; \\mathrm{m}, \\mathrm{N}, \\mathrm{s}, \\mathrm{J}$ 分别表示米，牛顿，秒，焦耳。② 抓斗的高度及位于井口上方的缆绳长度忽略不计。）\n\n![抓斗提升示意图](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/1999/555bba7a0052324fef18a51fa14df2f7f279be57eef2b451e5c2aa44d6a36dff.jpg)",
        "correctAnswer": "克服重力所作的功为 $91500\\ \\mathrm J$",
        "explanation": "**答案：** 克服重力所作的功为 $91500\\ \\mathrm J$。\n\n**解题思路：** 功等于重力沿提升距离的积分。抓斗重力不变，但悬挂缆绳的长度随提升减少，污泥重力也因泄漏减少，应分别计算三部分的功。\n\n**详细解答：** 设 $x$ 为抓斗从井底向上提升的距离，$0\\le x\\le30$。速度为 $3\\ \\mathrm{m/s}$，所以时间 $t=x/3$，总提升时间为 $30/3=10$ 秒。\n\n抓斗重力恒为 $400\\ \\mathrm N$，功为\n\n$$\nW_1=\\int_0^{30}400\\,\\mathrm dx=12000\\ \\mathrm J.\n$$\n\n提升 $x$ 米后，井内悬挂的缆绳长为 $30-x$ 米，重力为 $50(30-x)\\ \\mathrm N$。提升微小距离 $\\mathrm dx$ 时，微元功为 $50(30-x)\\mathrm dx$，因此\n\n$$\nW_2=\\int_0^{30}50(30-x)\\,\\mathrm dx\n=50\\left[30x-\\frac{x^2}{2}\\right]_0^{30}=22500\\ \\mathrm J.\n$$\n\n时刻 $t$ 抓斗内污泥的重力为 $2000-20t$ 牛顿。因 $\\mathrm dx=3\\mathrm dt$，其功为\n\n$$\nW_3=\\int_0^{10}(2000-20t)\\cdot3\\,\\mathrm dt\n=3\\left[2000t-10t^2\\right]_0^{10}=57000\\ \\mathrm J.\n$$\n\n结束时还剩 $2000-20\\cdot10=1800\\ \\mathrm N$ 的污泥，该重力表达式在整个提升区间内有效。总功为\n\n$$\nW=W_1+W_2+W_3=12000+22500+57000=91500\\ \\mathrm J.\n$$\n\n**易错点：** $20\\ \\mathrm{N/s}$ 是每秒漏掉的重力，换成距离变量时应使用 $t=x/3$；缆绳也不能始终按 $30$ 米计算。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "定积分物理应用：功、引力、压力"
        ],
        "hasFigure": true
      },
      {
        "id": "m1-1999-16",
        "paperQuestionNumber": 16,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "第一类曲面积分：概念、性质、计算",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第16题】\n**原卷 八、(本题满分7分)**\n\n设 $S$ 为椭球面 $\\frac{x^2}{2} +\\frac{y^2}{2} +z^2 = 1$ 的上半部分，点 $P(x,y,z)\\in S,\\pi$ 为 $S$ 在点 $P$ 处的切平面， $\\rho (x,y,z)$ 为点 $O(0,0,0)$ 到平面 $\\pi$ 的距离，求 $\\iint \\limits_{S}\\frac{z}{\\rho(x,y,z)}\\mathrm{d}S.$",
        "correctAnswer": "$\\frac{3\\pi}{2}$",
        "explanation": "**答案：** $\\displaystyle\\iint_S\\frac z{\\rho(x,y,z)}\\,\\mathrm dS=\\frac{3\\pi}{2}$。\n\n**解题思路：** 先写切平面并用点到平面的距离公式求 $\\rho$。将上半椭球表示为 $z=z(x,y)$，投影到圆盘后，距离因子和面积元中的根式可化简，再用极坐标积分。\n\n**详细解答：** 令 $G(x,y,z)=\\frac{x^2}{2}+\\frac{y^2}{2}+z^2-1$。在椭球上，非零梯度 $\\nabla G=(x,y,2z)$ 是法向量。用 $(X,Y,Z)$ 表示切平面的一般点，平面方程为\n\n$$\nx(X-x)+y(Y-y)+2z(Z-z)=0.\n$$\n\n因为 $x^2+y^2+2z^2=2$，可写成\n\n$$\n\\frac x2X+\\frac y2Y+zZ-1=0.\n$$\n\n点到平面距离公式给出\n\n$$\n\\rho(x,y,z)=\\frac{|{-1}|}{\\sqrt{x^2/4+y^2/4+z^2}}\n=\\frac1{\\sqrt{x^2/4+y^2/4+z^2}}.\n$$\n\n上半椭球为\n\n$$\nz=\\sqrt{1-\\frac{x^2+y^2}{2}},\\qquad\nD=\\{(x,y):x^2+y^2\\le2\\}.\n$$\n\n在圆盘内部 $z>0$，偏导数为 $z_x=-x/(2z)$、$z_y=-y/(2z)$。曲面面积元为\n\n$$\n\\begin{aligned}\n\\mathrm dS\n&=\\sqrt{1+z_x^2+z_y^2}\\,\\mathrm dx\\,\\mathrm dy\\\\\n&=\\frac{\\sqrt{4z^2+x^2+y^2}}{2z}\\,\\mathrm dx\\,\\mathrm dy\n=\\frac{\\sqrt{4-x^2-y^2}}{2z}\\,\\mathrm dx\\,\\mathrm dy.\n\\end{aligned}\n$$\n\n另一方面，利用 $z^2=1-\\frac{x^2+y^2}{2}$，\n\n$$\n\\frac1\\rho=\\sqrt{\\frac{x^2+y^2}{4}+z^2}\n=\\frac{\\sqrt{4-x^2-y^2}}2.\n$$\n\n相乘后得到\n\n$$\n\\frac z\\rho\\,\\mathrm dS\n=\\frac{4-x^2-y^2}{4}\\,\\mathrm dx\\,\\mathrm dy.\n$$\n\n圆盘边界对应 $z=0$，含 $1/z$ 的表达式不在边界直接使用；可先在内部积分再取极限。化简后的函数在闭圆盘上连续，边界曲线不影响曲面面积积分。\n\n令 $x=r\\cos\\theta$、$y=r\\sin\\theta$，则 $\\mathrm dx\\,\\mathrm dy=r\\mathrm dr\\mathrm d\\theta$，且 $0\\le r\\le\\sqrt2$、$0\\le\\theta\\le2\\pi$。于是\n\n$$\n\\begin{aligned}\n\\iint_S\\frac z\\rho\\,\\mathrm dS\n&=\\frac14\\int_0^{2\\pi}\\int_0^{\\sqrt2}(4-r^2)r\\,\\mathrm dr\\,\\mathrm d\\theta\\\\\n&=\\frac\\pi2\\left[2r^2-\\frac{r^4}{4}\\right]_0^{\\sqrt2}\n=\\frac\\pi2(4-1)=\\frac{3\\pi}{2}.\n\\end{aligned}\n$$",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "第一类曲面积分：概念、性质、计算",
          "曲面切平面与法线",
          "点到直线、点到平面的距离"
        ]
      },
      {
        "id": "m1-1999-17",
        "paperQuestionNumber": 17,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "常数项级数收敛、发散与和",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第17题】\n**原卷 九、(本题满分7分)**\n\n设 $a_{n} = \\int_{0}^{\\frac{\\pi}{4}}\\tan^{n}x\\mathrm{d}x$\n\n(1) 求 $\\sum_{n=1}^{\\infty} \\frac{1}{n} (a_n + a_{n+2})$ 的值；  \n\n(2) 试证: 对任意的常数 $\\lambda > 0$ , 级数 $\\sum_{n=1}^{\\infty} \\frac{a_n}{n^\\lambda}$ 收敛.",
        "correctAnswer": "$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{a_n+a_{n+2}}n=1$；对任意 $\\lambda>0$；$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{a_n}{n^\\lambda}$ 收敛",
        "explanation": "#### （1）\n\n**答案：** $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{a_n+a_{n+2}}n=1$。\n\n**解题思路：** 组合 $a_n+a_{n+2}$ 的被积函数含 $1+\\tan^2x=\\sec^2x$，正好是 $\\tan x$ 的导数。先算这个组合，再将所得级数拆成相邻两项之差。\n\n**详细解答：** 由积分的线性性质，\n\n$$\na_n+a_{n+2}=\\int_0^{\\pi/4}\\tan^nx(1+\\tan^2x)\\,\\mathrm dx\n=\\int_0^{\\pi/4}\\tan^nx\\sec^2x\\,\\mathrm dx.\n$$\n\n令 $t=\\tan x$，则 $\\mathrm dt=\\sec^2x\\mathrm dx$，两端变为 $0,1$，故\n\n$$\na_n+a_{n+2}=\\int_0^1t^n\\,\\mathrm dt\n=\\left[\\frac{t^{n+1}}{n+1}\\right]_0^1=\\frac1{n+1}.\n$$\n\n所求级数为 $\\sum_{n=1}^{\\infty}\\frac1{n(n+1)}$。利用\n\n$$\n\\frac1{n(n+1)}=\\frac1n-\\frac1{n+1},\n$$\n\n其前 $N$ 项和为\n\n$$\nS_N=\\left(1-\\frac12\\right)+\\left(\\frac12-\\frac13\\right)+\\cdots+\n\\left(\\frac1N-\\frac1{N+1}\\right)=1-\\frac1{N+1}.\n$$\n\n令 $N\\to\\infty$，得到级数和为 $1$。这里先逐项算积分再求和，无须交换无穷求和与积分次序。\n\n#### （2）\n\n**答案：** 对任意 $\\lambda>0$，$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{a_n}{n^\\lambda}$ 收敛。\n\n**解题思路：** $a_n\\ge0$，可用正项级数比较判别法。令 $t=\\tan x$ 将 $a_n$ 估计为 $\\frac1{n+1}$，再与指数大于 $1$ 的 $p$ 级数比较。\n\n**详细解答：** 换元时 $\\mathrm dx=\\frac{\\mathrm dt}{1+t^2}$，积分范围为 $[0,1]$，所以\n\n$$\na_n=\\int_0^1\\frac{t^n}{1+t^2}\\,\\mathrm dt.\n$$\n\n在 $0\\le t\\le1$ 上，$0\\le\\frac{t^n}{1+t^2}\\le t^n$，因而\n\n$$\n0\\le a_n\\le\\int_0^1t^n\\,\\mathrm dt=\\frac1{n+1}\\le\\frac1n.\n$$\n\n对任何固定的 $\\lambda>0$，除以正数 $n^\\lambda$ 后得\n\n$$\n0\\le\\frac{a_n}{n^\\lambda}\\le\\frac1{n^{\\lambda+1}}.\n$$\n\n因为 $\\lambda+1>1$，$p$ 级数 $\\sum_{n=1}^{\\infty}\\frac1{n^{\\lambda+1}}$ 收敛。由比较判别法，所证级数收敛。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "常数项级数收敛、发散与和",
          "正项级数判别法：比较、比值、根值、积分",
          "换元积分法（不定积分、定积分）"
        ]
      },
      {
        "id": "m1-1999-18",
        "paperQuestionNumber": 18,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "特征值与特征向量概念和性质",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第18题】\n**原卷 十、(本题满分8分)**\n\n设矩阵 $A = \\left( \\begin{array}{ccc}a & -1 & c\\\\ 5 & b & 3\\\\ 1 - c & 0 & -a \\end{array} \\right)$ 其行列式 $|\\mathbf{A}| = -1$ ，又 $\\boldsymbol{A}$ 的伴随矩阵 $A^{*}$ 有一个特征值 $\\lambda_0$ ，属于 $\\lambda_0$ 的一个特征向量为 $\\alpha = (-1, - 1,1)^{\\mathrm{T}}$ ，求 $a,b,c$ 和 $\\lambda_0$ 的值.",
        "correctAnswer": "$a=2$，$b=-3$，$c=2$，$\\lambda_0=1$",
        "explanation": "**答案：** $a=2$，$b=-3$，$c=2$，$\\lambda_0=1$。\n\n**解题思路：** 先用 $\\mathbf A\\mathbf A^*=|\\mathbf A|I$ 将伴随矩阵的特征方程转换为 $\\mathbf A$ 的特征方程，再用三个分量求参数关系，最后代入行列式条件。\n\n**详细解答：** 题设 $\\mathbf A^*\\alpha=\\lambda_0\\alpha$，$\\alpha=(-1,-1,1)^{\\mathrm T}\\ne0$。左乘 $\\mathbf A$，由 $|\\mathbf A|=-1$，得\n\n$$\n\\lambda_0\\mathbf A\\alpha=\\mathbf A\\mathbf A^*\\alpha=-\\alpha.\n$$\n\n因为 $\\alpha\\ne0$，必有 $\\lambda_0\\ne0$。令 $\\mu=-1/\\lambda_0$，则 $\\mathbf A\\alpha=\\mu\\alpha$。按分量计算，\n\n$$\n\\mathbf A\\alpha=\n\\begin{pmatrix}-a+1+c\\\\-5-b+3\\\\-(1-c)-a\\end{pmatrix}\n=\\begin{pmatrix}-a+1+c\\\\-b-2\\\\c-1-a\\end{pmatrix}.\n$$\n\n因此\n\n$$\n\\begin{cases}\n-a+1+c=-\\mu,\\\\\n-b-2=-\\mu,\\\\\nc-1-a=\\mu.\n\\end{cases}\n$$\n\n第一式与第三式相加，得 $2(c-a)=0$，即 $c=a$。代入第一式得 $1=-\\mu$，所以 $\\mu=-1$；第二式给出 $-b-2=1$，故 $b=-3$。\n\n此时\n\n$$\n\\mathbf A=\\begin{pmatrix}a&-1&a\\\\5&-3&3\\\\1-a&0&-a\\end{pmatrix}.\n$$\n\n沿第一行展开行列式，得\n\n$$\n\\begin{aligned}\n|\\mathbf A|\n&=a\\cdot3a+\\bigl[-5a-3(1-a)\\bigr]+a\\cdot3(1-a)\\\\\n&=3a^2-2a-3+3a-3a^2=a-3.\n\\end{aligned}\n$$\n\n由 $a-3=-1$ 得 $a=2$，故 $c=2$。最后，$\\mu=-1/\\lambda_0=-1$ 给出 $\\lambda_0=1$。\n\n**易错点：** 不能未经转换就把伴随矩阵的特征向量直接当作 $\\mathbf A$ 的特征向量；转换中用到了行列式非零及 $\\lambda_0\\ne0$。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "特征值与特征向量概念和性质",
          "伴随矩阵与用伴随矩阵求逆",
          "行列式计算：性质化简、按行按列展开"
        ]
      },
      {
        "id": "m1-1999-19",
        "paperQuestionNumber": 19,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "正定二次型与正定矩阵",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第19题】\n**原卷 十一、(本题满分6分)**\n\n设 $\\mathbf{A}$ 为 $m$ 阶实对称矩阵且正定， $\\mathbf{B}$ 为 $m \\times n$ 实矩阵， $\\mathbf{B}^{\\mathrm{T}}$ 为 $\\mathbf{B}$ 的转置矩阵，试证： $\\mathbf{B}^{\\mathrm{T}}\\mathbf{A}\\mathbf{B}$ 为正定矩阵的充分必要条件是 $\\mathbf{B}$ 的秩 $r(\\mathbf{B}) = n$ 。",
        "correctAnswer": "证明见步骤",
        "explanation": "**答案：** $\\mathbf B^{\\mathrm T}\\mathbf A\\mathbf B$ 正定，当且仅当 $r(\\mathbf B)=n$，即 $\\mathbf B$ 的列向量线性无关。\n\n**解题思路：** 二次型可改写为 $(\\mathbf B\\boldsymbol x)^{\\mathrm T}\\mathbf A(\\mathbf B\\boldsymbol x)$。由于 $\\mathbf A$ 已正定，关键是非零 $\\boldsymbol x$ 是否会被 $\\mathbf B$ 变成零向量，这与满列秩等价。\n\n**详细解答：** 记 $M=\\mathbf B^{\\mathrm T}\\mathbf A\\mathbf B$。由维数可知 $M$ 为 $n$ 阶实矩阵，且\n\n$$\nM^{\\mathrm T}=\\mathbf B^{\\mathrm T}\\mathbf A^{\\mathrm T}\\mathbf B\n=\\mathbf B^{\\mathrm T}\\mathbf A\\mathbf B=M,\n$$\n\n所以 $M$ 对称。任取 $\\boldsymbol x\\in\\mathbb R^n$，有\n\n$$\n\\boldsymbol x^{\\mathrm T}M\\boldsymbol x\n=(\\mathbf B\\boldsymbol x)^{\\mathrm T}\\mathbf A(\\mathbf B\\boldsymbol x).\n$$\n\n先证充分性。若 $r(\\mathbf B)=n$，齐次方程 $\\mathbf B\\boldsymbol x=0$ 只有零解，所以 $\\boldsymbol x\\ne0$ 时，$\\mathbf B\\boldsymbol x\\ne0$。这个向量是 $m$ 维向量，而 $\\mathbf A$ 为 $m$ 阶正定矩阵，故\n\n$$\n\\boldsymbol x^{\\mathrm T}M\\boldsymbol x\n=(\\mathbf B\\boldsymbol x)^{\\mathrm T}\\mathbf A(\\mathbf B\\boldsymbol x)>0.\n$$\n\n这正是 $M$ 正定的定义。\n\n再证必要性。若 $M$ 正定而 $r(\\mathbf B)<n$，则齐次方程的解空间维数 $n-r(\\mathbf B)>0$，存在非零 $\\boldsymbol x_0$ 满足 $\\mathbf B\\boldsymbol x_0=0$。于是\n\n$$\n\\boldsymbol x_0^{\\mathrm T}M\\boldsymbol x_0\n=(\\mathbf B\\boldsymbol x_0)^{\\mathrm T}\\mathbf A(\\mathbf B\\boldsymbol x_0)=0,\n$$\n\n与正定要求严格大于 $0$ 矛盾。所以必须 $r(\\mathbf B)=n$，必要性成立。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "正定二次型与正定矩阵",
          "矩阵的秩与用初等变换求秩"
        ]
      },
      {
        "id": "m1-1999-20",
        "paperQuestionNumber": 20,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维离散型随机变量：联合、边缘、条件分布",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第20题】\n**原卷 十二、(本题满分8分)**\n\n设随机变量 $X,Y$ 相互独立，下表给出了联合分布律及边缘分布律的部分数值，请填写空白处。\n\n| $X\\backslash Y$ | $y_1$ | $y_2$ | $y_3$ | $P(X=x_i)$ |\n| --- | --- | --- | --- | --- |\n| $x_1$ |  | $1/8$ |  |  |\n| $x_2$ | $1/8$ |  |  |  |\n| $P(Y=y_j)$ | $1/6$ |  |  | $1$ |",
        "correctAnswer": "完整分布表为；见解析",
        "explanation": "**答案：** 完整分布表为\n\n| $X\\backslash Y$ | $y_1$ | $y_2$ | $y_3$ | $P(X=x_i)$ |\n| --- | --- | --- | --- | --- |\n| $x_1$ | $1/24$ | $1/8$ | $1/12$ | $1/4$ |\n| $x_2$ | $1/8$ | $3/8$ | $1/4$ | $3/4$ |\n| $P(Y=y_j)$ | $1/6$ | $1/2$ | $1/3$ | $1$ |\n\n**解题思路：** 独立性使每个联合概率等于对应行、列边缘概率的乘积。由第一列的已知量先确定 $X$ 的边缘分布，再由 $p_{12}$ 确定 $Y$ 的边缘分布。\n\n**详细解答：** 记 $p_i=P(X=x_i)$、$q_j=P(Y=y_j)$、$p_{ij}=P(X=x_i,Y=y_j)$。由独立性，$p_{ij}=p_iq_j$。\n\n已知 $q_1=\\frac16$、$p_{21}=\\frac18$，所以\n\n$$\np_2=\\frac{p_{21}}{q_1}=\\frac{1/8}{1/6}=\\frac34,\n\\qquad p_1=1-p_2=\\frac14.\n$$\n\n又 $p_{12}=\\frac18$，故\n\n$$\nq_2=\\frac{p_{12}}{p_1}=\\frac{1/8}{1/4}=\\frac12,\n\\qquad q_3=1-q_1-q_2=1-\\frac16-\\frac12=\\frac13.\n$$\n\n剩余四格分别为\n\n$$\np_{11}=\\frac14\\cdot\\frac16=\\frac1{24},\\qquad\np_{13}=\\frac14\\cdot\\frac13=\\frac1{12},\n$$\n\n$$\np_{22}=\\frac34\\cdot\\frac12=\\frac38,\\qquad\np_{23}=\\frac34\\cdot\\frac13=\\frac14.\n$$\n\n填入即可得到答案表。第一行相加为 $\\frac1{24}+\\frac18+\\frac1{12}=\\frac14$，第二行为 $\\frac18+\\frac38+\\frac14=\\frac34$；三列相加分别为 $\\frac16,\\frac12,\\frac13$。所有概率非负，总和为 $1$。",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二维离散型随机变量：联合、边缘、条件分布",
          "随机变量独立性：概念与条件"
        ]
      },
      {
        "id": "m1-1999-21",
        "paperQuestionNumber": 21,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "矩估计法：一阶矩、二阶矩",
        "type": "analysis",
        "question": "【1999 考研数学一真题 · 第21题】\n**原卷 十三、(本题满分6分)**\n\n设总体 $X$ 的概率密度为\n\n$$\nf (x) = \\left\\{ \\begin{array}{l l} \\frac {6 x}{\\theta^ {3}} (\\theta - x), & 0 <   x <   \\theta , \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n$X_{1}, X_{2}, \\dots, X_{n}$ 是取自总体 $X$ 的简单随机样本\n\n(1) 求 $\\theta$ 的矩估计量 $\\hat{\\theta}$ ;  \n\n(2) 求 $\\hat{\\theta}$ 的方差 $D(\\hat{\\theta})$ .",
        "correctAnswer": "$\\frac{\\theta^2}{5n}$",
        "explanation": "#### （1）\n\n**答案：** $\\hat\\theta=2\\overline X=\\displaystyle\\frac2n\\sum_{i=1}^nX_i$，参数范围为 $\\theta>0$。\n\n**解题思路：** 一个未知参数可用一阶矩建立估计方程。先从密度算总体均值，再用样本均值代替总体均值，解出参数。\n\n**详细解答：** 密度非零的区间为 $(0,\\theta)$，所以 $\\theta>0$。按期望定义，\n\n$$\n\\begin{aligned}\nE(X)\n&=\\int_0^\\theta x\\frac{6x}{\\theta^3}(\\theta-x)\\,\\mathrm dx\\\\\n&=\\frac6{\\theta^3}\\int_0^\\theta(\\theta x^2-x^3)\\,\\mathrm dx\\\\\n&=\\frac6{\\theta^3}\\left[\\frac{\\theta x^3}{3}-\\frac{x^4}{4}\\right]_0^\\theta\\\\\n&=\\frac6{\\theta^3}\\left(\\frac{\\theta^4}{3}-\\frac{\\theta^4}{4}\\right)=\\frac\\theta2.\n\\end{aligned}\n$$\n\n定义样本均值 $\\overline X=\\frac1n\\sum_{i=1}^nX_i$。矩估计法令样本一阶矩等于含估计参数的总体一阶矩，即\n\n$$\n\\overline X=\\frac{\\hat\\theta}{2}.\n$$\n\n解得 $\\hat\\theta=2\\overline X$。样本取值为正，因此该估计量也为正。\n\n#### （2）\n\n**答案：** $\\displaystyle D(\\hat\\theta)=\\frac{\\theta^2}{5n}$。\n\n**解题思路：** 用 $D(X)=E(X^2)-[E(X)]^2$ 求总体方差。简单随机样本独立同分布，所以样本均值方差为总体方差除以 $n$，最后用常数倍的方差公式。\n\n**详细解答：** 二阶矩为\n\n$$\n\\begin{aligned}\nE(X^2)\n&=\\int_0^\\theta x^2\\frac{6x}{\\theta^3}(\\theta-x)\\,\\mathrm dx\\\\\n&=\\frac6{\\theta^3}\\int_0^\\theta(\\theta x^3-x^4)\\,\\mathrm dx\\\\\n&=\\frac6{\\theta^3}\\left[\\frac{\\theta x^4}{4}-\\frac{x^5}{5}\\right]_0^\\theta\\\\\n&=\\frac6{\\theta^3}\\left(\\frac{\\theta^5}{4}-\\frac{\\theta^5}{5}\\right)=\\frac{3\\theta^2}{10}.\n\\end{aligned}\n$$\n\n由上一问 $E(X)=\\theta/2$，得\n\n$$\nD(X)=\\frac{3\\theta^2}{10}-\\frac{\\theta^2}{4}\n=\\frac{6\\theta^2-5\\theta^2}{20}=\\frac{\\theta^2}{20}.\n$$\n\n因为 $X_1,\\ldots,X_n$ 独立同分布，任意两个不同样本分量的协方差为 $0$，每个分量的方差为 $D(X)$。因此\n\n$$\nD(\\overline X)\n=D\\left(\\frac1n\\sum_{i=1}^nX_i\\right)\n=\\frac1{n^2}\\sum_{i=1}^nD(X_i)\n=\\frac{D(X)}n=\\frac{\\theta^2}{20n}.\n$$\n\n最后使用 $D(cZ)=c^2D(Z)$，由 $\\hat\\theta=2\\overline X$ 得\n\n$$\nD(\\hat\\theta)=4D(\\overline X)=\\frac{\\theta^2}{5n}.\n$$",
        "difficulty": "中等",
        "tags": [
          "1999真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩估计法：一阶矩、二阶矩",
          "方差、标准差及基本性质"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-2000",
    "year": 2000,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "2000 早年真题",
    "title": "2000 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 21 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "2000 年全国考研数学一完整原卷真题，包含填空 5 题、选择 5 题与解答 11 题（满分 100 分 · 21 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：2000 年真题及答案解析 https://shuatigo.com/exams/math1/years/2000/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-2000-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "换元积分法（不定积分、定积分）",
        "type": "blank",
        "question": "【2000 考研数学一真题 · 第1题】\n$\\int_0^1\\sqrt{2x - x^2}\\mathrm{d}x = \\underline{\\quad}$",
        "correctAnswer": "$\\displaystyle \\frac{\\pi}{4}$",
        "explanation": "**答案：** $\\displaystyle \\frac{\\pi}{4}$。\n\n**解题思路：** 根号内配方为 $2x-x^2=1-(x-1)^2$，因此被积函数对应单位圆的上半圆。可用面积解释，也可先平移变量，再用三角代换计算。\n\n**详细解答：** 令 $u=x-1$，则 $\\mathrm du=\\mathrm dx$；当 $x=0,1$ 时，$u=-1,0$。于是\n\n$$\nI=\\int_{-1}^{0}\\sqrt{1-u^2}\\,\\mathrm du.\n$$\n\n函数 $\\sqrt{1-u^2}$ 为偶函数，所以\n\n$$\nI=\\int_0^1\\sqrt{1-u^2}\\,\\mathrm du.\n$$\n\n再令 $u=\\sin t$。由于 $0\\le u\\le1$，可取 $0\\le t\\le\\pi/2$，此时 $\\sqrt{1-u^2}=\\cos t$，$\\mathrm du=\\cos t\\,\\mathrm dt$，故\n\n$$\nI=\\int_0^{\\pi/2}\\cos^2t\\,\\mathrm dt\n=\\frac12\\int_0^{\\pi/2}(1+\\cos2t)\\,\\mathrm dt\n=\\left[\\frac t2+\\frac{\\sin2t}{4}\\right]_0^{\\pi/2}\n=\\frac\\pi4.\n$$\n\n从几何上看，曲线满足 $(x-1)^2+y^2=1$ 且 $y\\ge0$，$0\\le x\\le1$ 对应半径为 $1$ 的四分之一圆，其面积也为 $\\pi/4$。\n\n![2000 年解析配图](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2000/ba84f2ee5df98ead64085dfc11b6ccd916acb860543e8761c111c42e34f2bc08.jpg)\n\n一（1）题图",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "换元积分法（不定积分、定积分）",
          "定积分几何应用：面积、弧长、体积、侧面积"
        ]
      },
      {
        "id": "m1-2000-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "曲面切平面与法线",
        "type": "blank",
        "question": "【2000 考研数学一真题 · 第2题】\n曲面 $x^{2} + 2y^{2} + 3z^{2} = 21$ 在点 $(1, -2, 2)$ 处的法线方程为 ______。",
        "correctAnswer": "$\\displaystyle \\frac{x-1}{1}=\\frac{y+2}{-4}=\\frac{z-2}{6}$",
        "explanation": "**答案：** 法线方程为 $\\displaystyle \\frac{x-1}{1}=\\frac{y+2}{-4}=\\frac{z-2}{6}$。\n\n**解题思路：** 对隐式曲面 $F(x,y,z)=0$，若该点的梯度不为零，梯度向量就是曲面的法向量。法线通过指定点，以该法向量为方向向量。\n\n**详细解答：** 取\n\n$$\nF(x,y,z)=x^2+2y^2+3z^2-21.\n$$\n\n点 $(1,-2,2)$ 满足 $1+2\\cdot4+3\\cdot4=21$，确在曲面上。计算梯度：\n\n$$\n\\nabla F=(2x,4y,6z),\\qquad\n\\nabla F(1,-2,2)=(2,-8,12)=2(1,-4,6)\\ne(0,0,0).\n$$\n\n因此可用 $(1,-4,6)$ 作为法线方向向量，参数方程为\n\n$$\nx=1+t,\\qquad y=-2-4t,\\qquad z=2+6t,\\qquad t\\in\\mathbb R.\n$$\n\n消去 $t$，得到所求对称式方程。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "曲面切平面与法线"
        ]
      },
      {
        "id": "m1-2000-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "可降阶微分方程：\\(y^{(n)}=f(x)\\)、\\(y''=f(x,y')\\)、\\(y''=f(y,y')\\)",
        "type": "blank",
        "question": "【2000 考研数学一真题 · 第3题】\n微分方程 $xy'' + 3y' = 0$ 的通解为 ______。",
        "correctAnswer": "$y=\\frac{C_1}{x^2}+C_2$",
        "explanation": "**答案：** 在不含 $x=0$ 的区间上，通解为 $\\displaystyle y=\\frac{C_1}{x^2}+C_2$，其中 $C_1,C_2$ 为任意常数。\n\n**解题思路：** 方程没有出现 $y$ 本身，可以先把 $y'$ 当作未知函数，降为一阶方程。也可观察乘以 $x^2$ 后恰好出现乘积的导数。\n\n**详细解答：** 对 $x\\ne0$，将方程乘以 $x^2$：\n\n$$\nx^3y''+3x^2y'=0.\n$$\n\n由乘积求导公式，左边正是 $(x^3y')'$，因而\n\n$$\n(x^3y')'=0\\quad\\Longrightarrow\\quad x^3y'=C_0\n\\quad\\Longrightarrow\\quad y'=C_0x^{-3}.\n$$\n\n积分得到\n\n$$\ny=C_0\\int x^{-3}\\,\\mathrm dx+C_2\n=-\\frac{C_0}{2x^2}+C_2.\n$$\n\n令 $C_1=-C_0/2$，即得到 $y=C_1/x^2+C_2$。代入检验：$y'=-2C_1/x^3$、$y''=6C_1/x^4$，所以 $xy''+3y'=0$。\n\n**易错点：** 求通解时除以了 $x$，因此应说明 $x\\ne0$。若要求解在包含 $0$ 的区间上连续，则非零的 $C_1/x^2$ 不可保留，只能取常数解。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "可降阶微分方程：\\(y^{(n)}=f(x)\\)、\\(y''=f(x,y')\\)、\\(y''=f(y,y')\\)"
        ]
      },
      {
        "id": "m1-2000-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "非齐次线性方程组有解判定",
        "type": "blank",
        "question": "【2000 考研数学一真题 · 第4题】\n已知方程组 $\\left( \\begin{array}{rrr}1 & 2 & 1\\\\ 2 & 3 & a + 2\\\\ 1 & a & -2 \\end{array} \\right)\\left( \\begin{array}{l}x_{1}\\\\ x_{2}\\\\ x_{3} \\end{array} \\right) = \\left( \\begin{array}{l}1\\\\ 3\\\\ 0 \\end{array} \\right)$ 无解, 则 $a =$ ______。",
        "correctAnswer": "$a=-1$",
        "explanation": "**答案：** $a=-1$。\n\n**解题思路：** 无解意味着消元后出现“$0=$ 非零数”的矛盾行。只令系数行列式为零，最多能找出候选参数，不能直接判断无解。\n\n**详细解答：** 写出增广矩阵：\n\n$$\n\\left(\\begin{array}{ccc|c}\n1&2&1&1\\\\\n2&3&a+2&3\\\\\n1&a&-2&0\n\\end{array}\\right).\n$$\n\n先作 $R_2\\leftarrow R_2-2R_1$、$R_3\\leftarrow R_3-R_1$，得到\n\n$$\n\\left(\\begin{array}{ccc|c}\n1&2&1&1\\\\\n0&-1&a&1\\\\\n0&a-2&-3&-1\n\\end{array}\\right).\n$$\n\n再作 $R_3\\leftarrow R_3+(a-2)R_2$，得到\n\n$$\n\\left(\\begin{array}{ccc|c}\n1&2&1&1\\\\\n0&-1&a&1\\\\\n0&0&a^2-2a-3&a-3\n\\end{array}\\right).\n$$\n\n最后一行代表\n\n$$\n(a-3)(a+1)x_3=a-3.\n$$\n\n若 $a\\ne3,-1$，三个主元都非零，方程组有唯一解。若 $a=3$，最后一行为 $0=0$，前两行有两个主元，方程组有无穷多解。若 $a=-1$，最后一行为 $0=-4$，产生矛盾，方程组无解。因此仅 $a=-1$ 满足题意。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "非齐次线性方程组有解判定",
          "初等行变换求解线性方程组"
        ]
      },
      {
        "id": "m1-2000-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "事件独立性与独立重复试验",
        "type": "blank",
        "question": "【2000 考研数学一真题 · 第5题】\n设两个相互独立的事件 $A$ 和 $B$ 都不发生的概率为 $\\frac{1}{9}, A$ 发生 $B$ 不发生的概率与 $B$ 发生 $A$ 不发生的概率相等, 则 $P(A) =$ ______。",
        "correctAnswer": "$\\displaystyle P(A)=\\frac23$",
        "explanation": "**答案：** $\\displaystyle P(A)=\\frac23$。\n\n**解题思路：** 把独立性转化为概率乘积。两个“一发生、一不发生”的概率相等，先推出 $P(A)=P(B)$，再利用“都不发生”的概率求解。\n\n**详细解答：** 记 $p=P(A)$、$q=P(B)$。因 $A,B$ 独立，\n\n$$\nP(A\\cap\\overline B)=p(1-q),\\qquad\nP(\\overline A\\cap B)=(1-p)q.\n$$\n\n题设给出 $p(1-q)=(1-p)q$，展开两边为 $p-pq=q-pq$，所以 $p=q$。独立事件的补事件也独立，因此\n\n$$\nP(\\overline A\\cap\\overline B)=(1-p)(1-q)=(1-p)^2=\\frac19.\n$$\n\n概率满足 $0\\le p\\le1$，从而 $1-p\\ge0$，取非负平方根得到 $1-p=1/3$，即 $p=2/3$。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "事件独立性与独立重复试验"
        ]
      },
      {
        "id": "m1-2000-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与函数单调性、极值",
        "type": "choice",
        "question": "【2000 考研数学一真题 · 第6题】\n设 $f(x),g(x)$ 是恒大于零的可导函数，且 $f^{\\prime}(x)g(x) - f(x)g^{\\prime}(x) < 0$ ，则当 $a < x < b$ 时，有( )",
        "correctAnswer": "A",
        "explanation": "**答案：** A，即 $f(x)g(b)>f(b)g(x)$。\n\n**解题思路：** 条件中的 $f'g-fg'$ 是商函数求导公式的分子，所以应研究 $f/g$ 的单调性。$f,g$ 恒正保证分母不为零，也保证不等式交叉相乘时方向不变。\n\n**详细解答：** 令 $h(x)=f(x)/g(x)$，则\n\n$$\nh'(x)=\\frac{f'(x)g(x)-f(x)g'(x)}{g^2(x)}<0.\n$$\n\n由导数符号判定单调性，$h$ 严格递减。对 $a<x<b$，有\n\n$$\n\\frac{f(a)}{g(a)}>\\frac{f(x)}{g(x)}>\\frac{f(b)}{g(b)}.\n$$\n\n将第二个不等式乘以正数 $g(x)g(b)$，得到 $f(x)g(b)>f(b)g(x)$，故 A 正确。第一个不等式则给出 $f(x)g(a)<f(a)g(x)$，与 B 相反。\n\n条件不能固定乘积 $fg$ 的单调性。例如取 $f(t)=\\mathrm e^t$、$g(t)=\\mathrm e^{2t}$，则 $f'g-fg'=-\\mathrm e^{3t}<0$，但 $fg=\\mathrm e^{3t}$ 递增，$x<b$ 时 C 的不等式不成立。取 $f(t)=\\mathrm e^{-t}$、$g(t)=1$，仍满足题设，而 $fg=\\mathrm e^{-t}$ 递减，$x>a$ 时 D 的不等式不成立。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $f(x)g(b) > f(b)g(x)$ .",
          "B. $f(x)g(a) > f(a)g(x)$ .",
          "C. $f(x)g(x) > f(b)g(b)$ .",
          "D. $f(x)g(x) > f(a)g(a)$ ."
        ],
        "keyPoints": [
          "导数与函数单调性、极值"
        ]
      },
      {
        "id": "m1-2000-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "第一类曲面积分：概念、性质、计算",
        "type": "choice",
        "question": "【2000 考研数学一真题 · 第7题】\n设 $a\\ne0$，$S: x^{2} + y^{2} + z^{2} = a^{2} (z \\geqslant 0)$ , $S_{1}$ 为 $S$ 在第一卦限中的部分, 则有( )",
        "correctAnswer": "C",
        "explanation": "**答案：** C，即 $\\displaystyle \\iint_S z\\,\\mathrm dS=4\\iint_{S_1}x\\,\\mathrm dS$。\n\n**解题思路：** 第一类曲面积分的面积元 $\\mathrm dS$ 在对称变换下不变。先利用上半球关于坐标平面的对称性，再利用第一卦限球面关于坐标交换的对称性。\n\n**详细解答：** 上半球 $S$ 关于 $yz$ 平面对称，反射 $(x,y,z)\\mapsto(-x,y,z)$ 时 $x$ 变号而 $\\mathrm dS$ 不变，故正负部分相抵：\n\n$$\n\\iint_Sx\\,\\mathrm dS=0.\n$$\n\n同理，关于 $xz$ 平面的对称性给出 $\\iint_Sy\\,\\mathrm dS=0$；$xyz$ 对 $x$ 为奇函数，也有 $\\iint_Sxyz\\,\\mathrm dS=0$。\n\n上半球按 $x,y$ 的正负分成四块。反射只改变 $x,y$ 的符号，不改变 $z$，因此四块上 $z$ 的积分相同：\n\n$$\n\\iint_Sz\\,\\mathrm dS=4\\iint_{S_1}z\\,\\mathrm dS.\n$$\n\n第一卦限中的球面满足 $x,y,z\\ge0$，交换 $x,z$ 后仍是同一曲面，面积元也不变，所以\n\n$$\n\\iint_{S_1}z\\,\\mathrm dS=\\iint_{S_1}x\\,\\mathrm dS.\n$$\n\n合并即得 C。对于正半径的球面，$S_1$ 内部的 $x$ 与 $xyz$ 都为正，故相应积分严格大于零；A、B、D 的左边却均为零，因此这些等式不成立。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\iint_{S} x \\, \\mathrm{d}S = 4\\iint_{S_1} x \\, \\mathrm{d}S.$",
          "B. $\\iint_{S} y \\, \\mathrm{d}S = 4 \\iint_{S_1} x \\, \\mathrm{d}S.$",
          "C. $\\iint_{S} z \\, \\mathrm{d}S = 4 \\iint_{S_1} x \\, \\mathrm{d}S.$",
          "D. $\\iint_{S} xyz \\, \\mathrm{d}S = 4 \\iint_{S_1} xyz \\, \\mathrm{d}S.$"
        ],
        "keyPoints": [
          "第一类曲面积分：概念、性质、计算"
        ]
      },
      {
        "id": "m1-2000-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "级数基本性质与收敛必要条件",
        "type": "choice",
        "question": "【2000 考研数学一真题 · 第8题】\n设级数 $\\sum_{n=1}^{\\infty} u_n$ 收敛, 则必收敛的级数为( )",
        "correctAnswer": "D",
        "explanation": "**答案：** D，$\\displaystyle \\sum_{n=1}^{\\infty}(u_n+u_{n+1})$ 必收敛。\n\n**解题思路：** 已知的是原级数收敛，未给绝对收敛。判断 D 可以直接考察部分和；其他选项要用条件收敛级数构造反例。\n\n**详细解答：** 记原级数的部分和为 $S_N=\\sum_{n=1}^Nu_n$，其极限为 $S$。收敛级数的通项趋于零，即 $u_{N+1}\\to0$。D 对应的部分和为\n\n$$\n\\begin{aligned}\nT_N&=\\sum_{n=1}^N(u_n+u_{n+1})\\\\\n&=S_N+(S_{N+1}-u_1)\\\\\n&=2S_N+u_{N+1}-u_1\\longrightarrow2S-u_1.\n\\end{aligned}\n$$\n\n部分和有有限极限，故 D 的级数收敛。\n\n其余选项均不能保证收敛：\n\n- 对 A，取 $u_n=(-1)^n/\\ln(n+1)$。因 $1/\\ln(n+1)$ 单调递减并趋于零，原级数由交错级数判别法收敛。但 $(-1)^nu_n/n=1/[n\\ln(n+1)]$。对 $n\\ge2$，$\\ln(n+1)\\le2\\ln n$，故该正项不小于 $1/(2n\\ln n)$；而 $\\int_2^T\\mathrm dt/(t\\ln t)=\\ln\\ln T-\\ln\\ln2\\to+\\infty$，所以变换后的级数发散。\n- 对 B，取 $u_n=(-1)^n/\\sqrt n$，原级数由交错级数判别法收敛，但 $u_n^2=1/n$，平方项级数是发散的调和级数。\n- 对 C，取 $u_n=(-1)^{n-1}/n$，原级数收敛，而\n\n$$\nu_{2n-1}-u_{2n}=\\frac1{2n-1}+\\frac1{2n}.\n$$\n\n其前 $N$ 项的和等于 $\\sum_{k=1}^{2N}1/k$，随 $N\\to\\infty$ 发散。因此 C 也不是必收敛的级数。\n\n**易错点：** 收敛级数逐项平方或改变部分项的符号，可能破坏原先的正负抵消；只有绝对收敛时才有更强的稳定性。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\sum_{n=1}^{\\infty}(-1)^{n}\\frac{u_{n}}{n}$ .",
          "B. $\\sum_{n = 1}^{\\infty}u_n^2$",
          "C. $\\sum_{n=1}^{\\infty}\\left(u_{2n-1}-u_{2n}\\right)$ .",
          "D. $\\sum_{n=1}^{\\infty}\\left(u_{n}+u_{n+1}\\right)$ ."
        ],
        "keyPoints": [
          "级数基本性质与收敛必要条件"
        ]
      },
      {
        "id": "m1-2000-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "向量组线性相关与线性无关：概念、性质、判别",
        "type": "choice",
        "question": "【2000 考研数学一真题 · 第9题】\n设 $n$ 维列向量组 $\\alpha_{1}, \\dots, \\alpha_{m} (m < n)$ 线性无关, 则 $n$ 维列向量组 $\\boldsymbol{\\beta}_{1}, \\dots, \\boldsymbol{\\beta}_{m}$ 线性无关的充分必要条件为（ ）",
        "correctAnswer": "D",
        "explanation": "**答案：** D，即矩阵 $A=(\\alpha_1,\\ldots,\\alpha_m)$ 与 $B=(\\beta_1,\\ldots,\\beta_m)$ 等价。\n\n**解题思路：** 两个矩阵均为 $n\\times m$ 矩阵。列向量组线性无关等价于矩阵有满列秩；同型矩阵等价的充分必要条件是秩相等。注意“矩阵等价”和“向量组等价”的含义不同。\n\n**详细解答：** 已知 $\\alpha_1,\\ldots,\\alpha_m$ 线性无关，所以\n\n$$\nr(A)=m.\n$$\n\n若 $\\beta_1,\\ldots,\\beta_m$ 线性无关，则 $r(B)=m=r(A)$，同型矩阵秩相同，可通过可逆的初等行、列变换化为相同的标准形，所以 $A,B$ 等价。反过来，若 $A,B$ 等价，初等行、列变换保持秩，故 $r(B)=r(A)=m$，于是 $B$ 的 $m$ 个列向量线性无关。这证明了 D 的充分性和必要性。\n\nA 和 C 都是充分条件，但不是必要条件。具体地，A 表示 $A=BC$，其中 $C$ 为 $m$ 阶矩阵，所以 $m=r(A)\\le r(B)\\le m$，可推出 $B$ 满列秩；C 包含 A，也能推出此结论。然而取 $n=2,m=1$，$\\alpha_1=(1,0)^{\\mathrm T}$、$\\beta_1=(0,1)^{\\mathrm T}$，两组分别线性无关，却不能互相线性表示，说明 A、C 均非必要条件。\n\nB 也不充分：仍取 $n=2,m=1$，令 $\\alpha_1=(1,0)^{\\mathrm T}$、$\\beta_1=(0,0)^{\\mathrm T}$。$\\beta_1=0\\alpha_1$ 可由 $\\alpha_1$ 表示，但零向量组成的向量组线性相关。因此只有 D 是充分必要条件。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 向量组 $\\alpha_{1},\\dots ,\\alpha_{m}$ 可由向量组 $\\beta_{1},\\dots ,\\beta_{m}$ 线性表示",
          "B. 向量组 $\\boldsymbol{\\beta}_{1},\\dots ,\\boldsymbol{\\beta}_{m}$ 可由向量组 $\\alpha_{1},\\dots ,\\alpha_{m}$ 线性表示",
          "C. 向量组 $\\alpha_{1},\\dots ,\\alpha_{m}$ 与向量组 $\\beta_{1},\\dots ,\\beta_{m}$ 等价",
          "D. 矩阵 $A = (\\boldsymbol{\\alpha}_1, \\dots, \\boldsymbol{\\alpha}_m)$ 与矩阵 $\\boldsymbol{B} = (\\boldsymbol{\\beta}_1, \\dots, \\boldsymbol{\\beta}_m)$ 等价."
        ],
        "keyPoints": [
          "向量组线性相关与线性无关：概念、性质、判别",
          "矩阵等价",
          "向量线性表示"
        ]
      },
      {
        "id": "m1-2000-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "随机变量不相关性",
        "type": "choice",
        "question": "【2000 考研数学一真题 · 第10题】\n设二维随机变量 $(X, Y)$ 服从二维正态分布, 则随机变量 $\\xi = X + Y$ 与 $\\eta = X - Y$ 不相关的充分必要条件为 ( )",
        "correctAnswer": "B",
        "explanation": "**答案：** B，即 $E(X^2)-[E(X)]^2=E(Y^2)-[E(Y)]^2$。\n\n**解题思路：** 不相关的定义是协方差为零。利用协方差对两个变量分别具有线性性，展开 $\\operatorname{Cov}(X+Y,X-Y)$，交叉项会相互抵消。\n\n**详细解答：** 二维正态分布具有有限的二阶矩。由协方差的线性性和对称性，\n\n$$\n\\begin{aligned}\n\\operatorname{Cov}(\\xi,\\eta)\n&=\\operatorname{Cov}(X+Y,X-Y)\\\\\n&=\\operatorname{Cov}(X,X)-\\operatorname{Cov}(X,Y)\n+\\operatorname{Cov}(Y,X)-\\operatorname{Cov}(Y,Y)\\\\\n&=D(X)-D(Y).\n\\end{aligned}\n$$\n\n因此 $\\xi,\\eta$ 不相关当且仅当 $D(X)=D(Y)$。再用方差公式 $D(X)=E(X^2)-[E(X)]^2$、$D(Y)=E(Y^2)-[E(Y)]^2$，即得选项 B。\n\n其余条件都可能在方差不等时成立。以下各例均取 $X,Y$ 相互独立，因而也构成二维正态分布，记 $N(\\mu,\\sigma^2)$ 的第二个参数为方差：\n\n- A：取 $X\\sim N(0,1)$、$Y\\sim N(0,2)$，均值相等，但方差不同。\n- C：取 $X\\sim N(0,2)$、$Y\\sim N(1,1)$，二阶矩均为 $2$，但方差分别为 $2,1$。\n- D：取 $X\\sim N(0,3)$、$Y\\sim N(1,1)$，$E(X^2)+[E(X)]^2=3=E(Y^2)+[E(Y)]^2$，但方差分别为 $3,1$。\n\n**易错点：** 展开协方差时无需假设 $X,Y$ 独立；交叉项抵消是因为 $\\operatorname{Cov}(X,Y)=\\operatorname{Cov}(Y,X)$。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $E(X) = E(Y).$",
          "B. $E(X^2) - [E(X)]^2 = E(Y^2) - [E(Y)]^2.$",
          "C. $E\\left(X^{2}\\right)=E\\left(Y^{2}\\right)$ .",
          "D. $E(X^{2}) + [E(X)]^{2} = E(Y^{2}) + [E(Y)]^{2}.$"
        ],
        "keyPoints": [
          "随机变量不相关性",
          "协方差及基本性质"
        ]
      },
      {
        "id": "m1-2000-11",
        "paperQuestionNumber": 11,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "左极限、右极限与极限存在关系",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第11题】\n**原卷题号：三** (本题满分5分)\n\n求 $\\lim_{x\\to 0}\\left(\\frac{2 + \\mathrm{e}^{\\frac{1}{x}}}{1 + \\mathrm{e}^{\\frac{4}{x}}} +\\frac{\\sin x}{|x|}\\right).$",
        "correctAnswer": "所求极限为 $1$",
        "explanation": "**答案：** 所求极限为 $1$。\n\n**解题思路：** $|x|$ 和 $\\mathrm e^{1/x}$ 在 $x\\to0^+$ 与 $x\\to0^-$ 时的行为不同，必须分别计算左右极限。只有两者相等时，双侧极限才存在。\n\n**详细解答：** 当 $x\\to0^+$ 时，$|x|=x$。对指数分式的分子、分母同除以 $\\mathrm e^{4/x}$，得到\n\n$$\n\\frac{2+\\mathrm e^{1/x}}{1+\\mathrm e^{4/x}}\n=\\frac{2\\mathrm e^{-4/x}+\\mathrm e^{-3/x}}{\\mathrm e^{-4/x}+1}\n\\longrightarrow0.\n$$\n\n再用基本极限 $\\lim_{x\\to0}\\sin x/x=1$，可得右极限\n\n$$\n\\lim_{x\\to0^+}\\left(\\frac{2+\\mathrm e^{1/x}}{1+\\mathrm e^{4/x}}+\\frac{\\sin x}{|x|}\\right)=0+1=1.\n$$\n\n当 $x\\to0^-$ 时，$|x|=-x$，且 $\\mathrm e^{1/x}\\to0$、$\\mathrm e^{4/x}\\to0$，所以左极限为\n\n$$\n\\lim_{x\\to0^-}\\left(\\frac{2+\\mathrm e^{1/x}}{1+\\mathrm e^{4/x}}-\\frac{\\sin x}{x}\\right)=2-1=1.\n$$\n\n左右极限都为 $1$，故所求双侧极限为 $1$。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "左极限、右极限与极限存在关系",
          "两个重要极限及其应用"
        ]
      },
      {
        "id": "m1-2000-12",
        "paperQuestionNumber": 12,
        "score": 5,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第12题】\n**原卷题号：四** (本题满分5分)\n\n设 $z = f\\left(xy, \\frac{x}{y}\\right) + g\\left(\\frac{y}{x}\\right)$ , 其中 $f$ 具有二阶连续偏导数, $g$ 具有二阶连续导数, 求 $\\frac{\\partial^2 z}{\\partial x \\partial y}$ .",
        "correctAnswer": "在 $x\\ne0,y\\ne0$ 且复合函数有定义的地方，；$f_u-\\frac{f_v}{y^2}+xyf_{uu}-\\frac{x}{y^3}f_{vv}\n-\\frac{g'}{x^2}-\\frac{y}{x^3}g''.$",
        "explanation": "**答案：** 在 $x\\ne0,y\\ne0$ 且复合函数有定义的地方，\n\n$$\n\\frac{\\partial^2z}{\\partial x\\partial y}\n=f_u-\\frac{f_v}{y^2}+xyf_{uu}-\\frac{x}{y^3}f_{vv}\n-\\frac{g'}{x^2}-\\frac{y}{x^3}g''.\n$$\n\n其中 $f$ 的各偏导数均在 $(u,v)=(xy,x/y)$ 处取值，$g',g''$ 均在 $w=y/x$ 处取值。\n\n**解题思路：** 引入中间变量 $u=xy,v=x/y,w=y/x$，分两次使用链式法则。第二次求导既要对系数求导，也要对 $f_u,f_v,g'$ 这些复合函数求导；最后用混合偏导相等消去交叉项。\n\n**详细解答：** 中间变量的偏导数为\n\n$$\nu_x=y,\\quad u_y=x,\\qquad\nv_x=\\frac1y,\\quad v_y=-\\frac{x}{y^2},\\qquad\nw_x=-\\frac{y}{x^2},\\quad w_y=\\frac1x.\n$$\n\n先对 $x$ 求偏导：\n\n$$\nz_x=f_u u_x+f_v v_x+g'(w)w_x\n=yf_u+\\frac1y f_v-\\frac{y}{x^2}g'.\n$$\n\n再逐项对 $y$ 求偏导。第一项用乘积法则和链式法则：\n\n$$\n\\frac{\\partial}{\\partial y}(yf_u)\n=f_u+y(f_{uu}u_y+f_{uv}v_y)\n=f_u+xyf_{uu}-\\frac{x}{y}f_{uv}.\n$$\n\n第二项同理：\n\n$$\n\\frac{\\partial}{\\partial y}\\left(\\frac1y f_v\\right)\n=-\\frac{f_v}{y^2}+\\frac1y(f_{vu}u_y+f_{vv}v_y)\n=-\\frac{f_v}{y^2}+\\frac{x}{y}f_{vu}-\\frac{x}{y^3}f_{vv}.\n$$\n\n第三项为\n\n$$\n\\frac{\\partial}{\\partial y}\\left(-\\frac{y}{x^2}g'(w)\\right)\n=-\\frac{g'}{x^2}-\\frac{y}{x^2}g''(w)w_y\n=-\\frac{g'}{x^2}-\\frac{y}{x^3}g''.\n$$\n\n$f$ 具有连续的二阶偏导数，故 $f_{uv}=f_{vu}$；$z$ 的二阶混合偏导也可交换求导顺序。相加时 $-(x/y)f_{uv}+(x/y)f_{vu}=0$，便得到答案中的表达式。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-2000-13",
        "paperQuestionNumber": 13,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "格林公式",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第13题】\n**原卷题号：五** (本题满分6分)\n\n计算曲线积分 $I = \\oint_{L} \\frac{x \\, \\mathrm{d}y - y \\, \\mathrm{d}x}{4x^2 + y^2}$ , 其中 $L$ 是以点 $(1,0)$ 为中心, $R$ 为半径的圆周 $(R > 1)$ , 取逆时针方向.",
        "correctAnswer": "$I=\\pi$",
        "explanation": "**答案：** $I=\\pi$。\n\n**解题思路：** 分母在原点为零，而 $R>1$ 使原点位于圆周 $L$ 内部，不能直接对整块圆盘使用格林公式。挖去包含原点的小椭圆后，在剩下的环形区域应用格林公式，把积分移到容易计算的椭圆上。\n\n**详细解答：** 写成 $\\oint_L P\\,\\mathrm dx+Q\\,\\mathrm dy$，其中\n\n$$\nP=-\\frac{y}{4x^2+y^2},\\qquad Q=\\frac{x}{4x^2+y^2}.\n$$\n\n在 $(x,y)\\ne(0,0)$ 处，两函数具有连续偏导数，且\n\n$$\nQ_x=\\frac{y^2-4x^2}{(4x^2+y^2)^2},\\qquad\nP_y=\\frac{y^2-4x^2}{(4x^2+y^2)^2},\n$$\n\n所以 $Q_x-P_y=0$。\n\n圆盘的中心距原点为 $1$，半径为 $R>1$。取 $0<r<R-1$，则椭圆 $L_0:4x^2+y^2=r^2$ 及其内部中的点均满足 $\\sqrt{x^2+y^2}\\le r$，到 $(1,0)$ 的距离不超过 $1+r<R$，因此小椭圆及其内部全部位于该圆盘内。令 $L_0$ 也取逆时针方向。圆盘去掉椭圆内部后的区域记为 $D$，其正向边界由外边界 $L$ 和顺时针内边界 $-L_0$ 组成。\n\n![2000 年解析配图](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2000/64aa779820cc1b10b00482248c881d80c3deeaa442cec3fa8e323964ed3a7165.jpg)\n\n三(13)题图\n\n在 $D$ 上没有奇点，可用格林公式：\n\n$$\n\\oint_L(P\\,\\mathrm dx+Q\\,\\mathrm dy)-\\oint_{L_0}(P\\,\\mathrm dx+Q\\,\\mathrm dy)\n=\\iint_D(Q_x-P_y)\\,\\mathrm dx\\,\\mathrm dy=0.\n$$\n\n于是 $I=\\oint_{L_0}(x\\,\\mathrm dy-y\\,\\mathrm dx)/(4x^2+y^2)$。用逆时针参数化\n\n$$\nx=\\frac r2\\cos t,\\qquad y=r\\sin t,\\qquad0\\le t\\le2\\pi.\n$$\n\n此时 $4x^2+y^2=r^2$，且\n\n$$\nx\\,\\mathrm dy-y\\,\\mathrm dx\n=\\frac{r^2}{2}\\cos^2t\\,\\mathrm dt+\\frac{r^2}{2}\\sin^2t\\,\\mathrm dt\n=\\frac{r^2}{2}\\,\\mathrm dt.\n$$\n\n因此\n\n$$\nI=\\int_0^{2\\pi}\\frac12\\,\\mathrm dt=\\pi.\n$$\n\n也可在椭圆上先把分母换成常数 $r^2$，再对光滑的分子使用格林公式：\n\n$$\n\\frac1{r^2}\\oint_{L_0}(x\\,\\mathrm dy-y\\,\\mathrm dx)\n=\\frac2{r^2}\\cdot\\pi\\cdot\\frac r2\\cdot r=\\pi.\n$$\n\n**易错点：** $Q_x-P_y=0$ 并不自动意味着原积分为零；格林公式还要求被积场在整个积分区域内无奇点。挖去原点后必须保留内边界的积分。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "格林公式",
          "第二类曲线积分：概念、性质、计算"
        ]
      },
      {
        "id": "m1-2000-14",
        "paperQuestionNumber": 14,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "高斯公式计算曲面积分",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第14题】\n**原卷题号：六** (本题满分7分)\n\n设对于半空间 $x > 0$ 内任意的光滑有向封闭曲面 $S$ , 都有\n\n$$\n\\iint_ {S} x f (x) \\mathrm {d} y \\mathrm {d} z - x y f (x) \\mathrm {d} z \\mathrm {d} x - \\mathrm {e} ^ {2 x} z \\mathrm {d} x \\mathrm {d} y = 0,\n$$\n\n其中函数 $f(x)$ 在 $(0, +\\infty)$ 内具有连续的一阶导数，且 $\\lim_{x \\to 0^+} f(x) = 1$ 。求 $f(x)$",
        "correctAnswer": "$\\displaystyle f(x)=\\frac{\\mathrm e^x(\\mathrm e^x-1)}{x}$，$x>0$",
        "explanation": "**答案：** $\\displaystyle f(x)=\\frac{\\mathrm e^x(\\mathrm e^x-1)}{x}$，$x>0$。\n\n**解题思路：** 题设对任意闭曲面的通量都为零。由高斯公式和任意性，可以推出向量场的散度处处为零，从而得到关于 $f$ 的一阶线性微分方程；再用 $x\\to0^+$ 的极限确定积分常数。\n\n**详细解答：** 设向量场为\n\n$$\n\\boldsymbol F=(P,Q,T)=\\bigl(xf(x),-xyf(x),-\\mathrm e^{2x}z\\bigr).\n$$\n\n由于 $f$ 在 $x>0$ 内具有连续一阶导数，$\\boldsymbol F$ 也具有连续一阶偏导数。取任意一个完全位于此半空间中的有界区域 $\\Omega$，令其闭曲面边界 $S$ 取外侧方向，由高斯公式得\n\n$$\n0=\\iint_S P\\,\\mathrm dy\\,\\mathrm dz+Q\\,\\mathrm dz\\,\\mathrm dx+T\\,\\mathrm dx\\,\\mathrm dy\n=\\iiint_\\Omega(P_x+Q_y+T_z)\\,\\mathrm dV.\n$$\n\n分别求导：\n\n$$\nP_x=f(x)+xf'(x),\\qquad Q_y=-xf(x),\\qquad T_z=-\\mathrm e^{2x}.\n$$\n\n故任意这样的 $\\Omega$ 上都有\n\n$$\n\\iiint_\\Omega h(x)\\,\\mathrm dV=0,\\qquad\nh(x)=f(x)+xf'(x)-xf(x)-\\mathrm e^{2x}.\n$$\n\n$h$ 连续。若某点处 $h>0$，连续性使它在该点附近的足够小球内仍为正，该小球上的体积分便大于零，与题设矛盾；$h<0$ 的情形同理。因此 $h(x)=0$ 对所有 $x>0$ 成立，即\n\n$$\nf'(x)+\\left(\\frac1x-1\\right)f(x)=\\frac{\\mathrm e^{2x}}x.\n$$\n\n这是线性微分方程。积分因子为\n\n$$\n\\mu(x)=\\exp\\left(\\int\\left(\\frac1x-1\\right)\\mathrm dx\\right)=x\\mathrm e^{-x}\\quad(x>0).\n$$\n\n两边乘以积分因子，整理为\n\n$$\n\\bigl(x\\mathrm e^{-x}f(x)\\bigr)'=\\mathrm e^x.\n$$\n\n积分得到\n\n$$\nx\\mathrm e^{-x}f(x)=\\mathrm e^x+C,\\qquad\nf(x)=\\frac{\\mathrm e^x(\\mathrm e^x+C)}x.\n$$\n\n由 $f(x)\\to1$ 可知 $x\\mathrm e^{-x}f(x)\\to0$，而右边趋于 $1+C$，所以 $C=-1$。代回得所求函数。最后用 $\\lim_{x\\to0}(\\mathrm e^x-1)/x=1$ 检查：该函数的右极限确为 $1$。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "高斯公式计算曲面积分",
          "一阶线性微分方程"
        ]
      },
      {
        "id": "m1-2000-15",
        "paperQuestionNumber": 15,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数收敛半径、收敛区间、收敛域",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第15题】\n**原卷题号：七** (本题满分6分)\n\n求幂级数 $\\sum_{n=1}^{\\infty} \\frac{1}{3^n + (-2)^n} \\frac{x^n}{n}$ 的收敛区间，并讨论该区间端点处的收敛性.",
        "correctAnswer": "收敛半径为 $3$，实际收敛区间为 $[-3,3)$；在 $(-3,3)$ 内绝对收敛；$x=-3$ 时条件收敛，$x=3$ 时发散",
        "explanation": "**答案：** 收敛半径为 $3$，实际收敛区间为 $[-3,3)$；在 $(-3,3)$ 内绝对收敛，$x=-3$ 时条件收敛，$x=3$ 时发散。\n\n**解题思路：** $3^n$ 是分母的主导项，可用系数比值求收敛半径。端点不能由半径判断，需要分别检验：右端点与调和级数比较，左端点拆成一个交错调和级数和一个绝对收敛的修正级数。\n\n**详细解答：** 记系数\n\n$$\na_n=\\frac1{n[3^n+(-2)^n]}.\n$$\n\n因 $3^n>2^n$，分母始终为正。提出 $3^n$ 后，系数的比值为\n\n$$\n\\frac{a_{n+1}}{a_n}\n=\\frac n{n+1}\\cdot\\frac13\\cdot\n\\frac{1+(-2/3)^n}{1+(-2/3)^{n+1}}\n\\longrightarrow\\frac13.\n$$\n\n因此整个幂级数相邻项的绝对值比趋于 $|x|/3$。比值判别法给出 $|x|<3$ 时绝对收敛，$|x|>3$ 时发散，收敛半径为 $3$。\n\n当 $x=3$ 时，级数变为\n\n$$\n\\sum_{n=1}^{\\infty}\\frac1{n[1+(-2/3)^n]}.\n$$\n\n这是正项级数，且其通项与 $1/n$ 的比值趋于 $1$。由极限比较判别法，它与调和级数同敛散，因而发散。\n\n当 $x=-3$ 时，利用恒等式\n\n$$\n\\frac{(-1)^n}{n[1+(-2/3)^n]}\n=\\frac{(-1)^n}{n}\n-\\frac{(2/3)^n}{n[1+(-2/3)^n]},\n$$\n\n可将级数拆成两部分。第一部分 $\\sum_{n=1}^{\\infty}(-1)^n/n$ 由交错级数判别法收敛。第二部分的项为正，且对 $n\\ge1$ 有\n\n$$\n1+(-2/3)^n\\ge1-(2/3)^n\\ge\\frac13,\n$$\n\n于是\n\n$$\n0<\\frac{(2/3)^n}{n[1+(-2/3)^n]}\n\\le\\frac3n\\left(\\frac23\\right)^n\n\\le3\\left(\\frac23\\right)^n.\n$$\n\n右边是收敛的等比级数的通项，所以第二部分也收敛。两部分之差收敛，故 $x=-3$ 时收敛。\n\n但在 $x=-3$ 处取通项绝对值，就得到 $x=3$ 处的正项级数，已知其发散。因此左端点只有条件收敛。合并内区间与端点，实际收敛区间是 $[-3,3)$。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "幂级数收敛半径、收敛区间、收敛域",
          "任意项级数：绝对收敛、条件收敛",
          "正项级数判别法：比较、比值、根值、积分"
        ]
      },
      {
        "id": "m1-2000-16",
        "paperQuestionNumber": 16,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分物理应用：质量、质心、形心、转动惯量、引力、功、流量",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第16题】\n**原卷题号：八** (本题满分7分)\n\n设有一半径为 $R$ 的球体, $P_{0}$ 是此球的表面上的一个定点, 球体上任一点的密度与该点到 $P_{0}$ 距离的平方成正比 (比例常数 $k > 0$ ), 求球体的重心位置.",
        "correctAnswer": "重心在球心到 $P_0$ 的连线上，位于球心背向 $P_0$ 的一侧，距球心 $R/4$；若球心为原点、$P_0=(0,0,R)$，则重心坐标为 $(0,0,-R/4)$",
        "explanation": "**答案：** 重心在球心到 $P_0$ 的连线上，位于球心背向 $P_0$ 的一侧，距球心 $R/4$。若球心为原点、$P_0=(0,0,R)$，则重心坐标为 $(0,0,-R/4)$。\n\n**解题思路：** 选择以球心为原点、以 $OP_0$ 为正 $z$ 轴的坐标系。密度对 $x,y$ 均为偶函数，因此重心的 $x,y$ 坐标为零。计算总质量和关于 $z$ 的一阶矩时，先用奇偶性消去含奇次 $z$ 的部分，再用球体的旋转对称性计算 $z^2$ 的积分。\n\n**详细解答：** 记球体为\n\n$$\n\\Omega=\\{(x,y,z):x^2+y^2+z^2\\le R^2\\},\\qquad P_0=(0,0,R).\n$$\n\n由距离平方的公式，密度为\n\n$$\n\\rho(x,y,z)=k\\bigl[x^2+y^2+(z-R)^2\\bigr]\n=k\\bigl[x^2+y^2+z^2+R^2-2Rz\\bigr].\n$$\n\n总质量记为 $M=\\iiint_\\Omega\\rho\\,\\mathrm dV$，重心坐标由\n\n$$\n\\bar x=\\frac{\\iiint_\\Omega x\\rho\\,\\mathrm dV}{M},\\quad\n\\bar y=\\frac{\\iiint_\\Omega y\\rho\\,\\mathrm dV}{M},\\quad\n\\bar z=\\frac{\\iiint_\\Omega z\\rho\\,\\mathrm dV}{M}\n$$\n\n给出。区域关于 $x=0$、$y=0$ 对称，密度在对应反射下不变，故 $x\\rho,y\\rho$ 的积分均为零，$\\bar x=\\bar y=0$。\n\n为求质量，先计算\n\n$$\nJ=\\iiint_\\Omega(x^2+y^2+z^2)\\,\\mathrm dV.\n$$\n\n使用球坐标 $x=r\\sin\\varphi\\cos\\theta$、$y=r\\sin\\varphi\\sin\\theta$、$z=r\\cos\\varphi$，其中 $0\\le r\\le R$、$0\\le\\varphi\\le\\pi$、$0\\le\\theta\\le2\\pi$，体积元为 $r^2\\sin\\varphi\\,\\mathrm dr\\,\\mathrm d\\varphi\\,\\mathrm d\\theta$。因此\n\n$$\nJ=\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^\\pi\\sin\\varphi\\,\\mathrm d\\varphi\\int_0^Rr^4\\,\\mathrm dr\n=2\\pi\\cdot2\\cdot\\frac{R^5}5=\\frac{4\\pi R^5}5.\n$$\n\n球体的体积为 $V=4\\pi R^3/3$，而 $\\iiint_\\Omega z\\,\\mathrm dV=0$，所以\n\n$$\nM=k(J+R^2V)\n=k\\left(\\frac{4\\pi R^5}5+\\frac{4\\pi R^5}3\\right)\n=\\frac{32\\pi kR^5}{15}.\n$$\n\n再求 $z$ 方向的一阶矩。展开后，$z(x^2+y^2+z^2+R^2)$ 关于 $z$ 为奇函数，其积分为零，故\n\n$$\n\\iiint_\\Omega z\\rho\\,\\mathrm dV=-2kR\\iiint_\\Omega z^2\\,\\mathrm dV.\n$$\n\n球体在交换 $x,y,z$ 时不变，因此 $x^2,y^2,z^2$ 的体积分相等，三者之和为 $J$，从而\n\n$$\n\\iiint_\\Omega z^2\\,\\mathrm dV=\\frac J3=\\frac{4\\pi R^5}{15}.\n$$\n\n于是\n\n$$\n\\bar z=\\frac{-2kR\\cdot4\\pi R^5/15}{32\\pi kR^5/15}=-\\frac R4.\n$$\n\n密度随远离 $P_0$ 而增大，因此重心偏向球心背离 $P_0$ 的一侧，也与计算结果的负号一致。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元积分物理应用：质量、质心、形心、转动惯量、引力、功、流量",
          "三重积分计算：直角坐标、柱面坐标、球面坐标"
        ]
      },
      {
        "id": "m1-2000-17",
        "paperQuestionNumber": 17,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "闭区间连续函数性质（有界、最值、介值）",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第17题】\n**原卷题号：九** (本题满分6分)\n\n设函数 $f(x)$ 在 $[0, \\pi]$ 上连续，且 $\\int_0^\\pi f(x) \\mathrm{d}x = 0, \\int_0^\\pi f(x) \\cos x \\mathrm{d}x = 0$ 。试证：在 $(0, \\pi)$ 内至少存在两个不同的点 $\\xi_1, \\xi_2$ ，使 $f(\\xi_1) = f(\\xi_2) = 0$ 。",
        "correctAnswer": "证明见步骤",
        "explanation": "**答案：** 在 $(0,\\pi)$ 内至少有两个不同的零点 $\\xi_1,\\xi_2$，满足 $f(\\xi_1)=f(\\xi_2)=0$。\n\n**解题思路：** 连续函数积分为零时，若不恒为零，就必须有正值和负值，因而至少有一个零点。若只有一个零点 $c$，函数在两侧必保持相反的符号；再利用 $\\cos x$ 严格递减，构造处处同号的乘积 $f(x)(\\cos x-\\cos c)$，与两个积分条件矛盾。\n\n**详细解答：** 若 $f$ 在 $[0,\\pi]$ 上恒为零，任选两个不同的内点即可，例如 $\\pi/3$ 与 $2\\pi/3$。\n\n下面设 $f$ 不恒为零。若 $f\\ge0$，由于连续且某处非零，它就在某段非零长度的区间上严格为正，于是 $\\int_0^\\pi f(x)\\,\\mathrm dx>0$，与题设矛盾。同理 $f\\le0$ 也不可能。因此 $f$ 必取得正值和负值；连续性保证可在 $(0,\\pi)$ 内找到这两种符号的点，再由介值定理得到至少一个内点零点。\n\n反设 $(0,\\pi)$ 内只有一个零点 $c$。在 $(0,c)$ 内，$f$ 不能变号，否则介值定理会产生另一个零点；在 $(c,\\pi)$ 内也一样。因此它在两段内分别保持一个非零符号。两段不能同号，否则积分不可能为零，所以必为异号。若左段为负、右段为正，就以 $-f$ 代替 $f$；两个积分条件仍成立。因此不妨设\n\n$$\nf(x)>0\\quad(0<x<c),\\qquad\nf(x)<0\\quad(c<x<\\pi).\n$$\n\n$\\cos x$ 在 $[0,\\pi]$ 上严格递减，故\n\n$$\n\\cos x-\\cos c>0\\quad(0<x<c),\\qquad\n\\cos x-\\cos c<0\\quad(c<x<\\pi).\n$$\n\n从而 $f(x)(\\cos x-\\cos c)>0$ 在这两段都成立，在 $x=c$ 时乘积为零；由连续性，该乘积在端点也非负。因此\n\n$$\n\\int_0^\\pi f(x)(\\cos x-\\cos c)\\,\\mathrm dx>0.\n$$\n\n然而利用题设的两个积分条件，左边又等于\n\n$$\n\\int_0^\\pi f(x)\\cos x\\,\\mathrm dx\n-\\cos c\\int_0^\\pi f(x)\\,\\mathrm dx=0.\n$$\n\n矛盾说明不可能只有一个内点零点。结合已证明至少有一个，得到至少有两个不同的内点零点。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "闭区间连续函数性质（有界、最值、介值）",
          "定积分概念与性质"
        ]
      },
      {
        "id": "m1-2000-18",
        "paperQuestionNumber": 18,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "伴随矩阵与用伴随矩阵求逆",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第18题】\n**原卷题号：十** (本题满分6分)\n\n设矩阵 $\\mathbf{A}$ 的伴随矩阵 $A^{*} = \\begin{pmatrix} 1 & 0 & 0 & 0\\\\ 0 & 1 & 0 & 0\\\\ 1 & 0 & 1 & 0\\\\ 0 & -3 & 0 & 8 \\end{pmatrix}$ , 且 $\\mathbf{A}\\mathbf{B}\\mathbf{A}^{-1} = \\mathbf{B}\\mathbf{A}^{-1} + 3\\mathbf{E}$ , 其中 $\\mathbf{E}$ 为4阶单位矩阵, 求矩阵 $\\mathbf{B}$ .",
        "correctAnswer": "$B=\\begin{pmatrix}\n6&0&0&0\\\\\n0&6&0&0\\\\\n6&0&6&0\\\\\n0&3&0&-1\n\\end{pmatrix}.$",
        "explanation": "**答案：**\n\n$$\nB=\\begin{pmatrix}\n6&0&0&0\\\\\n0&6&0&0\\\\\n6&0&6&0\\\\\n0&3&0&-1\n\\end{pmatrix}.\n$$\n\n**解题思路：** 由伴随矩阵先求 $\\det A$，进而得到 $A^{-1}=A^*/\\det A$。把给定矩阵等式化成关于 $B$ 的线性方程，所需逆矩阵便只涉及已经给出的 $A^*$，无需先计算 $A$。\n\n**详细解答：** $A^*$ 是下三角矩阵，其行列式为对角元之积：\n\n$$\n\\det(A^*)=1\\cdot1\\cdot1\\cdot8=8.\n$$\n\n四阶矩阵的伴随矩阵满足 $\\det(A^*)=(\\det A)^3$，因此 $(\\det A)^3=8$，解得 $\\det A=2$。利用 $AA^*=(\\det A)E$，有\n\n$$\nA^{-1}=\\frac12A^*.\n$$\n\n将题设 $ABA^{-1}=BA^{-1}+3E$ 的两边右乘 $A$，得到\n\n$$\nAB=B+3A.\n$$\n\n再左乘 $A^{-1}$，得到 $B=A^{-1}B+3E$，即\n\n$$\n(E-A^{-1})B=3E\\quad\\Longleftrightarrow\\quad(2E-A^*)B=6E.\n$$\n\n记\n\n$$\nC=2E-A^*=\n\\begin{pmatrix}\n1&0&0&0\\\\\n0&1&0&0\\\\\n-1&0&1&0\\\\\n0&3&0&-6\n\\end{pmatrix}.\n$$\n\n其行列式为 $-6\\ne0$，故可逆且 $B=6C^{-1}$。为求 $C^{-1}$，考虑 $Ct=b$，其中 $t=(t_1,t_2,t_3,t_4)^{\\mathrm T}$、$b=(b_1,b_2,b_3,b_4)^{\\mathrm T}$。逐行得到\n\n$$\nt_1=b_1,\\qquad t_2=b_2,\\qquad\n-t_1+t_3=b_3,\\qquad3t_2-6t_4=b_4.\n$$\n\n所以 $t_3=b_1+b_3$、$t_4=b_2/2-b_4/6$，从而\n\n$$\nC^{-1}=\\begin{pmatrix}\n1&0&0&0\\\\\n0&1&0&0\\\\\n1&0&1&0\\\\\n0&\\frac12&0&-\\frac16\n\\end{pmatrix}.\n$$\n\n乘以 $6$ 即得答案。该矩阵满足 $CB=6E$，而上述变形每一步均可逆，因此它也满足原矩阵方程。\n\n**易错点：** 矩阵乘法一般不交换。右乘 $A$ 和左乘 $A^{-1}$ 的位置必须按等式逐步处理，不能任意调换 $A$ 与 $B$。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "伴随矩阵与用伴随矩阵求逆",
          "逆矩阵：概念、性质、可逆条件"
        ]
      },
      {
        "id": "m1-2000-19",
        "paperQuestionNumber": 19,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "矩阵乘法及运算规律",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第19题】\n**原卷题号：十一** (本题满分8分)\n\n某试验性生产线每年一月份进行熟练工与非熟练工的人数统计，然后将 $\\frac{1}{6}$ 熟练工支援其他生产部门，其缺额由招收新的非熟练工补齐。新、老非熟练工经过培训及实践至年终考核有 $\\frac{2}{5}$ 成为熟练工。设第 $n$ 年一月份统计的熟练工和非熟练工所占百分比分别为 $x_{n}$ 和 $y_{n}$ ，记成向量 $\\binom{x_n}{y_n}$ .\n\n（1）求 $\\binom{x_{n+1}}{y_{n+1}}$ 与 $\\binom{x_n}{y_n}$ 的关系式并写成矩阵形式： $\\begin{pmatrix} x_{n+1} \\\\ y_{n+1} \\end{pmatrix} = A \\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}$ ;  \n(2) 验证 $\\boldsymbol{\\eta}_{1} = \\binom{4}{1}, \\boldsymbol{\\eta}_{2} = \\binom{-1}{1}$ 是 $\\boldsymbol{A}$ 的两个线性无关的特征向量, 并求出相应的特征值;  \n(3）当 $\\binom{x_1}{y_1}=\\binom{\\frac{1}{2}}{\\frac{1}{2}}$ 时，求 $\\binom{x_{n+1}}{y_{n+1}}$ .",
        "correctAnswer": "$A\\begin{pmatrix}x_n\\\\y_n\\end{pmatrix}$；$A=\\begin{pmatrix}\\frac9{10}&\\frac25\\\\\\frac1{10}&\\frac35\\end{pmatrix}.$；$\\eta_1=(4,1)^{\\mathrm T}$ 与 $\\eta_2=(-1,1)^{\\mathrm T}$ 线性无关，分别对应特征值 $\\lambda_1=1$、$\\lambda_2=1/2$；对 $n\\ge1$，；$\\frac1{10}\\begin{pmatrix}8-\\frac3{2^n}\\\\2+\\frac3{2^n}\\end{pmatrix}.$",
        "explanation": "#### （1）建立递推关系\n\n**答案：**\n\n$$\n\\begin{pmatrix}x_{n+1}\\\\y_{n+1}\\end{pmatrix}\n=A\\begin{pmatrix}x_n\\\\y_n\\end{pmatrix},\\qquad\nA=\\begin{pmatrix}\\frac9{10}&\\frac25\\\\\\frac1{10}&\\frac35\\end{pmatrix}.\n$$\n\n**解题思路：** 以工人总数为基数，先统计支援与补员后的两类工人比例，再将非熟练工按培训后的转化比例分配。补员使总人数不变，所以各阶段均可沿用同一基数。\n\n**详细解答：** 第 $n$ 年一月，熟练工与非熟练工比例分别为 $x_n,y_n$，且 $x_n+y_n=1$。支援后保留的熟练工比例为 $(5/6)x_n$；新招的非熟练工补足支援人数，比例为 $x_n/6$。因此培训前的新、老非熟练工合计比例为\n\n$$\ny_n+\\frac16x_n.\n$$\n\n其中 $2/5$ 变成熟练工，剩下 $3/5$ 仍为非熟练工。于是下一年一月的统计为\n\n$$\n\\begin{aligned}\nx_{n+1}&=\\frac56x_n+\\frac25\\left(y_n+\\frac16x_n\\right)\n=\\frac9{10}x_n+\\frac25y_n,\\\\\ny_{n+1}&=\\frac35\\left(y_n+\\frac16x_n\\right)\n=\\frac1{10}x_n+\\frac35y_n.\n\\end{aligned}\n$$\n\n按这两式的系数排列即得矩阵 $A$。每列系数之和都为 $1$，也可检查 $x_{n+1}+y_{n+1}=x_n+y_n=1$。\n\n#### （2）验证特征向量并求特征值\n\n**答案：** $\\eta_1=(4,1)^{\\mathrm T}$ 与 $\\eta_2=(-1,1)^{\\mathrm T}$ 线性无关，分别对应特征值 $\\lambda_1=1$、$\\lambda_2=1/2$。\n\n**解题思路：** 特征向量的定义是非零向量 $\\eta$ 满足 $A\\eta=\\lambda\\eta$。直接做两次矩阵乘法即可确认对应特征值；把两向量作为列组成的矩阵行列式非零，就能确认线性无关。\n\n**详细解答：** 直接计算\n\n$$\nA\\eta_1=\n\\begin{pmatrix}\\frac9{10}&\\frac25\\\\\\frac1{10}&\\frac35\\end{pmatrix}\n\\begin{pmatrix}4\\\\1\\end{pmatrix}\n=\\begin{pmatrix}\\frac{36}{10}+\\frac25\\\\\\frac4{10}+\\frac35\\end{pmatrix}\n=\\begin{pmatrix}4\\\\1\\end{pmatrix}=1\\eta_1,\n$$\n\n以及\n\n$$\nA\\eta_2=\n\\begin{pmatrix}\\frac9{10}&\\frac25\\\\\\frac1{10}&\\frac35\\end{pmatrix}\n\\begin{pmatrix}-1\\\\1\\end{pmatrix}\n=\\begin{pmatrix}-\\frac9{10}+\\frac25\\\\-\\frac1{10}+\\frac35\\end{pmatrix}\n=\\begin{pmatrix}-\\frac12\\\\\\frac12\\end{pmatrix}\n=\\frac12\\eta_2.\n$$\n\n两向量均非零，因此满足特征向量定义。再令\n\n$$\nP=(\\eta_1,\\eta_2)=\\begin{pmatrix}4&-1\\\\1&1\\end{pmatrix},\\qquad\n\\det P=4\\cdot1-(-1)\\cdot1=5\\ne0,\n$$\n\n可知二者线性无关。\n\n#### （3）求指定初值下的比例\n\n**答案：** 对 $n\\ge1$，\n\n$$\n\\begin{pmatrix}x_{n+1}\\\\y_{n+1}\\end{pmatrix}\n=\\frac1{10}\\begin{pmatrix}8-\\frac3{2^n}\\\\2+\\frac3{2^n}\\end{pmatrix}.\n$$\n\n**解题思路：** 递推 $n$ 次得到 $A^n$ 作用于第一年的初值。把初值分解为两个特征向量的线性组合后，矩阵的 $n$ 次作用只会把各分量乘以对应特征值的 $n$ 次方。\n\n**详细解答：** 记 $v_n=(x_n,y_n)^{\\mathrm T}$。由第（1）问的递推，\n\n$$\nv_{n+1}=Av_n=A^2v_{n-1}=\\cdots=A^nv_1.\n$$\n\n设 $v_1=a\\eta_1+b\\eta_2$。代入 $v_1=(1/2,1/2)^{\\mathrm T}$ 得\n\n$$\n4a-b=\\frac12,\\qquad a+b=\\frac12.\n$$\n\n两式相加得 $5a=1$，故 $a=1/5$、$b=3/10$，即\n\n$$\nv_1=\\frac15\\eta_1+\\frac3{10}\\eta_2.\n$$\n\n由 $A\\eta_i=\\lambda_i\\eta_i$ 逐次作用，可得 $A^n\\eta_i=\\lambda_i^n\\eta_i$。因此\n\n$$\n\\begin{aligned}\nv_{n+1}\n&=\\frac15\\cdot1^n\\eta_1+\\frac3{10}\\left(\\frac12\\right)^n\\eta_2\\\\\n&=\\frac15\\begin{pmatrix}4\\\\1\\end{pmatrix}\n+\\frac3{10\\cdot2^n}\\begin{pmatrix}-1\\\\1\\end{pmatrix}\\\\\n&=\\frac1{10}\\begin{pmatrix}8-\\frac3{2^n}\\\\2+\\frac3{2^n}\\end{pmatrix}.\n\\end{aligned}\n$$\n\n**易错点：** 从第 $1$ 年到第 $n+1$ 年经过 $n$ 次递推，所以这里是 $A^n$；若求第 $n$ 年，则幂次应为 $n-1$。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩阵乘法及运算规律",
          "特征值与特征向量概念和性质",
          "向量组线性相关与线性无关：概念、性质、判别"
        ]
      },
      {
        "id": "m1-2000-20",
        "paperQuestionNumber": 20,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "常见分布数字特征：0—1、二项、几何、超几何、泊松、均匀、正态、指数",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第20题】\n**原卷题号：十二** (本题满分8分)\n\n某流水生产线上每个产品不合格的概率为 $p(0 < p < 1)$ , 各产品合格与否相互独立, 当出现一个不合格产品时即停机检修. 设开机后第一次停机时已生产了的产品个数为 $X$ . 求 $X$ 的数学期望 $E(X)$ 和方差 $D(X)$ .",
        "correctAnswer": "$\\displaystyle E(X)=\\frac1p$；$\\displaystyle D(X)=\\frac{1-p}{p^2}$",
        "explanation": "#### （1）求数学期望\n\n**答案：** $\\displaystyle E(X)=\\frac1p$。\n\n**解题思路：** 第一次停机对应第一个不合格产品出现。$X=k$ 意味着前 $k-1$ 个产品合格、第 $k$ 个不合格，利用独立性写出几何分布的分布律。期望中的加权级数可由等比级数求一次导数得到。\n\n**详细解答：** 令 $q=1-p$，则 $0<q<1$。事件 $\\{X=k\\}$ 要求前 $k-1$ 次均合格，第 $k$ 次不合格，因此\n\n$$\nP(X=k)=q^{k-1}p,\\qquad k=1,2,\\ldots.\n$$\n\n各概率的和为 $p\\sum_{k=1}^{\\infty}q^{k-1}=p/(1-q)=1$。这也说明以概率 $1$ 最终会出现不合格产品。\n\n先求数学期望。对 $|t|<1$，等比级数有\n\n$$\n\\sum_{k=0}^{\\infty}t^k=\\frac1{1-t}.\n$$\n\n幂级数在收敛区间内部可以逐项求导，因此\n\n$$\n\\sum_{k=1}^{\\infty}kt^{k-1}=\\frac1{(1-t)^2}.\n$$\n\n取 $t=q$，得到\n\n$$\nE(X)=\\sum_{k=1}^{\\infty}kpq^{k-1}\n=\\frac p{(1-q)^2}=\\frac1p.\n$$\n\n#### （2）求方差\n\n**答案：** $\\displaystyle D(X)=\\frac{1-p}{p^2}$。\n\n**解题思路：** 方差满足 $D(X)=E(X^2)-[E(X)]^2$。求二阶矩时，把 $k^2$ 拆为 $k(k-1)+k$，分别对应等比级数的二次导数与一次导数。\n\n**详细解答：** 令 $q=1-p$，则 $0<q<1$。第一次不合格产品出现在第 $k$ 个位置的概率是 $P(X=k)=pq^{k-1}$，$k=1,2,\\ldots$。因此\n\n$$\nE(X^2)=p\\sum_{k=1}^{\\infty}k^2q^{k-1}.\n$$\n\n在 $|t|<1$ 内，对等比级数 $\\sum_{k=0}^{\\infty}t^k=1/(1-t)$ 逐项求导，得到\n\n$$\n\\sum_{k=1}^{\\infty}kt^{k-1}=\\frac1{(1-t)^2}.\n$$\n\n再求一次导数：\n\n$$\n\\sum_{k=2}^{\\infty}k(k-1)t^{k-2}=\\frac2{(1-t)^3}.\n$$\n\n利用 $k^2=k(k-1)+k$，可得\n\n$$\n\\begin{aligned}\n\\sum_{k=1}^{\\infty}k^2t^{k-1}\n&=t\\sum_{k=2}^{\\infty}k(k-1)t^{k-2}+\\sum_{k=1}^{\\infty}kt^{k-1}\\\\\n&=\\frac{2t}{(1-t)^3}+\\frac1{(1-t)^2}\n=\\frac{1+t}{(1-t)^3}.\n\\end{aligned}\n$$\n\n故\n\n$$\nE(X^2)=p\\frac{1+q}{(1-q)^3}=\\frac{2-p}{p^2},\n$$\n\n而一阶矩为 $E(X)=p/(1-q)^2=1/p$。最后用 $D(X)=E(X^2)-[E(X)]^2$，得到\n\n$$\nD(X)=\\frac{2-p}{p^2}-\\frac1{p^2}=\\frac{1-p}{p^2}.\n$$\n\n**易错点：** $X$ 包括导致停机的那个不合格产品，所以取值从 $1$ 开始。若只计此前合格品个数，那是另一个随机变量 $X-1$。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "常见分布数字特征：0—1、二项、几何、超几何、泊松、均匀、正态、指数",
          "常见离散分布：0—1、二项、几何、超几何、泊松"
        ]
      },
      {
        "id": "m1-2000-21",
        "paperQuestionNumber": 21,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "最大似然估计法",
        "type": "analysis",
        "question": "【2000 考研数学一真题 · 第21题】\n**原卷题号：十三** (本题满分6分)\n\n设某种元件的使用寿命 $X$ 的概率密度为\n\n$$\nf (x; \\theta) = \\left\\{ \\begin{array}{l l} 2 \\mathrm {e} ^ {- 2 (x - \\theta)}, & x \\geqslant \\theta , \\\\ 0, & x <   \\theta , \\end{array} \\right.\n$$\n\n其中 $\\theta > 0$ 为未知参数. 又设 $x_{1}, x_{2}, \\dots, x_{n}$ 是 $X$ 的一组样本观测值，求参数 $\\theta$ 的最大似然估计值",
        "correctAnswer": "$\\min_{1\\le i\\le n}x_i$",
        "explanation": "**答案：** 最大似然估计值为 $\\displaystyle \\widehat\\theta_{\\mathrm{ML}}=\\min_{1\\le i\\le n}x_i$。\n\n**解题思路：** 这里参数 $\\theta$ 不仅出现在指数中，还决定密度的取值范围。必须先写出样本对 $\\theta$ 的限制，再判断似然在允许区间内的单调性；最大值可能在边界取得，无需令导数等于零。\n\n**详细解答：** 样本来自题设分布，故各观测值均为正。记最小观测值为\n\n$$\nx_{(1)}=\\min\\{x_1,\\ldots,x_n\\}.\n$$\n\n样本相互独立，似然函数为各密度的乘积。只有每个 $x_i\\ge\\theta$ 时，乘积才非零，因此参数的可行范围是 $0<\\theta\\le x_{(1)}$。具体地，\n\n$$\nL(\\theta)=\n\\begin{cases}\n2^n\\exp\\left(-2\\sum_{i=1}^nx_i+2n\\theta\\right),&0<\\theta\\le x_{(1)},\\\\\n0,&\\theta>x_{(1)}.\n\\end{cases}\n$$\n\n在可行区间内取对数：\n\n$$\n\\ell(\\theta)=n\\ln2-2\\sum_{i=1}^nx_i+2n\\theta,\n\\qquad\\ell'(\\theta)=2n>0.\n$$\n\n所以对数似然及似然都随 $\\theta$ 严格增加，在可行区间的右端点 $\\theta=x_{(1)}$ 取得最大值。因此 $\\widehat\\theta_{\\mathrm{ML}}=x_{(1)}$。\n\n**易错点：** 密度的非零区间是 $x\\ge\\theta$，包含等号，所以 $\\theta=x_{(1)}$ 是允许的参数值。若忽略这个支持条件，只看指数中的 $2n\\theta$，就会错误地认为参数可以无限增大。",
        "difficulty": "中等",
        "tags": [
          "2000真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "最大似然估计法"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-2001",
    "year": 2001,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "2001 早年真题",
    "title": "2001 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 20 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "2001 年全国考研数学一完整原卷真题，包含填空 5 题、选择 5 题与解答 10 题（满分 100 分 · 20 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：2001 年真题及答案解析 https://shuatigo.com/exams/math1/years/2001/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-2001-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二阶常系数齐次线性微分方程",
        "type": "blank",
        "question": "【2001 考研数学一真题 · 第1题】\n设 $y = \\mathrm{e}^{x}\\left(C_{1} \\sin x + C_{2} \\cos x\\right)\\left(C_{1}, C_{2}\\right.$ 为任意常数）为某二阶常系数齐次线性微分方程的通解，则该方程为 ______。",
        "correctAnswer": "$y''-2y'+2y=0$",
        "explanation": "**答案：** $y''-2y'+2y=0$。\n\n**解题思路：** 二阶常系数齐次线性微分方程的实通解中，$e^{\\alpha x}\\sin\\beta x$ 和 $e^{\\alpha x}\\cos\\beta x$ 对应特征根 $\\alpha\\pm i\\beta$。由通解反求特征方程，再还原为微分方程。\n\n**详细解答：** 设方程为 $y''+ay'+by=0$。代入 $y=e^{\\lambda x}$，得到特征方程 $\\lambda^2+a\\lambda+b=0$。题设通解中的指数因子是 $e^x$，三角函数的角频率为 $1$，所以特征根为 $1+i$、$1-i$。相应的首一特征多项式为\n\n$$\n[\\lambda-(1+i)][\\lambda-(1-i)]=(\\lambda-1)^2+1=\\lambda^2-2\\lambda+2.\n$$\n\n因此 $a=-2$、$b=2$，所求方程为 $y''-2y'+2y=0$。方程整体乘以任一非零常数，仍表示同一个微分方程。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二阶常系数齐次线性微分方程"
        ]
      },
      {
        "id": "m1-2001-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "散度与旋度",
        "type": "blank",
        "question": "【2001 考研数学一真题 · 第2题】\n设 $r = \\sqrt{x^2 + y^2 + z^2}$ , 则 $\\operatorname{div}(\\mathbf{grad} r)\\mid_{(1, -2, 2)} = \\underline{\\quad}$ .",
        "correctAnswer": "$\\dfrac23$",
        "explanation": "**答案：** $\\dfrac23$。\n\n**解题思路：** 梯度由三个一阶偏导组成，其散度是三个二阶纯偏导之和。先在 $r>0$ 时求一般表达式，再代入指定点。\n\n**详细解答：** 对 $r=\\sqrt{x^2+y^2+z^2}$，在非原点处，\n\n$$\n\\operatorname{grad}r=\\left(\\frac xr,\\frac yr,\\frac zr\\right).\n$$\n\n以第一项为例，乘积求导给出\n\n$$\n\\frac{\\partial}{\\partial x}\\left(\\frac xr\\right)\n=\\frac1r-\\frac{x}{r^2}\\frac{\\partial r}{\\partial x}\n=\\frac1r-\\frac{x^2}{r^3}.\n$$\n\n另外两项分别为 $1/r-y^2/r^3$ 和 $1/r-z^2/r^3$，所以\n\n$$\n\\operatorname{div}(\\operatorname{grad}r)\n=\\frac3r-\\frac{x^2+y^2+z^2}{r^3}\n=\\frac3r-\\frac{r^2}{r^3}=\\frac2r.\n$$\n\n在 $(1,-2,2)$ 处，$r=\\sqrt{1+4+4}=3$，所求值为 $2/3$。此点不是原点，因此上述求导公式适用。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "散度与旋度"
        ]
      },
      {
        "id": "m1-2001-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二重积分计算：直角坐标、极坐标",
        "type": "blank",
        "question": "【2001 考研数学一真题 · 第3题】\n交换二次积分的积分次序: $\\int_{-1}^{0} \\mathrm{d}y \\int_{2}^{1 - y} f(x, y) \\mathrm{d}x =$ ______.",
        "correctAnswer": "$-\\displaystyle\\int_1^2\\mathrm dx\\int_{1-x}^0 f(x,y)\\,\\mathrm dy$",
        "explanation": "**答案：** $-\\displaystyle\\int_1^2\\mathrm dx\\int_{1-x}^0 f(x,y)\\,\\mathrm dy$。\n\n**解题思路：** 原积分的内层下限大于上限，先交换上下限并提出负号。随后将三角形区域写成先对 $y$ 积分的形式。\n\n**详细解答：** 当 $-1\\le y\\le0$ 时，$1\\le1-y\\le2$，故\n\n$$\n\\int_{-1}^0\\mathrm dy\\int_2^{1-y}f(x,y)\\,\\mathrm dx\n=-\\int_{-1}^0\\mathrm dy\\int_{1-y}^2f(x,y)\\,\\mathrm dx.\n$$\n\n负号后面的积分区域为\n\n$$\nD=\\{(x,y):-1\\le y\\le0,\\ 1-y\\le x\\le2\\}.\n$$\n\n它由直线 $y=0$、$x=2$、$x+y=1$ 围成，顶点为 $(1,0)$、$(2,0)$、$(2,-1)$。固定 $x$ 作竖直截线，$x$ 从 $1$ 到 $2$；每条截线上，$y$ 从斜边 $y=1-x$ 到上边 $y=0$。因此\n\n$$\nD=\\{(x,y):1\\le x\\le2,\\ 1-x\\le y\\le0\\},\n$$\n\n交换积分次序即得答案。交换次序时保留原先提出的负号。\n\n![2001 年解析配图](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2001/22a2c66539239087125cb70b2970d94125442d640c9673f83a009307e54c5fed.jpg)",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二重积分计算：直角坐标、极坐标"
        ]
      },
      {
        "id": "m1-2001-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "逆矩阵：概念、性质、可逆条件",
        "type": "blank",
        "question": "【2001 考研数学一真题 · 第4题】\n设矩阵 $A$ 满足 $A^2 + A - 4E = O$ , 其中 $E$ 为单位矩阵, 则 $(A - E)^{-1} = \\underline{\\quad}$ .",
        "correctAnswer": "$(A-E)^{-1}=\\dfrac12(A+2E)$",
        "explanation": "**答案：** $(A-E)^{-1}=\\dfrac12(A+2E)$。\n\n**解题思路：** 用题设的二次多项式关系，将 $A-E$ 与一个一次多项式的乘积化简为单位矩阵，直接构造逆矩阵。\n\n**详细解答：** 由 $A^2+A-4E=O$，得 $A^2+A=4E$。由于单位矩阵与 $A$ 可交换，\n\n$$\n(A-E)(A+2E)=A^2+2A-A-2E=A^2+A-2E=2E.\n$$\n\n同样，$(A+2E)(A-E)=2E$。于是\n\n$$\n(A-E)\\frac{A+2E}{2}\n=\\frac{A+2E}{2}(A-E)=E.\n$$\n\n这既证明了 $A-E$ 可逆，也按逆矩阵的定义给出其逆矩阵为 $(A+2E)/2$。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "逆矩阵：概念、性质、可逆条件"
        ]
      },
      {
        "id": "m1-2001-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "切比雪夫不等式",
        "type": "blank",
        "question": "【2001 考研数学一真题 · 第5题】\n设随机变量 $X$ 的方差为 2, 则根据切比雪夫不等式有估计 $P\\{|X - E(X)| \\geqslant 2\\} \\leqslant \\underline{\\quad}$ .",
        "correctAnswer": "$\\dfrac12$",
        "explanation": "**答案：** $\\dfrac12$。\n\n**解题思路：** 已知方差时，可用切比雪夫不等式估计偏离均值的概率，将阈值 $2$ 代入。\n\n**详细解答：** 对具有有限方差的随机变量，任意 $\\varepsilon>0$ 均满足\n\n$$\nP\\{|X-E(X)|\\ge\\varepsilon\\}\\le\\frac{D(X)}{\\varepsilon^2}.\n$$\n\n取 $D(X)=2$、$\\varepsilon=2$，得到\n\n$$\nP\\{|X-E(X)|\\ge2\\}\\le\\frac{2}{2^2}=\\frac12.\n$$\n\n$1/2$ 是由方差得到的上界，不要求该概率恰好等于 $1/2$。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "切比雪夫不等式"
        ]
      },
      {
        "id": "m1-2001-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数与函数单调性、极值",
        "type": "choice",
        "question": "【2001 考研数学一真题 · 第6题】\n设函数 $f(x)$ 在定义域内可导，$y=f(x)$ 的图形如下，则导函数 $y=f'(x)$ 的图形为（ ）\n\n![题干 f 图形](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2001/d204f4c9b94d3f324ee2c005bdd513e59c0816c5c59d5b7dd1b731021727da3f.jpg)",
        "correctAnswer": "D",
        "explanation": "**答案：** D；导函数的符号与原函数的增减区间相匹配。\n\n**解题思路：** 判断导函数图形时，看原函数的切线斜率。利用左侧的单调性，以及右侧“增加、减少、再增加”的变化排除选项。\n\n**详细解答：** 题图中 $x<0$ 的分支始终增加，因此其导数满足 $f'(x)\\ge0$。A、C 的左侧分支存在位于横轴下方的部分，表示负导数，与原图不符。\n\n当 $x>0$ 且充分接近 $0$ 时，原函数从低处向上增加，故导数非负；B 的右侧分支在这里位于横轴下方，故 B 也不符合。\n\n右侧原图先增加，在一个极大值点后减少，经过一个极小值点后再次增加。可导函数在这两个极值点的导数为零，相应导数符号依次为正、负、正。D 的右侧分支恰好具有这一变化，故选 D。\n\n**易错点：** 原函数在横轴下方只表示 $f(x)<0$，并不表示 $f'(x)<0$。图中 $x=0$ 不属于所画分支的定义域，不需要在这里补画导数值。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A.\n\n![选项 A](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2001/ea979b497525aeee952ac442eec861aa25a2b459fabd289a37ba456482f69683.jpg)",
          "B.\n\n![选项 B](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2001/ada79bd15b5a570bc5fbeb73119cc67dd7251c4a4cef2c0c8a61858222f6bf3b.jpg)",
          "C.\n\n![选项 C](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2001/be0c86536ba8da8e684128af4a548c6f804336be1177d970457a229a173c2951.jpg)",
          "D.\n\n![选项 D](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2001/9fe86278a50353a837be2e178e22870d161775391196b2248c4d9bbe1472f96e.jpg)"
        ],
        "keyPoints": [
          "导数与函数单调性、极值",
          "导数概念与几何意义（切线、法线）"
        ],
        "hasFigure": true
      },
      {
        "id": "m1-2001-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "空间曲线切线与法平面",
        "type": "choice",
        "question": "【2001 考研数学一真题 · 第7题】\n设函数 $f(x, y)$ 在点 $(0, 0)$ 附近有定义，且 $f_{x}^{\\prime}(0, 0) = 3$ ， $f_{y}^{\\prime}(0, 0) = 1$ ，则（）",
        "correctAnswer": "C",
        "explanation": "**答案：** C；截面曲线的切向量为 $(1,0,3)$。\n\n**解题思路：** 一点处的偏导数足以确定沿坐标方向的截面切向量，却不足以保证二元函数可微。直接参数化平面 $y=0$ 内的截面曲线。\n\n**详细解答：** 将曲线写成 $\\gamma(t)=(t,0,f(t,0))$。由偏导数定义，\n\n$$\n\\left.\\frac{\\mathrm d}{\\mathrm dt}f(t,0)\\right|_{t=0}=f_x'(0,0)=3,\n$$\n\n所以 $\\gamma'(0)=(1,0,3)$，该向量非零，故 C 成立。D 的 $(3,0,1)$ 与 $(1,0,3)$ 不成比例，不能表示该切线方向。\n\nA 所写的全微分只有在函数可微时才能保证成立。偏导存在不能推出可微，例如令\n\n$$\nf(x,y)=\\begin{cases}\n3x+y+\\dfrac{xy}{\\sqrt{x^2+y^2}},&(x,y)\\ne(0,0),\\\\\n0,&(x,y)=(0,0).\n\\end{cases}\n$$\n\n沿坐标轴求偏导仍得 $f_x'(0,0)=3$、$f_y'(0,0)=1$，但沿 $x=y=t$，线性近似余项满足\n\n$$\n\\frac{f(t,t)-3t-t}{\\sqrt{t^2+t^2}}=\\frac12,\n$$\n\n不趋于零，故函数在原点不可微，A 不一定成立。\n\nB 也不成立：即使取可微函数 $f(x,y)=3x+y$，曲面法向量可取 $(-3,-1,1)$，而 $(3,1,1)$ 与已知切向量 $(1,0,3)$ 的点积为 $6$，不垂直，不能是法向量。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\mathrm{d}z\\bigg|_{(0,0)} = 3\\mathrm{d}x + \\mathrm{d}y.$",
          "B. 曲面 $z = f(x, y)$ 在点 $(0, 0, f(0, 0))$ 的法向量为 $(3, 1, 1)$ .",
          "C. 曲线 $\\left\\{ \\begin{array}{l}z = f(x,y),\\\\ y = 0 \\end{array} \\right.$ 在点(0,0， $f(0,0)$ ）的切向量为(1,0,3).",
          "D. 曲线 $\\left\\{ \\begin{array}{l} z = f(x, y), \\\\ y = 0 \\end{array} \\right.$ ，在点 $(0, 0, f(0, 0))$ 的切向量为 $(3, 0, 1)$ ."
        ],
        "keyPoints": [
          "空间曲线切线与法平面",
          "偏导数概念与计算",
          "全微分概念、计算与存在条件"
        ]
      },
      {
        "id": "m1-2001-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数概念与几何意义（切线、法线）",
        "type": "choice",
        "question": "【2001 考研数学一真题 · 第8题】\n设 $f(0) = 0$ , 则 $f(x)$ 在点 $x = 0$ 可导的充要条件为( )",
        "correctAnswer": "B",
        "explanation": "**答案：** B；该极限存在当且仅当 $f'(0)$ 存在。\n\n**解题思路：** 因为 $f(0)=0$，可导等价于双侧差商 $f(t)/t$ 有有限极限。找一个零点附近可逆、能覆盖两侧邻域的代换，将选项化成该差商。\n\n**详细解答：** 对 B 令 $t=1-e^h$。当 $h\\to0$ 时，$t\\to0$，且\n\n$$\n\\frac th=\\frac{1-e^h}{h}\\longrightarrow-1.\n$$\n\n于是\n\n$$\n\\frac{f(1-e^h)}h=\\frac{f(t)-f(0)}t\\frac th.\n$$\n\n如果 $f'(0)$ 存在，右侧极限为 $-f'(0)$，所以 B 的极限存在。反过来，代换 $t=1-e^h$ 在零点附近严格单调且可逆，逆变换为 $h=\\ln(1-t)$，覆盖 $t=0$ 两侧的邻域，并且 $h/t\\to-1$。若 B 的极限为 $L$，则\n\n$$\n\\frac{f(t)-f(0)}t\n=\\frac{f(1-e^h)}h\\frac ht\\longrightarrow-L,\n$$\n\n故 $f'(0)$ 存在。两个方向都成立，B 是充要条件。\n\n对其余选项，用以下反例说明它们不充分：\n\n- A：取 $f(x)=|x|$，其在零点不可导，但 $f(1-\\cos h)/h^2=(1-\\cos h)/h^2\\to1/2$。这个代换只检查非负自变量。\n- C：仍取 $f(x)=|x|$。由 $h-\\sin h=h^3/6+o(h^3)$，可得 $|h-\\sin h|/h^2\\to0$，所以极限存在却不能保证可导。\n- D：取 $f(0)=0$、$f(x)=1$（$x\\ne0$）。当 $h\\ne0$ 时 $f(2h)-f(h)=0$，故极限为零，但 $f$ 在零点不连续，更不可导。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $\\lim_{h\\to 0}\\frac{1}{h^2} f(1 - \\cos h)$ 存在.",
          "B. $\\lim_{h\\to 0}\\frac{1}{h} f(1 - \\mathrm{e}^h)$ 存在.",
          "C. $\\lim_{h\\to 0}\\frac{1}{h^2} f(h - \\sin h)$ 存在.",
          "D. $\\lim_{h\\to 0}\\frac{1}{h} [f(2h) - f(h)]$ 存在."
        ],
        "keyPoints": [
          "导数概念与几何意义（切线、法线）",
          "两个重要极限及其应用"
        ]
      },
      {
        "id": "m1-2001-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "相似变换与相似矩阵",
        "type": "choice",
        "question": "【2001 考研数学一真题 · 第9题】\n设 $\\mathbf{A} = \\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & 1 & 1 & 1 \\\\ 1 & 1 & 1 & 1 \\\\ 1 & 1 & 1 & 1 \\end{pmatrix}, \\mathbf{B} = \\begin{pmatrix} 4 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$ , 则 $\\mathbf{A}$ 与 $\\mathbf{B}(\\quad)$",
        "correctAnswer": "A",
        "explanation": "**答案：** A；$A$ 与 $B$ 既相似又合同。\n\n**解题思路：** 全为 $1$ 的矩阵将各坐标之和重复四次，容易找到特征值及其特征空间。再用实对称矩阵可正交对角化的性质，建立相似和合同关系。\n\n**详细解答：** 令 $u=(1,1,1,1)^T$，则 $Au=4u$。若 $v=(v_1,v_2,v_3,v_4)^T$ 满足 $v_1+v_2+v_3+v_4=0$，则 $Av=0$。这一条独立线性约束给出的空间维数为 $3$，所以 $A$ 的特征值为 $4,0,0,0$。\n\n取第一列为 $u/2$，其余三列为零特征空间的一组标准正交基，组成正交矩阵 $Q$，则\n\n$$\nQ^TAQ=\\operatorname{diag}(4,0,0,0)=B.\n$$\n\n因为 $Q^{-1}=Q^T$，该等式既是 $Q^{-1}AQ=B$ 的相似关系，也是 $Q^TAQ=B$ 的合同关系，故选 A。\n\n**易错点：** 一般矩阵仅有相同特征值，不能保证相似。本题还用到实对称性，从而能构造完整的正交特征向量组。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 合同且相似.",
          "B. 合同但不相似",
          "C. 不合同但相似.",
          "D. 不合同且不相似."
        ],
        "keyPoints": [
          "相似变换与相似矩阵",
          "合同变换与合同矩阵",
          "实对称矩阵的相似对角矩阵"
        ]
      },
      {
        "id": "m1-2001-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "相关系数及基本性质",
        "type": "choice",
        "question": "【2001 考研数学一真题 · 第10题】\n将一枚硬币重复掷 $n$ 次, 以 $X$ 和 $Y$ 分别表示正面向上和反面向上的次数, 则 $X$ 和 $Y$ 的相关系数等于( )",
        "correctAnswer": "A",
        "explanation": "**答案：** A；$\\rho_{XY}=-1$。\n\n**解题思路：** 每次抛掷只能出现正面或反面，两种次数之和固定；一种次数增加，另一种等量减少，形成斜率为负的确定线性关系。\n\n**详细解答：** $n$ 次抛掷始终满足 $X+Y=n$，故 $Y=n-X$。由方差和协方差的性质，\n\n$$\nD(Y)=D(n-X)=D(X),\\qquad\n\\operatorname{Cov}(X,Y)=\\operatorname{Cov}(X,n-X)=-D(X).\n$$\n\n在通常的非退化硬币试验中，$n\\ge1$ 且正面概率 $0<p<1$，从而 $D(X)=np(1-p)>0$。所以\n\n$$\n\\rho_{XY}\n=\\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{D(X)D(Y)}}\n=\\frac{-D(X)}{D(X)}=-1.\n$$\n\n也可使用结论：非退化随机变量满足 $Y=aX+b$ 时，相关系数为 $a$ 的符号。本题 $a=-1$，同样得到 $-1$。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. - 1.",
          "B. 0.",
          "C. $\\frac{1}{2}$ .",
          "D. 1."
        ],
        "keyPoints": [
          "相关系数及基本性质"
        ]
      },
      {
        "id": "m1-2001-11",
        "paperQuestionNumber": 11,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "分部积分法（不定积分、定积分）",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第11题】\n**原卷题号：三** (本题满分6分)\n\n求 $\\int \\frac{\\arctan\\mathrm{e}^x}{\\mathrm{e}^{2x}}\\mathrm{d}x.$",
        "correctAnswer": "$-\\frac{\\arctan e^x}{2e^{2x}}-\\frac1{2e^x}-\\frac12\\arctan e^x+C.$",
        "explanation": "**答案：**\n\n$$\n\\int\\frac{\\arctan e^x}{e^{2x}}\\,\\mathrm dx\n=-\\frac{\\arctan e^x}{2e^{2x}}-\\frac1{2e^x}-\\frac12\\arctan e^x+C.\n$$\n\n**解题思路：** 令 $t=e^x$，将积分化为有理函数与 $\\arctan t$ 的乘积。分部积分后，余下的有理函数可拆成两个基本积分。\n\n**详细解答：** 令 $t=e^x>0$，则 $\\mathrm dt=t\\,\\mathrm dx$，$\\mathrm dx=\\mathrm dt/t$，故\n\n$$\nI=\\int\\frac{\\arctan t}{t^3}\\,\\mathrm dt.\n$$\n\n用分部积分公式 $\\int u\\,\\mathrm dv=uv-\\int v\\,\\mathrm du$，取\n\n$$\nu=\\arctan t,\\quad \\mathrm du=\\frac{\\mathrm dt}{1+t^2},\\quad\n\\mathrm dv=t^{-3}\\,\\mathrm dt,\\quad v=-\\frac1{2t^2}.\n$$\n\n得到\n\n$$\nI=-\\frac{\\arctan t}{2t^2}+\\frac12\\int\\frac1{t^2(1+t^2)}\\,\\mathrm dt.\n$$\n\n拆分剩余分式，\n\n$$\n\\frac1{t^2(1+t^2)}=\\frac1{t^2}-\\frac1{1+t^2}.\n$$\n\n利用 $\\int t^{-2}\\mathrm dt=-t^{-1}$、$\\int(1+t^2)^{-1}\\mathrm dt=\\arctan t$，得\n\n$$\nI=-\\frac{\\arctan t}{2t^2}-\\frac1{2t}-\\frac12\\arctan t+C.\n$$\n\n代回 $t=e^x$ 即得答案。\n\n也可直接取 $u=\\arctan e^x$、$\\mathrm dv=e^{-2x}\\mathrm dx$ 做分部积分。此时 $v=-e^{-2x}/2$，$\\mathrm du=e^x\\mathrm dx/(1+e^{2x})$，故\n\n$$\nI=-\\frac{\\arctan e^x}{2e^{2x}}\n+\\frac12\\int\\frac{e^{-x}}{1+e^{2x}}\\,\\mathrm dx.\n$$\n\n余下积分令 $t=e^x$ 后仍化为 $\\frac12\\int[t^{-2}-(1+t^2)^{-1}]\\mathrm dt$，得到同一结果。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "分部积分法（不定积分、定积分）",
          "换元积分法（不定积分、定积分）",
          "有理函数、三角函数有理式、简单无理函数积分"
        ]
      },
      {
        "id": "m1-2001-12",
        "paperQuestionNumber": 12,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元复合函数一阶、二阶偏导数",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第12题】\n**原卷题号：四** (本题满分6分)\n\n设函数 $z = f(x,y)$ 在点(1,1)处可微，且 $f(1,1) = 1, \\left.\\frac{\\partial f}{\\partial x}\\right|_{(1,1)} = 2, \\left.\\frac{\\partial f}{\\partial y}\\right|_{(1,1)} = 3, \\varphi(x) = f(x,f(x,x))$ 求 $\\frac{\\mathrm{d}}{\\mathrm{d}x}\\varphi^3 (x)\\Bigg|_{x = 1}.$",
        "correctAnswer": "$51$",
        "explanation": "**答案：** $\\left.\\dfrac{\\mathrm d}{\\mathrm dx}\\varphi^3(x)\\right|_{x=1}=51$。\n\n**解题思路：** 内层 $f(x,x)$ 和外层 $f(x,f(x,x))$ 在 $x=1$ 时都回到 $(1,1)$。使用该点可微所给出的线性近似，先求内层增量，再求外层增量，最后对三次方求导。\n\n**详细解答：** 可微的定义给出，当 $(u,v)\\to(0,0)$ 时，\n\n$$\nf(1+u,1+v)=1+2u+3v+o\\left(\\sqrt{u^2+v^2}\\right).\n$$\n\n令 $g(x)=f(x,x)$，代入 $u=v=h$，得到\n\n$$\ng(1+h)=1+2h+3h+o(|h|)=1+5h+o(h).\n$$\n\n这里 $o(h)$ 表示余项除以 $h$ 趋于零。因此 $g(1)=1$、$g'(1)=5$。再将外层增量写为 $u=h$、$v=g(1+h)-1=5h+o(h)$，其向量长度为 $O(|h|)$，故外层的可微余项也是 $o(h)$。于是\n\n$$\n\\begin{aligned}\n\\varphi(1+h)&=f(1+h,g(1+h))\\\\\n&=1+2h+3[5h+o(h)]+o(h)\\\\\n&=1+17h+o(h).\n\\end{aligned}\n$$\n\n因此 $\\varphi(1)=1$、$\\varphi'(1)=17$，一元函数的求导法则给出\n\n$$\n(\\varphi^3)'(1)=3\\varphi^2(1)\\varphi'(1)=3\\cdot1^2\\cdot17=51.\n$$\n\n**易错点：** 题设只说明 $f$ 在 $(1,1)$ 可微。此推导直接用该点的微分展开，不额外假定邻域内偏导数处处存在或连续。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "多元复合函数一阶、二阶偏导数"
        ]
      },
      {
        "id": "m1-2001-13",
        "paperQuestionNumber": 13,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "简单函数间接幂级数展开",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第13题】\n**原卷题号：五** (本题满分8分)\n\n设 $f(x) = \\left\\{ \\begin{array}{ll} \\frac{1 + x^2}{x}\\arctan x, & x \\neq 0, \\\\ 1, & x = 0, \\end{array} \\right.$ 试将 $f(x)$ 展开成 $x$ 的幂级数，并求级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{1 - 4n^2}$ 的和.",
        "correctAnswer": "$f(x)=1+2\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{1-4n^2}x^{2n},\\qquad -1\\le x\\le1.$；收敛半径为 $1$，两个端点均绝对收敛；$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{1-4n^2}=\\frac\\pi4-\\frac12$",
        "explanation": "#### （1）展开成幂级数\n\n**答案：**\n\n$$\nf(x)=1+2\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{1-4n^2}x^{2n},\\qquad -1\\le x\\le1.\n$$\n\n收敛半径为 $1$，两个端点均绝对收敛。\n\n**解题思路：** $\\arctan x$ 的导数可展开为几何级数，再逐项积分。先除以 $x$，再乘以 $1+x^2$，合并相同幂次的系数。\n\n**详细解答：** 当 $|x|<1$ 时，\n\n$$\n\\frac1{1+x^2}=\\sum_{n=0}^{\\infty}(-1)^n x^{2n}.\n$$\n\n幂级数在收敛区间内部可逐项积分。从 $0$ 积分到 $x$，利用 $\\arctan0=0$，得\n\n$$\n\\arctan x=\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}x^{2n+1}.\n$$\n\n因此对 $0<|x|<1$，\n\n$$\nf(x)=(1+x^2)\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}x^{2n}.\n$$\n\n常数项为 $1$。对 $n\\ge1$，$x^{2n}$ 的系数是\n\n$$\n\\frac{(-1)^n}{2n+1}+\\frac{(-1)^{n-1}}{2n-1}\n=(-1)^n\\frac{-2}{4n^2-1}\n=\\frac{2(-1)^n}{1-4n^2}.\n$$\n\n故得到答案中的级数。在 $x=0$ 时，级数等于 $1$，与题设 $f(0)$ 一致。\n\n在 $x=\\pm1$ 时，非恒定项的绝对值为 $2/(4n^2-1)$，与 $1/n^2$ 同阶，故绝对收敛。由幂级数的端点连续性定理（阿贝尔定理），级数的端点和等于函数的相应连续极限，所以等式可延伸到 $[-1,1]$。当 $|x|>1$ 时，通项绝对值 $2|x|^{2n}/(4n^2-1)$ 不趋于零，级数发散，因此收敛半径确为 $1$。\n\n#### （2）求数项级数的和\n\n**答案：** $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{1-4n^2}=\\frac\\pi4-\\frac12$。\n\n**解题思路：** 所求级数是上一问展开式在 $x=1$ 时非恒定部分的一半，确认端点可代入后，用函数值求和。\n\n**详细解答：** 上一问已证明 $x=1$ 时展开式成立，故\n\n$$\nf(1)=1+2\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{1-4n^2}.\n$$\n\n由定义 $f(1)=2\\arctan1=\\pi/2$。设所求和为 $S$，则 $\\pi/2=1+2S$，所以\n\n$$\nS=\\frac12\\left(\\frac\\pi2-1\\right)=\\frac\\pi4-\\frac12.\n$$",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "简单函数间接幂级数展开",
          "幂级数和函数计算与数项级数求和",
          "幂级数性质：连续性、逐项求导、逐项积分"
        ]
      },
      {
        "id": "m1-2001-14",
        "paperQuestionNumber": 14,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "斯托克斯公式计算曲线积分",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第14题】\n**原卷题号：六** (本题满分7分)\n\n计算 $I = \\oint_{L}(y^{2} - z^{2})\\mathrm{d}x + (2z^{2} - x^{2})\\mathrm{d}y + (3x^{2} - y^{2})\\mathrm{d}z,$ 其中 $L$ 是平面 $x + y + z = 2$ 与柱面 $|x| + |y| = 1$ 的交线，从 $z$ 轴正向看去， $L$ 为逆时针方向.",
        "correctAnswer": "$I=-24$",
        "explanation": "**答案：** $I=-24$。\n\n**解题思路：** 空间闭曲线是平面片的边界，用斯托克斯公式将线积分化为曲面积分。投影区域是关于坐标轴对称的菱形，奇函数项的积分为零。\n\n**详细解答：** 令 $\\mathbf F=(P,Q,R)=(y^2-z^2,2z^2-x^2,3x^2-y^2)$。取平面 $z=2-x-y$ 上以 $L$ 为边界的平面片 $\\Sigma$。从 $z$ 轴正向看 $L$ 为逆时针，按右手法则取向上的单位法向量\n\n$$\n\\mathbf n=\\frac{(1,1,1)}{\\sqrt3}.\n$$\n\n$\\mathbf F$ 的各分量为多项式，偏导连续；$L$ 为分段光滑闭曲线，因此可用斯托克斯公式：\n\n$$\nI=\\iint_\\Sigma(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,\\mathrm dS.\n$$\n\n逐个计算旋度分量，\n\n$$\n\\nabla\\times\\mathbf F=(R_y-Q_z,P_z-R_x,Q_x-P_y)\n=(-2y-4z,-2z-6x,-2x-2y),\n$$\n\n所以\n\n$$\n(\\nabla\\times\\mathbf F)\\cdot\\mathbf n=-\\frac2{\\sqrt3}(4x+2y+3z).\n$$\n\n投影区域为 $D=\\{(x,y):|x|+|y|\\le1\\}$。因 $z_x=z_y=-1$，面积元为\n\n$$\n\\mathrm dS=\\sqrt{1+z_x^2+z_y^2}\\,\\mathrm dx\\mathrm dy=\\sqrt3\\,\\mathrm dx\\mathrm dy.\n$$\n\n代入 $z=2-x-y$，得到\n\n$$\nI=-2\\iint_D[4x+2y+3(2-x-y)]\\,\\mathrm dx\\mathrm dy\n=-2\\iint_D(x-y+6)\\,\\mathrm dx\\mathrm dy.\n$$\n\n$D$ 关于两条坐标轴分别对称，所以 $\\iint_Dx\\,\\mathrm dx\\mathrm dy=0$、$\\iint_Dy\\,\\mathrm dx\\mathrm dy=0$。菱形的两条对角线长度均为 $2$，面积为 $2\\cdot2/2=2$。因此 $I=-2\\cdot6\\cdot2=-24$。\n\n**易错点：** 曲线方向决定法向量的正负；若误取向下法向量，整个积分会变号。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "斯托克斯公式计算曲线积分"
        ]
      },
      {
        "id": "m1-2001-15",
        "paperQuestionNumber": 15,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第15题】\n**原卷题号：七** (本题满分7分)\n\n设 $y = f(x)$ 在 $(-1, 1)$ 内具有二阶连续导数且 $f''(x) \\neq 0$ ，试证：\n\n(1) 对于 $(-1, 1)$ 内的任一 $x \\neq 0$ , 存在唯一的 $\\theta(x) \\in (0, 1)$ , 使 $f(x) = f(0) + xf'(\\theta(x)x)$ 成立;  \n(2) $\\lim_{x \\to 0} \\theta(x) = \\frac{1}{2}$ .",
        "correctAnswer": "$\\frac12$",
        "explanation": "#### （1）证明中值参数存在且唯一\n\n**答案：** 每个 $x\\in(-1,1)\\setminus\\{0\\}$ 都对应唯一的 $\\theta(x)\\in(0,1)$，使 $f(x)=f(0)+xf'(\\theta(x)x)$。\n\n**解题思路：** 拉格朗日中值定理给出存在性；$f''$ 连续且从不等于零，保证其符号固定，从而 $f'$ 严格单调，得到唯一性。\n\n**详细解答：** 固定 $x\\ne0$。连接 $0$ 与 $x$ 的闭区间包含于 $(-1,1)$，$f$ 在其中连续、内部可导。由拉格朗日中值定理，存在介于 $0$ 与 $x$ 之间的 $c$，使\n\n$$\nf(x)-f(0)=xf'(c).\n$$\n\n无论 $x$ 正负，$\\theta=c/x$ 均满足 $0<\\theta<1$，所以 $c=\\theta x$，等式成立。\n\n由于 $f''$ 连续，如果既取正值又取负值，介值定理将迫使它在某点等于零，与题设矛盾。所以 $f''$ 恒正或恒负。对任意 $a<b$，给 $f'$ 使用中值定理，\n\n$$\nf'(b)-f'(a)=f''(d)(b-a),\\qquad d\\in(a,b).\n$$\n\n右侧始终严格为正或严格为负，故 $f'$ 严格单调。方程 $f'(c)=[f(x)-f(0)]/x$ 至多有一个解 $c$，从而 $\\theta=c/x$ 也唯一。\n\n#### （2）证明参数的极限\n\n**答案：** $\\displaystyle\\lim_{x\\to0}\\theta(x)=\\dfrac12$。\n\n**解题思路：** 比较 $f(x)$ 的二阶泰勒余项与 $f'(\\theta x)$ 的一阶增量，将 $\\theta$ 表示为两个趋向同一非零值的二阶导数之比。\n\n**详细解答：** 由二阶泰勒公式，存在介于 $0$ 与 $x$ 之间的 $\\xi_x$，使\n\n$$\nf(x)-f(0)=xf'(0)+\\frac{x^2}{2}f''(\\xi_x).\n$$\n\n与第一问的等式比较，再除以 $x\\ne0$，得到\n\n$$\nf'(\\theta(x)x)-f'(0)=\\frac x2f''(\\xi_x).\n$$\n\n给 $f'$ 使用中值定理，存在介于 $0$ 与 $\\theta(x)x$ 之间的 $\\eta_x$，使\n\n$$\nf'(\\theta(x)x)-f'(0)=\\theta(x)x f''(\\eta_x).\n$$\n\n由 $x\\ne0$、$f''(\\eta_x)\\ne0$，可得\n\n$$\n\\theta(x)=\\frac{f''(\\xi_x)}{2f''(\\eta_x)}.\n$$\n\n因为 $|\\xi_x|\\le|x|$、$|\\eta_x|<|x|$，当 $x\\to0$ 时二者均趋于零。$f''$ 在零点连续且 $f''(0)\\ne0$，因此\n\n$$\n\\lim_{x\\to0}\\theta(x)=\\frac{f''(0)}{2f''(0)}=\\frac12.\n$$",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "导数与函数单调性、极值"
        ]
      },
      {
        "id": "m1-2001-16",
        "paperQuestionNumber": 16,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分方程简单应用",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第16题】\n**原卷题号：八** (本题满分8分)\n\n设有一高度为 $h(t)$ （ $t$ 为时间）的雪堆在融化过程中，其侧面满足方程 $z = h(t) - \\frac{2(x^2 + y^2)}{h(t)}$ （设长度单位为厘米，时间单位为小时），已知体积减少的速率与侧面积成正比（比例系数0.9），问高度为\n\n130（厘米）的雪堆全部融化需多少小时？",
        "correctAnswer": "全部融化需要 $100$ 小时",
        "explanation": "**答案：** 全部融化需要 $100$ 小时。\n\n**解题思路：** 将每一时刻的高度 $h$ 暂看作固定参数，求体积 $V(h)$ 和侧面积 $S(h)$。用 $\\mathrm dV/\\mathrm dt=-0.9S$ 和链式法则，建立高度的微分方程。\n\n**详细解答：** 尚未完全融化时 $h=h(t)>0$。令 $r^2=x^2+y^2$，侧面为 $z=h-2r^2/h$，与地面 $z=0$ 相交时 $r=h/\\sqrt2$。在高度 $z$ 处，圆盘截面的半径平方为\n\n$$\nr^2=\\frac{h^2-hz}{2},\\qquad0\\le z\\le h.\n$$\n\n用截面积积分求体积：\n\n$$\nV(h)=\\int_0^h\\frac\\pi2(h^2-hz)\\,\\mathrm dz\n=\\frac\\pi2\\left(h^3-\\frac{h^3}2\\right)=\\frac{\\pi h^3}{4}.\n$$\n\n求侧面积时，$h$ 对空间变量是常数，因此 $z_x=-4x/h$、$z_y=-4y/h$。用曲面面积公式并转为极坐标，$\\mathrm dx\\mathrm dy=r\\,\\mathrm dr\\mathrm d\\theta$，得到\n\n$$\n\\begin{aligned}\nS(h)&=\\iint_{x^2+y^2\\le h^2/2}\\sqrt{1+\\frac{16(x^2+y^2)}{h^2}}\\,\\mathrm dx\\mathrm dy\\\\\n&=2\\pi\\int_0^{h/\\sqrt2}r\\sqrt{1+\\frac{16r^2}{h^2}}\\,\\mathrm dr.\n\\end{aligned}\n$$\n\n令 $u=1+16r^2/h^2$，则 $r\\,\\mathrm dr=(h^2/32)\\mathrm du$，上下限变为 $1$、$9$，所以\n\n$$\nS(h)=\\frac{\\pi h^2}{16}\\int_1^9\\sqrt u\\,\\mathrm du\n=\\frac{\\pi h^2}{16}\\cdot\\frac23(9^{3/2}-1)\n=\\frac{13\\pi h^2}{12}.\n$$\n\n体积减少意味着导数为负，故题设给出 $\\mathrm dV/\\mathrm dt=-0.9S(h)$。代入并使用链式法则，\n\n$$\n\\frac{3\\pi h^2}{4}h'(t)=-\\frac9{10}\\frac{13\\pi h^2}{12}.\n$$\n\n在 $h>0$ 时约去 $\\pi h^2$，得到 $h'(t)=-13/10$。取开始融化为 $t=0$，由 $h(0)=130$，得\n\n$$\nh(t)=130-\\frac{13}{10}t.\n$$\n\n令高度第一次达到零，即 $130-13t/10=0$，解得 $t=100$ 小时。\n\n**易错点：** 题设速率与侧面积成正比，因此面积只包含侧面；$\\mathrm dV/\\mathrm dt$ 必须带负号。约去 $h^2$ 的步骤用于完成融化之前的 $h>0$ 阶段，再由解求达到零高度的时间。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分方程简单应用",
          "多元积分几何应用：面积、体积、曲面面积、弧长"
        ]
      },
      {
        "id": "m1-2001-17",
        "paperQuestionNumber": 17,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "齐次线性方程组基础解系、通解、解空间",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第17题】\n**原卷题号：九** (本题满分6分)\n\n设 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{s}$ 为线性方程组 $Ax = 0$ 的一个基础解系， $\\boldsymbol {\\beta}_1 = t_1\\boldsymbol {\\alpha}_1 + t_2\\boldsymbol {\\alpha}_2,\\boldsymbol {\\beta}_2 = t_1\\boldsymbol {\\alpha}_2 + t_2\\boldsymbol {\\alpha}_3,\\dots ,$ $\\boldsymbol {\\beta}_s = t_1\\boldsymbol {\\alpha}_s + t_2\\boldsymbol {\\alpha}_1$ ，其中 $t_1,t_2$ 为实常数．试问 $t_1,t_2$ 满足什么关系时， $\\boldsymbol {\\beta}_1,\\boldsymbol {\\beta}_2,\\dots ,\\boldsymbol {\\beta}_s$ 也为 $Ax = 0$ 的一个基础解系.",
        "correctAnswer": "$t_1^s+(-1)^{s+1}t_2^s\\ne0$；对实数参数，等价地说：$s$ 为奇数时 $t_1\\ne-t_2$；$s$ 为偶数时同时要求 $t_1\\ne t_2$、$t_1\\ne-t_2$；$s=1$ 时条件为 $t_1+t_2\\ne0$",
        "explanation": "**答案：** $t_1^s+(-1)^{s+1}t_2^s\\ne0$。对实数参数，等价地说：$s$ 为奇数时 $t_1\\ne-t_2$；$s$ 为偶数时同时要求 $t_1\\ne t_2$、$t_1\\ne-t_2$。$s=1$ 时条件为 $t_1+t_2\\ne0$。\n\n**解题思路：** 新向量都是旧基础解系的线性组合，仍是齐次方程的解。新旧向量数量相同，新向量成为基础解系的关键是线性无关，等价于坐标变换矩阵可逆。\n\n**详细解答：** 设 $A$ 有 $n$ 列，记 $N=(\\alpha_1,\\ldots,\\alpha_s)$，则 $N$ 为 $n\\times s$ 矩阵，其列向量线性无关。先考虑 $s\\ge2$，定义 $s\\times s$ 循环移位矩阵 $C$，使\n\n$$\nCe_i=e_{i+1}\\ (1\\le i<s),\\qquad Ce_s=e_1,\n$$\n\n其中 $e_i$ 为 $s$ 维标准基向量。新向量组满足\n\n$$\n(\\beta_1,\\ldots,\\beta_s)=NM,\\qquad M=t_1E_s+t_2C.\n$$\n\n由于 $AN=O$，有 $A(NM)=O$，即每个 $\\beta_i$ 都是解。对任意系数列向量 $c$，\n\n$$\n\\sum_{i=1}^s c_i\\beta_i=0\n\\quad\\Longleftrightarrow\\quad NMc=0\n\\quad\\Longleftrightarrow\\quad Mc=0.\n$$\n\n最后一步用了 $N$ 的列向量线性无关。因此新向量线性无关当且仅当 $M$ 可逆。它们共有 $s$ 个，此时恰好构成原解空间的另一组基。\n\n计算 $M$ 的行列式：各列只有主对角位置的 $t_1$ 和循环位置的 $t_2$ 可能非零。展开时，如果有一列选择循环位置，为避免与相邻列所选行重复，下一列也必须选循环位置；沿循环继续，所有列都必须选循环位置。因此只有两项：全选对角线给出 $t_1^s$；全选循环位置给出 $s$ 循环置换对应的 $(-1)^{s-1}t_2^s$。故\n\n$$\n\\det M=t_1^s+(-1)^{s-1}t_2^s=t_1^s+(-1)^{s+1}t_2^s.\n$$\n\n要求该值非零。$s$ 为奇数时，$t_1^s+t_2^s=0$ 等价于 $t_1=-t_2$；$s$ 为偶数时，$t_1^s-t_2^s=0$ 等价于 $|t_1|=|t_2|$，即 $t_1=t_2$ 或 $t_1=-t_2$。排除这些情形即得答案。\n\n若 $s=1$，直接有 $\\beta_1=(t_1+t_2)\\alpha_1$。因 $\\alpha_1\\ne0$，它仍为基础解系当且仅当 $t_1+t_2\\ne0$，与统一公式一致。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "齐次线性方程组基础解系、通解、解空间",
          "向量组线性相关与线性无关：概念、性质、判别",
          "行列式计算：性质化简、按行按列展开"
        ]
      },
      {
        "id": "m1-2001-18",
        "paperQuestionNumber": 18,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "相似变换与相似矩阵",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第18题】\n**原卷题号：十** (本题满分8分)\n\n已知3阶矩阵 $A$ 与3维向量 $\\boldsymbol{x}$ ，使得向量组 $x,Ax,A^2 x$ 线性无关，且满足\n\n$$\n\\boldsymbol {A} ^ {3} \\boldsymbol {x} = 3 \\boldsymbol {A} \\boldsymbol {x} - 2 \\boldsymbol {A} ^ {2} \\boldsymbol {x}.\n$$\n\n(1) 记 $P = (x, Ax, A^2 x)$ , 求 3 阶矩阵 $\\boldsymbol{B}$ , 使 $A = PBP^{-1}$ ;  \n(2) 计算行列式 $|A + E|$ .",
        "correctAnswer": "$B=\\begin{pmatrix}0&0&0\\\\1&0&3\\\\0&1&-2\\end{pmatrix}$；-4=|A+E|",
        "explanation": "#### （1）求相似变换中的矩阵\n\n**答案：** $B=\\begin{pmatrix}0&0&0\\\\1&0&3\\\\0&1&-2\\end{pmatrix}$。\n\n**解题思路：** $P$ 的三列线性无关，构成三维空间的一组基。$B$ 的各列就是 $A$ 作用于这些基向量后，相对于该基的坐标。\n\n**详细解答：** 由于 $x,Ax,A^2x$ 线性无关，$P=(x,Ax,A^2x)$ 可逆。所求 $A=PBP^{-1}$ 等价于 $AP=PB$。分别考察 $AP$ 的三列：\n\n$$\nAx=0x+1Ax+0A^2x,\n$$\n\n$$\nA(Ax)=A^2x=0x+0Ax+1A^2x,\n$$\n\n$$\nA(A^2x)=A^3x=0x+3Ax-2A^2x.\n$$\n\n将三组系数按列排列，得到\n\n$$\nAP=P\\begin{pmatrix}0&0&0\\\\1&0&3\\\\0&1&-2\\end{pmatrix}=PB.\n$$\n\n右乘 $P^{-1}$ 即得所需的 $A=PBP^{-1}$。\n\n#### （2）求行列式\n\n**答案：** $|A+E|=-4$。\n\n**解题思路：** $A+E$ 与 $B+E$ 相似，故行列式相同。直接计算 $B+E$ 的行列式，还可以用特征值乘积验证。\n\n**详细解答：** 第一问给出\n\n$$\nA+E=PBP^{-1}+PEP^{-1}=P(B+E)P^{-1}.\n$$\n\n由行列式乘法公式，$|A+E|=|P|\\,|B+E|\\,|P^{-1}|=|B+E|$，因此\n\n$$\n|A+E|=\\begin{vmatrix}1&0&0\\\\1&1&3\\\\0&1&-1\\end{vmatrix}\n=\\begin{vmatrix}1&3\\\\1&-1\\end{vmatrix}=-1-3=-4.\n$$\n\n也可计算特征多项式：\n\n$$\n|\\lambda E-B|\n=\\lambda\\begin{vmatrix}\\lambda&-3\\\\-1&\\lambda+2\\end{vmatrix}\n=\\lambda(\\lambda^2+2\\lambda-3)=\\lambda(\\lambda+3)(\\lambda-1).\n$$\n\n所以 $A$ 的特征值为 $0,-3,1$，$A+E$ 的特征值为 $1,-2,2$，乘积仍为 $-4$。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "相似变换与相似矩阵",
          "行列式计算：性质化简、按行按列展开",
          "向量在基下坐标"
        ]
      },
      {
        "id": "m1-2001-19",
        "paperQuestionNumber": 19,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维离散型随机变量：联合、边缘、条件分布",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第19题】\n**原卷题号：十一** (本题满分7分)\n\n设某班车起点站上客人数 $X$ 服从参数为 $\\lambda (\\lambda >0)$ 的泊松分布，每位乘客在中途下车的概率为 $p(0 <   p <   1)$ ，且中途下车与否相互独立．以 $Y$ 表示在中途下车的人数，求：\n\n(1) 在发车时有 $n$ 个乘客的条件下, 中途有 $m$ 人下车的概率;  \n(2) 二维随机变量 $(X, Y)$ 的概率分布.",
        "correctAnswer": "对整数 $n\\ge0$、$0\\le m\\le n$，；$P(Y=m\\mid X=n)=\\binom nm p^m(1-p)^{n-m};$；其余整数 $m$ 的条件概率为 $0$；$P(X=n,Y=m)=\n\\begin{cases}\n\\displaystyle e^{-\\lambda}\\frac{\\lambda^n}{m!(n-m)!}p^m(1-p)^{n-m},\n&n=0,1,2,\\ldots,\\ m=0,1,\\ldots,n,\\\\\n0,&\\text{其余情况}.\n\\end{cases}$",
        "explanation": "#### （1）求条件概率\n\n**答案：** 对整数 $n\\ge0$、$0\\le m\\le n$，\n\n$$\nP(Y=m\\mid X=n)=\\binom nm p^m(1-p)^{n-m};\n$$\n\n其余整数 $m$ 的条件概率为 $0$。\n\n**解题思路：** 给定发车人数 $n$，下车人数就是 $n$ 次相互独立、成功概率为 $p$ 的伯努利试验中成功的次数，因此服从二项分布。\n\n**详细解答：** 在条件 $X=n$ 下，恰有 $m$ 人下车时，可从 $n$ 位乘客中选出这 $m$ 位，共 $\\binom nm$ 种选择。对每一组指定乘客，独立性给出概率 $p^m(1-p)^{n-m}$。不同选择对应互斥事件，故概率相加为\n\n$$\nP(Y=m\\mid X=n)=\\binom nm p^m(1-p)^{n-m}.\n$$\n\n当 $n=0$ 时只能有 $m=0$，公式给出概率 $1$；当 $m<0$ 或 $m>n$ 时事件不可能发生。\n\n#### （2）求联合分布\n\n**答案：**\n\n$$\nP(X=n,Y=m)=\n\\begin{cases}\n\\displaystyle e^{-\\lambda}\\frac{\\lambda^n}{m!(n-m)!}p^m(1-p)^{n-m},\n&n=0,1,2,\\ldots,\\ m=0,1,\\ldots,n,\\\\\n0,&\\text{其余情况}.\n\\end{cases}\n$$\n\n其中 $\\lambda>0$、$0<p<1$。\n\n**解题思路：** 起点人数服从泊松分布，给定起点人数后下车人数服从二项分布。用“边缘概率乘条件概率”求联合概率。\n\n**详细解答：** 因 $X$ 服从参数为 $\\lambda$ 的泊松分布，\n\n$$\nP(X=n)=e^{-\\lambda}\\frac{\\lambda^n}{n!},\\qquad n=0,1,2,\\ldots.\n$$\n\n结合第一问，在 $0\\le m\\le n$ 时，\n\n$$\n\\begin{aligned}\nP(X=n,Y=m)&=P(X=n)P(Y=m\\mid X=n)\\\\\n&=e^{-\\lambda}\\frac{\\lambda^n}{n!}\\binom nm p^m(1-p)^{n-m}\\\\\n&=e^{-\\lambda}\\frac{\\lambda^n}{m!(n-m)!}p^m(1-p)^{n-m}.\n\\end{aligned}\n$$\n\n支持集必须满足 $0\\le Y\\le X$。对固定 $n$，将联合概率对 $m=0,\\ldots,n$ 求和，二项式定理使条件概率部分之和为 $[p+(1-p)]^n=1$，恢复 $P(X=n)$；再对 $n$ 求和为 $1$，因此上式给出了完整的联合分布律。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二维离散型随机变量：联合、边缘、条件分布",
          "常见离散分布：0—1、二项、几何、超几何、泊松"
        ]
      },
      {
        "id": "m1-2001-20",
        "paperQuestionNumber": 20,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "数学期望及基本性质",
        "type": "analysis",
        "question": "【2001 考研数学一真题 · 第20题】\n**原卷题号：十二** （本题满分7分）\n\n设总体 $X$ 服从正态分布 $N(\\mu, \\sigma^2) (\\sigma > 0)$ , 从该总体中抽取简单随机样本 $X_1, X_2, \\dots, X_{2n} (n \\geqslant 2)$ , 其样本均值为 $\\overline{X} = \\frac{1}{2n} \\sum_{i=1}^{2n} X_i$ , 求统计量 $Y = \\sum_{i=1}^{n} (X_i + X_{n+i} - 2\\overline{X})^2$ 的数学期望 $E(Y)$ .",
        "correctAnswer": "$E(Y)=2(n-1)\\sigma^2$",
        "explanation": "**答案：** $E(Y)=2(n-1)\\sigma^2$。\n\n**解题思路：** 令 $T_i=X_i+X_{n+i}$，将样本两两配对。配对和相互独立，方差均为 $2\\sigma^2$，样本均值为 $2\\overline X$；所求量变成这组样本的离均差平方和，用期望直接计算。\n\n**详细解答：** 对 $i=1,\\ldots,n$，定义 $T_i=X_i+X_{n+i}$。各对使用互不重叠的原样本；$2n$ 个原样本相互独立，因此 $T_1,\\ldots,T_n$ 也相互独立。独立正态变量之和仍为正态，均值、方差分别相加，所以\n\n$$\nT_i\\sim N(2\\mu,2\\sigma^2).\n$$\n\n记 $\\overline T=n^{-1}\\sum_{i=1}^nT_i$，则\n\n$$\n\\overline T=\\frac1n\\sum_{i=1}^{2n}X_i=2\\overline X,\n\\qquad Y=\\sum_{i=1}^n(T_i-\\overline T)^2.\n$$\n\n展开平方，并用 $\\sum T_i=n\\overline T$，得到恒等式\n\n$$\nY=\\sum_{i=1}^nT_i^2-n\\overline T^2.\n$$\n\n由 $E(Z^2)=D(Z)+[E(Z)]^2$，有 $E(T_i^2)=2\\sigma^2+4\\mu^2$。另一方面，由独立性，\n\n$$\nE(\\overline T)=2\\mu,\\qquad\nD(\\overline T)=\\frac1{n^2}\\sum_{i=1}^nD(T_i)=\\frac{2\\sigma^2}{n},\n$$\n\n所以 $E(\\overline T^2)=2\\sigma^2/n+4\\mu^2$。代入得\n\n$$\n\\begin{aligned}\nE(Y)&=n(2\\sigma^2+4\\mu^2)\n-n\\left(\\frac{2\\sigma^2}{n}+4\\mu^2\\right)\\\\\n&=2(n-1)\\sigma^2.\n\\end{aligned}\n$$\n\n还可利用正态样本的结论 $Y/(2\\sigma^2)\\sim\\chi^2(n-1)$。自由度为 $n-1$ 的卡方分布均值为 $n-1$，同样得到 $E(Y)=2(n-1)\\sigma^2$。",
        "difficulty": "中等",
        "tags": [
          "2001真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "数学期望及基本性质",
          "样本均值、样本方差、样本矩"
        ]
      }
    ]
  },
  {
    "id": "paper-math1-2002",
    "year": 2002,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "2002 早年真题",
    "title": "2002 年全国硕士研究生入学统一考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 早年真题（满分 100 分 · 20 题）",
    "totalScore": 100,
    "durationMinutes": 180,
    "description": "2002 年全国考研数学一完整原卷真题，包含填空 5 题、选择 5 题与解答 10 题（满分 100 分 · 20 题），题干与参考解析完整。",
    "sources": [
      "shuatigo 考研数学一历年真题：2002 年真题及答案解析 https://shuatigo.com/exams/math1/years/2002/preview",
      "GitHub youngflysky/KaoYanZhenTi-PDF：数一历年真题 1987–2022 PDF 合集（交叉核对）https://github.com/youngflysky/KaoYanZhenTi-PDF",
      "《历年考研数学真题解析及复习思路：数学一》（考研命题研究组，新华出版社）1987–2009 参考答案速查（交叉核对）"
    ],
    "questions": [
      {
        "id": "m1-2002-01",
        "paperQuestionNumber": 1,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "反常积分概念、计算与收敛判别",
        "type": "blank",
        "question": "【2002 考研数学一真题 · 第1题】\n$\\int_{\\mathrm{e}}^{+\\infty} \\frac{\\mathrm{d}x}{x \\ln^2 x} = \\underline{\\quad}$ .",
        "correctAnswer": "$1$",
        "explanation": "**答案：** $1$。\n\n**解题思路：** 无穷上限需按反常积分处理；$1/x$ 与 $\\ln x$ 的导数配套，因此令 $t=\\ln x$。\n\n**详细解答：** 对 $R>\\mathrm e$，换元后上下限为 $1,\\ln R$，故\n$$\n\\int_{\\mathrm e}^R\\frac{\\mathrm dx}{x\\ln^2x}\n=\\int_1^{\\ln R}\\frac{\\mathrm dt}{t^2}\n=\\left[-\\frac1t\\right]_1^{\\ln R}=1-\\frac1{\\ln R}.\n$$\n令 $R\\to+\\infty$，最后一项趋于零，所以反常积分收敛且等于 $1$。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "反常积分概念、计算与收敛判别",
          "换元积分法（不定积分、定积分）"
        ]
      },
      {
        "id": "m1-2002-02",
        "paperQuestionNumber": 2,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "隐函数求导",
        "type": "blank",
        "question": "【2002 考研数学一真题 · 第2题】\n已知函数 $y = y(x)$ 由方程 $e^{y} + 6xy + x^{2} - 1 = 0$ 确定, 则 $y''(0) =$ ______.",
        "correctAnswer": "$y''(0)=-2$",
        "explanation": "**答案：** $y''(0)=-2$。\n\n**解题思路：** 无需求出隐函数的表达式。依次计算 $y(0)$、$y'(0)$，再把这些值代入第二次求导所得的等式。\n\n**详细解答：** $x=0$ 时 $\\mathrm e^{y(0)}=1$，得 $y(0)=0$。方程左端对 $y$ 的偏导数为 $\\mathrm e^y+6x$，在 $(0,0)$ 处等于 $1\\ne0$，故该点附近可以求隐函数的导数。两边对 $x$ 求导，使用链式法则和乘积法则：\n$$\n\\mathrm e^y y'+6y+6xy'+2x=0.\n$$\n代入 $x=0,y(0)=0$ 得 $y'(0)=0$。再求导：\n$$\n\\mathrm e^y(y')^2+\\mathrm e^y y''+12y'+6xy''+2=0.\n$$\n代入初始点，得 $y''(0)+2=0$，所以 $y''(0)=-2$。\n\n**易错点：** $6y$ 和 $6xy'$ 求导后各产生一个 $6y'$，合并为 $12y'$。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "隐函数求导",
          "高阶导数"
        ]
      },
      {
        "id": "m1-2002-03",
        "paperQuestionNumber": 3,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "可降阶微分方程：\\(y^{(n)}=f(x)\\)、\\(y''=f(x,y')\\)、\\(y''=f(y,y')\\)",
        "type": "blank",
        "question": "【2002 考研数学一真题 · 第3题】\n微分方程 $y y^{\\prime \\prime} + (y^{\\prime})^{2} = 0$ 满足初始条件 $y \\Big|_{x=0} = 1, y^{\\prime} \\Big|_{x=0} = \\frac{1}{2}$ 的特解是 ______。",
        "correctAnswer": "$y=\\sqrt{x+1}$；$(-1,+\\infty)$",
        "explanation": "**答案：** $y=\\sqrt{x+1}$，包含初始点的最大实数解区间为 $(-1,+\\infty)$。\n\n**解题思路：** 左端是乘积 $yy'$ 的导数，可直接降阶；利用两个初值分别确定积分常数，并用 $y(0)>0$ 选择平方根分支。\n\n**详细解答：** 由\n$$\n(yy')'=(y')^2+yy''=0\n$$\n得 $yy'=C_1$。代入 $y(0)=1,y'(0)=1/2$，得 $C_1=1/2$，于是\n$$\n(y^2)'=2yy'=1,\\qquad y^2=x+C_2.\n$$\n再代入 $y(0)=1$ 得 $C_2=1$，且初始值为正，所以取 $y=\\sqrt{x+1}$。核实：\n$$\ny'=\\frac1{2\\sqrt{x+1}},\\qquad y''=-\\frac1{4(x+1)^{3/2}},\n$$\n从而 $yy''+(y')^2=0$，两条初始条件也成立。$x=-1$ 时导数不能保持有限，故不属于二阶可导解的区间。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "可降阶微分方程：\\(y^{(n)}=f(x)\\)、\\(y''=f(x,y')\\)、\\(y''=f(y,y')\\)",
          "变量可分离方程"
        ]
      },
      {
        "id": "m1-2002-04",
        "paperQuestionNumber": 4,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "正交变换化二次型为标准形",
        "type": "blank",
        "question": "【2002 考研数学一真题 · 第4题】\n已知实二次型 $f(x_{1}, x_{2}, x_{3}) = a\\left(x_{1}^{2} + x_{2}^{2} + x_{3}^{2}\\right) + 4x_{1}x_{2} + 4x_{1}x_{3} + 4x_{2}x_{3}$ 经正交变换 $\\mathbf{x} = \\mathbf{P}\\mathbf{y}$ 可化成标准形 $f = 6y_{1}^{2}$ , 则 $a =$ ______。",
        "correctAnswer": "$a=2$",
        "explanation": "**答案：** $a=2$。\n\n**解题思路：** 交叉项系数是矩阵非对角元素的两倍；正交变换是相似变换，保持特征值与迹，可直接用标准形确定迹。\n\n**详细解答：** 二次型矩阵为\n$$\nA=\\begin{pmatrix}a&2&2\\\\2&a&2\\\\2&2&a\\end{pmatrix}.\n$$\n正交变换 $\\mathbf x=P\\mathbf y$ 使\n$$\nP^{\\mathrm T}AP=\\operatorname{diag}(6,0,0).\n$$\n因 $P^{\\mathrm T}=P^{-1}$，两矩阵相似，故 $3a=\\operatorname{tr}A=6$，得 $a=2$。核实此值：$A=2J$，其中 $J$ 为全 $1$ 的 $3\\times3$ 矩阵。$(1,1,1)^{\\mathrm T}$ 对应特征值 $6$，与它正交的二维子空间对应特征值 $0$，确实符合题设。\n\n**易错点：** 若只用 $\\det A=(a+4)(a-2)^2=0$，还会得到 $a=-4$。该值的特征值为 $0,-6,-6$，不能得到所给标准形。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "正交变换化二次型为标准形",
          "特征值与特征向量概念和性质"
        ]
      },
      {
        "id": "m1-2002-05",
        "paperQuestionNumber": 5,
        "score": 3,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "常见连续分布：均匀、正态、指数",
        "type": "blank",
        "question": "【2002 考研数学一真题 · 第5题】\n设随机变量 $X$ 服从正态分布 $N(\\mu, \\sigma^2)(\\sigma > 0)$ , 且二次方程 $y^2 + 4y + X = 0$ 无实根的概率为 $\\frac{1}{2}$ , 则 $\\mu = \\_$ .",
        "correctAnswer": "$\\mu=4$",
        "explanation": "**答案：** $\\mu=4$。\n\n**解题思路：** 用判别式把“无实根”转为随机变量的取值事件，再利用正态分布的中位数等于均值。\n\n**详细解答：** 方程判别式 $\\Delta=16-4X$，无实根等价于 $X>4$，所以 $P(X>4)=1/2$。令 $Z=(X-\\mu)/\\sigma\\sim N(0,1)$，有\n$$\n1-\\Phi\\left(\\frac{4-\\mu}{\\sigma}\\right)=\\frac12.\n$$\n标准正态分布满足 $\\Phi(0)=1/2$ 且严格递增，因此 $(4-\\mu)/\\sigma=0$。由 $\\sigma>0$ 得 $\\mu=4$。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "常见连续分布：均匀、正态、指数"
        ]
      },
      {
        "id": "m1-2002-06",
        "paperQuestionNumber": 6,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "全微分概念、计算与存在条件",
        "type": "choice",
        "question": "【2002 考研数学一真题 · 第6题】\n考虑二元函数 $f(x,y)$ 的下面四条性质：\n\n① $f(x,y)$ 在点 $(x_0,y_0)$ 处连续；\n\n② $f(x,y)$ 在点 $(x_0,y_0)$ 处的两个偏导数连续；\n\n③ $f(x,y)$ 在点 $(x_0,y_0)$ 处可微；\n\n④ $f(x,y)$ 在点 $(x_0,y_0)$ 处的两个偏导数存在。\n\n若用 $P\\Rightarrow Q$ 表示可由性质 $P$ 推出性质 $Q$，则有（ ）",
        "correctAnswer": "A",
        "explanation": "**答案：** A，即 $②\\Rightarrow③\\Rightarrow①$。\n\n**解题思路：** 偏导数连续是可微的充分条件，可微又保证连续。其余选项中的逆向箭头需用具体反例排除。\n\n**详细解答：** 由多元函数可微的充分条件，两个偏导数在该点连续推出可微，即 $②\\Rightarrow③$。可微意味着\n$$\n\\Delta f=f_x(x_0,y_0)\\Delta x+f_y(x_0,y_0)\\Delta y\n+o\\left(\\sqrt{\\Delta x^2+\\Delta y^2}\\right).\n$$\n当增量趋于零，右端趋于零，故函数连续，得到 $③\\Rightarrow①$。\n\n在原点处的反例可说明其他选项不成立：\n\n- B 的 $③\\Rightarrow②$ 不成立。取 $f(x,y)=x^2\\sin(1/x^2)$（$x\\ne0$）、$f(0,y)=0$。因为 $|f(x,y)|/\\sqrt{x^2+y^2}\\leqslant|x|\\to0$，它在原点可微；但 $x\\ne0$ 时 $f_x=2x\\sin(1/x^2)-2\\cos(1/x^2)/x$，在原点不连续。\n- C 的 $④\\Rightarrow①$ 不成立。取 $f=xy/(x^2+y^2)$（原点外）、$f(0,0)=0$。两条坐标轴上函数为零，所以两个偏导数均存在且为零；沿 $y=x\\ne0$ 却有 $f=1/2$，故不连续。\n- D 的 $①\\Rightarrow④$ 不成立。$f(x,y)=|x|$ 连续，但在原点关于 $x$ 的左右差商分别为 $-1,1$，偏导数不存在。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $②\\Rightarrow③\\Rightarrow①$。",
          "B. $③\\Rightarrow②\\Rightarrow①$。",
          "C. $③\\Rightarrow④\\Rightarrow①$。",
          "D. $③\\Rightarrow①\\Rightarrow④$。"
        ],
        "keyPoints": [
          "全微分概念、计算与存在条件",
          "偏导数概念与计算",
          "二元函数极限与连续性"
        ]
      },
      {
        "id": "m1-2002-07",
        "paperQuestionNumber": 7,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "任意项级数：绝对收敛、条件收敛",
        "type": "choice",
        "question": "【2002 考研数学一真题 · 第7题】\n设 $u_{n} \\neq 0 (n = 1, 2, 3, \\dots)$ , 且 $\\lim_{n \\to \\infty} \\frac{n}{u_{n}} = 1$ , 则级数 $\\sum_{n=1}^{\\infty} (-1)^{n+1} \\left(\\frac{1}{u_{n}} + \\frac{1}{u_{n+1}}\\right)$",
        "correctAnswer": "C",
        "explanation": "**答案：** C，条件收敛，级数和为 $1/u_1$。\n\n**解题思路：** 条件没有保证单调性，不能直接使用交错级数判别法。相邻倒数的构造使有限和相消；绝对值级数则与调和级数比较。\n\n**详细解答：** 设 $v_n=1/u_n$。由 $nv_n\\to1$ 得 $v_n\\to0$，且从某项起 $v_n>0$。前 $N$ 项之和为\n$$\n\\begin{aligned}\nS_N&=(v_1+v_2)-(v_2+v_3)+\\cdots+(-1)^{N+1}(v_N+v_{N+1})\\\\\n&=v_1+(-1)^{N+1}v_{N+1}\\longrightarrow v_1.\n\\end{aligned}\n$$\n所以原级数收敛。充分大的 $n$ 满足 $|v_n+v_{n+1}|=v_n+v_{n+1}$，且\n$$\n\\frac{v_n+v_{n+1}}{1/n}\n=nv_n+\\frac n{n+1}(n+1)v_{n+1}\\longrightarrow2.\n$$\n由极限比较判别法，绝对值级数与发散的 $\\sum1/n$ 同敛散，所以不绝对收敛，即条件收敛。有限个初始项的正负不影响结论。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 发散.",
          "B. 绝对收敛.",
          "C. 条件收敛",
          "D. 收敛性根据所给条件不能判定."
        ],
        "keyPoints": [
          "任意项级数：绝对收敛、条件收敛",
          "正项级数判别法：比较、比值、根值、积分"
        ]
      },
      {
        "id": "m1-2002-08",
        "paperQuestionNumber": 8,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "choice",
        "question": "【2002 考研数学一真题 · 第8题】\n设函数 $y = f(x)$ 在 $(0, +\\infty)$ 内有界且可导，则（ ）",
        "correctAnswer": "B",
        "explanation": "**答案：** B，若无穷远处的导数极限存在，则只能等于 $0$。\n\n**解题思路：** 非零导数极限会使函数持续增大或减小。用中值定理把导数的界转化成函数值的界，与有界性矛盾。\n\n**详细解答：** 设 $f'(x)\\to A$。若 $A>0$，存在 $X>0$，使所有 $t\\geqslant X$ 满足 $f'(t)>A/2$。对任意 $x>X$，中值定理给出 $\\xi\\in(X,x)$，使\n$$\nf(x)-f(X)=f'(\\xi)(x-X)>\\frac A2(x-X).\n$$\n故 $f(x)\\to+\\infty$，矛盾。若 $A<0$，可令 $f'(t)<A/2<0$，同理得到 $f(x)\\to-\\infty$，也矛盾。于是 $A=0$。若允许无穷导数极限，用 $f'(t)>1$ 或 $f'(t)<-1$ 也会与有界性矛盾。\n\n其他选项的反例：\n\n- A：$f(x)=\\sin(x^2)/x$ 在 $(0,+\\infty)$ 有界，并趋于零；但 $f'(x)=2\\cos(x^2)-\\sin(x^2)/x^2$。取 $x=\\sqrt{2\\pi n}$、$\\sqrt{(2n+1)\\pi}$，导数分别等于 $2$、$-2$，不能趋于零。\n- C、D：$f(x)=x/(1+x)$ 有界且可导，$x\\to0^+$ 时 $f(x)\\to0$，但 $f'(x)=1/(1+x)^2\\to1$，同时否定 C、D。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. 当 $\\lim_{x \\to +\\infty} f(x) = 0$ 时, 必有 $\\lim_{x \\to +\\infty} f'(x) = 0$ .",
          "B. 当 $\\lim_{x \\to +\\infty} f'(x)$ 存在时, 必有 $\\lim_{x \\to +\\infty} f'(x) = 0$ .",
          "C. 当 $\\lim_{x \\to 0^{+}} f(x) = 0$ 时, 必有 $\\lim_{x \\to 0^{+}} f'(x) = 0$ .",
          "D. 当 $\\lim_{x \\to 0^{+}} f'(x)$ 存在时, 必有 $\\lim_{x \\to 0^{+}} f'(x) = 0$ ."
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）"
        ]
      },
      {
        "id": "m1-2002-09",
        "paperQuestionNumber": 9,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "非齐次线性方程组解的结构与通解",
        "type": "choice",
        "question": "【2002 考研数学一真题 · 第9题】\n设有三张不同平面的方程 $a_{i1}x+a_{i2}y+a_{i3}z=b_i$，$i=1,2,3$。它们所组成的线性方程组的系数矩阵与增广矩阵的秩都为 $2$，则这三张平面可能的位置关系为（ ）",
        "correctAnswer": "B",
        "explanation": "**答案：** B，三个不同平面共同相交于一条直线。\n\n**解题思路：** 平面的公共点等于方程组的解；同秩保证相容，三个未知数而秩为 $2$，故通解有一个自由参数。\n\n**详细解答：** 将方程组写为 $A\\mathbf x=\\mathbf b$，$A$ 为 $3\\times3$ 矩阵。$r(A)=r(A\\mid\\mathbf b)=2$ 保证有解，且齐次解空间维数为 $3-2=1$。因此通解为\n$$\n\\mathbf x=\\mathbf x_0+t\\mathbf v,\\qquad t\\in\\mathbb R,\\quad\\mathbf v\\ne\\mathbf0,\n$$\n几何上就是一条公共交线，对应 B。图 A 的公共点只有一个，需要秩为 $3$；图 C、D 没有三个平面的公共点，与方程组相容矛盾。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A.\n\n![选项 A](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2002/5a83b0446d5d8be79a045e814853bc7c8100c050854275d5d10f62e99d7d957a.jpg)",
          "B.\n\n![选项 B](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2002/8127aa31eb9b732b4b21f0f9cef9fb714092b8e440718188c6f9f5e6bca799ea.jpg)",
          "C.\n\n![选项 C](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2002/6a75d47c3f3e7e51ebaa752538b7c072f125f4e206a99dc4cf9ded5b5eb9967e.jpg)",
          "D.\n\n![选项 D](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2002/9e0f14659cf0e9e2d0d8f7fb57cbd30d2d222507d38b5194e452c67cb2205a15.jpg)"
        ],
        "keyPoints": [
          "非齐次线性方程组解的结构与通解",
          "非齐次线性方程组有解判定"
        ],
        "hasFigure": true
      },
      {
        "id": "m1-2002-10",
        "paperQuestionNumber": 10,
        "score": 3,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "分布函数概念与性质",
        "type": "choice",
        "question": "【2002 考研数学一真题 · 第10题】\n设 $X_{1}$ 和 $X_{2}$ 是任意两个相互独立的连续型随机变量, 它们的概率密度分别为 $f_{1}(x)$ 和 $f_{2}(x)$ , 分布函数分别为 $F_{1}(x)$ 和 $F_{2}(x)$ , 则( )",
        "correctAnswer": "D",
        "explanation": "**答案：** D，$F_1(x)F_2(x)$ 是 $\\max\\{X_1,X_2\\}$ 的分布函数。\n\n**解题思路：** 最大值不超过 $x$ 等价于两个变量都不超过 $x$，由独立性将概率相乘。其他选项检查密度积分和分布函数极限。\n\n**详细解答：** 令 $Z=\\max\\{X_1,X_2\\}$，由独立性，\n$$\nP(Z\\leqslant x)=P(X_1\\leqslant x,X_2\\leqslant x)=F_1(x)F_2(x),\n$$\n故 D 正确。也可直接检查：该乘积非负、单调不减且右连续，在负无穷处趋于 $0$，在正无穷处趋于 $1$。\n\nA 错误，因为 $\\int_{-\\infty}^{+\\infty}(f_1+f_2)\\,\\mathrm dx=2$。B 不一定成立：取独立的两个参数为 $1$ 的指数变量，则 $x>0$ 时 $f_1=f_2=\\mathrm e^{-x}$，其乘积积分 $\\int_0^\\infty\\mathrm e^{-2x}\\,\\mathrm dx=1/2\\ne1$。C 错误，因为 $F_1(x)+F_2(x)\\to2$（$x\\to+\\infty$）。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "options": [
          "A. $f_{1}(x) + f_{2}(x)$ 必为某一随机变量的概率密度",
          "B. $f_{1}(x)f_{2}(x)$ 必为某一随机变量的概率密度.",
          "C. $F_{1}(x) + F_{2}(x)$ 必为某一随机变量的分布函数",
          "D. $F_{1}(x)F_{2}(x)$ 必为某一随机变量的分布函数"
        ],
        "keyPoints": [
          "分布函数概念与性质",
          "连续型随机变量与概率密度"
        ]
      },
      {
        "id": "m1-2002-11",
        "paperQuestionNumber": 11,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第11题】\n**原卷题号：三** (本题满分6分)\n\n设函数 $f(x)$ 在 $x = 0$ 的某邻域内具有一阶连续导数，且 $f(0) \\neq 0, f'(0) \\neq 0$ ，若 $a f(h) + b f(2h) - f(0)$ 在 $h \\to 0$ 时是比 $h$ 高阶的无穷小，试确定 $a, b$ 的值.",
        "correctAnswer": "$a=2,b=-1$",
        "explanation": "**答案：** $a=2,b=-1$。\n\n**解题思路：** 比 $h$ 高阶即为 $o(h)$，表达式的常数项和一次项必须同时消失。用零点的一阶展开求出这两个系数。\n\n**详细解答：** 由可微性，\n$$\nf(h)=f(0)+hf'(0)+o(h),\\qquad f(2h)=f(0)+2hf'(0)+o(h).\n$$\n固定倍数不影响余项阶数，故第二式余项可写为 $o(h)$。于是\n$$\naf(h)+bf(2h)-f(0)\n=(a+b-1)f(0)+(a+2b)hf'(0)+o(h).\n$$\n若其为 $o(h)$，先令 $h\\to0$，由 $f(0)\\ne0$ 得 $a+b=1$。消去常数项后除以 $h$，再取极限，由 $f'(0)\\ne0$ 得 $a+2b=0$。联立得到 $b=-1,a=2$。反过来代入这两个值，常数项和一次项均为零，剩下 $o(h)$，所以满足要求。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "微分中值定理（罗尔、拉格朗日、柯西、泰勒）",
          "无穷小与无穷大（概念、关系、性质、比较）"
        ]
      },
      {
        "id": "m1-2002-12",
        "paperQuestionNumber": 12,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "导数概念与几何意义（切线、法线）",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第12题】\n**原卷题号：四** (本题满分7分)\n\n已知两曲线 $y = f(x)$ 与 $y = \\int_{0}^{\\arctan x} \\mathrm{e}^{-t^{2}} \\, \\mathrm{d}t$ 在点 $(0,0)$ 处的切线相同，写出此切线方程，并求极限 $\\lim_{n\\to \\infty}nf\\left(\\frac{2}{n}\\right)$ .",
        "correctAnswer": "$y=x$；$2=\\displaystyle\\lim_{n\\to\\infty}nf(2/n)$",
        "explanation": "#### （1）共同切线\n\n**答案：** $y=x$。\n\n**解题思路：** 用变上限积分求导和链式法则，计算积分曲线在原点的斜率，即可确定共同切线。\n\n**详细解答：** 记 $G(x)=\\int_0^{\\arctan x}\\mathrm e^{-t^2}\\,\\mathrm dt$。被积函数连续，微积分基本定理给出\n$$\nG'(x)=\\mathrm e^{-(\\arctan x)^2}\\frac1{1+x^2},\\qquad G'(0)=1.\n$$\n又 $G(0)=0$，故切线为 $y-G(0)=G'(0)x$，即 $y=x$。另一曲线在同一点有相同切线，所以 $f(0)=0,f'(0)=1$。\n\n#### （2）数列极限\n\n**答案：** $\\displaystyle\\lim_{n\\to\\infty}nf(2/n)=2$。\n\n**解题思路：** $2/n\\to0$，将式子整理为零点处的导数差商，再用上一问的斜率。\n\n**详细解答：** 由 $f(0)=0$，\n$$\nnf\\left(\\frac2n\\right)\n=2\\frac{f(2/n)-f(0)}{2/n}.\n$$\n右侧差商趋于 $f'(0)=1$，故极限为 $2$。这里用的是导数定义，无需另加导函数连续的假设。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "导数概念与几何意义（切线、法线）",
          "积分上限函数及其求导"
        ]
      },
      {
        "id": "m1-2002-13",
        "paperQuestionNumber": 13,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "二重积分计算：直角坐标、极坐标",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第13题】\n**原卷题号：五** (本题满分7分)\n\n计算二重积分 $\\iint_{D} \\mathrm{e}^{\\max \\left\\{x^{2}, y^{2}\\right\\}} \\mathrm{d} x \\mathrm{~d} y$ ，其中 $D = \\{(x, y) \\mid 0 \\leqslant x \\leqslant 1, 0 \\leqslant y \\leqslant 1\\}$ .",
        "correctAnswer": "$\\mathrm e-1$",
        "explanation": "**答案：** $\\mathrm e-1$。\n\n**解题思路：** 第一象限内 $x^2\\geqslant y^2$ 等价于 $x\\geqslant y$。沿 $y=x$ 分割正方形，使每块上的 $\\max$ 变成确定的表达式，再利用对称性合并。\n\n**详细解答：** 设\n$$\nD_1=\\{0\\leqslant x\\leqslant1,\\ 0\\leqslant y\\leqslant x\\},\\qquad\nD_2=\\{0\\leqslant y\\leqslant1,\\ 0\\leqslant x\\leqslant y\\}.\n$$\n公共边界面积为零，不影响积分。在 $D_1,D_2$ 上被积函数分别为 $\\mathrm e^{x^2},\\mathrm e^{y^2}$，所以\n$$\n\\begin{aligned}\nI&=\\int_0^1\\left(\\int_0^x\\mathrm e^{x^2}\\,\\mathrm dy\\right)\\mathrm dx\n+\\int_0^1\\left(\\int_0^y\\mathrm e^{y^2}\\,\\mathrm dx\\right)\\mathrm dy\\\\\n&=\\int_0^1x\\mathrm e^{x^2}\\,\\mathrm dx+\\int_0^1y\\mathrm e^{y^2}\\,\\mathrm dy\n=2\\int_0^1x\\mathrm e^{x^2}\\,\\mathrm dx.\n\\end{aligned}\n$$\n令 $u=x^2$，$\\mathrm du=2x\\,\\mathrm dx$，上下限为 $0,1$，故 $I=\\int_0^1\\mathrm e^u\\,\\mathrm du=\\mathrm e-1$。\n\n![2002 年解析配图](https://shuatigo.oss-cn-guangzhou.aliyuncs.com/practice-standalone/question-assets/math1/2002/67d82aab78adff9e27f4d99f5a7b1c053899fdfad35f0e73eb2fa93cda981c43.jpg)\n\n**易错点：** 内积分上限依赖外变量，必须保留嵌套积分，不能写成两个独立定积分的乘积。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "二重积分计算：直角坐标、极坐标"
        ]
      },
      {
        "id": "m1-2002-14",
        "paperQuestionNumber": 14,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "平面曲线积分与路径无关条件",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第14题】\n**原卷题号：六** (本题满分8分)\n\n设函数 $f(x)$ 在 $(- \\infty, + \\infty)$ 内具有一阶连续导数， $L$ 是上半平面 $(y > 0)$ 内的有向分段光滑曲线，其起点为 $(a, b)$ ，终点为 $(c, d)$ . 记\n\n$$\nI = \\int_ {L} \\frac {1}{y} [ 1 + y ^ {2} f (x y) ] d x + \\frac {x}{y ^ {2}} [ y ^ {2} f (x y) - 1 ] d y.\n$$\n\n(1) 证明曲线积分 $I$ 与路径 $L$ 无关;  \n(2) 当 $ab = cd$ 时, 求 $I$ 的值.",
        "correctAnswer": "积分与路径无关；势函数可取 $\\Phi(x,y)=x/y+F(xy)$，其中 $F'=f$；$\\displaystyle I=\\frac cd-\\frac ab=\\frac{bc-ad}{bd}$",
        "explanation": "#### （1）证明与路径无关\n\n**答案：** 积分与路径无关，势函数可取 $\\Phi(x,y)=x/y+F(xy)$，其中 $F'=f$。\n\n**解题思路：** 拆出 $\\mathrm d(x/y)$ 和 $f(xy)\\,\\mathrm d(xy)$，将被积式写成单值函数的全微分。\n\n**详细解答：** 由 $f$ 连续，定义 $F(s)=\\int_0^s f(t)\\,\\mathrm dt$，则 $F'(s)=f(s)$。在 $y>0$ 上 $x/y$ 无奇点，且\n$$\n\\mathrm d(x/y)=\\frac1y\\,\\mathrm dx-\\frac{x}{y^2}\\,\\mathrm dy,\\qquad\n\\mathrm dF(xy)=f(xy)(y\\,\\mathrm dx+x\\,\\mathrm dy).\n$$\n两式相加正好得到题设被积式：\n$$\n\\mathrm d\\Phi=\\frac1y[1+y^2f(xy)]\\,\\mathrm dx\n+\\frac{x}{y^2}[y^2f(xy)-1]\\,\\mathrm dy.\n$$\n由全微分的曲线积分公式，\n$$\nI=\\Phi(c,d)-\\Phi(a,b)\n=\\frac cd-\\frac ab+F(cd)-F(ab).\n$$\n结果只依赖端点，所以与路径无关。上半平面条件保证势函数在整条曲线上单值且可微。\n\n#### （2）在 $ab=cd$ 时求值\n\n**答案：** $\\displaystyle I=\\frac cd-\\frac ab=\\frac{bc-ad}{bd}$。\n\n**解题思路：** 利用端点公式，乘积相等使两个原函数值相消。\n\n**详细解答：** 端点位于上半平面，故 $b,d>0$。由 $ab=cd$ 得 $F(ab)=F(cd)$，所以\n$$\nI=\\frac cd-\\frac ab+F(cd)-F(ab)=\\frac cd-\\frac ab=\\frac{bc-ad}{bd}.\n$$\n曲线从 $(a,b)$ 指向 $(c,d)$，因此次序是终点值减起点值。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "平面曲线积分与路径无关条件",
          "二元函数全微分的原函数"
        ]
      },
      {
        "id": "m1-2002-15",
        "paperQuestionNumber": 15,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "幂级数性质：连续性、逐项求导、逐项积分",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第15题】\n**原卷题号：七** (本题满分7分)\n\n(1) 验证函数 $y(x) = 1 + \\frac{x^3}{3!} + \\frac{x^6}{6!} + \\frac{x^9}{9!} + \\dots + \\frac{x^{3n}}{(3n)!} + \\dots (-\\infty < x < +\\infty)$ 满足微分方程 $y'' + y' + y = e^x$ ;  \n(2) 利用 (1) 的结果求幂级数 $\\sum_{n=0}^{\\infty} \\frac{x^{3n}}{(3n)!}$ 的和函数.",
        "correctAnswer": "见步骤；$y(x)=\\frac13\\mathrm e^x+\\frac23\\mathrm e^{-x/2}\\cos\\frac{\\sqrt3x}{2},\n\\qquad x\\in\\mathbb R.$",
        "explanation": "#### （1）验证微分方程\n\n**答案：** 和函数在全实轴满足 $y''+y'+y=\\mathrm e^x$。\n\n**解题思路：** 原级数保留指数级数的每第三项，一、二阶导数补齐另外两类指数。先检查收敛半径，保证逐项求导合法。\n\n**详细解答：** 对任意固定的非零 $x$，相邻绝对值项之比为\n$$\n\\frac{|x|^{3(n+1)}/(3n+3)!}{|x|^{3n}/(3n)!}\n=\\frac{|x|^3}{(3n+1)(3n+2)(3n+3)}\\longrightarrow0.\n$$\n$x=0$ 也收敛，故幂级数收敛半径为无穷大，可以逐项求导：\n$$\ny=\\sum_{n=0}^\\infty\\frac{x^{3n}}{(3n)!},\\quad\ny'=\\sum_{n=1}^\\infty\\frac{x^{3n-1}}{(3n-1)!},\\quad\ny''=\\sum_{n=1}^\\infty\\frac{x^{3n-2}}{(3n-2)!}.\n$$\n三式指数分别为 $0,3,6,\\ldots$；$2,5,8,\\ldots$；$1,4,7,\\ldots$，恰好不重复地覆盖全部非负整数，故\n$$\ny''+y'+y=\\sum_{j=0}^\\infty\\frac{x^j}{j!}=\\mathrm e^x.\n$$\n\n#### （2）求和函数\n\n**答案：**\n$$\ny(x)=\\frac13\\mathrm e^x+\\frac23\\mathrm e^{-x/2}\\cos\\frac{\\sqrt3x}{2},\n\\qquad x\\in\\mathbb R.\n$$\n\n**解题思路：** 利用上一问的微分方程，并从级数读出初始条件，解二阶常系数非齐次方程。\n\n**详细解答：** 由级数及其导数，$y(0)=1,y'(0)=0$。齐次特征方程 $r^2+r+1=0$ 的根为 $-1/2\\pm\\sqrt3\\,\\mathrm i/2$，所以\n$$\ny_h=\\mathrm e^{-x/2}\\left(C_1\\cos\\frac{\\sqrt3x}{2}+C_2\\sin\\frac{\\sqrt3x}{2}\\right).\n$$\n设特解 $y_p=A\\mathrm e^x$，代入方程得 $3A\\mathrm e^x=\\mathrm e^x$，故 $A=1/3$。通解 $y=y_h+\\mathrm e^x/3$ 代入 $y(0)=1$，得 $C_1=2/3$。再求导并代入零点，\n$$\ny'(0)=-\\frac12C_1+\\frac{\\sqrt3}{2}C_2+\\frac13=0,\n$$\n得到 $C_2=0$，即为答案。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "幂级数性质：连续性、逐项求导、逐项积分",
          "幂级数和函数计算与数项级数求和",
          "二阶常系数非齐次线性微分方程：多项式、指数、正弦余弦、和与积"
        ]
      },
      {
        "id": "m1-2002-16",
        "paperQuestionNumber": 16,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "方向导数与梯度",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第16题】\n**原卷题号：八** (本题满分7分)\n\n设有一小山,取它的底面所在的平面为 $xOy$ 坐标面,其底部所占的区域为 $D = \\{(x,y)\\mid x^2 +y^2 -xy$ $\\leqslant 75\\}$ ,小山的高度函数为 $h(x,y) = 75 - x^{2} - y^{2} + xy.$\n\n(1) 设 $M(x_0, y_0)$ 为区域 $D$ 上一点，问 $h(x, y)$ 在该点沿平面上什么方向的方向导数最大？若记此方向导数的最大值为 $g(x_0, y_0)$ ，试写出 $g(x_0, y_0)$ 的表达式.\n\n(2) 现欲利用此小山开展攀岩活动, 为此需要在山脚寻找一上山坡度最大的点作为攀登的起点. 也就是说, 要在 $D$ 的边界线 $x^{2} + y^{2} - xy = 75$ 上找出使 (1) 中的 $g(x, y)$ 达到最大值的点. 试确定攀登起点的位置.",
        "correctAnswer": "$g(x_0,y_0)=\\sqrt{(y_0-2x_0)^2+(x_0-2y_0)^2}\n=\\sqrt{5x_0^2+5y_0^2-8x_0y_0}.$；非原点处沿梯度 $(y_0-2x_0,x_0-2y_0)$ 的方向取得最大值；原点处所有方向的方向导数均为 $0$；$(5,-5)$ 或 $(-5,5)$，最大上山坡度为 $15\\sqrt2$",
        "explanation": "#### （1）最大方向导数与方向\n\n**答案：**\n$$\ng(x_0,y_0)=\\sqrt{(y_0-2x_0)^2+(x_0-2y_0)^2}\n=\\sqrt{5x_0^2+5y_0^2-8x_0y_0}.\n$$\n非原点处沿梯度 $(y_0-2x_0,x_0-2y_0)$ 的方向取得最大值；原点处所有方向的方向导数均为 $0$。\n\n**解题思路：** 方向导数是梯度与单位方向向量的内积，由柯西不等式，其最大值为梯度的模。\n\n**详细解答：** $h_x=y-2x,h_y=x-2y$，故 $\\nabla h(M)=(y_0-2x_0,x_0-2y_0)$。对于单位向量 $\\mathbf u$，\n$$\nD_{\\mathbf u}h(M)=\\nabla h(M)\\cdot\\mathbf u\\leqslant\\|\\nabla h(M)\\|.\n$$\n若梯度非零，取 $\\mathbf u=\\nabla h(M)/\\|\\nabla h(M)\\|$ 即达到等号，展开模的平方得到所给 $g$。联立 $y_0-2x_0=0,x_0-2y_0=0$，梯度为零只发生在原点；此时每个方向的导数都是零，不存在唯一的最大方向。\n\n#### （2）攀登起点\n\n**答案：** $(5,-5)$ 或 $(-5,5)$，最大上山坡度为 $15\\sqrt2$。\n\n**解题思路：** 平方根单调递增，最大化 $g^2$ 即可。在边界上把它写成固定值减去一个平方，可直接得到全局最大值。\n\n**详细解答：** 边界满足 $x^2+y^2-xy=75$，因此\n$$\ng^2=5x^2+5y^2-8xy\n=6(x^2+y^2-xy)-(x+y)^2=450-(x+y)^2\\leqslant450.\n$$\n等号当且仅当 $y=-x$。代入边界得 $3x^2=75$，所以起点为 $(5,-5),(-5,5)$，最大值 $g=\\sqrt{450}=15\\sqrt2$。\n\n用拉格朗日乘数法也可核实：对 $g^2+\\lambda(x^2+y^2-xy-75)$ 求偏导得\n$$\n10x-8y+\\lambda(2x-y)=0,\\qquad\n10y-8x+\\lambda(2y-x)=0.\n$$\n相加得到 $(x+y)(\\lambda+2)=0$。$x+y=0$ 给出上述两点；$\\lambda=-2$ 则给出 $x=y=\\pm5\\sqrt3$，此时 $g=5\\sqrt6$，小于 $15\\sqrt2$。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "方向导数与梯度",
          "条件极值与拉格朗日乘数法"
        ]
      },
      {
        "id": "m1-2002-17",
        "paperQuestionNumber": 17,
        "score": 6,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "非齐次线性方程组解的结构与通解",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第17题】\n**原卷题号：九** (本题满分6分)\n\n已知4阶方阵 $A = (\\alpha_{1},\\alpha_{2},\\alpha_{3},\\alpha_{4})$ ， $\\alpha_{1},\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 均为4维列向量，其中 $\\alpha_{2},\\alpha_{3},\\alpha_{4}$ 线性无关， $\\boldsymbol{\\alpha}_{1} = 2\\boldsymbol{\\alpha}_{2} - \\boldsymbol{\\alpha}_{3}$ .如果 $\\boldsymbol {\\beta} = \\boldsymbol {\\alpha}_1 + \\boldsymbol {\\alpha}_2 + \\boldsymbol {\\alpha}_3 + \\boldsymbol {\\alpha}_4$ ，求线性方程组 $Ax = \\beta$ 的通解.",
        "correctAnswer": "$\\mathbf x=\\begin{pmatrix}1\\\\1\\\\1\\\\1\\end{pmatrix}\n+k\\begin{pmatrix}1\\\\-2\\\\1\\\\0\\end{pmatrix},\\qquad k\\in\\mathbb R.$",
        "explanation": "**答案：**\n$$\n\\mathbf x=\\begin{pmatrix}1\\\\1\\\\1\\\\1\\end{pmatrix}\n+k\\begin{pmatrix}1\\\\-2\\\\1\\\\0\\end{pmatrix},\\qquad k\\in\\mathbb R.\n$$\n\n**解题思路：** $A\\mathbf x$ 是各列按坐标加权的线性组合。消去相关列 $\\alpha_1$，再利用另外三列线性无关比较系数。\n\n**详细解答：** 右端可化为\n$$\n\\beta=\\alpha_1+\\alpha_2+\\alpha_3+\\alpha_4=3\\alpha_2+\\alpha_4.\n$$\n若 $\\mathbf x=(x_1,x_2,x_3,x_4)^{\\mathrm T}$，则\n$$\nA\\mathbf x=(2x_1+x_2)\\alpha_2+(-x_1+x_3)\\alpha_3+x_4\\alpha_4.\n$$\n由三列线性无关，等价于\n$$\n2x_1+x_2=3,\\qquad -x_1+x_3=0,\\qquad x_4=1.\n$$\n取 $x_1=t$ 得 $\\mathbf x=(t,3-2t,t,1)^{\\mathrm T}$，再令 $t=1+k$ 即得答案。$r(A)=3$，齐次解空间维数 $4-3=1$，基础解系为 $(1,-2,1,0)^{\\mathrm T}$；$(1,1,1,1)^{\\mathrm T}$ 是特解，因此该形式覆盖全部解。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "非齐次线性方程组解的结构与通解",
          "向量线性表示",
          "齐次线性方程组基础解系、通解、解空间"
        ]
      },
      {
        "id": "m1-2002-18",
        "paperQuestionNumber": 18,
        "score": 8,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "相似变换与相似矩阵",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第18题】\n**原卷题号：十** (本题满分8分)\n\n设 $A, B$ 为同阶方阵，\n\n（1）如果 $A, B$ 相似，试证 $A, B$ 的特征多项式相等  \n(2) 举一个 2 阶方阵的例子说明 (1) 的逆命题不成立.  \n(3) 当 $A, B$ 均为实对称矩阵时, 试证 (1) 的逆命题成立.",
        "correctAnswer": "$\\det(\\lambda E-B)$；$A=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$、$B=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ 的特征多项式同为 $\\lambda^2$，但不相似；若 $A,B$ 都实对称且特征多项式相同，则 $A\\sim B$",
        "explanation": "#### （1）相似矩阵的特征多项式\n\n**答案：** $A\\sim B$ 推出 $\\det(\\lambda E-A)=\\det(\\lambda E-B)$。\n\n**解题思路：** 将相似关系代入行列式，并提取两侧互逆矩阵。\n\n**详细解答：** 设两矩阵为 $n$ 阶，$E$ 为 $n$ 阶单位矩阵。存在可逆 $n\\times n$ 矩阵 $P$，使 $B=P^{-1}AP$，所以\n$$\n\\lambda E-B=P^{-1}(\\lambda E-A)P.\n$$\n由行列式乘法公式和 $\\det(P^{-1})\\det P=1$，\n$$\n\\det(\\lambda E-B)\n=\\det(P^{-1})\\det(\\lambda E-A)\\det P\n=\\det(\\lambda E-A).\n$$\n该等式对所有 $\\lambda$ 成立，即两个特征多项式相同。\n\n#### （2）逆命题的反例\n\n**答案：** $A=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$、$B=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ 的特征多项式同为 $\\lambda^2$，但不相似。\n\n**解题思路：** 特征多项式不能确定矩阵的秩。选特征值全为零而秩不同的两个矩阵。\n\n**详细解答：** 直接计算\n$$\n\\det(\\lambda E-A)=\\lambda^2,\\qquad\n\\det(\\lambda E-B)=\\det\\begin{pmatrix}\\lambda&-1\\\\0&\\lambda\\end{pmatrix}=\\lambda^2.\n$$\n但 $r(A)=0,r(B)=1$。可逆矩阵左右相乘不改变秩，如果 $B=P^{-1}AP$，就应有 $r(B)=r(A)$，产生矛盾，所以不相似。\n\n#### （3）实对称条件下逆命题成立\n\n**答案：** 若 $A,B$ 都实对称且特征多项式相同，则 $A\\sim B$。\n\n**解题思路：** 实对称矩阵均能正交对角化；相同特征多项式使特征值及其重数相同，可以按相同顺序对角化为同一个对角矩阵。\n\n**详细解答：** 将共同特征值按重数列为 $\\lambda_1,\\ldots,\\lambda_n$，记 $\\Lambda=\\operatorname{diag}(\\lambda_1,\\ldots,\\lambda_n)$。谱定理保证存在正交矩阵 $Q_A,Q_B$，使\n$$\nQ_A^{\\mathrm T}AQ_A=\\Lambda,\\qquad Q_B^{\\mathrm T}BQ_B=\\Lambda.\n$$\n取 $P=Q_AQ_B^{\\mathrm T}$，它可逆且 $P^{-1}=Q_BQ_A^{\\mathrm T}$，故\n$$\nP^{-1}AP=Q_B(Q_A^{\\mathrm T}AQ_A)Q_B^{\\mathrm T}\n=Q_B\\Lambda Q_B^{\\mathrm T}=B.\n$$\n因此 $A$ 与 $B$ 相似。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "相似变换与相似矩阵",
          "实对称矩阵的相似对角矩阵"
        ]
      },
      {
        "id": "m1-2002-19",
        "paperQuestionNumber": 19,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "矩及基本性质",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第19题】\n**原卷题号：十一** (本题满分7分)\n\n设随机变量 $X$ 的概率密度为\n\n$$\nf (x) = \\left\\{ \\begin{array}{l l} { \\frac {1}{2} \\cos \\frac {x}{2},} & {0 \\leqslant x \\leqslant \\pi ,} \\\\ {0,} & {\\text {其 他},} \\end{array} \\right.\n$$\n\n对 $X$ 独立地重复观察4次，用 $Y$ 表示观察值大于 $\\frac{\\pi}{3}$ 的次数，求 $Y^2$ 的数学期望",
        "correctAnswer": "$5$",
        "explanation": "**答案：** $E(Y^2)=5$。\n\n**解题思路：** 四次独立观察中超过阈值的次数服从二项分布。先积分求成功概率，再由均值和方差得到二阶矩。\n\n**详细解答：** 单次成功概率为\n$$\np=P(X>\\pi/3)=\\int_{\\pi/3}^{\\pi}\\frac12\\cos\\frac x2\\,\\mathrm dx\n=\\left[\\sin\\frac x2\\right]_{\\pi/3}^{\\pi}=1-\\frac12=\\frac12.\n$$\n四次观察独立且同分布，所以 $Y\\sim\\operatorname{Bin}(4,1/2)$，得到\n$$\nE(Y)=4\\cdot\\frac12=2,\\qquad\n\\operatorname{Var}(Y)=4\\cdot\\frac12\\cdot\\frac12=1.\n$$\n由 $\\operatorname{Var}(Y)=E(Y^2)-[E(Y)]^2$，得 $E(Y^2)=1+2^2=5$。\n\n**易错点：** 平方的期望不等于期望的平方，两者相差方差。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩及基本性质",
          "常见离散分布：0—1、二项、几何、超几何、泊松"
        ]
      },
      {
        "id": "m1-2002-20",
        "paperQuestionNumber": 20,
        "score": 7,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "矩估计法：一阶矩、二阶矩",
        "type": "analysis",
        "question": "【2002 考研数学一真题 · 第20题】\n**原卷题号：十二** (本题满分7分)\n\n设总体 $X$ 的概率分布为\n\n| X | 0 | 1 | 2 | 3 |\n| --- | --- | --- | --- | --- |\n| P | θ² | 2θ(1 - θ) | θ² | 1 - 2θ |\n\n其中 $\\theta \\left(0 < \\theta < \\frac{1}{2}\\right)$ 是未知参数, 利用总体 $X$ 的如下样本值\n\n$$\n3, 1, 3, 0, 3, 1, 2, 3,\n$$\n\n求 $\\theta$ 的矩估计值和最大似然估计值",
        "correctAnswer": "$\\hat\\theta_{\\mathrm M}=\\frac{1}{4}$；$\\frac{7-\\sqrt{13}}{12}$",
        "explanation": "#### （1）矩估计值\n\n**答案：** $\\hat\\theta_{\\mathrm M}=\\frac{1}{4}$。\n\n**解题思路：** 一个未知参数可用一阶矩估计，将总体均值与样本均值相等后解出参数。\n\n**详细解答：** $X=0,1,2,3$ 的概率依次为 $\\theta^2,2\\theta(1-\\theta),\\theta^2,1-2\\theta$。在 $0<\\theta<\\frac{1}{2}$ 上概率均非负且总和为 $1$，因此\n$$\n\\begin{aligned}\nE(X)&=0\\cdot\\theta^2+2\\theta(1-\\theta)+2\\theta^2+3(1-2\\theta)\\\\\n&=3-4\\theta.\n\\end{aligned}\n$$\n样本均值为 $\\bar x=(3+1+3+0+3+1+2+3)/8=16/8=2$。令 $3-4\\theta=2$ 得 $\\hat\\theta_{\\mathrm M}=\\frac{1}{4}$，属于参数空间。\n\n#### （2）最大似然估计值\n\n**答案：** $\\displaystyle\\hat\\theta_{\\mathrm{ML}}=\\frac{7-\\sqrt{13}}{12}$。\n\n**解题思路：** 数清各取值出现次数，写出联合概率，取对数求驻点；参数范围排除一个根，严格凹性保证另一个根是唯一最大值。\n\n**详细解答：** $0,1,2,3$ 分别出现 $1,2,1,4$ 次。由样本独立，似然为\n$$\nL(\\theta)=(\\theta^2)[2\\theta(1-\\theta)]^2(\\theta^2)(1-2\\theta)^4\n=4\\theta^6(1-\\theta)^2(1-2\\theta)^4,\\quad0<\\theta<\\frac12.\n$$\n区间内似然为正，故\n$$\n\\ell(\\theta)=\\ln4+6\\ln\\theta+2\\ln(1-\\theta)+4\\ln(1-2\\theta),\n$$\n$$\n\\ell'(\\theta)=\\frac6\\theta-\\frac2{1-\\theta}-\\frac8{1-2\\theta}.\n$$\n令导数为零，乘以非零的 $\\theta(1-\\theta)(1-2\\theta)$ 得\n$$\n6(1-\\theta)(1-2\\theta)-2\\theta(1-2\\theta)-8\\theta(1-\\theta)=0,\n$$\n即 $24\\theta^2-28\\theta+6=0$，解为 $\\theta=\\frac{7\\pm\\sqrt{13}}{12}$。加号根大于 $\\frac{1}{2}$，减号根在 $(0,\\frac{1}{2})$。又\n$$\n\\ell''(\\theta)=-\\frac6{\\theta^2}-\\frac2{(1-\\theta)^2}\n-\\frac{16}{(1-2\\theta)^2}<0,\n$$\n故对数似然严格凹，该唯一允许的驻点即唯一全局最大值。",
        "difficulty": "中等",
        "tags": [
          "2002真题",
          "数一",
          "历年真题"
        ],
        "keyPoints": [
          "矩估计法：一阶矩、二阶矩",
          "最大似然估计法"
        ]
      }
    ]
  }
]
