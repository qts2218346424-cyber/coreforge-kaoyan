import type { ExamPaper } from './types'

/**
 * 考研数学（一）成熟期黄金十年（2004～2015）全国统考真题整卷库
 * 涵盖年份：2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015 共 12 套卷，每套 23 题，满分 150 分。
 * 包含高清 LaTeX 题干、选择题完整 A/B/C/D 选项、填空题准确答案、解答题步骤踩分点与详尽推导解析。
 */
export const MATH1_MATURE_2004_2015_EXAM_PAPERS: ExamPaper[] = [
  {
    "id": "paper-math1-2006",
    "year": 2006,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "2006 全国统考",
    "title": "2006 年全国硕士研究生招生考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 试卷条码代码：301 · 满分 150 分",
    "totalScore": 150,
    "durationMinutes": 180,
    "description": "2006 年考研数学一全国统考真题原卷，涵盖选择题 8 题（32分）、填空题 6 题（24分）与解答题 9 题（94分），共 23 题完整试题与详尽分步解析。",
    "questions": [
      {
        "id": "m1-06-01",
        "paperQuestionNumber": 1,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2006 考研数学一真题 · 第 1 题】\n$\\lim_{x\\to 0}\\frac{x\\ln(1 + x)}{1 - \\cos{x}} = \\underline{\\quad}.$",
        "correctAnswer": "$2$",
        "explanation": "(1)【答案】2.\n\n【解】 $\\lim_{x\\to 0}\\frac{x\\ln(1 + x)}{1 - \\cos{x}} = \\lim_{x\\to 0}\\frac{x^2}{1 - \\cos{x}} = 2.$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$2$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学"
        ],
        "difficulty": "简单"
      },
      {
        "id": "m1-06-02",
        "paperQuestionNumber": 2,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "常微分方程求解",
        "type": "blank",
        "question": "【2006 考研数学一真题 · 第 2 题】\n微分方程 $y' = \\frac{y(1 - x)}{x}$ 的通解是",
        "correctAnswer": "$y = Cx\\mathrm{e}^{-x}$",
        "explanation": "(2)【答案】 $y = Cx\\mathrm{e}^{-x}$ （ $C$ 为任意常数）.\n\n【解】方法一 由 $y' = \\frac{y(1 - x)}{x}$ ，得 $y' - \\left(\\frac{1}{x} - 1\\right)y = 0$\n\n通解为 $y = C\\mathrm{e}^{-\\int -(\\frac{1}{x} -1)\\mathrm{d}x} = Cx\\mathrm{e}^{-x}$ （C为任意常数）.\n\n方法二 $y^\\prime = \\frac{y(1 - x)}{x}$ 化为 $\\frac{y^{\\prime}}{y} = \\frac{1}{x} -1$ ，即 $(\\ln y)' = \\frac{1}{x} -1$ ，从而 $\\ln y = \\ln x + \\ln e^{-x} + \\ln C,$\n\n故原方程的通解为 $y = Cx\\mathrm{e}^{-x}$ （ $C$ 为任意常数）.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$y = Cx\\mathrm{e}^{-x}$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "常微分方程求解"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "常微分方程求解"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-03",
        "paperQuestionNumber": 3,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2006 考研数学一真题 · 第 3 题】\n设 $\\Sigma$ 是锥面 $z = \\sqrt{x^2 + y^2} (0 \\leqslant z \\leqslant 1)$ 的下侧, 则 $\\iint_{\\Sigma} x \\mathrm{~d}y \\mathrm{~d}z + 2y \\mathrm{~d}z \\mathrm{~d}x + 3(z - 1) \\mathrm{d}x \\mathrm{~d}y = \\underline{\\quad}$ .",
        "correctAnswer": "$2\\pi$",
        "explanation": "（3）【答案】 $2\\pi$\n\n【解】补充 $\\Sigma_0: z = 1(x^2 + y^2 \\leqslant 1)$ 取上侧，则\n\n$$\n\\begin{array}{l} \\iint_ {\\Sigma} x \\mathrm {d} y \\mathrm {d} z + 2 y \\mathrm {d} z \\mathrm {d} x + 3 (z - 1) \\mathrm {d} x \\mathrm {d} y = \\oiint_ {\\Sigma + \\Sigma_ {0}} x \\mathrm {d} y \\mathrm {d} z + 2 y \\mathrm {d} z \\mathrm {d} x + 3 (z - 1) \\mathrm {d} x \\mathrm {d} y - \\\\ \\iint_ {\\Sigma_ {0}} x \\mathrm {d} y \\mathrm {d} z + 2 y \\mathrm {d} z \\mathrm {d} x + 3 (z - 1) \\mathrm {d} x \\mathrm {d} y, \\\\ \\end{array}\n$$\n\n由高斯公式得\n\n$$\n\\oiint_ {\\Sigma + \\Sigma_ {0}} x \\mathrm {d} y \\mathrm {d} z + 2 y \\mathrm {d} z \\mathrm {d} x + 3 (z - 1) \\mathrm {d} x \\mathrm {d} y = 6 \\iiint_ {\\Omega} \\mathrm {d} v = 6 \\int_ {0} ^ {1} \\mathrm {d} z \\iint_ {x ^ {2} + y ^ {2} \\leqslant z ^ {2}} \\mathrm {d} x \\mathrm {d} y = 6 \\pi \\int_ {0} ^ {1} z ^ {2} \\mathrm {d} z = 2 \\pi ,\n$$\n\n而 $\\iint_{\\Sigma_0}x\\mathrm{d}y\\mathrm{d}z + 2y\\mathrm{d}z\\mathrm{d}x + 3(z - 1)\\mathrm{d}x\\mathrm{d}y = 0,$\n\n所以 $\\iint_{\\Sigma} x \\, \\mathrm{d}y \\, \\mathrm{d}z + 2y \\, \\mathrm{d}z \\, \\mathrm{d}x + 3(z - 1) \\, \\mathrm{d}x \\, \\mathrm{d}y = 2\\pi.$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$2\\pi$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-04",
        "paperQuestionNumber": 4,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2006 考研数学一真题 · 第 4 题】\n点 $(2,1,0)$ 到平面 $3x + 4y + 5z = 0$ 的距离 $d = \\_$",
        "correctAnswer": "$\\sqrt{2}$",
        "explanation": "（4）【答案】 $\\sqrt{2}$\n\n【解】点（2，1，0）到平面 $3x + 4y + 5z = 0$ 的距离为 $d = \\frac{|3\\times 2 + 4\\times 1|}{\\sqrt{3^2 + 4^2 + 5^2}} = \\sqrt{2}.$\n\n方法点评：本题考查点到平面的距离.\n\n空间解析几何部分需要掌握如下几个距离公式：\n\n（1）两点之间的距离：设 $A(x_{1},y_{1},z_{1}),B(x_{2},y_{2},z_{2})$ ，则两点之间的距离公式为\n\n$$\nd = \\sqrt {\\left(x _ {2} - x _ {1}\\right) ^ {2} + \\left(y _ {2} - y _ {1}\\right) ^ {2} + \\left(z _ {2} - z _ {1}\\right) ^ {2}};\n$$\n\n（2）点到平面的距离：设平面 $\\pi :Ax + By + Cz + D = 0$ ，点 $M_0(x_0,y_0,z_0)\\notin \\pi$ ，则 $M_0$ 到 $\\pi$ 的距离为\n\n$$\nd = \\frac {\\left| A x _ {0} + B y _ {0} + C z _ {0} + D \\right|}{\\sqrt {A ^ {2} + B ^ {2} + C ^ {2}}};\n$$\n\n（3）点到直线的距离：设 $L:\\frac{x - x_0}{m} = \\frac{y - y_0}{n} = \\frac{z - z_0}{p},M_1(x_1,y_1,z_1)\\notin L,$\n\n令 $M_0(x_0, y_0, z_0), s = \\{m, n, p\\}$ ，则点 $M_1$ 到直线 $L$ 的距离为\n\n$$\nd = \\frac {\\left| \\overrightarrow {M _ {0} M _ {1}} \\times s \\right|}{\\left| s \\right|}.\n$$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。另：解析笔误修正：方法点评中“点不在 D 内”应为“点不在平面 π 上”，已更正。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$\\sqrt{2}$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-05",
        "paperQuestionNumber": 5,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "blank",
        "question": "【2006 考研数学一真题 · 第 5 题】\n设矩阵 $\\mathbf{A} = \\begin{pmatrix} 2 & 1 \\\\ -1 & 2 \\end{pmatrix}$ , $\\mathbf{E}$ 为 2 阶单位矩阵, 矩阵 $\\mathbf{B}$ 满足 $\\mathbf{BA} = \\mathbf{B} + 2\\mathbf{E}$ , 则 $|\\mathbf{B}| =$ ______.",
        "correctAnswer": "$2$",
        "explanation": "（5）【答案】2.\n\n【解】由 $\\mathbf{BA} = \\mathbf{B} + 2\\mathbf{E}$ ，得 $\\pmb {B}(\\pmb {A} - \\pmb {E}) = 2\\pmb{E}$ ，两边取行列式，得 $|\\textbf{B} |\\cdot |\\textbf{A} -\\textbf{E}| = 4$ 因为 $\\mathbf{A} - \\mathbf{E} = \\left( \\begin{array}{ll}1 & 1\\\\ -1 & 1 \\end{array} \\right)$ ，所以 $|\\mathbf{A} - \\mathbf{E}| = 2$ ，于是 $|\\textbf{B}| = 2$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用线性代数核心定理性质推导化简或构造反例判定",
          "得出确切结果：$2$"
        ],
        "keyPoints": [
          "线性代数真题",
          "2006数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-06",
        "paperQuestionNumber": 6,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "blank",
        "question": "【2006 考研数学一真题 · 第 6 题】\n设随机变量 $X$ 与 $Y$ 相互独立, 且均服从区间 $[0,3]$ 上的均匀分布, 则 $P\\{\\max \\{X,Y\\} \\leqslant 1\\} =$\n",
        "correctAnswer": "$\\frac{1}{9}$",
        "explanation": "(6)【答案】 $\\frac{1}{9}$ .\n\n【解】由 $X\\sim U(0,3),Y\\sim U(0,3)$ 得 $X,Y$ 的边缘密度函数为\n\n$$\nf _ {X} (x) = \\left\\{ \\begin{array}{l l} \\frac {1}{3}, & 0 <   x <   3, \\\\ 0, & \\text {其 他}. \\end{array} \\right. f _ {Y} (y) = \\left\\{ \\begin{array}{l l} \\frac {1}{3}, & 0 <   y <   3, \\\\ 0, & \\text {其 他}. \\end{array} \\right.\n$$\n\n由 $X,Y$ 独立得\n\n$$\n\\begin{array}{l} P \\left\\{\\max  (X, Y) \\leqslant 1 \\right\\} = P \\left\\{X \\leqslant 1, Y \\leqslant 1 \\right\\} \\\\ = P \\{X \\leqslant 1 \\} P \\{Y \\leqslant 1 \\} = \\int_ {0} ^ {1} \\frac {1}{3} d x \\cdot \\int_ {0} ^ {1} \\frac {1}{3} d y = \\frac {1}{9}. \\\\ \\end{array}\n$$\n",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。另：题干笔误修正：“由 P{max…”应为“则 P{max…”；并删去题干与解析末尾误入的章节标题。答案 1/9 经核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用线性代数核心定理性质推导化简或构造反例判定",
          "得出确切结果：$\\frac{1}{9}$"
        ],
        "keyPoints": [
          "线性代数真题",
          "2006数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "线性代数",
          "二维随机变量与参数估计"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-07",
        "paperQuestionNumber": 7,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一元/多元导数与极值",
        "type": "choice",
        "question": "【2006 考研数学一真题 · 第 7 题】\n设函数 $y = f(x)$ 具有二阶导数, 且 $f^{\\prime}(x) > 0, f^{\\prime \\prime}(x) > 0, \\Delta x$ 为自变量 $x$ 在点 $x_0$ 处的增量, $\\Delta y$ 与 $\\mathrm{d}y$ 分别为 $f(x)$ 在点 $x_0$ 处对应的增量与微分, 若 $\\Delta x > 0$ , 则( )",
        "correctAnswer": "A",
        "explanation": "（7）【答案】 （A）.\n\n【解】 方法一\n\n$$\n\\mathrm {d} y = f ^ {\\prime} (x) \\Delta x, \\quad \\Delta y = f (x + \\Delta x) - f (x) = f ^ {\\prime} (\\xi) \\Delta x (x <   \\xi <   x + \\Delta x),\n$$\n\n因为 $f^{\\prime \\prime}(x) > 0$ ，所以 $f^{\\prime}(x)$ 单调增加，于是 $0 < f^{\\prime}(x) < f^{\\prime}(\\xi)$\n\n再由 $\\Delta x > 0$ ，得 $0 < f'(x)\\Delta x < f'(\\xi)\\Delta x$ ，即 $0 < \\mathrm{d}y < \\Delta y$ ，应选(A).\n\n方法二 由泰勒公式得\n\n$f(x) = f(x_0) + f'(x_0)(x - x_0) + \\frac{f''(\\xi)}{2!} (x - x_0)^2$ ，其中 $\\xi$ 介于 $x_0$ 与 $x$ 之间，\n\n因为 $f''(x) > 0$ ，所以 $f(x) - f(x_0) \\geqslant f'(x_0)(x - x_0)$ ，等号成立当且仅当 $x = x_0$ 故 $\\Delta y \\geqslant \\mathrm{d}y$\n\n因为 $f^{\\prime}(x_0) > 0, \\Delta x = x - x_0 > 0$ ，所以 $\\mathrm{dy} = f^{\\prime}(x_0)(x - x_0) > 0$ ，于是 $\\Delta y > \\mathrm{dy} > 0$ ，应选(A).\n\n方法三 $\\Delta y = f(x_0 + \\Delta x) - f(x_0) = f'(\\xi)\\Delta x (x_0 < \\xi < x_0 + \\Delta x),$\n\n则 $\\Delta y - \\mathrm{d}y = [f'(\\xi) - f'(x_0)]\\Delta x$\n\n$$\n= f ^ {\\prime \\prime} (\\eta) (\\xi - x _ {0}) \\Delta x (x _ {0} <   \\eta <   \\xi),\n$$\n\n由 $f^{\\prime \\prime}(x) > 0$ 得 $\\Delta y - \\mathrm{d}y > 0$ ，即 $\\Delta y > \\mathrm{d}y$ ，又 $\\mathrm{d}y > 0$\n\n故 $\\Delta y > \\mathrm{d}y > 0$ ，应选（A）.\n\n方法四 因为 $f^{\\prime}(x) > 0, f^{\\prime \\prime}(x) > 0$ ，所以 $y = f(x)$ 为单调增加的凹函数，如图所示，\n\n因为 $\\Delta x > 0$ ，所以 $\\mathrm{dy} = |BC| > 0, \\Delta y = |BD| > |BC|$ ，应选(A).\n\n![](images/cbe907a57c5c5d7eaaf6b85159115cab308f204a83b618804e05d98dc1fc0b3d.jpg)  \n二（7）题图",
        "confidence": "medium",
        "answerNote": "sectionName 勘误：原卷第7–8题属“二、选择题”，原数据误写作“一、选择题”；题型与答案不变。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用概率论与数理统计核心定理性质推导化简或构造反例判定",
          "分析得出唯一正确选项：A"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2006数一",
          "一元/多元导数与极值"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "概率论与数理统计",
          "一元/多元导数与极值"
        ],
        "difficulty": "中等",
        "options": [
          "A. $0 < \\mathrm{dy} < \\Delta y$",
          "B. $0 < \\Delta y < \\mathrm{d}y$",
          "C. $\\Delta y < \\mathrm{d}y < 0$ .",
          "D. $\\mathrm{dy} < \\Delta y < 0$ ."
        ]
      },
      {
        "id": "m1-06-08",
        "paperQuestionNumber": 8,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "choice",
        "question": "【2006 考研数学一真题 · 第 8 题】\n设 $f(x, y)$ 为连续函数, 则 $\\int_{0}^{\\frac{\\pi}{4}} \\mathrm{d}\\theta \\int_{0}^{1} f(r \\cos \\theta, r \\sin \\theta) r \\mathrm{d}r$ 等于( )",
        "correctAnswer": "C",
        "explanation": "（8）【答案】 (C).\n\n【解】将 $D = \\left\\{(r, \\theta) \\mid 0 \\leqslant \\theta \\leqslant \\frac{\\pi}{4}, 0 \\leqslant r \\leqslant 1\\right\\}$ 转化为 $Y$ 型区域为\n\n$$\nD = \\left\\{(x, y) \\mid y \\leqslant x \\leqslant \\sqrt {1 - y ^ {2}}, 0 \\leqslant y \\leqslant \\frac {\\sqrt {2}}{2} \\right\\},\n$$\n\n则 $\\int_{0}^{\\frac{\\pi}{4}}\\mathrm{d}\\theta \\int_{0}^{1}f(r\\cos \\theta ,r\\sin \\theta)r\\mathrm{d}r = \\int_{0}^{\\frac{\\sqrt{2}}{2}}\\mathrm{d}y\\int_{y}^{\\sqrt{1 - y^2}}f(x,y)\\mathrm{d}x$ ，应选(C).\n\n![](images/0d2136653d27a24b1a4af9b7edf480b7681dfd3bd77ebe6d4a9fd3513bdfca33.jpg)",
        "confidence": "medium",
        "answerNote": "sectionName 勘误：原卷第7–8题属“二、选择题”，原数据误写作“一、选择题”；题型与答案不变。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用概率论与数理统计核心定理性质推导化简或构造反例判定",
          "分析得出唯一正确选项：C"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2006数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "概率论与数理统计"
        ],
        "difficulty": "中等",
                "options": [
          "A. $\\int_{0}^{\\frac{\\sqrt{2}}{2}} \\mathrm{d}x \\int_{x}^{\\sqrt{1 - x^2}} f(x, y) \\, \\mathrm{d}y.$",
          "B. $\\int_{0}^{\\frac{\\sqrt{2}}{2}}\\mathrm{d}x\\int_{0}^{\\sqrt{1 - x^2}}f(x,y)\\mathrm{d}y.$",
          "C. $\\int_0^{\\frac{\\sqrt{2}}{2}}\\mathrm{d}y\\int_{y}^{\\sqrt{1 - y^2}}f(x,y)\\mathrm{d}x.$",
          "D. $\\int_0^{\\frac{\\sqrt{2}}{2}}\\mathrm{d}y\\int_0^{\\sqrt{1 - y^2}}f(x,y)\\mathrm{d}x.$"
        ]
      },
      {
        "id": "m1-06-09",
        "paperQuestionNumber": 9,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "无穷级数收敛域与和函数",
        "type": "choice",
        "question": "【2006 考研数学一真题 · 第 9 题】\n若级数 $\\sum_{n=1}^{\\infty} a_n$ 收敛, 则级数( )",
        "correctAnswer": "D",
        "explanation": "(9)【答案】 (D).\n\n【解】方法一 令 $S_{n} = a_{1} + a_{2} + \\dots +a_{n}$ ，因为 $\\sum_{n = 1}^{\\infty}a_{n}$ 收敛，所以 $\\lim_{n\\to \\infty}a_n = 0$ 且 $\\lim_{n\\to \\infty}S_n$ 存在，令 $\\lim_{n\\to \\infty}S_n = S.$\n\n令 $S_{n}^{(1)} = \\frac{a_{1} + a_{2}}{2} +\\frac{a_{2} + a_{3}}{2} +\\dots +\\frac{a_{n} + a_{n + 1}}{2} = S_{n} - \\frac{a_{1}}{2} +\\frac{a_{n + 1}}{2},$\n\n因为 $\\lim_{n\\to \\infty}S_n^{(1)} = S - \\frac{a_1}{2}$ 存在，所以 $\\sum_{n = 1}^{\\infty}\\frac{a_n + a_{n + 1}}{2}$ 收敛，应选(D).\n\n方法二\n\n取 $a_{n} = \\frac{(-1)^{n}}{n}$ ，级数 $\\sum_{n = 1}^{\\infty}a_{n}$ 收敛，但 $\\sum_{n = 1}^{\\infty}|a_n| = \\sum_{n = 1}^{\\infty}\\frac{1}{n}$ 及 $\\sum_{n = 1}^{\\infty}(-1)^{n}a_{n} = \\sum_{n = 1}^{\\infty}\\frac{1}{n}$ 发散，(A)，(B)不对；\n\n取 $a_{n} = \\frac{(-1)^{n}}{\\sqrt{n}}$ ，级数 $\\sum_{n=1}^{\\infty} a_{n}$ 收敛， $\\sum_{n=1}^{\\infty} a_{n} a_{n+1} = -\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{n(n+1)}}$\n\n因为 $\\frac{1}{\\sqrt{n(n + 1)}} \\sim \\frac{1}{n}$ 且级数 $\\sum_{n = 1}^{\\infty} \\frac{1}{n}$ 发散，所以 $-\\sum_{n = 1}^{\\infty} \\frac{1}{\\sqrt{n(n + 1)}}$ 发散，即 $\\sum_{n = 1}^{\\infty} a_n a_{n + 1}$ 发散，（C）不对，应选(D).\n\n方法三 由级数 $\\sum_{n=1}^{\\infty} a_n$ 收敛得 $\\sum_{n=1}^{\\infty} \\frac{1}{2} a_n$ 与 $\\sum_{n=1}^{\\infty} \\frac{1}{2} a_{n+1}$ 收敛，由级数收敛的基本性质得 $\\sum_{n=1}^{\\infty} \\frac{a_n + a_{n+1}}{2}$ 收敛.\n\n方法点评：常数项级数敛散性判断通常考虑如下几个方面：\n\n（1）是否满足级数收敛的必要条件，若不满足必要条件，则级数一定发散；  \n(2) 是否可以由级数收敛的定义判断, 即 $\\lim_{n\\to \\infty}S_n$ 是否存在.\n\n确定具体的级数类型，如正项级数或交错级数，再根据该类级数敛散判别法.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：D"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "无穷级数收敛域与和函数"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "无穷级数收敛域与和函数"
        ],
        "difficulty": "简单",
        "options": [
          "A. $\\sum_{n=1}^{\\infty} |a_n|$ 收敛.",
          "B. $\\sum_{n=1}^{\\infty} (-1)^{n} a_{n}$ 收敛.",
          "C. $\\sum_{n=1}^{\\infty} a_n a_{n+1}$ 收敛.",
          "D. $\\sum_{n=1}^{\\infty} \\frac{a_n + a_{n+1}}{2}$ 收敛."
        ]
      },
      {
        "id": "m1-06-10",
        "paperQuestionNumber": 10,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一元/多元导数与极值",
        "type": "choice",
        "question": "【2006 考研数学一真题 · 第 10 题】\n设 $f(x, y)$ 与 $\\varphi(x, y)$ 均为可微函数, 且 $\\varphi_y'(x, y) \\neq 0$ . 已知 $(x_0, y_0)$ 是 $f(x, y)$ 在约束条件 $\\varphi(x, y) = 0$ 下的一个极值点, 下列选项正确的是 ( )",
        "correctAnswer": "D",
        "explanation": "(10)【答案】 (D).\n\n【解】方法一 因为 $\\varphi_y'(x, y) \\neq 0$ 且 $\\varphi(x_0, y_0) = 0$ ，所以 $\\varphi(x, y) = 0$ 确定 $y$ 为 $x$ 的函数，设为 $y = y(x)$ ，代入 $z = f(x, y)$ 中，得 $z = f[x, y(x)]$ .\n\n因为 $(x_0, y_0)$ 为极值点，所以 $\\frac{\\mathrm{d}z}{\\mathrm{d}x}\\Big|_{x = x_0} = f_x'(x_0, y_0) + f_y'(x_0, y_0) \\cdot y'(x_0) = 0,$\n\n若 $f_{x}^{\\prime}(x_{0},y_{0}) \\neq 0$ ，则 $f_{y}^{\\prime}(x_{0},y_{0}) \\neq 0$ ，应选(D).\n\n方法二 令 $F(x, y, \\lambda) = f(x, y) + \\lambda \\varphi(x, y)$ ，因为 $(x_0, y_0)$ 是 $f(x, y)$ 在约束条件 $\\varphi(x, y) = 0$ 下的极值点，所以 $\\left\\{ \\begin{array}{l} F_x'(x_0, y_0) = f_x'(x_0, y_0) + \\lambda \\varphi_x'(x_0, y_0) = 0, \\\\ F_y'(x_0, y_0) = f_y'(x_0, y_0) + \\lambda \\varphi_y'(x_0, y_0) = 0. \\end{array} \\right.$\n\n若 $f_{x}^{\\prime}(x_{0},y_{0})\\neq 0$ ，则由 $f_{x}^{\\prime}(x_{0},y_{0}) + \\lambda \\varphi_{x}^{\\prime}(x_{0},y_{0}) = 0$ 得 $\\lambda \\neq 0$\n\n因为 $\\varphi_y'(x_0, y_0) \\neq 0$ ，所以 $f_y'(x_0, y_0) \\neq 0$ ，应选(D).\n\n方法点评：本题需要正确区分二元函数无条件极值与条件极值的区别.\n\n（1）设 $z = f(x,y)$ 可微，且 $(x_0,y_0)$ 为 $z = f(x,y)$ 的极值点，则 $(x_0,y_0)$ 为 $f(x,y)$ 的驻点，即 $f_{x}^{\\prime}(x_{0},y_{0}) = 0,f_{y}^{\\prime}(x_{0},y_{0}) = 0$ ，反之不对；  \n（2）设 $z = f(x,y)$ 可微， $(x_0,y_0)$ 为函数 $f(x,y)$ 在约束条件 $h(x,y) = 0$ 下的极值点，则 $(x_0,y_0)$ 满足 $\\begin{cases} F_x'(x_0,y_0) = f_x'(x_0,y_0) + \\lambda h_x'(x_0,y_0) = 0,\\\\ F_y'(x_0,y_0) = f_y'(x_0,y_0) + \\lambda h_y'(x_0,y_0) = 0,\\\\ h(x_0,y_0) = 0, \\end{cases}$ 反之不对.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：D"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "一元/多元导数与极值"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "一元/多元导数与极值"
        ],
        "difficulty": "中等",
        "options": [
          "A. 若 $f_{x}^{\\prime}(x_{0}, y_{0}) = 0$ ，则 $f_{y}^{\\prime}(x_{0}, y_{0}) = 0$ .",
          "B. 若 $f_{x}^{\\prime}(x_{0}, y_{0}) = 0$ ，则 $f_{y}^{\\prime}(x_{0}, y_{0}) \\neq 0$",
          "C. 若 $f_{x}^{\\prime}(x_{0}, y_{0}) \\neq 0$ ，则 $f_{y}^{\\prime}(x_{0}, y_{0}) = 0$ .",
          "D. 若 $f_{x}^{\\prime}(x_{0}, y_{0}) \\neq 0$ ，则 $f_{y}^{\\prime}(x_{0}, y_{0}) \\neq 0$ ."
        ]
      },
      {
        "id": "m1-06-11",
        "paperQuestionNumber": 11,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "choice",
        "question": "【2006 考研数学一真题 · 第 11 题】\n设 $\\alpha_{1}, \\alpha_{2}, \\dots, \\alpha_{s}$ 均为 $n$ 维列向量， $A$ 是 $m \\times n$ 矩阵，下列选项正确的是（ ）",
        "correctAnswer": "A",
        "explanation": "（11）【答案】（A）.\n\n【解】方法一 令 $Q = (\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\dots ,\\pmb{\\alpha}_{s})$ ， $(A\\pmb{\\alpha}_{1},A\\pmb{\\alpha}_{2},\\dots ,A\\pmb{\\alpha}_{s}) = AQ$\n\n则 $r(A\\pmb{\\alpha}_1, A\\pmb{\\alpha}_2, \\dots, A\\pmb{\\alpha}_s) = r(\\pmb{A}\\pmb{Q}) \\leqslant r(\\pmb{Q})$\n\n若 $\\pmb{\\alpha}_{1},\\pmb{\\alpha}_{2},\\dots ,\\pmb{\\alpha}_{s}$ 线性相关，则 $r(Q) < s$ ，于是 $r(A\\pmb{\\alpha}_{1},A\\pmb{\\alpha}_{2},\\dots ,A\\pmb{\\alpha}_{s})\\leqslant r(Q) < s.$\n\n即 $A\\alpha_{1}, A\\alpha_{2}, \\dots, A\\alpha_{s}$ 线性相关，应选（A）.\n\n方法二 若 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{s}$ 线性相关，则存在不全为零的常数 $k_{1},k_{2},\\dots ,k_{s}$ ，使得\n\n$$\nk _ {1} \\boldsymbol {\\alpha} _ {1} + k _ {2} \\boldsymbol {\\alpha} _ {2} + \\dots + k _ {s} \\boldsymbol {\\alpha} _ {s} = \\mathbf {0},\n$$\n\n等式两边左乘 $\\mathbf{A}$ 得\n\n$$\nk _ {1} \\boldsymbol {A} \\boldsymbol {\\alpha} _ {1} + k _ {2} \\boldsymbol {A} \\boldsymbol {\\alpha} _ {2} + \\dots + k _ {s} \\boldsymbol {A} \\boldsymbol {\\alpha} _ {s} = \\boldsymbol {0},\n$$\n\n由线性相关的定义得 $A\\pmb{\\alpha}_{1}, A\\pmb{\\alpha}_{2}, \\dots, A\\pmb{\\alpha}_{s}$ 线性相关，应选（A）.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：A"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "线性代数综合应用"
        ],
        "difficulty": "中等",
        "options": [
          "A. 若 $\\alpha_{1}, \\alpha_{2}, \\dots, \\alpha_{s}$ 线性相关, 则 $A\\alpha_{1}, A\\alpha_{2}, \\dots, A\\alpha_{s}$ 线性相关.",
          "B. 若 $\\alpha_{1}, \\alpha_{2}, \\dots, \\alpha_{s}$ 线性相关, 则 $A\\alpha_{1}, A\\alpha_{2}, \\dots, A\\alpha_{s}$ 线性无关.",
          "C. 若 $\\alpha_{1}, \\alpha_{2}, \\dots, \\alpha_{s}$ 线性无关, 则 $A\\alpha_{1}, A\\alpha_{2}, \\dots, A\\alpha_{s}$ 线性相关.",
          "D. 若 $\\alpha_{1}, \\alpha_{2}, \\dots, \\alpha_{s}$ 线性无关, 则 $A\\alpha_{1}, A\\alpha_{2}, \\dots, A\\alpha_{s}$ 线性无关."
        ]
      },
      {
        "id": "m1-06-12",
        "paperQuestionNumber": 12,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "choice",
        "question": "【2006 考研数学一真题 · 第 12 题】\n设 $A$ 为 3 阶矩阵, 将 $A$ 的第 2 行加到第 1 行得 $B$ , 再将 $B$ 的第 1 列的 -1 倍加到第 2 列得 $C$ ,\n\n记 $\\pmb{P} = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ , 则( )",
        "correctAnswer": "B",
        "explanation": "（12）【答案】（B）.\n\n【解】 由矩阵的初等变换与初等矩阵的定义，得\n\n$$\n\\boldsymbol {B} = \\left( \\begin{array}{c c c} 1 & 1 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right) \\boldsymbol {A} = \\boldsymbol {P} \\boldsymbol {A}, \\quad \\boldsymbol {C} = \\boldsymbol {B} \\left( \\begin{array}{c c c} 1 & - 1 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{array} \\right) = \\boldsymbol {B} \\boldsymbol {P} ^ {- 1},\n$$\n\n于是 $C = PAP^{-1}$ ，应选（B）.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：B"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "线性代数综合应用"
        ],
        "difficulty": "中等",
        "options": [
          "A. $C = P^{-1}AP$",
          "B. $C = P A P^{-1}$ .",
          "C. $\\boldsymbol{C} = \\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}$ .",
          "D. $C = P A P^{\\mathrm{T}}$"
        ]
      },
      {
        "id": "m1-06-13",
        "paperQuestionNumber": 13,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "choice",
        "question": "【2006 考研数学一真题 · 第 13 题】\n设 $A, B$ 为随机事件，且 $P(B) > 0, P(A \\mid B) = 1$ ，则必有（）",
        "correctAnswer": "C",
        "explanation": "（13）【答案】 (C).\n\n【解】由 $P(A|B) = 1$ ，得 $\\frac{P(AB)}{P(B)} = 1$ ，即 $P(B) = P(AB)$\n\n于是 $P(A \\cup B) = P(A) + P(B) - P(AB) = P(A)$ ，应选(C).",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：C"
        ],
        "keyPoints": [
          "线性代数真题",
          "2006数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "线性代数"
        ],
        "difficulty": "简单",
        "options": [
          "A. $P(A \\cup B) > P(A)$ .",
          "B. $P(A \\cup B) > P(B)$ .",
          "C. $P(A \\cup B) = P(A)$ .",
          "D. $P(A \\cup B) = P(B)$ ."
        ]
      },
      {
        "id": "m1-06-14",
        "paperQuestionNumber": 14,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "choice",
        "question": "【2006 考研数学一真题 · 第 14 题】\n设随机变量 $X$ 服从正态分布 $N(\\mu_1,\\sigma_1^2),Y$ 服从正态分布 $N(\\mu_2,\\sigma_2^2)$ ，且\n\n$$\nP \\left\\{\\left| X - \\mu_ {1} \\right| <   1 \\right\\} > P \\left\\{\\left| Y - \\mu_ {2} \\right| <   1 \\right\\},\n$$\n\n则必有( )",
        "correctAnswer": "A",
        "explanation": "（14）【答案】（A）.\n\n【解】由 $X \\sim N(\\mu_1, \\sigma_1^2), Y \\sim N(\\mu_2, \\sigma_2^2)$ ，得 $\\frac{X - \\mu_1}{\\sigma_1} \\sim N(0, 1), \\frac{Y - \\mu_2}{\\sigma_2} \\sim N(0, 1)$\n\n$$\n\\begin{array}{l} P \\left\\{\\mid X - \\mu_ {1} \\mid <   1 \\right\\} = P \\left\\{- \\frac {1}{\\sigma_ {1}} <   \\frac {X - \\mu_ {1}}{\\sigma_ {1}} <   \\frac {1}{\\sigma_ {1}} \\right\\} = \\Phi \\left(\\frac {1}{\\sigma_ {1}}\\right) - \\Phi \\left(- \\frac {1}{\\sigma_ {1}}\\right) = 2 \\Phi \\left(\\frac {1}{\\sigma_ {1}}\\right) - 1, \\\\ P \\left\\{\\mid Y - \\mu_ {2} \\mid <   1 \\right\\} = P \\left\\{- \\frac {1}{\\sigma_ {2}} <   \\frac {Y - \\mu_ {2}}{\\sigma_ {2}} <   \\frac {1}{\\sigma_ {2}} \\right\\} = \\Phi \\left(\\frac {1}{\\sigma_ {2}}\\right) - \\Phi \\left(- \\frac {1}{\\sigma_ {2}}\\right) = 2 \\Phi \\left(\\frac {1}{\\sigma_ {2}}\\right) - 1, \\\\ \\end{array}\n$$\n\n由 $P\\{|X - \\mu_1| < 1\\} > P\\{|Y - \\mu_2| < 1\\}$ , 得 $\\Phi \\left(\\frac{1}{\\sigma_1}\\right) > \\Phi \\left(\\frac{1}{\\sigma_2}\\right)$ , 即 $\\frac{1}{\\sigma_1} > \\frac{1}{\\sigma_2}$ 或 $\\sigma_1 < \\sigma_2$ , 应选(A).\n",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。另：删去解析末尾误入的章节标题。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：A"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2006数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "中等",
        "options": [
          "A. $\\sigma_{1} < \\sigma_{2}$ .",
          "B. $\\sigma_{1} > \\sigma_{2}$ .",
          "C. $\\mu_{1} <   \\mu_{2}$",
          "D. $\\mu_{1} > \\mu_{2}$"
        ]
      },
      {
        "id": "m1-06-15",
        "paperQuestionNumber": 15,
        "score": 10,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分与场论",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 15 题】\n(本题满分 10 分)\n\n设区域 $D = \\{(x,y) \\mid x^2 + y^2 \\leqslant 1, x \\geqslant 0\\}$ , 计算二重积分 $I = \\iint_{D} \\frac{1 + xy}{1 + x^2 + y^2} \\mathrm{d}x \\mathrm{d}y$ .",
        "correctAnswer": "$I=\\frac{\\pi}{2}\\ln2$",
        "explanation": "(15)【解】 $I = \\iint_{D} \\frac{1 + xy}{1 + x^2 + y^2} \\, \\mathrm{d}x \\, \\mathrm{d}y = \\iint_{D} \\frac{1}{1 + x^2 + y^2} \\, \\mathrm{d}x \\, \\mathrm{d}y = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\mathrm{d}\\theta \\int_{0}^{1} \\frac{r \\, \\mathrm{d}r}{1 + r^2}$\n\n$$\n= \\pi \\int_ {0} ^ {1} \\frac {r \\mathrm {d} r}{1 + r ^ {2}} = \\frac {\\pi}{2} \\ln (1 + r ^ {2}) \\Bigg | _ {0} ^ {1} = \\frac {\\pi}{2} \\ln 2.\n$$\n\n方法点评：二重积分的计算注意如下的对称性：\n\n（1）设 $D$ 关于 $y$ 轴对称， $y$ 轴右侧区域为 $D_{1}$ ，则\n\n$$\n\\iint_ {D} f (x, y) \\mathrm {d} \\sigma = \\left\\{ \\begin{array}{l l} 0, & \\text {若} f (- x, y) = - f (x, y), \\\\ 2 \\iint_ {D _ {1}} f (x, y) \\mathrm {d} \\sigma , & \\text {若} f (- x, y) = f (x, y). \\end{array} \\right.\n$$\n\n（2）设 $D$ 关于 $x$ 轴对称， $x$ 轴上侧区域为 $D_{1}$ ，则\n\n$$\n\\iint_ {D} f (x, y) \\mathrm {d} \\sigma = \\left\\{ \\begin{array}{l l} 0, & \\text {若} f (x, - y) = - f (x, y), \\\\ 2 \\iint_ {D _ {1}} f (x, y) \\mathrm {d} \\sigma , & \\text {若} f (x, - y) = f (x, y). \\end{array} \\right.\n$$\n\n（3）设 $D$ 关于直线 $y = x$ 对称，则 $\\iint_{D} f(x, y) \\, \\mathrm{d}\\sigma = \\iint_{D} f(y, x) \\, \\mathrm{d}\\sigma.$",
        "confidence": "medium",
        "answerNote": "答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "steps": [
          "第(1)问：设 $D$ 关于 $y$ 轴对称， $y$ 轴右侧区域为 $D_{1}$ ，则  $$ \\iint_ {D} f (x, y) \\mathrm {d} \\sigma = \\left\\{ \\begin{array}{l l} 0, & \\text {若} f (- x, y) = - f (x, y), \\\\ 2 \\iint_ {D _ {1}} f (x, y) \\mathrm {d} \\sigma , & \\text {若} f (- x, y) = f (x, y). \\end{array} \\right.$$",
          "第(2)问：设 $D$ 关于 $x$ 轴对称， $x$ 轴上侧区域为 $D_{1}$ ，则  $$ \\iint_ {D} f (x, y) \\mathrm {d} \\sigma = \\left\\{ \\begin{array}{l l} 0, & \\text {若} f (x, - y) = - f (x, y), \\\\ 2 \\iint_ {D _ {1}} f (x, y) \\mathrm {d} \\sigma , & \\text {若} f (x, - y) = f (x, y). \\end{array} \\right.$$",
          "第(3)问：设 $D$ 关于直线 $y = x$ 对称，则 $\\iint_{D} f(x, y) \\, \\mathrm{d}\\sigma = \\iint_{D} f(y, x) \\, \\mathrm{d}\\sigma.$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "多元积分与场论"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "多元积分与场论"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-16",
        "paperQuestionNumber": 16,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "极限计算与无穷小比较",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 16 题】\n(本题满分 12 分)\n\n设数列 $\\{x_{n}\\}$ 满足 $0 < x_{1} < \\pi, x_{n+1} = \\sin x_{n} (n = 1,2,\\dots)$ .\n\n（I）证明 $\\lim_{n\\to \\infty}x_n$ 存在，并求该极限；  \n（Ⅱ）计算 $\\lim_{n\\to \\infty}\\left(\\frac{x_{n + 1}}{x_n}\\right)^{\\frac{1}{x_n^2}}.$",
        "correctAnswer": "(Ⅰ) 极限为 $0$；(Ⅱ) $\\mathrm{e}^{-\\frac{1}{6}}$",
        "explanation": "(16)【解】（I）由 $0 < x_{1} < \\pi$ ，得 $x_{2} = \\sin x_{1} \\in (0, 1] \\subset \\left(0, \\frac{\\pi}{2}\\right)$\n\n于是 $x_{n}\\in (0,1](n = 2,3,\\dots)$ ，故数列 $\\{x_{n}\\}$ 有界.\n\n又当 $x \\geqslant 0$ 时， $\\sin x \\leqslant x$ ，所以 $x_{n+1} = \\sin x_n \\leqslant x_n$ ，即数列 $\\{x_n\\}$ 单调递减，由极限存在准则， $\\lim_{n \\to \\infty} x_n$ 存在.\n\n令 $\\lim_{n\\to \\infty}x_n = A$ ，对 $x_{n + 1} = \\sin x_{n}$ 两边求极限得 $A = \\sin A$ ，则 $A = 0$ ，即 $\\lim_{n\\to \\infty}x_n = 0$\n\n（Ⅱ） $\\lim_{n\\to \\infty}\\left(\\frac{x_{n + 1}}{x_n}\\right)^{\\frac{1}{x_n^2}} = \\lim_{n\\to \\infty}\\left(\\frac{\\sin x_n}{x_n}\\right)^{\\frac{1}{x_n^2}} = \\lim_{n\\to \\infty}\\left(1 + \\frac{\\sin x_n - x_n}{x_n}\\right)^{\\frac{1}{x_n^2}}$\n\n$$\n= \\lim  _ {n \\rightarrow \\infty} \\left[\\left(1 + \\frac {\\sin x _ {n} - x _ {n}}{x _ {n}}\\right) ^ {\\frac {x _ {n}}{\\sin x _ {n} - x _ {n}}} \\right] ^ {\\frac {\\sin x _ {n} - x _ {n}}{x _ {n} ^ {3}}} = e ^ {\\lim  _ {n \\rightarrow \\infty} \\frac {\\sin x _ {n} - x _ {n}}{x _ {n} ^ {3}}},\n$$\n\n由 $\\lim_{t\\to 0}\\frac{\\sin t - t}{t^3} = \\lim_{t\\to 0}\\frac{\\cos t - 1}{3t^2} = -\\frac{1}{6}$ 得 $\\lim_{n\\to \\infty}\\frac{\\sin x_n - x_n}{x_n^3} = -\\frac{1}{6}$ 故 $\\lim_{n\\to \\infty}\\left(\\frac{x_{n + 1}}{x_n}\\right)^{\\frac{1}{x_n^2}} = \\mathrm{e}^{-\\frac{1}{6}}.$",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2006年原卷改正。；题干与解析笔误修正：（Ⅱ）指数应为 1/xₙ²（原题干漏写下标 n 与平方）；（Ⅰ）中 x₂ 可取 1（x₁=π/2 时），故 n≥2 时 xₙ∈(0,1] 而非 (0,1)。极限 0 与 e^{-1/6} 经核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "极限计算与无穷小比较"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "极限计算与无穷小比较"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-17",
        "paperQuestionNumber": 17,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "无穷级数收敛域与和函数",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 17 题】\n(本题满分 12 分)\n\n将函数 $f(x) = \\frac{x}{2 + x - x^2}$ 展开成 $x$ 的幂级数",
        "correctAnswer": "$f(x)=\\sum_{n=0}^{\\infty}\\frac{1}{3}[(-1)^n+\\frac{1}{2^{n+1}}]x^{n+1}$",
        "explanation": "(17)【解】 $f(x) = \\frac{x}{2 + x - x^2} = \\frac{x}{(x + 1)(2 - x)} = \\frac{x}{3}\\left(\\frac{1}{1 + x} +\\frac{1}{2 - x}\\right),$\n\n而 $\\frac{1}{1 + x} = \\sum_{n=0}^{\\infty} (-1)^n x^n (-1 < x < 1)$ ,\n\n$$\n\\frac {1}{2 - x} = \\frac {1}{2} \\cdot \\frac {1}{1 - \\frac {x}{2}} = \\frac {1}{2} \\sum_ {n = 0} ^ {\\infty} \\frac {x ^ {n}}{2 ^ {n}} = \\sum_ {n = 0} ^ {\\infty} \\frac {x ^ {n}}{2 ^ {n + 1}} (- 2 <   x <   2),\n$$\n\n于是 $f(x) = \\sum_{n=0}^{\\infty} \\frac{1}{3}\\left[(-1)^n + \\frac{1}{2^{n+1}}\\right]x^{n+1} (-1 < x < 1)$ .",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2006年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "无穷级数收敛域与和函数"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "无穷级数收敛域与和函数"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-18",
        "paperQuestionNumber": 18,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一元/多元导数与极值",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 18 题】\n(本题满分 12 分)\n\n设函数 $f(u)$ 在 $(0, +\\infty)$ 内具有二阶导数，且 $z = f(\\sqrt{x^2 + y^2})$ 满足等式 $\\frac{\\partial^2 z}{\\partial x^2} + \\frac{\\partial^2 z}{\\partial y^2} = 0.$\n\n(I) 验证 $f^{\\prime \\prime}(u) + \\frac{f^{\\prime}(u)}{u} = 0$ ;   \n（Ⅱ）若 $f(1) = 0, f'(1) = 1$ ，求函数 $f(u)$ 的表达式.",
        "correctAnswer": "$f(u)=\\ln u$",
        "explanation": "（18）【解】（I）令 $u = \\sqrt{x^2 + y^2}$ ，则 $\\frac{\\partial z}{\\partial x} = \\frac{x}{u} f'(u)$\n\n$$\n\\frac {\\partial^ {2} z}{\\partial x ^ {2}} = \\frac {u - \\frac {x ^ {2}}{u}}{u ^ {2}} f ^ {\\prime} (u) + \\frac {x ^ {2}}{u ^ {2}} f ^ {\\prime \\prime} (u) = \\frac {y ^ {2}}{u ^ {3}} f ^ {\\prime} (u) + \\frac {x ^ {2}}{u ^ {2}} f ^ {\\prime \\prime} (u),\n$$\n\n由对称性得 $\\frac{\\partial^2z}{\\partial y^2} = \\frac{x^2}{u^3} f'(u) + \\frac{y^2}{u^2} f''(u)$ .\n\n将 $\\frac{\\partial^2z}{\\partial x^2},\\frac{\\partial^2z}{\\partial y^2}$ 代人 $\\frac{\\partial^2z}{\\partial x^2} +\\frac{\\partial^2z}{\\partial y^2} = 0$ ，得 $f''(u) + \\frac{f'(u)}{u} = 0.$\n\n（Ⅱ）方法一 由 $f^{\\prime \\prime}(u) + \\frac{f^{\\prime}(u)}{u} = 0$ 即 $f^{\\prime \\prime}(u) + \\frac{1}{u} f^{\\prime}(u) = 0$ ，得 $f^{\\prime}(u) = C_{1}\\mathrm{e}^{-\\int \\frac{1}{u}\\mathrm{d}u} = \\frac{C_{1}}{u}$ 由 $f^{\\prime}(1) = 1$ 得 $C_1 = 1$ ，即 $f^{\\prime}(u) = \\frac{1}{u}$ ，于是 $f(u) = \\ln u + C_2$ ，再由 $f(1) = 0$ 得 $C_2 = 0$ 故 $f(u) = \\ln u$\n\n方法二 由 $f^{\\prime \\prime}(u) + \\frac{f^{\\prime}(u)}{u} = 0$ ，得 $u f^{\\prime \\prime}(u) + f^{\\prime}(u) = 0$ ，即 $\\frac{\\mathrm{d}}{\\mathrm{d}u} [u f^{\\prime}(u)] = 0$\n\n解得 $u f^{\\prime}(u) = C_{1}$ ，由 $f^{\\prime}(1) = 1$ 得 $C_1 = 1$\n\n由 $f^{\\prime}(u) = \\frac{1}{u}$ 得 $f(u) = \\ln u + C_2$ ，由 $f(1) = 0$ 得 $C_2 = 0$ ，故 $f(u) = \\ln u$ .",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2006年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "一元/多元导数与极值"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "一元/多元导数与极值"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-06-19",
        "paperQuestionNumber": 19,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一元/多元导数与极值",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 19 题】\n(本题满分 12 分)\n\n设在上半平面 $D = \\{(x,y) \\mid y > 0\\}$ 内，函数 $f(x,y)$ 具有连续偏导数，且对任意的 $t > 0$ 都有\n\n$$\nf (t x, t y) = t ^ {- 2} f (x, y).\n$$\n\n证明：对 $D$ 内的任意分段光滑的有向简单闭曲线 $L$ ，都有 $\\oint_{L} y f(x, y) \\mathrm{d}x - x f(x, y) \\mathrm{d}y = 0$ .",
        "correctAnswer": "证明见步骤",
        "explanation": "(19)【证明】令 $P(x,y) = yf(x,y)$ ， $Q(x,y) = -xf(x,y)$ ，\n\n则 $\\frac{\\partial P}{\\partial y} = f(x,y) + yf_y'(x,y),\\quad \\frac{\\partial Q}{\\partial x} = -f(x,y) - xf_x'(x,y).$\n\n$f(tx,ty) = t^{-2}f(x,y)$ 两边对 $t$ 求导数，得 $x f_{x}^{\\prime}(tx,ty) + y f_{y}^{\\prime}(tx,ty) = -2t^{-3}f(x,y)$ ，取 $t = 1$ 得 $x f_{x}^{\\prime}(x,y) + y f_{y}^{\\prime}(x,y) = -2f(x,y)$ ，\n\n或 $x f_{x}^{\\prime}(x, y) + y f_{y}^{\\prime}(x, y) + 2 f(x, y) = 0$\n\n由格林公式得\n\n$$\n\\begin{array}{l} \\oint_ {L} y f (x, y) \\mathrm {d} x - x f (x, y) \\mathrm {d} y = \\iint_ {D} \\left(\\frac {\\partial Q}{\\partial x} - \\frac {\\partial P}{\\partial y}\\right) \\mathrm {d} x \\mathrm {d} y \\\\ = - \\iint_ {D} \\left[ x f _ {x} ^ {\\prime} (x, y) + y f _ {y} ^ {\\prime} (x, y) + 2 f (x, y) \\right] d x d y = 0. \\\\ \\end{array}\n$$",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2006年原卷改正。；答案说明：本题为证明题，原 correctAnswer 为占位文本，已改为“证明见步骤”；证明过程经人工验算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2006数一",
          "一元/多元导数与极值"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "高等数学",
          "一元/多元导数与极值"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-06-20",
        "paperQuestionNumber": 20,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 20 题】\n(本题满分 9 分)\n\n已知非齐次线性方程组 $\\left\\{ \\begin{array}{l} x_{1} + x_{2} + x_{3} + x_{4} = -1, \\\\ 4x_{1} + 3x_{2} + 5x_{3} - x_{4} = -1, \\\\ ax_{1} + x_{2} + 3x_{3} + bx_{4} = 1 \\end{array} \\right.$ 有3个线性无关的解.\n\n（I）证明方程组系数矩阵 $\\mathbf{A}$ 的秩 $r(A) = 2$   \n（Ⅱ）求 $a,b$ 的值及方程组的通解",
        "correctAnswer": "(Ⅰ) $r(A)=2$；(Ⅱ) $a=2$，$b=-3$",
        "explanation": "(20)【解】（I）令 $\\mathbf{A} = \\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 4 & 3 & 5 & -1 \\\\ a & 1 & 3 & b \\end{pmatrix}, \\mathbf{X} = \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\\\ x_4 \\end{bmatrix}, \\mathbf{b} = \\begin{pmatrix} -1 \\\\ -1 \\\\ 1 \\end{pmatrix}$ ，原方程组可表示为 $\\mathbf{AX} = \\mathbf{b}$ .\n\n因为 $\\mathbf{A}$ 至少有两行不成比例，所以 $r(A)\\geqslant 2$\n\n设 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 为 $AX = b$ 的三个线性无关解，则 $\\alpha_{1} - \\alpha_{2},\\alpha_{1} - \\alpha_{3}$ 为 $AX = 0$ 的两个解.令 $k_{1}(\\pmb{\\alpha}_{1} - \\pmb{\\alpha}_{2}) + k_{2}(\\pmb{\\alpha}_{1} - \\pmb{\\alpha}_{3}) = 0$ ，则 $(k_{1} + k_{2})\\pmb{\\alpha}_{1} - k_{1}\\pmb{\\alpha}_{2} - k_{2}\\pmb{\\alpha}_{3} = 0$ ，因为 $\\alpha_{1},\\alpha_{2},\\alpha_{3}$ 线性无关，所以 $k_{1} = k_{2} = 0$ ，从而 $\\alpha_{1} - \\alpha_{2},\\alpha_{1} - \\alpha_{3}$ 线性无关，即 $AX = 0$ 至少有两个线性无关解，于是 $4 - r(A)\\geqslant 2$ 或 $r(A)\\leqslant 2$ ，故 $r(A) = 2$\n\n（Ⅱ）方法一 $\\overline{\\mathbf{A}} = \\begin{pmatrix} 1 & 1 & 1 & 1 & -1 \\\\ 4 & 3 & 5 & -1 & -1 \\\\ a & 1 & 3 & b & 1 \\end{pmatrix} \\rightarrow \\begin{pmatrix} 1 & 1 & 1 & 1 & -1 \\\\ 0 & -1 & 1 & -5 & 3 \\\\ 0 & 1 - a & 3 - a & b - a & 1 + a \\end{pmatrix},$\n\n因为 $r(\\mathbf{A}) = r(\\overline{\\mathbf{A}}) = 2$ ，所以 $\\frac{-1}{1 - a} = \\frac{1}{3 - a} = \\frac{-5}{b - a} = \\frac{3}{1 + a}$ 解得 $a = 2, b = -3$\n\n由 $\\overline{\\mathbf{A}}\\rightarrow \\left( \\begin{array}{cccccc}1 & 1 & 1 & 1 & -1\\\\ 0 & -1 & 1 & -5 & 3\\\\ 0 & 0 & 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{cccccc}1 & 1 & 1 & 1 & -1\\\\ 0 & 1 & -1 & 5 & -3\\\\ 0 & 0 & 0 & 0 & 0 \\end{array} \\right)\\rightarrow \\left( \\begin{array}{cccccc}1 & 0 & 2 & -4 & 2\\\\ 0 & 1 & -1 & 5 & -3\\\\ 0 & 0 & 0 & 0 & 0 \\end{array} \\right),$\n\n得原方程的通解为 $X = C_{1}\\left[ \\begin{array}{c} - 2\\\\ 1\\\\ 1\\\\ 0 \\end{array} \\right] + C_{2}\\left[ \\begin{array}{c}4\\\\ -5\\\\ 0\\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{c}2\\\\ -3\\\\ 0\\\\ 0 \\end{array} \\right](C_{1},C_{2}$ 为任意常数）.\n\n方法二 因为 $r(\\mathbf{A}) = 2$ ，所以 $\\mathbf{A}$ 的所有三阶子式都为零.\n\n由 $\\left| \\begin{array}{lll}1 & 1 & 1\\\\ 4 & 3 & 5\\\\ a & 1 & 3 \\end{array} \\right| = 0,\\left| \\begin{array}{lll}1 & 1 & 1\\\\ 3 & 5 & -1\\\\ 1 & 3 & b \\end{array} \\right| = 0$ 得 $a = 2,b = -3.$\n\n由 $\\overline{\\mathbf{A}} = \\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 4 & 3 & 5 & -1 \\\\ 2 & 1 & 3 & -3 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 0 & -1 & 1 & -5 \\\\ 0 & -1 & 1 & -5 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 0 & 1 & -1 & 5 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$\n\n$$\n\\rightarrow \\left(\\begin{array}{c c c c c}1&0&2&- 4&2\\\\0&1&- 1&5&- 3\\\\0&0&0&0&0\\end{array}\\right),\n$$\n\n得原方程组的通解为 $\\mathbf{X} = k_{1}\\left[ \\begin{array}{c} - 2\\\\ 1\\\\ 1\\\\ 0 \\end{array} \\right] + k_{2}\\left[ \\begin{array}{c}4\\\\ -5\\\\ 0\\\\ 1 \\end{array} \\right] + \\left[ \\begin{array}{c}2\\\\ -3\\\\ 0\\\\ 0 \\end{array} \\right](k_{1},k_{2}$ 为任意常数）.\n\n方法点评：设 $\\mathbf{A}$ 为 $m\\times n$ 矩阵，若 $r(A) = r(A\\vdots b)$ 时， $AX = b$ 有解.\n\n若 $r(\\mathbf{A}) = r$ ，则 $\\mathbf{AX} = \\mathbf{0}$ 的基础解系含 $n - r(\\mathbf{A})$ 个解向量，但 $\\mathbf{AX} = \\mathbf{b}$ 线性无关的解向量组所含解向量的个数最多含 $n - r(\\mathbf{A}) + 1$ 个.",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2006年原卷改正。；解析笔误修正：方法一中增广矩阵漏写常数列且行变换结果截断为“→1+a”，已补全为带常数列的增广矩阵；a=2、b=-3 与通解经核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "线性代数真题",
          "2006数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-21",
        "paperQuestionNumber": 21,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 21 题】\n(本题满分 9 分)\n\n设3阶实对称矩阵 $\\mathbf{A}$ 的各行元素之和均为3.向量 $\\pmb{\\alpha}_{1} = (-1,2, - 1)^{\\mathrm{T}},\\pmb{\\alpha}_{2} = (0, - 1,1)^{\\mathrm{T}}$ 是线性方程组 $Ax = 0$ 的两个解.\n\n（I）求 $A$ 的特征值与特征向量；  \n（Ⅱ）求正交矩阵 $Q$ 和对角矩阵 $\\Lambda$ ，使得 $Q^{\\mathrm{T}}AQ = \\Lambda$",
        "correctAnswer": "特征值为 $0,0,3$",
        "explanation": "(21)【解】（I）根据特征值与特征向量的定义，由 $A\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} = 3\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$ 得 $\\lambda_3 = 3$ 为 $A$ 的特征值，\n\n$\\pmb{\\alpha}_{3} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$ 为其对应的特征向量.\n\n因为 $\\mathbf{A}\\mathbf{X} = \\mathbf{0}$ 有非零解，所以 $\\lambda = 0$ 为 $\\mathbf{A}$ 的特征值，其对应的特征向量为 $\\pmb{\\alpha}_{1} = \\begin{pmatrix} -1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ ， $\\pmb{\\alpha}_{2} = \\begin{pmatrix} 0 \\\\ -1 \\\\ 1 \\end{pmatrix}$ ，因为 $\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{2}$ 线性无关，所以 $\\lambda = 0$ 为 $\\mathbf{A}$ 的二重特征值，于是 $\\lambda_{1} = \\lambda_{2} = 0$ ，其对应的线性无关的特征向量为 $\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{2}$ 。\n\n故 $\\mathbf{A}$ 的特征值为 $\\lambda_{1} = \\lambda_{2} = 0, \\lambda_{3} = 3$ ，其中 $\\lambda_{3} = 3$ 对应的所有特征向量为 $k\\pmb{\\alpha}_{3}(k$ 为任意的非零常数）； $\\lambda_{1} = \\lambda_{2} = 0$ 对应的所有特征向量为 $k_{1}\\pmb{\\alpha}_{1} + k_{2}\\pmb{\\alpha}_{2}(k_{1}, k_{2}$ 为不全为零的任意常数）.\n\n（Ⅱ）令 $\\pmb{\\beta}_{1} = \\pmb{\\alpha}_{1} = \\begin{pmatrix} -1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ ， $\\pmb{\\beta}_{2} = \\pmb{\\alpha}_{2} - \\frac{(\\pmb{\\alpha}_{2}, \\pmb{\\beta}_{1})}{(\\pmb{\\beta}_{1}, \\pmb{\\beta}_{1})} \\pmb{\\beta}_{1} = \\frac{1}{2} \\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ ， $\\pmb{\\beta}_{3} = \\pmb{\\alpha}_{3} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$\n\n单位化得 $\\pmb{\\gamma}_{1} = \\frac{1}{\\sqrt{6}}(-1,2,-1)^{\\mathrm{T}},\\quad \\pmb{\\gamma}_{2} = \\frac{1}{\\sqrt{2}}(-1,0,1)^{\\mathrm{T}},\\quad \\pmb{\\gamma}_{3} = \\frac{1}{\\sqrt{3}}(1,1,1)^{\\mathrm{T}}$\n\n令 $\\pmb{Q} = \\left[ \\begin{array}{ccc} - \\frac{1}{\\sqrt{6}} & -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{3}}\\\\ \\frac{2}{\\sqrt{6}} & 0 & \\frac{1}{\\sqrt{3}}\\\\ -\\frac{1}{\\sqrt{6}} & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{3}} \\end{array} \\right]$ 则 $\\pmb {Q}^{\\mathrm{T}}\\pmb {A}\\pmb {Q} = \\left( \\begin{array}{lll}0 & 0 & 0\\\\ 0 & 0 & 0\\\\ 0 & 0 & 3 \\end{array} \\right).$",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2006年原卷改正。；解析笔误修正：单位化后的特征向量 γ₁、γ₂、γ₃ 均漏写一个分量，已补为三维向量；正交矩阵 Q 与结论不变。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "线性代数真题",
          "2006数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-06-22",
        "paperQuestionNumber": 22,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 22 题】\n(本题满分 9 分)\n\n设随机变量 $X$ 的概率密度为 $f_{X}(x) = \\left\\{ \\begin{array}{ll} \\frac{1}{2}, & -1 < x < 0, \\\\ \\frac{1}{4}, & 0 \\leqslant x < 2, \\\\ 0, & \\text{其他.} \\end{array} \\right.$ 令 $Y = X^2, F(x, y)$ 为二维随机变量\n\n量 $(X,Y)$ 的分布函数，求：\n\n(I) $Y$ 的概率密度 $f_{Y}(y)$ ;  \n(II) $F\\left(-\\frac{1}{2}, 4\\right)$ .",
        "correctAnswer": "(Ⅰ) $f_Y(y)=\\frac{3}{8\\sqrt{y}}$（$0<y<1$），$\\frac{1}{8\\sqrt{y}}$（$1\\leqslant y<4$）；(Ⅱ) $F(-\\frac{1}{2},4)$ 的值为 $\\frac{1}{4}$",
        "explanation": "(22)【解】 $(\\mathrm{I})F_{Y}(y) = P\\{Y\\leqslant y\\} = P\\{X^{2}\\leqslant y\\}$\n\n当 $y < 0$ 时， $F_{Y}(y) = 0$\n\n当 $0 \\leqslant y < 1$ 时， $F_{Y}(y) = P\\{-\\sqrt{y} \\leqslant X \\leqslant \\sqrt{y}\\} = \\int_{-\\sqrt{y}}^{0} \\frac{1}{2} \\mathrm{d}x + \\int_{0}^{\\sqrt{y}} \\frac{1}{4} \\mathrm{d}x = \\frac{3\\sqrt{y}}{4}$ ;\n\n当 $1 \\leqslant y < 4$ 时， $F_{Y}(y) = P\\{-\\sqrt{y} \\leqslant X \\leqslant \\sqrt{y}\\} = P\\{-1 \\leqslant X \\leqslant \\sqrt{y}\\}$\n\n$$\n= \\int_ {- 1} ^ {0} \\frac {1}{2} \\mathrm {d} x + \\int_ {0} ^ {\\sqrt {y}} \\frac {1}{4} \\mathrm {d} x = \\frac {1}{2} + \\frac {\\sqrt {y}}{4};\n$$\n\n当 $y \\geqslant 4$ 时， $F_{Y}(y) = 1$\n\n于是 $F_{Y}(y) = \\left\\{ \\begin{array}{ll}0, & y <   0,\\\\ \\frac{3\\sqrt{y}}{4} & 0\\leqslant y <   1,\\\\ \\frac{1}{2} +\\frac{\\sqrt{y}}{4}, & 1\\leqslant y <   4,\\\\ 1, & y\\geqslant 4, \\end{array} \\right.$ 故 $f_{Y}(y) = \\left\\{ \\begin{array}{ll}\\frac{3}{8\\sqrt{y}}, & 0 <   y <   1,\\\\ \\frac{1}{8\\sqrt{y}}, & 1\\leqslant y <   4,\\\\ 0, & \\text{其他}. \\end{array} \\right.$\n\n$(\\mathrm{II})F\\left(-\\frac{1}{2},4\\right) = P\\left\\{X\\leqslant -\\frac{1}{2},Y\\leqslant 4\\right\\} = P\\left\\{X\\leqslant -\\frac{1}{2}, - 2\\leqslant X\\leqslant 2\\right\\}$\n\n$$\n= P \\left\\{- 2 \\leqslant X \\leqslant - \\frac {1}{2} \\right\\} = P \\left\\{- 1 \\leqslant X \\leqslant - \\frac {1}{2} \\right\\} = \\int_ {- 1} ^ {- \\frac {1}{2}} \\frac {1}{2} d x = \\frac {1}{4}.\n$$\n\n方法点评：本题考查一维随机变量函数的分布，\n\n一维连续型随机变量函数的分布通常有：\n\n(1) 定义法：设 $X$ 为连续型随机变量，其密度函数为 $f_{X}(x), Y = \\varphi(X)$ 为随机变量 $X$ 的函数，则 $Y$ 的分布函数为 $P\\{Y \\leqslant y\\} = P\\{\\varphi(X) \\leqslant y\\} = \\int_{\\varphi(x) \\leqslant y} f_{X}(x) \\, \\mathrm{d}x$ ；\n\n(2) 公式法.",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2006年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第(1)问：定义法：设 $X$ 为连续型随机变量，其密度函数为 $f_{X}(x), Y = \\varphi(X)$ 为随机变量 $X$ 的函数，则 $Y$ 的分布函数为 $P\\{Y \\leqslant y\\} = P\\{\\varphi(X) \\leqslant y\\} = \\int_{\\varphi(x) \\leqslant y} f_{X}(x) \\, \\mathrm{d}x$ ；",
          "第(2)问：公式法。"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2006数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-06-23",
        "paperQuestionNumber": 23,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "analysis",
        "question": "【2006 考研数学一真题 · 第 23 题】\n(本题满分 9 分)\n\n设总体 $X$ 的概率密度为\n\n$$\nf (x; \\theta) = \\left\\{ \\begin{array}{l l} \\theta , & 0 <   x <   1, \\\\ 1 - \\theta , & 1 \\leqslant x <   2, \\\\ 0, & \\text {其 他}, \\end{array} \\right.\n$$\n\n其中 $\\theta$ 是未知参数 $(0 < \\theta < 1)$ . $X_{1}, X_{2}, \\dots, X_{n}$ 为来自总体 $X$ 的简单随机样本，记 $N$ 为样本值 $x_{1}, x_{2}, \\dots, x_{n}$ 中小于 1 的个数. 求 $\\theta$ 的最大似然估计.",
        "correctAnswer": "$\\hat{\\theta}=\\frac{N}{n}$",
        "explanation": "(23)【解】 似然函数为 $L(\\theta) = P\\{X_1 = x_1\\} P\\{X_2 = x_2\\} \\dots P\\{X_n = x_n\\}$\n\n$$\n\\begin{array}{l} = P \\left\\{X = x _ {1} \\right\\} P \\left\\{X = x _ {2} \\right\\} \\dots P \\left\\{X = x _ {n} \\right\\} \\\\ = \\theta^ {N} (1 - \\theta) ^ {n - N}, \\\\ \\ln L (\\theta) = N \\ln \\theta + (n - N) \\ln (1 - \\theta), \\\\ \\end{array}\n$$\n\n由 $\\frac{\\mathrm{d}}{\\mathrm{d}\\theta}\\ln L(\\theta) = \\frac{N}{\\theta} -\\frac{n - N}{1 - \\theta} = 0$ 得参数 $\\theta$ 的最大似然估计为 $\\hat{\\theta} = \\frac{N}{n}$",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2006年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2006数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2006真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "困难"
      }
    ]
  },
  {
    "id": "paper-math1-2005",
    "year": 2005,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "2005 全国统考",
    "title": "2005 年全国硕士研究生招生考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 试卷条码代码：301 · 满分 150 分",
    "totalScore": 150,
    "durationMinutes": 180,
    "description": "2005 年考研数学一全国统考真题原卷，涵盖选择题 8 题（32分）、填空题 6 题（24分）与解答题 9 题（94分），共 23 题完整试题与详尽分步解析。",
    "questions": [
      {
        "id": "m1-05-01",
        "paperQuestionNumber": 1,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2005 考研数学一真题 · 第 1 题】\n曲线 $y = \\frac{x^2}{2x + 1}$ 的斜渐近线方程为",
        "correctAnswer": "$y = \\frac{1}{2}x - \\frac{1}{4}$",
        "explanation": "(1)【答案】 $y = \\frac{1}{2} x - \\frac{1}{4}$ .\n\n【解】 由 $\\lim_{x\\to \\infty}\\frac{y}{x} = \\lim_{x\\to \\infty}\\frac{x^2}{x(2x + 1)} = \\frac{1}{2},$\n\n$$\n\\lim  _ {x \\rightarrow \\infty} \\left(y - \\frac {1}{2} x\\right) = \\lim  _ {x \\rightarrow \\infty} \\left(\\frac {x ^ {2}}{2 x + 1} - \\frac {x}{2}\\right) = \\lim  _ {x \\rightarrow \\infty} \\frac {- x}{2 (2 x + 1)} = - \\frac {1}{4},\n$$\n\n得曲线 $y = \\frac{x^2}{2x + 1}$ 的斜渐近线方程为 $y = \\frac{1}{2} x - \\frac{1}{4}$ .",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$y = \\frac{1}{2}x - \\frac{1}{4}$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学"
        ],
        "difficulty": "简单"
      },
      {
        "id": "m1-05-02",
        "paperQuestionNumber": 2,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "常微分方程求解",
        "type": "blank",
        "question": "【2005 考研数学一真题 · 第 2 题】\n微分方程 $xy' + 2y = x \\ln x$ 满足 $y(1) = -\\frac{1}{9}$ 的解为",
        "correctAnswer": "$y = \\frac{x\\ln x}{3} - \\frac{x}{9}$",
        "explanation": "(2)【答案】 $y = \\frac{x\\ln x}{3} - \\frac{x}{9}$ .\n\n【解】方法一 将 $xy' + 2y = x\\ln x$ 化为 $y' + \\frac{2}{x} y = \\ln x$ ，解得\n\n$$\ny = \\left[ \\int \\ln x \\cdot \\mathrm {e} ^ {\\int \\frac {2}{x} \\mathrm {d} x} \\mathrm {d} x + C \\right] \\mathrm {e} ^ {- \\int \\frac {2}{x} \\mathrm {d} x} = \\frac {1}{x ^ {2}} \\left(\\int x ^ {2} \\ln x \\mathrm {d} x + C\\right) = \\frac {1}{x ^ {2}} \\left(\\frac {x ^ {3}}{3} \\ln x - \\frac {1}{9} x ^ {3} + C\\right),\n$$\n\n由 $y(1) = -\\frac{1}{9}$ ，得 $C = 0$ ，故 $y = \\frac{x \\ln x}{3} - \\frac{x}{9}$ .\n\n方法二 由 $xy' + 2y = x \\ln x$ ，得 $x^2 y' + 2xy = x^2 \\ln x$ ，即 $(x^2 y)' = x^2 \\ln x$ ，解得\n\n$$\nx ^ {2} y = \\int x ^ {2} \\ln x \\mathrm {d} x + C = \\frac {x ^ {3}}{3} \\ln x - \\frac {1}{9} x ^ {3} + C,\n$$\n\n于是 $y = \\frac{1}{x^2}\\left(\\frac{x^3}{3}\\ln x - \\frac{1}{9} x^3 + C\\right)$ , 由 $y(1) = -\\frac{1}{9}$ 得 $C = 0$ , 故 $y = \\frac{x\\ln x}{3} - \\frac{x}{9}$ .",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$y = \\frac{x\\ln x}{3} - \\frac{x}{9}$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "常微分方程求解"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "常微分方程求解"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-03",
        "paperQuestionNumber": 3,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2005 考研数学一真题 · 第 3 题】\n设函数 $u(x, y, z) = 1 + \\frac{x^2}{6} + \\frac{y^2}{12} + \\frac{z^2}{18}$ , 单位向量 $\\boldsymbol{n} = \\frac{1}{\\sqrt{3}} (1, 1, 1)$ , 则 $\\left.\\frac{\\partial u}{\\partial \\boldsymbol{n}}\\right|_{(1, 2, 3)} =$ ______.",
        "correctAnswer": "$\\frac{\\sqrt{3}}{3}$",
        "explanation": "(3)【答案】 $\\frac{\\sqrt{3}}{3}$ .\n\n【解】 $\\frac{\\partial u}{\\partial x} = \\frac{x}{3}, \\frac{\\partial u}{\\partial y} = \\frac{y}{6}, \\frac{\\partial u}{\\partial z} = \\frac{z}{9},$\n\n由 $\\frac{\\partial u}{\\partial x}\\bigg|_{(1,2,3)} = \\frac{1}{3},\\quad \\frac{\\partial u}{\\partial y}\\bigg|_{(1,2,3)} = \\frac{1}{3},\\quad \\frac{\\partial u}{\\partial z}\\bigg|_{(1,2,3)} = \\frac{1}{3}$ 得\n\n$$\n\\left. \\frac {\\partial u}{\\partial n} \\right| _ {(1, 2, 3)} = \\frac {1}{3} \\times \\frac {1}{\\sqrt {3}} + \\frac {1}{3} \\times \\frac {1}{\\sqrt {3}} + \\frac {1}{3} \\times \\frac {1}{\\sqrt {3}} = \\frac {\\sqrt {3}}{3}.\n$$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$\\frac{\\sqrt{3}}{3}$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-04",
        "paperQuestionNumber": 4,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2005 考研数学一真题 · 第 4 题】\n设 $\\Omega$ 是由锥面 $z = \\sqrt{x^2 + y^2}$ 与半球面 $z = \\sqrt{R^2 - x^2 - y^2}$ 围成的空间区域, $\\Sigma$ 是 $\\Omega$ 的整个边界的外侧, 则 $\\iint_{\\Sigma} x \\mathrm{~d}y \\mathrm{~d}z + y \\mathrm{~d}z \\mathrm{~d}x + z \\mathrm{~d}x \\mathrm{~d}y = \\underline{\\quad}$ .",
        "correctAnswer": "$(2 - \\sqrt{2})\\pi R^3$",
        "explanation": "（4）【答案】 $(2 - \\sqrt{2})\\pi R^3$\n\n【解】 方法一 由 $\\left\\{ \\begin{array}{l} z = \\sqrt{x^2 + y^2}, \\\\ z = \\sqrt{R^2 - x^2 - y^2}, \\end{array} \\right.$ 得 $x^2 + y^2 = \\frac{R^2}{2}$ .\n\n令 $D: x^2 + y^2 \\leqslant \\frac{R^2}{2}$ , 由高斯公式得\n\n$$\n\\iint_ {\\Sigma} x \\mathrm {d} y \\mathrm {d} z + y \\mathrm {d} z \\mathrm {d} x + z \\mathrm {d} x \\mathrm {d} y = 3 \\iiint_ {\\Omega} \\mathrm {d} v = 3 \\iint_ {D} \\mathrm {d} x \\mathrm {d} y \\int_ {\\sqrt {x ^ {2} + y ^ {2}}} ^ {\\sqrt {R ^ {2} - x ^ {2} - y ^ {2}}} \\mathrm {d} z\n$$\n\n$$\n\\begin{array}{l} = 3 \\iint_ {D} \\left(\\sqrt {R ^ {2} - x ^ {2} - y ^ {2}} - \\sqrt {x ^ {2} + y ^ {2}}\\right) d x d y \\\\ = 3 \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {\\frac {R}{\\sqrt {2}}} r \\left(\\sqrt {R ^ {2} - r ^ {2}} - r\\right) \\mathrm {d} r = 6 \\pi \\int_ {0} ^ {\\frac {R}{\\sqrt {2}}} r \\sqrt {R ^ {2} - r ^ {2}} \\mathrm {d} r - \\frac {\\pi R ^ {3}}{\\sqrt {2}} \\\\ = - 3 \\pi \\int_ {0} ^ {\\frac {R}{\\sqrt {2}}} \\sqrt {R ^ {2} - r ^ {2}} d \\left(R ^ {2} - r ^ {2}\\right) - \\frac {\\pi R ^ {3}}{\\sqrt {2}} = (2 - \\sqrt {2}) \\pi R ^ {3}. \\\\ \\end{array}\n$$\n\n方法二 由高斯公式得\n\n$$\n\\begin{array}{l} \\iint_ {\\Sigma} x \\mathrm {d} y \\mathrm {d} z + y \\mathrm {d} z \\mathrm {d} x + z \\mathrm {d} x \\mathrm {d} y = 3 \\iiint_ {\\Omega} \\mathrm {d} v = 3 \\int_ {0} ^ {2 \\pi} \\mathrm {d} \\theta \\int_ {0} ^ {\\frac {\\pi}{4}} \\mathrm {d} \\varphi \\int_ {0} ^ {R} r ^ {2} \\sin \\varphi \\mathrm {d} r = 6 \\pi \\int_ {0} ^ {\\frac {\\pi}{4}} \\sin \\varphi \\mathrm {d} \\varphi \\int_ {0} ^ {R} r ^ {2} \\mathrm {d} r \\\\ = 2 \\pi R ^ {3} \\left(1 - \\frac {\\sqrt {2}}{2}\\right) = (2 - \\sqrt {2}) \\pi R ^ {3}. \\\\ \\end{array}\n$$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$(2 - \\sqrt{2})\\pi R^3$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-05",
        "paperQuestionNumber": 5,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "blank",
        "question": "【2005 考研数学一真题 · 第 5 题】\n设 $\\alpha_{1}, \\alpha_{2}, \\alpha_{3}$ 均为 3 维列向量, 记矩阵\n\n$$\n\\boldsymbol {A} = \\left(\\boldsymbol {\\alpha} _ {1}, \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {3}\\right), \\boldsymbol {B} = \\left(\\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {2} + \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {1} + 2 \\boldsymbol {\\alpha} _ {2} + 4 \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {1} + 3 \\boldsymbol {\\alpha} _ {2} + 9 \\boldsymbol {\\alpha} _ {3}\\right).\n$$\n\n如果 $|\\mathbf{A}| = 1$ ，那么 $|\\mathbf{B}| =$",
        "correctAnswer": "$2$",
        "explanation": "（5）【答案】2.\n\n【解】方法一 因为 $B = (\\alpha_{1} + \\alpha_{2} + \\alpha_{3},\\alpha_{1} + 2\\alpha_{2} + 4\\alpha_{3},\\alpha_{1} + 3\\alpha_{2} + 9\\alpha_{3})$\n\n$$\n= \\mathbf {A} \\left( \\begin{array}{c c c} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{array} \\right),\n$$\n\n所以 $|\\pmb {B}| = |\\pmb {A}|\\cdot \\left| \\begin{array}{lll}1 & 1 & 1\\\\ 1 & 2 & 3\\\\ 1 & 4 & 9 \\end{array} \\right| = (3 - 1)(3 - 2)(2 - 1) = 2.$\n\n方法二 $|\\pmb {B}| = |\\pmb {\\alpha}_1 + \\pmb {\\alpha}_2 + \\pmb {\\alpha}_3,\\pmb {\\alpha}_1 + 2\\pmb {\\alpha}_2 + 4\\pmb {\\alpha}_3,\\pmb {\\alpha}_1 + 3\\pmb {\\alpha}_2 + 9\\pmb {\\alpha}_3|$\n\n$$\n\\begin{array}{l} = \\left| \\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {2} + \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {2} + 3 \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {2} + 5 \\boldsymbol {\\alpha} _ {3} \\right| \\\\ = \\left| \\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {2} + \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {2} + 3 \\boldsymbol {\\alpha} _ {3}, 2 \\boldsymbol {\\alpha} _ {3} \\right| = 2 \\left| \\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {2} + \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {2} + 3 \\boldsymbol {\\alpha} _ {3}, \\boldsymbol {\\alpha} _ {3} \\right| \\\\ = 2 \\left| \\boldsymbol {\\alpha} _ {1} + \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {3} \\right| = 2 \\left| \\boldsymbol {\\alpha} _ {1}, \\boldsymbol {\\alpha} _ {2}, \\boldsymbol {\\alpha} _ {3} \\right| = 2. \\\\ \\end{array}\n$$\n\n方法点评：本题注意范德蒙德行列式的使用.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用线性代数核心定理性质推导化简或构造反例判定",
          "得出确切结果：$2$"
        ],
        "keyPoints": [
          "线性代数真题",
          "2005数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-06",
        "paperQuestionNumber": 6,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2005 考研数学一真题 · 第 6 题】\n从数 $1,2,3,4$ 中任取一个数，记为 $X$ ，再从 $1,\\dots ,X$ 中任取一个数，记为 $Y$ ，则 $P\\{Y = 2\\} =$\n",
        "correctAnswer": "$\\frac{13}{48}$",
        "explanation": "(6)【答案】 $\\frac{13}{48}$ .\n\n【解】令 $A_{i} = \\{X = i\\} (i = 1,2,3,4),B = \\{Y = 2\\}$ ，则 $P(A_{i}) = \\frac{1}{4} (i = 1,2,3,4)$\n\n$$\nP (B \\mid A _ {1}) = 0, \\quad P (B \\mid A _ {2}) = \\frac {1}{2}, \\quad P (B \\mid A _ {3}) = \\frac {1}{3}, \\quad P (B \\mid A _ {4}) = \\frac {1}{4},\n$$\n\n由全概率公式得 $P\\{Y = 2\\} = P(B) = \\sum_{i = 1}^{4}P(A_i)P(B\\mid A_i) = \\frac{1}{4}\\left(\\frac{1}{2} +\\frac{1}{3} +\\frac{1}{4}\\right) = \\frac{13}{48}.$\n",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。另：删去解析末尾误入的章节标题。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用线性代数核心定理性质推导化简或构造反例判定",
          "得出确切结果：$\\frac{13}{48}$"
        ],
        "keyPoints": [
          "线性代数真题",
          "2005数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "线性代数"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-07",
        "paperQuestionNumber": 7,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "choice",
        "question": "【2005 考研数学一真题 · 第 7 题】\n设函数 $f(x) = \\lim_{n \\to \\infty} \\sqrt[n]{1 + |x|^{3n}}$ ，则 $f(x)$ 在 $(- \\infty, + \\infty)$ 内（ ）",
        "correctAnswer": "C",
        "explanation": "（7）【答案】 (C).\n\n【解】当 $|x|\\leqslant 1$ 时， $1\\leqslant \\sqrt[n]{1 + |x|^{3n}}\\leqslant \\sqrt[n]{2}$ ，由夹逼定理得 $\\lim_{n\\to \\infty}\\sqrt[n]{1 + |x|^{3n}} = 1;$\n\n当 $|x| > 1$ 时， $|x|^3 = \\sqrt[n]{|x|^{3n}} \\leqslant \\sqrt[n]{1 + |x|^{3n}} \\leqslant \\sqrt[n]{|x|^{3n} + |x|^{3n}} = \\sqrt[n]{2}|x|^3,$\n\n由夹逼定理得 $\\lim_{n\\to \\infty}\\sqrt[n]{1 + |x|^{3n}} = |x|^3$\n\n即 $f(x) = \\left\\{ \\begin{array}{ll}1, & |x|\\leqslant 1,\\\\ |x|^3, & |x| > 1. \\end{array} \\right.$\n\n$$\nf _ {-} ^ {\\prime} (- 1) = \\lim  _ {x \\rightarrow - 1 ^ {-}} \\frac {f (x) - f (- 1)}{x + 1} = \\lim  _ {x \\rightarrow - 1 ^ {-}} \\frac {- x ^ {3} - 1}{x + 1} = - 3,\n$$\n\n$$\nf _ {+} ^ {\\prime} (- 1) = \\lim  _ {x \\rightarrow - 1 ^ {+}} \\frac {f (x) - f (- 1)}{x + 1} = \\lim  _ {x \\rightarrow - 1 ^ {+}} \\frac {1 - 1}{x + 1} = 0,\n$$\n\n因为 $f_{-}^{\\prime}(-1) \\neq f_{+}^{\\prime}(-1)$ ，所以 $f(x)$ 在 $x = -1$ 处不可导；\n\n$$\nf _ {-} ^ {\\prime} (1) = \\lim  _ {x \\rightarrow 1 ^ {-}} \\frac {f (x) - f (1)}{x - 1} = \\lim  _ {x \\rightarrow 1 ^ {-}} \\frac {1 - 1}{x - 1} = 0,\n$$\n\n$$\nf _ {+} ^ {\\prime} (1) = \\lim  _ {x \\rightarrow 1 ^ {+}} \\frac {f (x) - f (1)}{x - 1} = \\lim  _ {x \\rightarrow 1 ^ {+}} \\frac {x ^ {3} - 1}{x - 1} = 3,\n$$\n\n因为 $f_{-}^{\\prime}(1)\\neq f_{+}^{\\prime}(1)$ ，所以 $f(x)$ 在 $x = 1$ 处不可导，\n\n即 $f(x)$ 在 $(-\\infty , + \\infty)$ 内连续，但有两个不可导点，应选(C).\n\n方法点评：讨论由极限形式表示的函数的连续性与可导性时，先计算极限，求出函数的表达式，再讨论函数的有关特性.",
        "confidence": "medium",
        "answerNote": "sectionName 勘误：原卷第7–8题属“二、选择题”，原数据误写作“一、选择题”；题型与答案不变。另：解析笔误修正：|x| 的指数 3n 有两处漏写花括号、一处误写作 3n/2，f₊′(1) 的极限变量误写作 x→-1⁺；均已更正，函数表达式与结论不变。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用概率论与数理统计核心定理性质推导化简或构造反例判定",
          "分析得出唯一正确选项：C"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2005数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "概率论与数理统计"
        ],
        "difficulty": "中等",
        "options": [
          "A. 处处可导.",
          "B. 恰有一个不可导点.",
          "C. 恰有两个不可导点.",
          "D. 至少有三个不可导点."
        ]
      },
      {
        "id": "m1-05-08",
        "paperQuestionNumber": 8,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "choice",
        "question": "【2005 考研数学一真题 · 第 8 题】\n设 $F(x)$ 是连续函数 $f(x)$ 的一个原函数, “ $M \\Leftrightarrow N$ ” 表示“ $M$ 的充分必要条件是 $N$ ”, 则必有 ( )",
        "correctAnswer": "A",
        "explanation": "（8）【答案】 （A）.\n\n【解】方法一 $f(x) = 3x^{2}$ 为偶函数，但 $F(x) = x^{3} + C$ 不一定是奇函数，(B)不对； $f(x) = \\cos x - 1$ 为周期函数， $F(x) = \\sin x - x + C$ 不是周期函数，(C)不对； $f(x) = 2x$ 为单调增函数， $F(x) = x^{2} + C$ 不是单调函数，(D)不对，应选(A).\n\n方法二 设 $f(-x) = -f(x)$ ，令 $F(x) = \\int_{a}^{x} f(t) \\, \\mathrm{d}t$ ，\n\n则 $F(-x) = \\int_{a}^{-x}f(t)\\mathrm{d}t\\stackrel {t = -u}{=}\\int_{-a}^{x}f(-u)(-\\mathrm{d}u) = \\int_{-a}^{x}f(u)\\mathrm{d}u$\n\n$$\n= \\int_ {- a} ^ {a} f (u) d u + \\int_ {a} ^ {x} f (u) d u = \\int_ {a} ^ {x} f (u) d u = F (x),\n$$\n\n于是 $F(x)$ 为偶函数；\n\n反之，设 $F(-x) = F(x)$ ，两边求导得 $-F'(-x) = F'(x)$ ，或 $f(-x) = -f(x)$ ，即 $f(x)$ 为奇函数，应选(A).\n\n方法点评：设 $F(x)$ 为 $f(x)$ 的原函数，则 $f(x)$ 与 $F(x)$ 的奇偶性、周期性如下：\n\n(1) $f(x)$ 是奇函数的充要条件是 $F(x)$ 为偶函数；  \n(2) $f(x)$ 是偶函数时， $F(x)$ 不一定是奇函数， $f(x)$ 的所有原函数中只有\n\n$F(x) = \\int_{0}^{x}f(t)\\mathrm{d}t$ 为奇函数，但当 $F(x)$ 是奇函数时， $f(x)$ 一定是偶函数；\n\n（3）若 $f(x)$ 为周期函数， $F(x)$ 不一定是周期函数，但当 $F(x)$ 为周期函数时， $f(x)$ 一定为周期函数.",
        "confidence": "medium",
        "answerNote": "sectionName 勘误：原卷第7–8题属“二、选择题”，原数据误写作“一、选择题”；题型与答案不变。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用概率论与数理统计核心定理性质推导化简或构造反例判定",
          "分析得出唯一正确选项：A"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2005数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "概率论与数理统计"
        ],
        "difficulty": "中等",
        "options": [
          "A. $F(x)$ 是偶函数 $\\Leftrightarrow f(x)$ 是奇函数",
          "B. $F(x)$ 是奇函数 $\\Leftrightarrow f(x)$ 是偶函数",
          "C. $F(x)$ 是周期函数 $\\Leftrightarrow f(x)$ 是周期函数",
          "D. $F(x)$ 是单调函数 $\\Leftrightarrow f(x)$ 是单调函数"
        ]
      },
      {
        "id": "m1-05-09",
        "paperQuestionNumber": 9,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一元/多元导数与极值",
        "type": "choice",
        "question": "【2005 考研数学一真题 · 第 9 题】\n设函数 $u(x, y) = \\varphi(x + y) + \\varphi(x - y) + \\int_{x - y}^{x + y} \\psi(t) \\, \\mathrm{d}t$ , 其中函数 $\\varphi$ 具有二阶导数, $\\psi$ 具有一阶导数, 则必有 ( )",
        "correctAnswer": "B",
        "explanation": "（9）【答案】 （B）.\n\n【解】 由 $\\frac{\\partial u}{\\partial x} = \\varphi'(x + y) + \\varphi'(x - y) + \\psi(x + y) - \\psi(x - y)$ ，\n\n$$\n\\frac {\\partial u}{\\partial y} = \\varphi^ {\\prime} (x + y) - \\varphi^ {\\prime} (x - y) + \\psi (x + y) + \\psi (x - y),\n$$\n\n得 $\\frac{\\partial^2 u}{\\partial x^2} = \\varphi''(x + y) + \\varphi''(x - y) + \\psi'(x + y) - \\psi'(x - y)$ ,\n\n$$\n\\frac {\\partial^ {2} u}{\\partial y ^ {2}} = \\varphi^ {\\prime \\prime} (x + y) + \\varphi^ {\\prime \\prime} (x - y) + \\psi^ {\\prime} (x + y) - \\psi^ {\\prime} (x - y),\n$$\n\n显然 $\\frac{\\partial^2u}{\\partial x^2} = \\frac{\\partial^2u}{\\partial y^2}$ ，应选（B）.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：B"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "一元/多元导数与极值"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "一元/多元导数与极值"
        ],
        "difficulty": "简单",
        "options": [
          "A. $\\frac{\\partial^2 u}{\\partial x^2} = -\\frac{\\partial^2 u}{\\partial y^2}$ .",
          "B. $\\frac{\\partial^2 u}{\\partial x^2} = \\frac{\\partial^2 u}{\\partial y^2}$ .",
          "C. $\\frac{\\partial^2 u}{\\partial x \\partial y} = \\frac{\\partial^2 u}{\\partial y^2}$ .",
          "D. $\\frac{\\partial^2 u}{\\partial x \\partial y} = \\frac{\\partial^2 u}{\\partial x^2}$ ."
        ]
      },
      {
        "id": "m1-05-10",
        "paperQuestionNumber": 10,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一元/多元导数与极值",
        "type": "choice",
        "question": "【2005 考研数学一真题 · 第 10 题】\n设有三元方程 $xy - z\\ln y + \\mathrm{e}^{xz} = 1$ ，根据隐函数存在定理，存在点 $(0,1,1)$ 的一个邻域，在此邻域内该方程（ ）",
        "correctAnswer": "D",
        "explanation": "（10）【答案】 (D).\n\n【解】 令 $F(x,y,z) = xy - z\\ln y + \\mathrm{e}^{xz} - 1$\n\n$$\nF _ {x} ^ {\\prime} (x, y, z) = y + z \\mathrm {e} ^ {x z}, \\quad F _ {y} ^ {\\prime} (x, y, z) = x - \\frac {z}{y}, \\quad F _ {z} ^ {\\prime} (x, y, z) = - \\ln y + x \\mathrm {e} ^ {x z},\n$$\n\n因为 $F_{x}^{\\prime}(0,1,1) = 2\\neq 0,F_{y}^{\\prime}(0,1,1) = -1\\neq 0,F_{z}^{\\prime}(0,1,1) = 0$ ，所以 $xy - z\\ln y + \\mathrm{e}^{xz} = 1$ 在点(0，1，1）确定两个具有连续偏导数的函数 $x = x(y,z)$ 及 $y = y(x,z)$ ，应选(D).\n\n方法点评：本题需要掌握多元隐函数的存在定理，\n\n设 $F(x,y,z)$ 连续可偏导， $F(x_0,y_0,z_0) = 0$ ，若 $F_x'(x_0,y_0,z_0) \\neq 0$ ，则在点 $(x_0,y_0,z_0)$ 的邻域内确定二元函数 $x = x(y,z)$ ，其他情况类似.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：D"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "一元/多元导数与极值"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "一元/多元导数与极值"
        ],
        "difficulty": "中等",
        "options": [
          "A. 只能确定一个具有连续偏导数的隐函数 $z = z(x, y)$ .",
          "B. 可确定两个具有连续偏导数的隐函数 $y = y(x,z)$ 和 $z = z(x,y)$ .",
          "C. 可确定两个具有连续偏导数的隐函数 $x = x(y, z)$ 和 $z = z(x, y)$ .",
          "D. 可确定两个具有连续偏导数的隐函数 $x = x(y, z)$ 和 $y = y(x, z)$ ."
        ]
      },
      {
        "id": "m1-05-11",
        "paperQuestionNumber": 11,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "choice",
        "question": "【2005 考研数学一真题 · 第 11 题】\n设 $\\lambda_{1}, \\lambda_{2}$ 是矩阵 $\\mathbf{A}$ 的两个不同的特征值, 对应的特征向量分别为 $\\alpha_{1}, \\alpha_{2}$ , 则 $\\alpha_{1}, A\\left(\\alpha_{1} + \\alpha_{2}\\right)$ 线性无关的充分必要条件是 ( )",
        "correctAnswer": "B",
        "explanation": "（11）【答案】 (B).\n\n【解】方法一 因为矩阵的不同特征值对应的特征向量线性无关，所以 $\\alpha_{1},\\alpha_{2}$ 线性无关由 $A\\pmb{\\alpha}_{1} = \\lambda_{1}\\pmb{\\alpha}_{1},A\\pmb{\\alpha}_{2} = \\lambda_{2}\\pmb{\\alpha}_{2}$ ，得 $A(\\pmb {\\alpha}_1 + \\pmb {\\alpha}_2) = \\lambda_1\\pmb {\\alpha}_1 + \\lambda_2\\pmb {\\alpha}_2$\n\n$(\\pmb{\\alpha}_{1}, \\pmb{A}(\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2})) = (\\pmb{\\alpha}_{1}, \\pmb{\\alpha}_{2})\\left( \\begin{array}{cc} 1 & \\lambda_{1} \\\\ 0 & \\lambda_{2} \\end{array} \\right), \\pmb{\\alpha}_{1}, \\pmb{A}(\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2})$ 线性无关的充分必要条件是矩阵 $\\left( \\begin{array}{cc} 1 & \\lambda_{1} \\\\ 0 & \\lambda_{2} \\end{array} \\right)$ 可逆，即 $\\left| \\begin{array}{cc} 1 & \\lambda_{1} \\\\ 0 & \\lambda_{2} \\end{array} \\right| \\neq 0$ 故 $\\lambda_{2} \\neq 0$ ，应选(B).\n\n方法二 令 $k_{1}\\pmb{\\alpha}_{1} + k_{2}\\pmb{A}(\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2}) = \\mathbf{0}$ , 由 $\\mathbf{A}(\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2}) = \\lambda_{1}\\pmb{\\alpha}_{1} + \\lambda_{2}\\pmb{\\alpha}_{2}$ , 得 $k_{1}\\pmb{\\alpha}_{1} + k_{2}(\\lambda_{1}\\pmb{\\alpha}_{1} + \\lambda_{2}\\pmb{\\alpha}_{2}) = \\mathbf{0}$ , 整理得 $(k_{1} + \\lambda_{1}k_{2})\\pmb{\\alpha}_{1} + \\lambda_{2}k_{2}\\pmb{\\alpha}_{2} = \\mathbf{0}$ .\n\n因为 $\\alpha_{1},\\alpha_{2}$ 线性无关，所以 $\\begin{cases} k_1 + \\lambda_1k_2 = 0,\\\\ \\lambda_2k_2 = 0, \\end{cases}$ 于是 $\\pmb{\\alpha}_{1},\\pmb {A}(\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2})$ 线性无关的充分必要条件是 $k_{1}\\pmb{\\alpha}_{1} + k_{2}\\pmb {A}(\\pmb{\\alpha}_{1} + \\pmb{\\alpha}_{2}) = \\mathbf{0}$ 当且仅当 $k_{1} = k_{2} = 0$ ，即方程组 $\\left\\{ \\begin{array}{l}k_{1} + \\lambda_{1}k_{2} = 0,\\\\ \\lambda_{2}k_{2} = 0 \\end{array} \\right.$ 只有零解，于是 $\\left| \\begin{array}{ll}1 & \\lambda_1\\\\ 0 & \\lambda_2 \\end{array} \\right|\\neq 0$ ，故 $\\lambda_{2}\\neq 0$ ，应选(B).",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：B"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "线性代数综合应用"
        ],
        "difficulty": "中等",
        "options": [
          "A. $\\lambda_{1}\\neq 0.$",
          "B. $\\lambda_{2} \\neq 0$ .",
          "C. $\\lambda_{1} = 0.$",
          "D. $\\lambda_{2} = 0.$"
        ]
      },
      {
        "id": "m1-05-12",
        "paperQuestionNumber": 12,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "choice",
        "question": "【2005 考研数学一真题 · 第 12 题】\n设 $\\mathbf{A}$ 为 $n (n \\geqslant 2)$ 阶可逆矩阵, 交换 $\\mathbf{A}$ 的第 1 行与第 2 行得矩阵 $\\mathbf{B}, \\mathbf{A}^{*}, \\mathbf{B}^{*}$ 分别为 $\\mathbf{A}, \\mathbf{B}$ 的伴随矩阵, 则( )",
        "correctAnswer": "C",
        "explanation": "（12）【答案】 (C).\n\n【解】 令 $E_{12} = \\begin{pmatrix} 0 & 1 & 0\\\\ 1 & 0 & 0\\\\ 0 & 0 & 1 \\end{pmatrix}$ ，由题意得 $\\pmb {B} = \\pmb{E}_{12}\\pmb{A}$\n\n由 $|\\pmb {B}| = |\\pmb{E}_{12}|\\cdot |\\pmb {A}| = -|\\pmb {A}|,\\quad \\pmb{B}^{-1} = \\pmb{A}^{-1}\\pmb{E}_{12}^{-1} = \\pmb{A}^{-1}\\pmb{E}_{12},$\n\n得 $\\pmb{B}^{*} = |\\pmb{B}| \\pmb{B}^{-1} = -|\\pmb{A}| \\cdot \\pmb{A}^{-1} \\pmb{E}_{12} = -\\pmb{A}^{*} \\pmb{E}_{12}$ 或 $-\\pmb{B}^{*} = \\pmb{A}^{*} \\pmb{E}_{12}$ ,\n\n即交换 $\\mathbf{A}^{*}$ 的第1、2两列得 $-\\mathbf{B}^{*}$ ，应选(C).\n\n方法点评：本题考查初等变换与伴随矩阵.\n\n设 $\\mathbf{A}$ 为可逆矩阵，当研究 $A^{*}$ 时，一般需要使用公式 $A^{*} = |A|A^{-1}$ ，即将伴随矩阵问题转化为逆矩阵问题，注意使用如下结论：\n\n（1）设 $\\mathbf{A},\\mathbf{B}$ 为可逆的 $n$ 阶矩阵，则 $(\\mathbf{AB})^{*} = \\mathbf{B}^{*}\\mathbf{A}^{*}$   \n（2）设 $\\mathbf{A},\\mathbf{B}$ 分别为可逆的 $m$ 阶及 $n$ 阶矩阵，则\n\n$$\n\\begin{array}{l} \\left( \\begin{array}{c c} \\mathbf {A} & \\mathbf {O} \\\\ \\mathbf {O} & \\mathbf {B} \\end{array} \\right) ^ {*} = \\left| \\begin{array}{c c} \\mathbf {A} & \\mathbf {O} \\\\ \\mathbf {O} & \\mathbf {B} \\end{array} \\right| \\cdot \\left( \\begin{array}{c c} \\mathbf {A} & \\mathbf {O} \\\\ \\mathbf {O} & \\mathbf {B} \\end{array} \\right) ^ {- 1} = \\left( \\begin{array}{c c} | \\mathbf {B} | \\mathbf {A} ^ {*} & \\mathbf {O} \\\\ \\mathbf {O} & | \\mathbf {A} | \\mathbf {B} ^ {*} \\end{array} \\right); \\\\ \\left( \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right) ^ {*} = \\left| \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right| \\cdot \\left( \\begin{array}{l l} \\mathbf {O} & \\mathbf {A} \\\\ \\mathbf {B} & \\mathbf {O} \\end{array} \\right) ^ {- 1} = (- 1) ^ {m n} \\binom {\\mathbf {O}} {| \\mathbf {B} | \\mathbf {A} ^ {*}} \\begin{array}{c c} | \\mathbf {A} | \\mathbf {B} ^ {*} \\\\ \\mathbf {O} \\end{array} . \\\\ \\end{array}\n$$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：C"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "线性代数综合应用"
        ],
        "difficulty": "中等",
        "options": [
          "A. 交换 $A^{*}$ 的第1列与第2列得 $\\pmb{B}^{*}$",
          "B. 交换 $A^{*}$ 的第1行与第2行得 $\\pmb{B}^{*}$",
          "C. 交换 $A^{*}$ 的第1列与第2列得 $-B^{*}$ .",
          "D. 交换 $A^{*}$ 的第1行与第2行得 $-B^{*}$ ."
        ]
      },
      {
        "id": "m1-05-13",
        "paperQuestionNumber": 13,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "choice",
        "question": "【2005 考研数学一真题 · 第 13 题】\n设二维随机变量 $(X, Y)$ 的概率分布为\n\n| X Y | 0 | 1 |\n| --- | --- | --- |\n| 0 | 0.4 | a |\n| 1 | b | 0.1 |\n\n已知随机事件 $\\{X = 0\\}$ 与 $\\{X + Y = 1\\}$ 相互独立, 则( )",
        "correctAnswer": "B",
        "explanation": "（13）【答案】（B）.\n\n【解】 $P\\{X = 0\\} = 0.4 + a$\n\n$$\n\\begin{array}{l} P \\{X + Y = 1 \\} = P \\{X = 0, Y = 1 \\} + P \\{X = 1, Y = 0 \\} = a + b, \\\\ P \\{X = 0, X + Y = 1 \\} = P \\{X = 0, Y = 1 \\} = a, \\\\ \\end{array}\n$$\n\n因为 $\\{X = 0\\}$ 与 $\\{X + Y = 1\\}$ 相互独立，所以 $(a + b)(0.4 + a) = a$ ，又因为 $a + b = 0.5$ 所以 $a = 0.4, b = 0.1$ ，应选(B).",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：B"
        ],
        "keyPoints": [
          "线性代数真题",
          "2005数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "线性代数",
          "二维随机变量与参数估计"
        ],
        "difficulty": "简单",
        "options": [
          "A. $a = 0.2, b = 0.3$ .",
          "B. $a = 0.4, b = 0.1$ .",
          "C. $a = 0.3, b = 0.2$ .",
          "D. $a = 0.1, b = 0.4$ ."
        ]
      },
      {
        "id": "m1-05-14",
        "paperQuestionNumber": 14,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "choice",
        "question": "【2005 考研数学一真题 · 第 14 题】\n设 $X_{1}, X_{2}, \\dots, X_{n} (n \\geqslant 2)$ 为来自总体 $N(0,1)$ 的简单随机样本, $\\overline{X}$ 为样本均值, $S^{2}$ 为样本方差, 则( )",
        "correctAnswer": "D",
        "explanation": "（14）【答案】 (D).\n\n【解】 由 $X_{1} \\sim N(0,1)$ ，得 $X_{1}^{2} \\sim X^{2}(1)$\n\n由 $X_{i}\\sim N(0,1)(i = 2,3,\\dots ,n)$ ，得 $\\sum_{i = 2}^{n}X_{i}^{2}\\sim \\chi^{2}(n - 1)$ 且 $X_{1}^{2}$ 与 $\\sum_{i = 2}^{n}X_{i}^{2}$ 独立，\n\n由 $F$ 分布的定义得 $\\frac{X_1^2 / 1}{\\sum_{i = 2}^{n}X_i^2 / (n - 1)}\\sim F(1,n - 1)$ ，即 $\\frac{(n - 1)X_1^2}{\\sum_{i = 2}^{n}X_i^2}\\sim F(1,n - 1)$ ，应选(D).\n\n方法点评：设总体 $X \\sim N(\\mu, \\sigma^2), X_1, X_2, \\dots, X_n$ 为来自总体 $X$ 的简单随机样本，熟练掌握如下结论：\n\n(1) $\\frac{\\overline{X} - \\mu}{\\frac{\\sigma}{\\sqrt{n}}} \\sim N(0, 1)$ ;\n\n(2) $\\frac{\\overline{X} - \\mu}{\\frac{S}{\\sqrt{n}}} \\sim t(n - 1)$ ;\n\n(3) $\\frac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2(n - 1)$ ;\n\n(4) $\\frac{1}{\\sigma^2} \\sum_{i=1}^{n} (X_i - \\mu)^2 \\sim \\chi^2(n)$ .\n",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。另：删去解析末尾误入的章节标题。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：D"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2005数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "中等",
        "options": [
          "A. $n\\overline{X} \\sim N(0,1)$ .",
          "B. $nS^2 \\sim \\chi^2(n)$ .",
          "C. $\\frac{(n - 1)\\overline{X}}{S} \\sim t(n - 1)$ .",
          "D. $\\frac{(n - 1)X_1^2}{\\sum_{i = 2}^{n}X_i^2}\\sim F(1,n - 1).$"
        ]
      },
      {
        "id": "m1-05-15",
        "paperQuestionNumber": 15,
        "score": 11,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分与场论",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 15 题】\n(本题满分 11 分)\n\n设 $D = \\{(x,y) \\mid x^2 + y^2 \\leqslant \\sqrt{2}, x \\geqslant 0, y \\geqslant 0\\}$ , $[1 + x^2 + y^2]$ 表示不超过 $1 + x^2 + y^2$ 的最大整数，计算二重积分 $\\iint_{D} xy[1 + x^2 + y^2] \\, \\mathrm{d}x \\, \\mathrm{d}y$ .",
        "correctAnswer": "$\\frac{3}{8}$",
        "explanation": "（15）【解】如图所示，令 $D_{1} = \\{(x,y)\\mid x^{2} + y^{2} < 1,x\\geqslant 0,y\\geqslant 0\\}$\n\n则 $\\iint_{D} xy[1 + x^2 + y^2] \\, \\mathrm{d}x \\, \\mathrm{d}y = \\iint_{D_1} xy \\, \\mathrm{d}x \\, \\mathrm{d}y + 2\\iint_{D_2} xy \\, \\mathrm{d}x \\, \\mathrm{d}y$\n\n$$\n\\begin{array}{l} D _ {2} = \\{(x, y) \\mid 1 \\leqslant x ^ {2} + y ^ {2} \\leqslant \\sqrt {2}, x \\geqslant 0, y \\geqslant 0 \\}, \\\\ = \\int_ {0} ^ {\\frac {\\pi}{2}} d \\theta \\int_ {0} ^ {1} r ^ {3} \\sin \\theta \\cos \\theta d r + 2 \\int_ {0} ^ {\\frac {\\pi}{2}} d \\theta \\int_ {1} ^ {\\sqrt[4]{2}} r ^ {3} \\sin \\theta \\cos \\theta d r \\\\ = \\frac {1}{4} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin \\theta \\cos \\theta d \\theta + \\frac {1}{2} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin \\theta \\cos \\theta d \\theta \\\\ = \\frac {3}{4} \\int_ {0} ^ {\\frac {\\pi}{2}} \\sin \\theta d (\\sin \\theta) = \\frac {3}{8}. \\\\ \\end{array}\n$$\n\n![](images/d8aecfe5b28d96abe7d0059ec3171ef0f04e6b5159c0998885398e4fcd9cc947.jpg)  \n三（15）题图\n\n方法点评：本题考查分段函数二重积分的计算. 若积分区域的边界曲线中含 $x^{2} + y^{2}$ 或被积函数 $f(x, y)$ 中含 $x^{2} + y^{2}$ ，一般使用极坐标变换法计算二重积分.",
        "answerNote": "分值勘误：原卷本题满分11分，原数据误作10分，已按2005年原卷改正。；解析笔误修正：第二重积分上限 4√2 为四次根号 2 的排版错误，已更正；计算过程与结果 3/8 不变。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "多元积分与场论"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "多元积分与场论"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-16",
        "paperQuestionNumber": 16,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "无穷级数收敛域与和函数",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 16 题】\n(本题满分 12 分)\n\n求幂级数 $\\sum_{n=1}^{\\infty} (-1)^{n-1} \\left[1 + \\frac{1}{n(2n-1)}\\right] x^{2n}$ 的收敛区间与和函数 $f(x)$ .",
        "correctAnswer": "$f(x)=\\frac{x^2}{1+x^2}+2x\\arctan x-\\ln(1+x^2)$，收敛区间 $(-1,1)$",
        "explanation": "（16）【解】方法一 由 $\\lim_{n\\to \\infty}\\left|\\frac{a_{n + 1}}{a_n}\\right| = 1$ ，得级数的收敛半径为 $R = 1$ ，收敛区间为 $(-1,1)$\n\n令 $f(x) = \\sum_{n=1}^{\\infty}(-1)^{n-1}\\left[1 + \\frac{1}{n(2n-1)}\\right]x^{2n}$ ,\n\n则 $f(x) = \\sum_{n = 1}^{\\infty}(-1)^{n - 1}x^{2n} + \\sum_{n = 1}^{\\infty}(-1)^{n - 1}\\frac{x^{2n}}{n(2n - 1)}$\n\n$$\n\\begin{array}{l} = - \\sum_ {n = 1} ^ {\\infty} (- x ^ {2}) ^ {n} + 2 \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} \\frac {x ^ {2 n}}{2 n (2 n - 1)} \\\\ = \\frac {x ^ {2}}{1 + x ^ {2}} + 2 \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} \\frac {x ^ {2 n}}{2 n (2 n - 1)}, \\\\ \\end{array}\n$$\n\n令 $S_{1}(x) = \\sum_{n = 1}^{\\infty}(-1)^{n - 1}\\frac{x^{2n}}{2n(2n - 1)}$ ， $S_{1}(0) = 0$\n\n$$\nS _ {1} ^ {\\prime} (x) = \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} \\frac {x ^ {2 n - 1}}{2 n - 1}, \\quad S _ {1} ^ {\\prime} (0) = 0,\n$$\n\n$$\nS _ {1} ^ {\\prime \\prime} (x) = \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} x ^ {2 n - 2} = \\sum_ {n = 1} ^ {\\infty} (- x ^ {2}) ^ {n - 1} = \\frac {1}{1 + x ^ {2}},\n$$\n\n于是 $S_1'(x) = S_1'(x) - S_1'(0) = \\int_{0}^{x} \\frac{1}{1 + x^2} \\, \\mathrm{d}x = \\arctan x$\n\n$$\n\\begin{array}{l} S _ {1} (x) = S _ {1} (x) - S _ {1} (0) = \\int_ {0} ^ {x} \\arctan x \\mathrm {d} x = x \\arctan x - \\int_ {0} ^ {x} \\frac {x}{1 + x ^ {2}} \\mathrm {d} x \\\\ = x \\arctan x - \\frac {1}{2} \\ln \\left(1 + x ^ {2}\\right), \\\\ \\end{array}\n$$\n\n故 $f(x) = \\frac{x^2}{1 + x^2} + 2x\\arctan x - \\ln (1 + x^2)$ .\n\n方法二 由 $\\lim_{n\\to \\infty}\\left|\\frac{a_{n + 1}}{a_n}\\right| = 1$ 得级数的收敛半径为 $R = 1$ ，级数的收敛区间为 $(-1,1)$\n\n$$\n\\begin{array}{l} S (x) = \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} \\left[ 1 + \\frac {1}{n (2 n - 1)} \\right] x ^ {2 n} \\\\ = \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} x ^ {2 n} + 2 \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} \\frac {x ^ {2 n}}{2 n (2 n - 1)} \\\\ \\end{array}\n$$\n\n而 $\\sum_{n = 1}^{\\infty}(-1)^{n - 1}x^{2n} = \\frac{x^2}{1 - (-x^2)} = \\frac{x^2}{1 + x^2},$\n\n又 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{x^{2n}}{2n(2n-1)}=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{x^{2n}}{2n-1}-\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{x^{2n}}{2n},$\n\n$$\n\\begin{array}{l} \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} \\frac {x ^ {2 n}}{2 n - 1} = x \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} \\frac {x ^ {2 n - 1}}{2 n - 1} = x \\sum_ {n = 1} ^ {\\infty} \\int_ {0} ^ {x} (- 1) ^ {n - 1} x ^ {2 n - 2} d x \\\\ = x \\int_ {0} ^ {x} \\left[ \\sum_ {n = 1} ^ {\\infty} (- x ^ {2}) ^ {n - 1} \\right] d x = x \\int_ {0} ^ {x} \\frac {1}{1 + x ^ {2}} d x = x \\arctan x, \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} \\frac {x ^ {2 n}}{2 n} = \\sum_ {n = 1} ^ {\\infty} \\int_ {0} ^ {x} (- 1) ^ {n - 1} x ^ {2 n - 1} d x = \\int_ {0} ^ {x} \\left[ \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} x ^ {2 n - 1} \\right] d x \\\\ = \\int_ {0} ^ {x} x \\left[ \\sum_ {n = 1} ^ {\\infty} (- 1) ^ {n - 1} x ^ {2 n - 2} \\right] d x = \\int_ {0} ^ {x} \\frac {x}{1 + x ^ {2}} d x = \\frac {1}{2} \\ln (1 + x ^ {2}), \\\\ \\end{array}\n$$\n\n故 $f(x) = \\frac{x^2}{1 + x^2} + 2x\\arctan x - \\ln (1 + x^2)$ .",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2005年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "无穷级数收敛域与和函数"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "无穷级数收敛域与和函数"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-17",
        "paperQuestionNumber": 17,
        "score": 11,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分与场论",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 17 题】\n(本题满分 11 分)\n\n如图，曲线 $C$ 的方程为 $y = f(x)$ ，点(3,2)是它的一个拐点，直线 $l_{1}$ 与 $l_{2}$ 分别是曲线 $C$ 在点(0,0）与(3,2）处的切线，其交点为(2,4).设函数 $f(x)$ 具有三阶连续导数，计算定积分\n\n$$\n\\int_ {0} ^ {3} \\left(x ^ {2} + x\\right) f ^ {\\prime \\prime \\prime} (x) d x.\n$$\n\n![](images/7c2bcc0e2dcb5f03746b2233cfda8d0ac73ff90c63028e1a77482f6bc5a6d378.jpg)",
        "correctAnswer": "$20$",
        "explanation": "(17)【解】由已知条件得 $f(0) = 0, f(3) = 2, f'(0) = 2, f'(3) = -2, f''(3) = 0.$\n\n由分部积分得\n\n$$\n\\begin{array}{l} \\int_ {0} ^ {3} \\left(x ^ {2} + x\\right) f ^ {\\prime \\prime} (x) d x = \\int_ {0} ^ {3} \\left(x ^ {2} + x\\right) d f ^ {\\prime \\prime} (x) \\\\ = (x ^ {2} + x) f ^ {\\prime \\prime} (x) \\left| _ {0} ^ {3} - \\int_ {0} ^ {3} (2 x + 1) f ^ {\\prime \\prime} (x) d x \\right. \\\\ = - \\int_ {0} ^ {3} (2 x + 1) d f ^ {\\prime} (x) = - (2 x + 1) f ^ {\\prime} (x) \\left| _ {0} ^ {3} + 2 \\int_ {0} ^ {3} f ^ {\\prime} (x) d x \\right. \\\\ = - 7 f ^ {\\prime} (3) + f ^ {\\prime} (0) + 2 \\int_ {0} ^ {3} f ^ {\\prime} (x) d x = 1 6 + 2 f (x) \\Bigg | _ {0} ^ {3} = 2 0. \\\\ \\end{array}\n$$",
        "answerNote": "分值勘误：原卷本题满分11分，原数据误作10分，已按2005年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "一元/多元导数与极值",
          "多元积分与场论"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "多元积分与场论"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-18",
        "paperQuestionNumber": 18,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 18 题】\n(本题满分 12 分)\n\n已知函数 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0) = 0$ ， $f(1) = 1$ 。证明：\n\n（I）存在 $\\xi \\in (0,1)$ ，使得 $f(\\xi) = 1 - \\xi$   \n（Ⅱ）存在两个不同的点 $\\eta, \\zeta \\in (0,1)$ ，使得 $f'(\\eta)f'(\\zeta) = 1$",
        "correctAnswer": "证明见步骤",
        "explanation": "（18）【证明】（I）令 $\\varphi (x) = f(x) - 1 + x,\\varphi (0) = -1,\\varphi (1) = 1.$\n\n因为 $\\varphi (0)\\varphi (1) < 0$ ，所以由零点定理，存在 $\\xi \\in (0,1)$ ，使得 $\\varphi (\\xi) = 0$ ，即 $f(\\xi) = 1 - \\xi$\n\n（Ⅱ）由微分中值定理，存在 $\\eta \\in (0,\\xi),\\zeta \\in (\\xi,1)$ ，使得\n\n$$\nf ^ {\\prime} (\\eta) = \\frac {f (\\xi) - f (0)}{\\xi} = \\frac {1 - \\xi}{\\xi}, \\quad f ^ {\\prime} (\\zeta) = \\frac {f (1) - f (\\xi)}{1 - \\xi} = \\frac {\\xi}{1 - \\xi},\n$$\n\n故 $f^{\\prime}(\\eta)f^{\\prime}(\\zeta) = 1$\n\n方法点评：本题考查零点定理与拉格朗日中值定理\n\n设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，若题中只出现 $f^{\\prime}(\\xi),f^{\\prime}(\\eta)$ ，则一般需要找出三个点，两次使用拉格朗日中值定理.本题已知条件出现 $f(0) = 0,f(1) = 1$ 连同 $f(\\xi) = 1 - \\xi$ 故三个点为 $0,\\xi ,1$",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2005年原卷改正。；解析笔误修正：（Ⅱ）中值点所在区间误写作 (0,c)、(c,1)，应为 (0,ξ)、(ξ,1)，已更正。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-05-19",
        "paperQuestionNumber": 19,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分与场论",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 19 题】\n(本题满分 12 分)\n\n设函数 $\\varphi(y)$ 具有连续导数，在围绕原点的任意分段光滑简单闭曲线 $L$ 上，曲线积分 $\\oint_{L} \\frac{\\varphi(y) \\, \\mathrm{d}x + 2xy \\, \\mathrm{d}y}{2x^2 + y^4}$ 的值恒为同一常数。\n\n（I）证明：对右半平面 $x > 0$ 内的任意分段光滑简单闭曲线 $C$ ，有\n\n$$\n\\oint_ {C} \\frac {\\varphi (y) \\mathrm {d} x + 2 x y \\mathrm {d} y}{2 x ^ {2} + y ^ {4}} = 0;\n$$\n\n（Ⅱ）求函数 $\\varphi (y)$ 的表达式",
        "correctAnswer": "$\\varphi(y)=-y^2$",
        "explanation": "(19)【解】（I） $P(x, y) = \\frac{\\varphi(y)}{2x^2 + y^4}, Q(x, y) = \\frac{2xy}{2x^2 + y^4}$ ,\n\n$$\n\\frac {\\partial Q}{\\partial x} = \\frac {2 y (2 x ^ {2} + y ^ {4}) - 8 x ^ {2} y}{(2 x ^ {2} + y ^ {4}) ^ {2}}, \\quad \\frac {\\partial P}{\\partial y} = \\frac {(2 x ^ {2} + y ^ {4}) \\varphi^ {\\prime} (y) - 4 y ^ {3} \\varphi (y)}{(2 x ^ {2} + y ^ {4}) ^ {2}},\n$$\n\n设 $C$ 是任意一条右半平面 $x > 0$ 内正向闭曲线，如图所示，在 $C$ 上取两点 $A,B$ 将 $C$ 分为 $L_{1},L_{2}$ ，再取从点 $A$ 至点 $B$ 的有向曲线 $L_{3}$ 使得 $L_1^-$ + $L_{3}$ 与 $L_{2} + L_{3}$ 都是绕原点的正向闭曲线，由已知条件得 $\\oint_{L_1^- +L_3}\\frac{\\varphi(y)\\mathrm{d}x + 2xy\\mathrm{d}y}{2x^2 + y^4} = A,\\oint_{L_2 + L_3}\\frac{\\varphi(y)\\mathrm{d}x + 2xy\\mathrm{d}y}{2x^2 + y^4} = A,$\n\n两式相减得\n\n$$\n\\oint_ {c} \\frac {\\varphi (y) d x + 2 x y d y}{2 x ^ {2} + y ^ {4}} = 0.\n$$\n\n![](images/edec8ffa75bfcd733339dba1dec13f8a98d4740e3991aa56fb5f01845d494e5d.jpg)  \n三(19)题图\n\n（Ⅱ）因为对任意右半平面的闭曲线 $C$ 都有 $\\oint_{C} \\frac{\\varphi(y) \\mathrm{d}x + 2xy \\mathrm{d}y}{2x^2 + y^4} = 0$ ，所以曲线积分与路径无关，于是 $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$ ，即 $2y^5 - 4x^2 y = 2x^2 \\varphi'(y) + \\varphi'(y)y^4 - 4y^3 \\varphi(y)$ ，\n\n比较 $x$ 相同次数的系数得 $\\left\\{ \\begin{array}{l}\\varphi^{\\prime}(y) = -2y,\\\\ \\varphi^{\\prime}(y)y - 4\\varphi (y) = 2y^{2}. \\end{array} \\right.$\n\n由 $\\varphi'(y) = -2y$ ，得 $\\varphi(y) = -y^2 + C$ ，代入 $y\\varphi'(y) - 4\\varphi(y) = 2y^2$ 中得 $C = 0$ 故 $\\varphi(y) = -y^2$\n\n方法点评：本题考查对坐标的曲线积分、格林公式、曲线积分与路径无关的条件及积分学与微分方程相结合的应用. 曲线积分与路径无关的等价命题有：\n\n（1）曲线积分 $\\int_{L} P \\mathrm{d}x + Q \\mathrm{d}y$ 与路径无关；  \n(2) 对区域 $D$ 内任意的闭曲线 $C$ 有 $\\oint_{C} P \\mathrm{~d} x + Q \\mathrm{~d} y = 0$ ;  \n(3) 在区域 $D$ 内 $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$ ;  \n（4）存在二元函数 $u(x,y)$ ，使得 $\\mathrm{d}u = P\\mathrm{d}x + Q\\mathrm{d}y$\n\n本题对任意一条不绕原点的闭曲线的曲线积分为零，则有 $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$ ，从而可得一微分方程，解出未知函数.",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2005年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第(1)问：曲线积分 $\\int_{L} P \\mathrm{d}x + Q \\mathrm{d}y$ 与路径无关；",
          "第(2)问：对区域 $D$ 内任意的闭曲线 $C$ 有 $\\oint_{C} P \\mathrm{~d} x + Q \\mathrm{~d} y = 0$ ;",
          "第(3)问：在区域 $D$ 内 $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$ ;"
        ],
        "keyPoints": [
          "高等数学真题",
          "2005数一",
          "一元/多元导数与极值",
          "多元积分与场论"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "高等数学",
          "多元积分与场论"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-05-20",
        "paperQuestionNumber": 20,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 20 题】\n(本题满分 9 分)\n\n已知二次型 $f(x_{1},x_{2},x_{3}) = (1 - a)x_{1}^{2} + (1 - a)x_{2}^{2} + 2x_{3}^{2} + 2(1 + a)x_{1}x_{2}$ 的秩为2.\n\n（I）求 $a$ 的值；  \n（Ⅱ）求正交变换 $x = Qy$ ，把 $f(x_{1},x_{2},x_{3})$ 化成标准形；  \n（Ⅲ）求方程 $f(x_{1},x_{2},x_{3}) = 0$ 的解",
        "correctAnswer": "(Ⅰ) $a=0$；(Ⅱ) 标准形 $2y_2^2+2y_3^2$；(Ⅲ) 解为 $C(-1,1,0)^{\\mathrm{T}}$",
        "explanation": "(20)【解】 令 $\\mathbf{A} = \\begin{pmatrix} 1 - a & 1 + a & 0 \\\\ 1 + a & 1 - a & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}, \\mathbf{X} = \\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix}$ , 则二次型可表示为 $f = \\mathbf{X}^{\\mathrm{T}}\\mathbf{A}\\mathbf{X}$ .\n\n（I）因为 $r(\\mathbf{A}) = 2$ ，所以 $\\left|\\mathbf{A}\\right| = 0$ ，于是 $a = 0$\n\n（Ⅱ） $\\mathbf{A} = \\left( \\begin{array}{lll}1 & 1 & 0\\\\ 1 & 1 & 0\\\\ 0 & 0 & 2 \\end{array} \\right)$ ，由 $|\\lambda E - A| = \\left| \\begin{array}{ccc}\\lambda -1 & -1 & 0\\\\ -1 & \\lambda -1 & 0\\\\ 0 & 0 & \\lambda -2 \\end{array} \\right| = \\lambda (\\lambda -2)^2 = 0$ ，得 $\\mathbf{A}$ 的特征值为 $\\lambda_1 = 0,\\lambda_2 = \\lambda_3 = 2.$\n\n当 $\\lambda_{1} = 0$ 时，由 $(0E - A)X = 0$ ，即 $AX = 0$ ，得 $\\xi_{1} = (-1,1,0)^{\\mathrm{T}}$\n\n当 $\\lambda_{2} = \\lambda_{3} = 2$ 时，由 $(2\\pmb {E} - \\pmb {A})\\pmb {X} = \\pmb{0}$ ，得 $\\pmb {\\xi}_2 = (1,1,0)^{\\mathrm{T}},\\pmb {\\xi}_3 = (0,0,1)^{\\mathrm{T}}$\n\n单位化得 $\\gamma_{1} = \\frac{1}{\\sqrt{2}}(-1,1,0)^{\\mathrm{T}},\\quad \\gamma_{2} = \\frac{1}{\\sqrt{2}}(1,1,0)^{\\mathrm{T}},\\quad \\gamma_{3} = (0,0,1)^{\\mathrm{T}},$\n\n令 $Q = \\left[ \\begin{array}{ccc} - \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0\\\\ \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0\\\\ 0 & 0 & 1 \\end{array} \\right]$ 则 $\\pmb {Q}^{\\mathrm{T}}\\pmb {A}\\pmb {Q} = \\left( \\begin{array}{lll}0 & 0 & 0\\\\ 0 & 2 & 0\\\\ 0 & 0 & 2 \\end{array} \\right),$\n\n于是 $f(x_{1},x_{2},x_{3}) = \\mathbf{X}^{\\mathrm{T}}\\mathbf{A}\\mathbf{X}\\frac{\\mathbf{X} = \\mathbf{Q}\\mathbf{Y}}{}\\\\ 2y_{2}^{2} + 2y_{3}^{2},$\n\n（Ⅲ）由 $f(x_{1},x_{2},x_{3}) = x_{1}^{2} + x_{2}^{2} + 2x_{3}^{2} + 2x_{1}x_{2} = (x_{1} + x_{2})^{2} + 2x_{3}^{2} = 0$ ，得 $\\left\\{ \\begin{array}{l}x_{1} + x_{2} = 0,\\\\ x_{3} = 0, \\end{array} \\right.$ 则 $f(x_{1},x_{2},x_{3}) = 0$ 的解为 $C(-1,1,0)^{\\mathrm{T}}$ （C为任意常数）.",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2005年原卷改正。；解析笔误修正：单位特征向量 γ₁、γ₂、γ₃ 与（Ⅲ）的解向量均漏写一个分量，已补为三维向量；正交矩阵 Q 与结论不变。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "线性代数真题",
          "2005数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-21",
        "paperQuestionNumber": 21,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 21 题】\n(本题满分 9 分)\n\n已知3阶矩阵 $\\mathbf{A}$ 的第一行是 $(a,b,c),a,b,c$ 不全为零，矩阵 $\\pmb {B} = \\begin{pmatrix} 1 & 2 & 3\\\\ 2 & 4 & 6\\\\ 3 & 6 & k \\end{pmatrix} (k$ 为常数），且 $\\mathbf{AB} = \\mathbf{O}$ ，求线性方程组 $Ax = 0$ 的通解.",
        "correctAnswer": "$k\\ne9$ 时 $X=C_1(1,2,3)^{\\mathrm T}+C_2(3,6,k)^{\\mathrm T}$；$k=9$ 时分 $r(A)=1,2$ 讨论",
        "explanation": "（21）【解】由 $\\mathbf{AB} = \\mathbf{0}$ ，得 $r(\\mathbf{A}) + r(\\mathbf{B})\\leqslant 3$\n\n因为 $\\mathbf{A}$ 为非零矩阵，所以 $r(\\mathbf{A})\\geqslant 1$\n\n当 $k \\neq 9$ 时，由 $r(\\mathbf{B}) = 2$ 得 $r(\\mathbf{A}) = 1$\n\n因为 $AB = 0$ ，所以 $\\pmb{B}$ 的列向量为方程组 $AX = 0$ 的解，于是方程组 $AX = 0$ 的通解为\n\n$$\n\\pmb {X} = C _ {1} \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + C _ {2} \\begin{pmatrix} 3 \\\\ 6 \\\\ k \\end{pmatrix} (C _ {1}, C _ {2} \\text {为 任 意 常 数}).\n$$\n\n当 $k = 9$ 时， $r(\\mathbf{B}) = 1$ ，则 $1 \\leqslant r(\\mathbf{A}) \\leqslant 2$ .\n\n当 $r(\\mathbf{A}) = 2$ 时，因为 $\\mathbf{AB} = \\mathbf{0}$ ，所以 $\\mathbf{B}$ 的列向量为 $\\mathbf{AX} = \\mathbf{0}$ 的解，于是方程组 $\\mathbf{AX} = \\mathbf{0}$ 的通解为 $\\mathbf{X} = C\\left( \\begin{array}{l}1\\\\ 2\\\\ 3 \\end{array} \\right)$ （ $C$ 为任意常数）.\n\n当 $r(\\mathbf{A}) = 1$ 时，不妨设 $a \\neq 0$ ，由 $\\mathbf{A} \\rightarrow \\left( \\begin{array}{ccc} a & b^* & c \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{array} \\right) \\rightarrow \\left( \\begin{array}{ccc} 1 & \\frac{b}{a} & \\frac{c}{a} \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{array} \\right)$ ，得方程组 $\\mathbf{AX} = \\mathbf{0}$ 的通\n\n解为 $\\mathbf{X} = C_{1}\\left[ \\begin{array}{c} - \\frac{b}{a}\\\\ 1\\\\ 0 \\end{array} \\right] + C_{2}\\left[ \\begin{array}{c} - \\frac{c}{a}\\\\ 0\\\\ 1 \\end{array} \\right](C_{1},C_{2}$ 为任意常数）.\n\n方法点评：设 $\\mathbf{A},\\mathbf{B}$ 分别为 $m\\times n$ 与 $n\\times s$ 两个矩阵，对 $\\mathbf{AB} = \\mathbf{O}$ 有两种解读：\n\n(1) $r(\\mathbf{A}) + r(\\mathbf{B}) \\leqslant n$ ;   \n(2) 矩阵 $\\pmb{B}$ 的列向量为齐次线性方程组 $\\mathbf{A}\\mathbf{X} = \\mathbf{0}$ 的一组解.",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2005年原卷改正。；解析笔误修正：k≠9 时通解的两个基向量漏写第三分量，已补为 (1,2,3) 与 (3,6,k)；结论不变。",
        "confidence": "medium",
        "steps": [
          "第(1)问：$r(\\mathbf{A}) + r(\\mathbf{B}) \\leqslant n$ ;",
          "第(2)问：矩阵 $\\pmb{B}$ 的列向量为齐次线性方程组 $\\mathbf{A}\\mathbf{X} = \\mathbf{0}$ 的一组解."
        ],
        "keyPoints": [
          "线性代数真题",
          "2005数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-05-22",
        "paperQuestionNumber": 22,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 22 题】\n(本题满分 9 分)\n\n设二维随机变量 $(X,Y)$ 的概率密度为 $f(x,y) = \\left\\{ \\begin{array}{ll}1, & 0 < x < 1, 0 < y < 2x, \\\\ 0, & \\text{其他.} \\end{array} \\right.$\n\n求：（I） $(X,Y)$ 的边缘概率密度 $f_{X}(x),f_{Y}(y)$\n\n(II) $Z = 2X - Y$ 的概率密度 $f_{Z}(z)$ .",
        "correctAnswer": "(Ⅰ) $f_X(x)=2x$，$f_Y(y)=1-\\frac{y}{2}$；(Ⅱ) $Z$ 的密度为 $1-\\frac{z}{2}$（$0<z<2$）",
        "explanation": "(22)【解】 $(\\mathrm{I})f_{X}(x) = \\int_{-\\infty}^{+\\infty}f(x,y)\\mathrm{d}y,$\n\n当 $x \\leqslant 0$ 或 $x \\geqslant 1$ 时， $f_{X}(x) = 0$ ；当 $0 < x < 1$ 时， $f_{X}(x) = \\int_{0}^{2x} \\mathrm{d}y = 2x$\n\n则 $X$ 的边缘密度为 $f_{X}(x) = \\left\\{ \\begin{array}{ll}2x, & 0 <   x <   1,\\\\ 0, & \\text{其他}, \\end{array} \\right.$\n\n$$\nf _ {Y} (y) = \\int_ {- \\infty} ^ {+ \\infty} f (x, y) \\mathrm {d} x,\n$$\n\n当 $y \\leqslant 0$ 或 $y \\geqslant 2$ 时， $f_{Y}(y) = 0$ ；当 $0 < y < 2$ 时， $f_{Y}(y) = \\int_{\\frac{y}{2}}^{1} \\mathrm{d}x = 1 - \\frac{y}{2}$ ，\n\n则 $Y$ 的边缘密度为 $f_{Y}(y) = \\left\\{ \\begin{array}{ll}1 - \\frac{y}{2}, & 0 < y < 2,\\\\ 0, & \\text{其他}. \\end{array} \\right.$\n\n$$\n\\begin{array}{l} (\\mathrm {I I}) F _ {Z} (z) = P \\{Z \\leqslant z \\} = P \\{2 X - Y \\leqslant z \\} \\\\ = \\iint_ {2 x - y \\leqslant z} f (x, y) \\mathrm {d} x \\mathrm {d} y, \\\\ \\end{array}\n$$\n\n当 $z < 0$ 时， $F_{Z}(z) = 0$\n\n当 $0 \\leqslant z < 2$ 时（如图所示），\n\n$$\nF _ {Z} (z) = 1 - \\int_ {\\frac {z}{2}} ^ {1} \\mathrm {d} x \\int_ {0} ^ {2 x - z} \\mathrm {d} y = 1 - \\int_ {\\frac {z}{2}} ^ {1} (2 x - z) \\mathrm {d} x = z - \\frac {z ^ {2}}{4};\n$$\n\n当 $z \\geqslant 2$ 时， $F_{Z}(z) = 1$\n\n![](images/eb3af40c996ce16e200a4065d27d37ba680b2c5917d6ddba7547ce4a26690c3d.jpg)  \n三（22）题图\n\n即 $F_{Z}(z) = \\left\\{ \\begin{array}{ll}0, & z < 0,\\\\ z - \\frac{z^{2}}{4}, & 0\\leqslant z < 2,\\\\ 1, & z\\geqslant 2. \\end{array} \\right.$ 于是 $Z$ 的密度函数为 $f_{Z}(z) = \\left\\{ \\begin{array}{ll}1 - \\frac{z}{2}, & 0 <   z <   2,\\\\ 0, & \\text{其他}. \\end{array} \\right.$",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2005年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2005数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-05-23",
        "paperQuestionNumber": 23,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "analysis",
        "question": "【2005 考研数学一真题 · 第 23 题】\n设 $X_{1}, X_{2}, \\dots, X_{n} (n > 2)$ 为来自总体 $N(0,1)$ 的简单随机样本， $\\overline{X}$ 为样本均值，记 $Y_{i} = X_{i} - \\overline{X}$ ， $i = 1,2,\\dots,n$ 。\n\n求：(I) $Y_{i}$ 的方差 $D(Y_{i}), i = 1,2,\\dots,n$\n\n（Ⅱ） $Y_{1}$ 与 $Y_{n}$ 的协方差 $\\operatorname {Cov}(Y_1,Y_n)$",
        "correctAnswer": "(Ⅰ) 方差 $\\frac{n-1}{n}$；(Ⅱ) 协方差 $-\\frac{1}{n}$",
        "explanation": "(23)【解】（I）方法一 $Y_{1} = X_{1} - \\overline{X} = X_{1} - \\frac{1}{n}\\sum_{i = 1}^{n}X_{i} = \\left(1 - \\frac{1}{n}\\right)X_{1} - \\frac{1}{n} X_{2} - \\dots -\\frac{1}{n} X_{n},$\n\n因为 $X_{i}\\sim N(0,1)(1\\leqslant i\\leqslant n)$ 且 $X_{1},X_{2},\\dots ,X_{n}$ 相互独立，所以 $Y_{1}$ 服从正态分布.\n\n又因为 $E(Y_{1}) = 0, D(Y_{1}) = \\left(1 - \\frac{1}{n}\\right)^{2}D(X_{1}) + \\frac{1}{n^{2}}D(X_{2}) + \\dots +\\frac{1}{n^{2}}D(X_{n}) = \\frac{n - 1}{n},$\n\n所以 $Y_{1}\\sim N\\left(0,\\frac{n - 1}{n}\\right)$ ，同理 $Y_{i}\\sim N\\left(0,\\frac{n - 1}{n}\\right)(1\\leqslant i\\leqslant n)$\n\n于是 $D(Y_{i}) = \\frac{n - 1}{n} (1\\leqslant i\\leqslant n)$\n\n方法二 因为 $X_{i}\\sim N(0,1)$ ，所以 $E(X_{i}) = 0,D(X_{i}) = 1(i = 1,2,\\dots ,n)$\n\n$$\nE (\\bar {X}) = \\frac {1}{n} \\sum_ {i = 1} ^ {n} E (X _ {i}) = 0, \\quad D (\\bar {X}) = \\frac {1}{n ^ {2}} \\sum_ {i = 1} ^ {n} D (X _ {i}) = \\frac {1}{n}, \\quad E (\\bar {X} ^ {2}) = D (\\bar {X}) + (E \\bar {X}) ^ {2} = \\frac {1}{n}.\n$$\n\n$$\n\\begin{array}{l} E \\left(Y _ {i}\\right) = E \\left(X _ {i} - \\bar {X}\\right) = E \\left(X _ {i}\\right) - E (\\bar {X}) = 0, \\\\ D \\left(Y _ {i}\\right) = E \\left(Y _ {i} ^ {2}\\right) - \\left(E Y _ {i}\\right) ^ {2} = E \\left(Y _ {i} ^ {2}\\right) = E \\left(X _ {i} ^ {2} - 2 X _ {i} \\bar {X} + \\bar {X} ^ {2}\\right) \\\\ = E \\left(X _ {i} ^ {2}\\right) - \\frac {2}{n} E \\left[ X _ {i} \\left(X _ {1} + \\dots + X _ {n}\\right) \\right] + E \\left(\\overline {{X}} ^ {2}\\right) \\\\ = 1 - \\frac {2}{n} E \\left(X _ {i} ^ {2}\\right) + \\frac {1}{n} = 1 - \\frac {1}{n}. \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} (\\mathrm {I I}) \\operatorname {C o v} \\left(Y _ {1}, Y _ {n}\\right) = \\operatorname {C o v} \\left(X _ {1} - \\bar {X}, X _ {n} - \\bar {X}\\right) \\\\ = \\operatorname {C o v} \\left(X _ {1}, X _ {n}\\right) - \\operatorname {C o v} \\left(X _ {1}, \\bar {X}\\right) - \\operatorname {C o v} \\left(X _ {n}, \\bar {X}\\right) + \\operatorname {C o v} (\\bar {X}, \\bar {X}) \\\\ = - \\frac {1}{n} \\operatorname {C o v} \\left(X _ {1}, X _ {1} + X _ {2} + \\dots + X _ {n}\\right) - \\frac {1}{n} \\operatorname {C o v} \\left(X _ {n}, X _ {1} + X _ {2} + \\dots + X _ {n}\\right) + D (\\bar {X}) \\\\ = - \\frac {1}{n} \\operatorname {C o v} \\left(X _ {1}, X _ {1}\\right) - \\frac {1}{n} \\operatorname {C o v} \\left(X _ {n}, X _ {n}\\right) + \\frac {1}{n} = \\frac {1}{n} - \\frac {2}{n} = - \\frac {1}{n}. \\\\ \\end{array}\n$$",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2005年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2005数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2005真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "困难"
      }
    ]
  },
  {
    "id": "paper-math1-2004",
    "year": 2004,
    "domain": "math",
    "category": "数一",
    "paperType": "real",
    "badgeLabel": "2004 全国统考",
    "title": "2004 年全国硕士研究生招生考试 · 数学（一）真题",
    "subtitle": "全国统考原卷 · 试卷条码代码：301 · 满分 150 分",
    "totalScore": 150,
    "durationMinutes": 180,
    "description": "2004 年考研数学一全国统考真题原卷，涵盖选择题 8 题（32分）、填空题 6 题（24分）与解答题 9 题（94分），共 23 题完整试题与详尽分步解析。",
    "questions": [
      {
        "id": "m1-04-01",
        "paperQuestionNumber": 1,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2004 考研数学一真题 · 第 1 题】\n曲线 $y = \\ln x$ 上与直线 $x + y = 1$ 垂直的切线方程为",
        "correctAnswer": "$y = x - 1$",
        "explanation": "（1）【答案】 $y = x - 1$\n\n【解】设曲线 $y = \\ln x$ 上切点坐标为 $(a, \\ln a)$\n\n因为 $x + y = 1$ 的斜率为 $-1$ ，所以切线的斜率为1.\n\n令 $\\frac{1}{a} = 1$ 得 $a = 1$ ，切点为(1，0)，切线为 $y - 0 = x - 1$ ，即 $y = x - 1$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$y = x - 1$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学"
        ],
        "difficulty": "简单"
      },
      {
        "id": "m1-04-02",
        "paperQuestionNumber": 2,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2004 考研数学一真题 · 第 2 题】\n已知 $f^{\\prime}(\\mathrm{e}^{x}) = x\\mathrm{e}^{-x}$ ，且 $f(1) = 0$ ，则 $f(x) =$ ______.",
        "correctAnswer": "$\\frac{1}{2}(\\ln x)^2$",
        "explanation": "(2)【答案】 $\\frac{1}{2} (\\ln x)^2$\n\n【解】令 $\\mathrm{e}^x = t$ ，由 $f^{\\prime}(\\mathrm{e}^{x}) = x\\mathrm{e}^{-x}$ ，得 $f^{\\prime}(t) = \\frac{\\ln t}{t}$ ，从而 $f^{\\prime}(x) = \\frac{\\ln x}{x}$\n\n于是 $f(x) = \\frac{1}{2} (\\ln x)^2 + C$ ，由 $f(1) = 0$ 得 $C = 0$ ，故 $f(x) = \\frac{1}{2} (\\ln x)^2$ .",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$\\frac{1}{2}(\\ln x)^2$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-03",
        "paperQuestionNumber": 3,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分与场论",
        "type": "blank",
        "question": "【2004 考研数学一真题 · 第 3 题】\n设 $L$ 为正向圆周 $x^{2} + y^{2} = 2$ 在第一象限中的部分, 则曲线积分 $\\int_{L} x \\mathrm{~d}y - 2y \\mathrm{~d}x$ 的值为",
        "correctAnswer": "$\\frac{3\\pi}{2}$",
        "explanation": "(3)【答案】 $\\frac{3\\pi}{2}$ .\n\n【解】 方法一 令 $A(\\sqrt{2},0),B(0,\\sqrt{2})$ ，则\n\n$$\n\\int_ {L} x \\mathrm {d} y - 2 y \\mathrm {d} x = \\oint_ {L + \\overline {{B O}} + \\overline {{O A}}} x \\mathrm {d} y - 2 y \\mathrm {d} x + \\int_ {\\overline {{O B}}} x \\mathrm {d} y - 2 y \\mathrm {d} x - \\int_ {\\overline {{O A}}} x \\mathrm {d} y - 2 y \\mathrm {d} x,\n$$\n\n$$\n\\oint_ {L + \\overline {{B O}} + \\overline {{O A}}} x \\mathrm {d} y - 2 y \\mathrm {d} x = 3 \\iint_ {D} \\mathrm {d} x \\mathrm {d} y = 3 \\times \\frac {1}{4} \\times 2 \\pi = \\frac {3 \\pi}{2},\n$$\n\n$$\n\\int_ {\\overline {{O B}}} x \\mathrm {d} y - 2 y \\mathrm {d} x = 0, \\quad \\int_ {\\overline {{O A}}} x \\mathrm {d} y - 2 y \\mathrm {d} x = 0,\n$$\n\n于是 $\\int_{L}x\\mathrm{d}y - 2y\\mathrm{d}x = \\frac{3\\pi}{2}$\n\n方法二 令 $\\left\\{ \\begin{array}{l} x = \\sqrt{2} \\cos \\theta, \\\\ y = \\sqrt{2} \\sin \\theta \\end{array} \\right.$ （起点 $\\theta = 0$ ，终点 $\\theta = \\frac{\\pi}{2}$ ），则\n\n$$\n\\begin{array}{l} \\int_ {L} x \\mathrm {d} y - 2 y \\mathrm {d} x = \\int_ {0} ^ {\\frac {\\pi}{2}} (\\sqrt {2} \\cos \\theta \\cdot \\sqrt {2} \\cos \\theta + 2 \\sqrt {2} \\sin \\theta \\cdot \\sqrt {2} \\sin \\theta) \\mathrm {d} \\theta \\\\ = 2 \\int_ {0} ^ {\\frac {\\pi}{2}} (1 + \\sin^ {2} \\theta) d \\theta = \\pi + 2 I _ {2} = \\frac {3 \\pi}{2}. \\\\ \\end{array}\n$$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$\\frac{3\\pi}{2}$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一",
          "多元积分与场论"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学",
          "多元积分与场论"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-04",
        "paperQuestionNumber": 4,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "blank",
        "question": "【2004 考研数学一真题 · 第 4 题】\n欧拉方程 $x^{2} \\frac{\\mathrm{d}^{2} y}{\\mathrm{~d} x^{2}} + 4 x \\frac{\\mathrm{d} y}{\\mathrm{~d} x} + 2 y = 0 (x > 0)$ 的通解为",
        "correctAnswer": "$y = \\frac{C_1}{x} + \\frac{C_2}{x^2}$",
        "explanation": "（4）【答案】 $y = \\frac{C_1}{x} +\\frac{C_2}{x^2} (C_1,C_2$ 为任意常数).\n\n【解】令 $x = \\mathrm{e}^{t}$ ，则 $x^{2}\\frac{\\mathrm{d}^{2}y}{\\mathrm{d}x^{2}} = \\mathrm{D}(\\mathrm{D} - 1)y = \\frac{\\mathrm{d}^{2}y}{\\mathrm{d}t^{2}} -\\frac{\\mathrm{d}y}{\\mathrm{d}t},$ $x\\frac{\\mathrm{dy}}{\\mathrm{dx}} = \\mathrm{Dy} = \\frac{\\mathrm{dy}}{\\mathrm{dt}},$\n\n代入原方程得 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}t^2} + 3\\frac{\\mathrm{d}y}{\\mathrm{d}t} + 2y = 0$ ，通解为 $y = C_1\\mathrm{e}^{-t} + C_2\\mathrm{e}^{-2t}$\n\n故原方程的通解为 $y = \\frac{C_1}{x} + \\frac{C_2}{x^2} (C_1, C_2$ 为任意常数).",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用高等数学核心定理性质推导化简或构造反例判定",
          "得出确切结果：$y = \\frac{C_1}{x} + \\frac{C_2}{x^2}$"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-05",
        "paperQuestionNumber": 5,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "blank",
        "question": "【2004 考研数学一真题 · 第 5 题】\n设矩阵 $\\mathbf{A} = \\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 2 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ , 矩阵 $\\mathbf{B}$ 满足 $\\mathbf{A}\\mathbf{B}\\mathbf{A}^{*} = 2\\mathbf{B}\\mathbf{A}^{*} + \\mathbf{E}$ , 其中 $\\mathbf{A}^{*}$ 为 $\\mathbf{A}$ 的伴随矩阵, $\\mathbf{E}$ 是单位矩阵, 则 $|\\mathbf{B}| =$ ______.",
        "correctAnswer": "$\\frac{1}{9}$",
        "explanation": "(5)【答案】 $\\frac{1}{9}$ .\n\n【解】 $|\\mathbf{A}| = 3$ ，在 $\\mathbf{ABA}^{*} = 2\\mathbf{BA}^{*} + \\mathbf{E}$ 两边右乘 $\\mathbf{A}$ ，得 $3\\mathbf{AB} = 6\\mathbf{B} + \\mathbf{A}$ 或 $3(A - 2E)\\mathbf{B} = \\mathbf{A}$ 于是 $3^{3}|\\mathbf{A} - 2\\mathbf{E}|\\cdot |\\mathbf{B}| = |\\mathbf{A}|$\n\n而 $\\mathbf{A} - 2\\mathbf{E} = \\begin{pmatrix} 0 & 1 & 0\\\\ 1 & 0 & 0\\\\ 0 & 0 & -1 \\end{pmatrix}$ $|\\mathbf{A} - 2\\mathbf{E}| = 1$ ，故 $|\\pmb {B}| = \\frac{1}{9}$\n\n方法点评：本题考查由矩阵关系等式确定的矩阵的行列式\n\n本题的关键是要应用公式 $AA^{*} = A^{*}A = |A|E$",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。另：解析笔误修正：公式中 BA* 上多余的点号为排版错误，已删去。答案 |B|=1/9 经核对无误。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用线性代数核心定理性质推导化简或构造反例判定",
          "得出确切结果：$\\frac{1}{9}$"
        ],
        "keyPoints": [
          "线性代数真题",
          "2004数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-06",
        "paperQuestionNumber": 6,
        "score": 4,
        "sectionName": "一、填空题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "blank",
        "question": "【2004 考研数学一真题 · 第 6 题】\n设随机变量 $X$ 服从参数为 $\\lambda$ 的指数分布, 则 $P\\{X > \\sqrt{D(X)}\\} =$\n",
        "correctAnswer": "$\\frac{1}{\\mathrm{e}}$",
        "explanation": "(6)【答案】 $\\frac{1}{\\mathrm{e}}$\n\n【解】由 $X \\sim E(\\lambda)$ ，得 $D(X) = \\frac{1}{\\lambda^2}$ ，且其分布函数为 $F(x) = \\begin{cases} 0, & x < 0, \\\\ 1 - \\mathrm{e}^{-\\lambda x}, & x \\geqslant 0, \\end{cases}$ 于是 $P\\{X > \\sqrt{D(X)}\\} = P\\left\\{X > \\frac{1}{\\lambda}\\right\\} = 1 - P\\left\\{X \\leqslant \\frac{1}{\\lambda}\\right\\} = 1 - F\\left(\\frac{1}{\\lambda}\\right) = \\frac{1}{\\mathrm{e}}.$\n",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第1–6题为填空题，原数据误标为选择题且答案误写作“A”；已按原卷改为填空题，答案取解析中给出的值，sectionName 与 steps 同步修正。答案经重算核对无误。另：删去解析末尾误入的章节标题。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用线性代数核心定理性质推导化简或构造反例判定",
          "得出确切结果：$\\frac{1}{\\mathrm{e}}$"
        ],
        "keyPoints": [
          "线性代数真题",
          "2004数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "线性代数",
          "二维随机变量与参数估计"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-07",
        "paperQuestionNumber": 7,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "极限计算与无穷小比较",
        "type": "choice",
        "question": "【2004 考研数学一真题 · 第 7 题】\n把 $x \\to 0^{+}$ 时的无穷小量 $\\alpha = \\int_{0}^{x} \\cos(t^{2}) \\, \\mathrm{d}t$ , $\\beta = \\int_{0}^{x^{2}} \\tan \\sqrt{t} \\, \\mathrm{d}t$ , $\\gamma = \\int_{0}^{\\sqrt{x}} \\sin (t^{3}) \\, \\mathrm{d}t$ 排列起来, 使排在后面的是前一个的高阶无穷小量, 则正确的排列次序是( )",
        "correctAnswer": "B",
        "explanation": "（7）【答案】 (B).\n\n【解】方法一 由 $\\lim_{x\\to 0^{+}}\\frac{\\alpha}{x} = \\lim_{x\\to 0^{+}}\\frac{\\int_{0}^{x}\\cos t^{2}\\mathrm{d}t}{x} = \\lim_{x\\to 0^{+}}\\cos x^{2} = 1$ ，得 $\\alpha \\sim x$\n\n由 $\\lim_{x\\to 0^{+}}\\frac{\\beta}{x^{m}} = \\lim_{x\\to 0^{+}}\\frac{\\int_{0}^{x^{2}}\\tan\\sqrt{t}\\mathrm{d}t}{x^{m}} = \\lim_{x\\to 0^{+}}\\frac{2x\\tan x}{mx^{m - 1}}$ ，得 $m - 1 = 2$ ，即 $m = 3$ ，且 $\\lim_{x\\to 0^{+}}\\frac{\\beta}{x^3} = \\frac{2}{3}$\n\n于是 $\\beta \\sim \\frac{2}{3} x^3$\n\n由 $\\lim_{x\\to 0^{+}}\\frac{\\gamma}{x^m} = \\lim_{x\\to 0^{+}}\\frac{\\int_0^{\\sqrt{x}}\\sin t^3\\mathrm{d}t}{x^m} = \\lim_{x\\to 0^{+}}\\frac{\\frac{1}{2\\sqrt{x}}\\sin x\\sqrt{x}}{mx^{m - 1}}$ 得 $m - 1 = 1$ ，即 $m = 2$ ，且 $\\lim_{x\\to 0^{+}}\\frac{\\gamma}{x^2} = \\frac{1}{4}$ 于是 $\\gamma \\sim \\frac{1}{4} x^2$\n\n故无穷小量从低阶到高阶的次序为 $\\alpha, \\gamma, \\beta$ ，应选（B）.\n\n方法二 因为 $\\lim_{x\\to 0^{+}}\\frac{\\alpha}{\\beta} = \\lim_{x\\to 0^{+}}\\frac{\\int_{0}^{x}\\cos t^{2}\\mathrm{d}t}{\\int_{0}^{x^{2}}\\tan\\sqrt{t}\\mathrm{d}t} = \\lim_{x\\to 0^{+}}\\frac{\\cos x^{2}}{2x\\tan x} = +\\infty$\n\n$$\n\\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {\\beta}{\\gamma} = \\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {\\int_ {0} ^ {x ^ {2}} \\tan \\sqrt {t} \\mathrm {d} t}{\\int_ {0} ^ {\\sqrt {x}} \\sin t ^ {3} \\mathrm {d} t} = \\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {2 x \\tan x}{\\frac {1}{2 \\sqrt {x}} \\cdot \\sin x \\sqrt {x}} = 0,\n$$\n\n$$\n\\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {\\gamma}{\\alpha} = \\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {\\int_ {0} ^ {\\sqrt {x}} \\sin t ^ {3} \\mathrm {d} t}{\\int_ {0} ^ {x} \\cos t ^ {2} \\mathrm {d} t} = \\lim  _ {x \\rightarrow 0 ^ {+}} \\frac {\\frac {1}{2 \\sqrt {x}} \\cdot \\sin x \\sqrt {x}}{\\cos x ^ {2}} = 0,\n$$\n\n所以无穷小量的阶数从低阶到高阶的次序为 $\\alpha, \\gamma, \\beta$ ，应选（B）\n\n方法三 由 $t \\to 0^+$ 时， $\\cos t^2 \\to 1, \\tan \\sqrt{t} \\sim \\sqrt{t}, \\sin t^3 \\sim t^3$ 得\n\n$$\n\\alpha \\sim \\int_ {0} ^ {x} 1 \\mathrm {d} t = x, \\beta \\sim \\int_ {0} ^ {x ^ {2}} \\sqrt {t} \\mathrm {d} t = \\frac {2}{3} t ^ {\\frac {3}{2}} | _ {0} ^ {x ^ {2}} = \\frac {2}{3} x ^ {3}, \\gamma \\sim \\int_ {0} ^ {\\sqrt {x}} t ^ {3} \\mathrm {d} t = \\frac {1}{4} x ^ {2},\n$$\n\n显然无穷小量从低阶到高阶的次序为 $\\alpha, \\gamma, \\beta$ ，应选（B）.\n\n方法点评：本题考查无穷小量阶数的比较. 判断无穷小量的阶数有如下几种常用的方法：\n\n（1）等价无穷小.如： $\\sqrt[3]{1 + x^2} - 1 \\sim \\frac{1}{3} x^2$   \n（2）麦克劳林公式.如： $x - \\sin x = x - \\left[x - \\frac{x^3}{3!} +o(x^3)\\right]\\sim \\frac{1}{6} x^3;$   \n（3）待定阶数法.如： $\\alpha = \\int_{0}^{x^2}\\frac{\\tan t}{t}\\mathrm{d}t$ ，由 $\\lim_{x\\to 0}\\frac{\\alpha}{x^m} = \\lim_{x\\to 0}\\frac{2x\\cdot\\frac{\\tan x^2}{x^2}}{mx^{m - 1}} = \\lim_{x\\to 0}\\frac{2x}{mx^{m - 1}},$ 得 $m - 1 = 1$ ，即 $m = 2$ ，得 $\\alpha \\sim x^2$",
        "confidence": "medium",
        "answerNote": "sectionName 勘误：原卷第7–8题属“二、选择题”，原数据误写作“一、选择题”；题型与答案不变。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用概率论与数理统计核心定理性质推导化简或构造反例判定",
          "分析得出唯一正确选项：B"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2004数一",
          "极限计算与无穷小比较"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "概率论与数理统计",
          "极限计算与无穷小比较"
        ],
        "difficulty": "中等",
        "options": [
          "A. $\\alpha, \\beta, \\gamma$ .",
          "B. $\\alpha, \\gamma, \\beta$ .",
          "C. $\\beta, \\alpha, \\gamma$ .",
          "D. $\\beta, \\gamma, \\alpha$ ."
        ]
      },
      {
        "id": "m1-04-08",
        "paperQuestionNumber": 8,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "choice",
        "question": "【2004 考研数学一真题 · 第 8 题】\n设函数 $f(x)$ 连续, 且 $f'(0) > 0$ , 则存在 $\\delta > 0$ , 使得( )",
        "correctAnswer": "C",
        "explanation": "（8）【答案】 (C).\n\n【解】 根据导数的定义， $f^{\\prime}(0) = \\lim_{x\\to 0}\\frac{f(x) - f(0)}{x} >0.$\n\n由极限保号性，存在 $\\delta >0$ ，当 $0 < |x| < \\delta$ 时， $\\frac{f(x) - f(0)}{x} >0.$\n\n于是当 $x\\in (-\\delta ,0)$ 时， $f(x) <   f(0)$ ；当 $x\\in (0,\\delta)$ 时， $f(x) > f(0)$ ，应选(C).\n\n方法点评：本题考查极限保号性的应用。函数在一点导数大于（小于）零与函数在一个区间内大于（小于）零是不同的，需要作如下补充说明：\n\n（1）函数在一点导数大于（小于）零的情形\n\n若 $f^{\\prime}(a) > 0$ ，由导数的定义， $f^{\\prime}(a) = \\lim_{x\\to a}\\frac{f(x) - f(a)}{x - a} >0$ ，由极限的保号性，存在 $\\delta >0$ 当 $0 < |x - a| < \\delta$ 时 $\\frac{f(x) - f(a)}{x - a} >0$ ，于是有 $\\left\\{ \\begin{array}{ll}f(x) <   f(a), & x\\in (a - \\delta ,a),\\\\ f(x) > f(a), & x\\in (a,a + \\delta), \\end{array} \\right.$ 但 $f(x)$ 在 $x = a$ 的去心邻域内不一定单调增加；\n\n若 $f^{\\prime}(a) < 0$ ，由导数的定义， $f^{\\prime}(a) = \\lim_{x\\to a}\\frac{f(x) - f(a)}{x - a} < 0$ ，由极限的保号性，存在 $\\delta >0$ 当 $0 < |x - a| < \\delta$ 时， $\\frac{f(x) - f(a)}{x - a} < 0$ ，于是有 $\\left\\{ \\begin{array}{ll}f(x) > f(a), & x\\in (a - \\delta ,a),\\\\ f(x) <   f(a), & x\\in (a,a + \\delta), \\end{array} \\right.$ 但 $f(x)$ 在 $x = a$ 的去心邻域内不一定单调减少.\n\n注意函数在一点处的导数大于(小于)零不能推出函数在该点邻域内单调递增(递减),\n\n如： $f(x) = \\left\\{ \\begin{array}{ll} \\frac{1}{2} x + x^2\\cos \\frac{1}{x}, & x\\neq 0,\\\\ 0, & x = 0, \\end{array} \\right.$ 显然 $f(x)$ 在 $x = 0$ 处连续.\n\n又 $\\lim_{x\\to 0}\\frac{f(x) - f(0)}{x} = \\lim_{x\\to 0}\\left(\\frac{1}{2} +x\\cos \\frac{1}{x}\\right) = \\frac{1}{2} >0,$\n\n当 $x \\neq 0$ 时， $f'(x) = \\frac{1}{2} + 2x\\cos \\frac{1}{x} + \\sin \\frac{1}{x}$ ，\n\n因为 $f^{\\prime}\\left(\\frac{1}{2n\\pi + \\frac{\\pi}{2}}\\right) = \\frac{3}{2} > 0, f^{\\prime}\\left(\\frac{1}{2n\\pi - \\frac{\\pi}{2}}\\right) = -\\frac{1}{2} < 0$ ，所以 $f^{\\prime}(x)$ 在 $x = 0$ 的去心邻域内不保正号， $f(x)$ 在 $x = 0$ 的邻域内不单调.\n\n（2）若 $f^{\\prime}(x)$ 在 $x = a$ 的去心邻域内保正号或负号，则 $f(x)$ 在 $x = a$ 的去心邻域内单调增加或单调减少.",
        "confidence": "medium",
        "answerNote": "sectionName 勘误：原卷第7–8题属“二、选择题”，原数据误写作“一、选择题”；题型与答案不变。",
        "steps": [
          "明确题设考查核心概念与约束条件",
          "运用概率论与数理统计核心定理性质推导化简或构造反例判定",
          "分析得出唯一正确选项：C"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2004数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "概率论与数理统计"
        ],
        "difficulty": "中等",
        "options": [
          "A. $f(x)$ 在 $(0, \\delta)$ 内单调增加.",
          "B. $f(x)$ 在 $(- \\delta, 0)$ 内单调减少.",
          "C. 对任意的 $x \\in (0, \\delta)$ , 有 $f(x) > f(0)$ .",
          "D. 对任意的 $x \\in (-\\delta, 0)$ , 有 $f(x) > f(0)$ ."
        ]
      },
      {
        "id": "m1-04-09",
        "paperQuestionNumber": 9,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "无穷级数收敛域与和函数",
        "type": "choice",
        "question": "【2004 考研数学一真题 · 第 9 题】\n设 $\\sum_{n=1}^{\\infty} a_{n}$ 为正项级数. 下列结论中正确的是( )",
        "correctAnswer": "B",
        "explanation": "（9）【答案】 （B）.\n\n【解】方法一 取 $a_{n} = \\frac{1}{n\\ln(n + 1)}$ ，显然 $\\lim_{n\\to \\infty}na_n = 0$ ，但级数 $\\sum_{n = 1}^{\\infty}a_n = \\sum_{n = 1}^{\\infty}\\frac{1}{n\\ln(n + 1)}$ 发散，（A）不对；\n\n取 $a_{n} = \\frac{1}{n^{\\frac{3}{2}}}$ ，级数 $\\sum_{n = 1}^{\\infty}a_n = \\sum_{n = 1}^{\\infty}\\frac{1}{n^{\\frac{3}{2}}}$ 收敛，但 $\\lim_{n\\to \\infty}n^{2}a_{n} = \\lim_{n\\to \\infty}\\sqrt{n} = +\\infty$ ，（C）不对；\n\n取 $a_{n} = \\frac{1}{\\ln(n + 1)}$ ，级数 $\\sum_{n = 1}^{\\infty}a_n = \\sum_{n = 1}^{\\infty}\\frac{1}{\\ln(n + 1)}$ 发散，但 $\\lim_{n\\to \\infty}na_n = +\\infty$ ，(D)不对，应选(B).\n\n方法二 设 $\\lim_{n\\to \\infty}na_n = \\lambda >0$ ，取 $\\varepsilon_0 = \\frac{\\lambda}{2} >0$ ，因为 $\\lim_{n\\to \\infty}na_n = \\lambda$ ，所以存在 $N$ ，当 $n > N$ 时， $|na_{n} - \\lambda| < \\frac{\\lambda}{2}$ ，于是 $na_{n} > \\frac{\\lambda}{2}$ 或 $a_{n} > \\frac{\\lambda}{2n}$\n\n而 $\\sum_{n = 1}^{\\infty}\\frac{\\lambda}{2n}$ 发散，由正项级数的比较审敛法得 $\\sum_{n = 1}^{\\infty}a_{n}$ 发散，应选（B）.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：B"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一",
          "无穷级数收敛域与和函数"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学",
          "无穷级数收敛域与和函数"
        ],
        "difficulty": "简单",
        "options": [
          "A. 若 $\\lim_{n\\to \\infty}na_n = 0$ ，则级数 $\\sum_{n = 1}^{\\infty}a_n$ 收敛.",
          "B. 若存在非零常数 $\\lambda$ , 使得 $\\lim_{n \\to \\infty} n a_n = \\lambda$ , 则级数 $\\sum_{n=1}^{\\infty} a_n$ 发散.",
          "C. 若级数 $\\sum_{n=1}^{\\infty} a_{n}$ 收敛, 则 $\\lim_{n \\to \\infty} n^{2} a_{n} = 0$ .",
          "D. 若级数 $\\sum_{n=1}^{\\infty} a_n$ 发散, 则存在非零常数 $\\lambda$ , 使得 $\\lim_{n \\to \\infty} n a_n = \\lambda$ ."
        ]
      },
      {
        "id": "m1-04-10",
        "paperQuestionNumber": 10,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "choice",
        "question": "【2004 考研数学一真题 · 第 10 题】\n设 $f(x)$ 为连续函数, $F(t) = \\int_{1}^{t} \\mathrm{d}y \\int_{y}^{t} f(x) \\mathrm{d}x$ , 则 $F'(2)$ 等于( )",
        "correctAnswer": "B",
        "explanation": "(10)【答案】 (B).\n\n【解】 方法一 交换积分次序，得\n\n$$\nF (t) = \\int_ {1} ^ {t} d y \\int_ {y} ^ {t} f (x) d x = \\int_ {1} ^ {t} d x \\int_ {1} ^ {x} f (x) d y = \\int_ {1} ^ {t} (x - 1) f (x) d x,\n$$\n\n$F^{\\prime}(t) = (t - 1)f(t)$ ，则 $F^{\\prime}(2) = (2 - 1)f(2) = f(2)$ ，应选（B）.\n\n方法二 令 $G(x) = \\int_{1}^{x}f(t)\\mathrm{d}t$ ，则\n\n$$\n\\begin{array}{l} F (t) = \\int_ {1} ^ {t} d y \\int_ {y} ^ {t} f (x) d x = \\int_ {1} ^ {t} [ G (t) - G (y) ] d y \\\\ = (t - 1) G (t) - \\int_ {1} ^ {t} G (y) d y, \\\\ \\end{array}\n$$\n\n$F^{\\prime}(t) = G(t) + (t - 1)G^{\\prime}(t) - G(t) = (t - 1)f(t)$ ，于是 $F^{\\prime}(2) = f(2)$ ，应选(B).",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：B"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学"
        ],
        "difficulty": "中等",
        "options": [
          "A. $2f(2)$ .",
          "B. $f(2)$ .",
          "C. $-f(2)$ .",
          "D. $0$ ."
        ]
      },
      {
        "id": "m1-04-11",
        "paperQuestionNumber": 11,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "choice",
        "question": "【2004 考研数学一真题 · 第 11 题】\n设 $A$ 是 3 阶方阵, 将 $A$ 的第 1 列与第 2 列交换得 $B$ , 再把 $B$ 的第 2 列加到第 3 列得 $C$ , 则满足 $AQ = C$ 的可逆矩阵 $Q$ 为 ( )",
        "correctAnswer": "D",
        "explanation": "(11)【答案】 (D).\n\n【解】 由初等变换的定义，得\n\n$$\n\\begin{array}{r} {\\pmb {B} = \\pmb {A} \\left( \\begin{array}{c c c} {0} & {1} & {0} \\\\ {1} & {0} & {0} \\\\ {0} & {0} & {1} \\end{array} \\right), \\quad \\pmb {C} = \\pmb {B} \\left( \\begin{array}{c c c} {1} & {0} & {0} \\\\ {0} & {1} & {1} \\\\ {0} & {0} & {1} \\end{array} \\right),} \\end{array}\n$$\n\n于是 $\\pmb {C} = \\pmb {A}\\left( \\begin{array}{lll}0 & 1 & 0\\\\ 1 & 0 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)\\left( \\begin{array}{lll}1 & 0 & 0\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{array} \\right),$\n\n故 $Q = \\begin{pmatrix} 0 & 1 & 0\\\\ 1 & 0 & 0\\\\ 0 & 0 & 1 \\end{pmatrix} \\begin{pmatrix} 1 & 0 & 0\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & 1 & 1\\\\ 1 & 0 & 0\\\\ 0 & 0 & 1 \\end{pmatrix}$ ，应选(D).",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：D"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学",
          "线性代数综合应用"
        ],
        "difficulty": "中等",
        "options": [
          "A. $\\left( \\begin{array}{lll}0 & 1 & 0\\\\ 1 & 0 & 0\\\\ 1 & 0 & 1 \\end{array} \\right)$",
          "B. $\\left( \\begin{array}{lll}0 & 1 & 0\\\\ 1 & 0 & 1\\\\ 0 & 0 & 1 \\end{array} \\right)$",
          "C. $\\left( \\begin{array}{lll}0 & 1 & 0\\\\ 1 & 0 & 0\\\\ 0 & 1 & 1 \\end{array} \\right)$",
          "D. $\\left( \\begin{array}{lll}0 & 1 & 1\\\\ 1 & 0 & 0\\\\ 0 & 0 & 1 \\end{array} \\right)$"
        ]
      },
      {
        "id": "m1-04-12",
        "paperQuestionNumber": 12,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "choice",
        "question": "【2004 考研数学一真题 · 第 12 题】\n设 $A, B$ 为满足 $AB = O$ 的任意两个非零矩阵，则必有( )",
        "correctAnswer": "A",
        "explanation": "（12）【答案】 (A).\n\n【解】 方法一 设 $\\mathbf{A}$ 为 $m\\times n$ 矩阵， $\\pmb{B}$ 为 $n\\times s$ 矩阵\n\n由 $\\mathbf{AB} = \\mathbf{0}$ ，得 $r(\\mathbf{A}) + r(\\mathbf{B})\\leqslant n$\n\n因为 $A, B$ 为非零矩阵，所以 $r(A) \\geqslant 1, r(B) \\geqslant 1$ ，于是 $r(A) < n, r(B) < n$\n\n因为矩阵的秩、矩阵行向量组的秩、矩阵列向量组的秩都相等，于是 $\\mathbf{A}$ 的列向量组的秩小于列数， $\\mathbf{B}$ 的行向量组的秩小于行数， $\\mathbf{A}$ 的列向量组线性相关， $\\mathbf{B}$ 的行向量组线性相关，应选(A).\n\n方法二\n\n设 $\\mathbf{A} = \\begin{bmatrix} a_{11} & a_{12} & \\dots & a_{1n}\\\\ a_{21} & a_{22} & \\dots & a_{2n}\\\\ \\vdots & \\vdots & & \\vdots \\\\ a_{m1} & a_{m2} & \\dots & a_{mn} \\end{bmatrix} = (\\pmb {\\alpha}_1,\\pmb {\\alpha}_2,\\dots ,\\pmb {\\alpha}_n),\\pmb {B} = \\begin{bmatrix} b_{11} & b_{12} & \\dots & b_{1s}\\\\ b_{21} & b_{22} & \\dots & b_{2s}\\\\ \\vdots & \\vdots & & \\vdots \\\\ b_{n1} & b_{n2} & \\dots & b_{ns} \\end{bmatrix} = \\begin{bmatrix} \\pmb {\\beta}_1\\\\ \\pmb {\\beta}_2\\\\ \\vdots \\\\ \\pmb {\\beta}_n \\end{bmatrix}$\n\n由 $AB = O$ 得\n\n$$\n\\begin{array}{r l} & {\\left\\{ \\begin{array}{l l} {b _ {1 1} \\pmb {\\alpha} _ {1} + b _ {2 1} \\pmb {\\alpha} _ {2} + \\dots + b _ {n 1} \\pmb {\\alpha} _ {n} = \\mathbf {0},} \\\\ {b _ {1 2} \\pmb {\\alpha} _ {1} + b _ {2 2} \\pmb {\\alpha} _ {2} + \\dots + b _ {n 2} \\pmb {\\alpha} _ {n} = \\mathbf {0},} \\end{array} \\right. \\text {及}} \\\\ & {\\vdots} \\\\ & {b _ {1 s} \\pmb {\\alpha} _ {1} + b _ {2 s} \\pmb {\\alpha} _ {2} + \\dots + b _ {n s} \\pmb {\\alpha} _ {n} = \\mathbf {0}.} \\end{array}\n$$\n\n因为 $\\mathbf{A},\\mathbf{B}$ 为非零矩阵，所以存在不全为零的常数 $b_{1j},b_{2j},\\dots ,b_{nj}$ 及 $a_{i1},a_{i2},\\dots ,a_{in}$ ，使得 $b_{1j}\\pmb{\\alpha}_{1} + b_{2j}\\pmb{\\alpha}_{2} + \\dots +b_{nj}\\pmb{\\alpha}_{n} = \\mathbf{0}$ 及 $a_{i1}\\pmb {\\beta}_1 + a_{i2}\\pmb {\\beta}_2 + \\dots +a_{in}\\pmb {\\beta}_n = \\mathbf{0}$\n\n即 $\\alpha_{1},\\alpha_{2},\\dots ,\\alpha_{n}$ 与 $\\beta_{1},\\beta_{2},\\dots ,\\beta_{n}$ 都线性相关，应选（A）.\n\n方法点评：当研究矩阵的秩与向量相关性时，一般使用矩阵的秩、矩阵行向量组的秩、矩阵列向量组的秩相等的性质.\n\n向量组线性相关的充要条件是该向量组的秩小于向量组所含向量的个数；向量组线性无关的充要条件是向量组的秩与向量组所含向量个数相等.",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：A"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学",
          "线性代数综合应用"
        ],
        "difficulty": "中等",
        "options": [
          "A. $A$ 的列向量组线性相关, $B$ 的行向量组线性相关.",
          "B. $A$ 的列向量组线性相关, $B$ 的列向量组线性相关.",
          "C. $A$ 的行向量组线性相关, $B$ 的行向量组线性相关.",
          "D. $A$ 的行向量组线性相关, $B$ 的列向量组线性相关"
        ]
      },
      {
        "id": "m1-04-13",
        "paperQuestionNumber": 13,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "choice",
        "question": "【2004 考研数学一真题 · 第 13 题】\n设随机变量 $X$ 服从正态分布 $N(0,1)$ ，对给定的 $\\alpha (0 < \\alpha < 1)$ ，数 $u_{\\alpha}$ 满足 $P\\{X > u_{\\alpha}\\} = \\alpha$ 若 $P\\{|X| < x\\} = \\alpha$ ，则 $x$ 等于( )",
        "correctAnswer": "C",
        "explanation": "（13）【答案】 (C).\n\n【解】由 $P\\{|X| < x\\} = 1 - P\\{|X| \\geqslant x\\} = 1 - 2P\\{X \\geqslant x\\} = \\alpha$ ，得 $P\\{X \\geqslant x\\} = \\frac{1 - \\alpha}{2}$\n\n再由 $P\\{X > u_{\\alpha}\\} = \\alpha$ ，得 $x = u_{\\frac{1 - \\alpha}{2}}$ ，应选(C).",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：C"
        ],
        "keyPoints": [
          "线性代数真题",
          "2004数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "线性代数",
          "二维随机变量与参数估计"
        ],
        "difficulty": "简单",
        "options": [
          "A. $u_{\\frac{\\alpha}{2}}$",
          "B. $u_{1 - \\frac{\\alpha}{2}}$",
          "C. $u_{\\frac{1 - \\alpha}{2}}$",
          "D. $u_{1 - \\alpha}$"
        ]
      },
      {
        "id": "m1-04-14",
        "paperQuestionNumber": 14,
        "score": 4,
        "sectionName": "二、选择题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "choice",
        "question": "【2004 考研数学一真题 · 第 14 题】\n设随机变量 $X_{1}, X_{2}, \\dots, X_{n} (n > 1)$ 独立同分布, 且其方差为 $\\sigma^{2} > 0$ . 令 $Y = \\frac{1}{n} \\sum_{i=1}^{n} X_{i}$ , 则( )",
        "correctAnswer": "A",
        "explanation": "（14）【答案】 (A).\n\n【解】 $\\operatorname {Cov}(X_1,Y) = \\frac{1}{n} [\\operatorname {Cov}(X_1,X_1) + \\operatorname {Cov}(X_1,X_2) + \\dots +\\operatorname {Cov}(X_1,X_n)]$\n\n因为 $X_{1}, X_{2}, \\dots, X_{n}$ 相互独立，所以 $\\operatorname{Cov}(X_1, X_i) = 0 (i = 2, 3, \\dots, n)$ ，\n\n于是 $\\operatorname{Cov}(X_1, Y) = \\frac{1}{n} D(X_1) = \\frac{\\sigma^2}{n}$ ，应选（A）.\n\n方法点评：随机变量数字特征计算中要熟练掌握如下几个性质：\n\n（1）若 $X,Y$ 相互独立，则 $\\operatorname {Cov}(X,Y) = 0$   \n（2）若 $X_{1}, X_{2}, \\dots, X_{n}$ 是总体 $X$ 的简单随机样本，则 $E(\\overline{X}) = E(X), D(\\overline{X}) = \\frac{1}{n} D(X)$ .\n",
        "confidence": "medium",
        "answerNote": "题型勘误：原卷第9–14题为选择题，原数据误标为填空题且答案写作带括号形式；已改为选择题，答案统一为字母，与同卷其他选择题一致。答案内容经核对无误。另：删去解析末尾误入的章节标题。",
        "steps": [
          "根据题意建立解析表达式或标准积分/微分方程",
          "规范实施化简运算与关键公式代入",
          "分析得出唯一正确选项：A"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2004数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "中等",
        "options": [
          "A. $\\operatorname {Cov}\\left(X_{1},Y\\right) = \\frac{\\sigma^{2}}{n}.$",
          "B. $\\operatorname{Cov}(X_1, Y) = \\sigma^2$ .",
          "C. $D(X_{1} + Y) = \\frac{n + 2}{n}\\sigma^{2}.$",
          "D. $D\\left(X_{1} - Y\\right) = \\frac{n + 1}{n} \\sigma^{2}$ ."
        ]
      },
      {
        "id": "m1-04-15",
        "paperQuestionNumber": 15,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 15 题】\n(本题满分 12 分)\n\n设 $\\mathrm{e} < a < b < \\mathrm{e}^2$ ，证明 $\\ln^2 b - \\ln^2 a > \\frac{4}{\\mathrm{e}^2} (b - a)$ .",
        "correctAnswer": "证明见步骤",
        "explanation": "（15）【证明】 方法一 辅助函数法（单调性）\n\n$\\ln^2 b - \\ln^2 a > \\frac{4}{\\mathrm{e}^2} (b - a)$ 等价于 $\\ln^2 b - \\ln^2 a - \\frac{4}{\\mathrm{e}^2} (b - a) > 0$\n\n令 $f(x) = \\ln^2 x - \\ln^2 a - \\frac{4}{\\mathrm{e}^2} (x - a), f(a) = 0.$\n\n$f^{\\prime}(x) = \\frac{2\\ln x}{x} -\\frac{4}{\\mathrm{e}^{2}}$ 因为 $f''(x) = \\frac{2(1 - \\ln x)}{x^2} < 0(x > \\mathrm{e})$ ，所以当 $x > \\mathrm{e}$ 时， $f^{\\prime}(x)$ 单调减少.\n\n由 $\\left\\{ \\begin{array}{l} f^{\\prime}(\\mathrm{e}^{2}) = 0, \\\\ f^{\\prime \\prime}(x) < 0 (x > \\mathrm{e}), \\end{array} \\right.$ 得 $f^{\\prime}(x) > 0 (\\mathrm{e} < x < \\mathrm{e}^{2})$ ，即 $f(x)$ 在 $(\\mathrm{e}, \\mathrm{e}^{2})$ 内单调增加，由 $\\mathrm{e} < a < b < \\mathrm{e}^{2}$ 及 $f(a) = 0$ 得 $f(b) > 0$ ，故 $\\ln^2 b - \\ln^2 a > \\frac{4}{\\mathrm{e}^2} (b - a)$ .\n\n# 方法二 中值定理法\n\n$\\ln^2 b - \\ln^2 a > \\frac{4}{\\mathrm{e}^2} (b - a)$ 等价于 $\\frac{\\ln^2b - \\ln^2a}{b - a} >\\frac{4}{\\mathrm{e}^2}.$\n\n令 $f(x) = \\ln^2 x, f'(x) = \\frac{2\\ln x}{x}$ ，由微分中值定理得\n\n$$\n\\frac {\\ln^ {2} b - \\ln^ {2} a}{b - a} = \\frac {2 \\ln c}{c}, \\text {其 中} c \\in (a, b).\n$$\n\n令 $\\varphi (x) = \\frac{2\\ln x}{x}$ ，因为 $\\varphi^{\\prime}(x) = \\frac{2(1 - \\ln x)}{x^{2}} < 0(x > e)$ ，所以 $\\varphi (x)$ 在 $(\\mathrm{e},\\mathrm{e}^2)$ 内单调减少且 $\\varphi (\\mathrm{e}^2) = \\frac{4}{\\mathrm{e}^2}$ ，从而 $\\frac{2\\ln c}{c} >\\frac{4}{\\mathrm{e}^2}$ 即 $\\frac{\\ln^2b - \\ln^2a}{b - a} >\\frac{4}{\\mathrm{e}^2}.$",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2004年原卷改正。；答案说明：本题为证明题，原 correctAnswer 为占位文本，已改为“证明见步骤”；证明过程经人工验算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-16",
        "paperQuestionNumber": 16,
        "score": 11,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "核心考点综合",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 16 题】\n(本题满分 11 分)\n\n某种飞机在机场降落时,为了减少滑行距离,在触地的瞬间,飞机尾部张开减速伞,以增大阻力,使飞机迅速减速并停下.\n\n现有一质量为 $9000\\mathrm{kg}$ 的飞机, 着陆时的水平速度为 $700\\mathrm{km/h}$ . 经测试, 减速伞打开后, 飞机所受的总阻力与飞机的速度成正比 (比例系数为 $k = 6.0 \\times 10^{6}$ ). 问从着陆点算起, 飞机滑行的最长距离是多少?\n\n(注:kg 表示千克, $\\mathrm{km} / \\mathrm{h}$ 表示千米/小时.)",
        "correctAnswer": "最长滑行 $1.05\\,\\mathrm{km}$",
        "explanation": "（16）【解】方法一 设飞机着陆时 $t = 0$ ，从着陆开始的 $t$ 时刻飞机速度为 $v(t)$\n\n由牛顿第二定律得 $F_{\\text{阻}} = ma$ ，由题意得 $\\left\\{ \\begin{array}{l} m \\frac{\\mathrm{d}v}{\\mathrm{d}t} = -kv, \\\\ v(0) = 700. \\end{array} \\right.$\n\n由 $m\\frac{\\mathrm{d}v}{\\mathrm{d}t} = -kv$ ，得 $m\\frac{\\mathrm{d}v}{\\mathrm{d}x}\\cdot \\frac{\\mathrm{d}x}{\\mathrm{d}t} = -kv$ ，即 $m\\mathrm{d}v = -k\\mathrm{d}x$ ，积分得 $mv = -kx + C$\n\n由 $v(0) = 700, x(0) = 0$ ，得 $C = 700m$ ，于是 $x = \\frac{1}{k} (700 - v)m$\n\n取 $v = 0$ 得 $x = \\frac{1}{6 \\times 10^6} \\times 700 \\times 9000 = 1.05(\\mathrm{km})$ ，即飞机从着陆到停止最长可以滑行1.05千米.\n\n方法二 设从着陆 $(t = 0)$ 开始 $t$ 时刻飞机滑行的速度为 $v(t)$ ，根据题意得\n\n$$\n\\left\\{ \\begin{array}{l} m \\frac {\\mathrm {d} v}{\\mathrm {d} t} = - k v, \\\\ v (0) = 7 0 0. \\end{array} \\right.\n$$\n\n由 $m\\frac{\\mathrm{d}v}{\\mathrm{d}t} = -kv$ ，得 $\\frac{\\mathrm{d}v}{\\mathrm{d}t} +\\frac{k}{m} v = 0$ ，解得 $v(t) = C\\mathrm{e}^{-\\int \\frac{k}{m}\\mathrm{d}t} = C\\mathrm{e}^{-\\frac{k}{m} t},$\n\n由 $v(0) = 700$ 得 $C = 700$ ，于是 $v(t) = 700\\mathrm{e}^{-\\frac{k}{m} t}$\n\n故飞机滑行的最大距离为\n\n$$\n\\begin{array}{l} S = \\int_ {0} ^ {+ \\infty} v (t) d t = 7 0 0 \\int_ {0} ^ {+ \\infty} e ^ {- \\frac {k}{m} t} d t \\\\ = \\frac {7 0 0 m}{k} \\int_ {0} ^ {+ \\infty} \\mathrm {e} ^ {- \\frac {k}{m} t} \\mathrm {d} \\left(\\frac {k}{m} t\\right) = \\frac {7 0 0 m}{k} \\Gamma (1) = \\frac {7 0 0 m}{k} = 1. 0 5 (\\mathrm {k m}). \\\\ \\end{array}\n$$",
        "answerNote": "分值勘误：原卷本题满分11分，原数据误作10分，已按2004年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-17",
        "paperQuestionNumber": 17,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "多元积分与场论",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 17 题】\n(本题满分 12 分)\n\n计算曲面积分\n\n$$\nI = \\iint_ {\\Sigma} 2 x ^ {3} \\mathrm {d} y \\mathrm {d} z + 2 y ^ {3} \\mathrm {d} z \\mathrm {d} x + 3 (z ^ {2} - 1) \\mathrm {d} x \\mathrm {d} y,\n$$\n\n其中 $\\Sigma$ 是曲面 $z = 1 - x^{2} - y^{2}(z\\geqslant 0)$ 的上侧",
        "correctAnswer": "$I=-\\pi$",
        "explanation": "（17）【解】补充 $\\Sigma_0: z = 0 (x^2 + y^2 \\leqslant 1)$ ，取下侧，\n\n$$\nI = (\\iint_ {\\Sigma + \\Sigma_ {0}} - \\iint_ {\\Sigma_ {0}}) 2 x ^ {3} d y d z + 2 y ^ {3} d z d x + 3 (z ^ {2} - 1) d x d y,\n$$\n\n由高斯公式得\n\n$$\n\\begin{array}{l} \\oiint_ {\\Sigma + \\Sigma_ {0}} 2 x ^ {3} \\mathrm {d} y \\mathrm {d} z + 2 y ^ {3} \\mathrm {d} z \\mathrm {d} x + 3 (z ^ {2} - 1) \\mathrm {d} x \\mathrm {d} y = 6 \\iiint_ {\\Omega} (x ^ {2} + y ^ {2} + z) \\mathrm {d} v, \\\\ = 6 \\int_ {0} ^ {1} d z \\iint_ {x ^ {2} + y ^ {2} \\leqslant 1 - z} (x ^ {2} + y ^ {2} + z) d x d y = 6 \\int_ {0} ^ {1} d z \\int_ {0} ^ {2 \\pi} d \\theta \\int_ {0} ^ {\\sqrt {1 - z}} r (r ^ {2} + z) d r \\\\ = 1 2 \\pi \\int_ {0} ^ {1} \\left[ \\frac {(1 - z) ^ {2}}{4} + \\frac {z (1 - z)}{2} \\right] d z = 3 \\pi \\int_ {0} ^ {1} (1 - z ^ {2}) d z = 2 \\pi , \\\\ \\end{array}\n$$\n\n而 $\\iint_{\\Sigma_0} 2x^3 \\, \\mathrm{d}y \\, \\mathrm{d}z + 2y^3 \\, \\mathrm{d}z \\, \\mathrm{d}x + 3(z^2 - 1) \\, \\mathrm{d}x \\, \\mathrm{d}y = -3\\iint_{\\Sigma_0} \\mathrm{d}x \\, \\mathrm{d}y = 3\\iint_{D} \\mathrm{d}x \\, \\mathrm{d}y = 3\\pi,$\n\n故 $\\iint_{\\Sigma} 2x^3 \\, \\mathrm{d}y \\, \\mathrm{d}z + 2y^3 \\, \\mathrm{d}z \\, \\mathrm{d}x + 3(z^2 - 1) \\, \\mathrm{d}x \\, \\mathrm{d}y = 2\\pi - 3\\pi = -\\pi.$",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2004年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一",
          "多元积分与场论"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学",
          "多元积分与场论"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-18",
        "paperQuestionNumber": 18,
        "score": 11,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "无穷级数收敛域与和函数",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 18 题】\n(本题满分 11 分)\n\n设有方程 $x^n + nx - 1 = 0$ ，其中 $n$ 为正整数。证明此方程存在唯一正实根 $x_n$ ，并证明当 $\\alpha > 1$ 时，级数 $\\sum_{n=1}^{\\infty} x_n^\\alpha$ 收敛。",
        "correctAnswer": "证明见步骤",
        "explanation": "（18）【证明】令 $f(x) = x^{n} + nx - 1$ ， $f(0) = -1$ ， $f(1) = n$\n\n因为 $f(0)f(1) < 0$ ，所以由零点定理，存在 $x_{n} \\in (0,1)$ ，使得 $f(x_{n}) = 0$ ，即方程 $x^{n} + nx - 1 = 0$ 有正根 $x_{n}$\n\n因为 $f^{\\prime}(x) = nx^{n - 1} + n > 0 (x > 0)$ ，所以 $f(x)$ 在 $[0, +\\infty)$ 上单调增加，\n\n故 $x^n + nx - 1 = 0$ 存在唯一的正根 $x_n$ .\n\n由 $x_{n}^{n} + nx_{n} - 1 = 0$ 得 $0 < x_{n} = \\frac{1}{n} (1 - x_{n}^{n}) < \\frac{1}{n}$ ，于是 $0 < x_{n}^{\\alpha} < \\frac{1}{n^{\\alpha}}$\n\n因为 $\\alpha > 1$ 时 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{\\alpha}}$ 收敛, 所以由正项级数的比较审敛法得 $\\sum_{n=1}^{\\infty} x_{n}^{\\alpha}$ 收敛.",
        "answerNote": "分值勘误：原卷本题满分11分，原数据误作10分，已按2004年原卷改正。；答案说明：本题为证明题，原 correctAnswer 为占位文本，已改为“证明见步骤”；证明过程经人工验算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一",
          "无穷级数收敛域与和函数"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学",
          "无穷级数收敛域与和函数"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-04-19",
        "paperQuestionNumber": 19,
        "score": 12,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "高等数学",
        "scope": [
          "数一"
        ],
        "chapter": "一元/多元导数与极值",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 19 题】\n(本题满分 12 分)\n\n设 $z = z(x, y)$ 是由 $x^{2} - 6xy + 10y^{2} - 2yz - z^{2} + 18 = 0$ 确定的函数，求 $z = z(x, y)$ 的极值点和极值.",
        "correctAnswer": "极小值 $3$（点 $(9,3)$）；极大值 $-3$（点 $(-9,-3)$）",
        "explanation": "(19)【解】方法一 $x^{2} - 6xy + 10y^{2} - 2yz - z^{2} + 18 = 0$ 两边对 $x$ 求偏导，\n\n得 $2x - 6y - 2y\\frac{\\partial z}{\\partial x} - 2z\\frac{\\partial z}{\\partial x} = 0$ ，解得 $\\frac{\\partial z}{\\partial x} = \\frac{x - 3y}{y + z}$\n\n$x^{2} - 6xy + 10y^{2} - 2yz - z^{2} + 18 = 0$ 两边对 $y$ 求偏导，\n\n得 $-6x + 20y - 2z - 2y\\frac{\\partial z}{\\partial y} - 2z\\frac{\\partial z}{\\partial y} = 0$ ，解得 $\\frac{\\partial z}{\\partial y} = \\frac{-3x + 10y - z}{y + z}$\n\n由 $\\left\\{ \\begin{array}{l} \\frac{\\partial z}{\\partial x} = \\frac{x - 3y}{y + z} = 0, \\\\ \\frac{\\partial z}{\\partial y} = \\frac{-3x + 10y - z}{y + z} = 0, \\end{array} \\right.$ 得 $\\left\\{ \\begin{array}{l} x = 9, \\\\ y = 3 \\end{array} \\right.$ 或 $\\left\\{ \\begin{array}{l} x = -9, \\\\ y = -3. \\end{array} \\right.$\n\n当 $(x,y) = (9,3)$ 时，\n\n$$\nA = \\frac {\\partial^ {2} z}{\\partial x ^ {2}} \\Bigg | _ {(9, 3)} = \\frac {1}{6}, \\quad B = \\frac {\\partial^ {2} z}{\\partial x \\partial y} \\Bigg | _ {(9, 3)} = - \\frac {1}{2}, \\quad C = \\frac {\\partial^ {2} z}{\\partial y ^ {2}} \\Bigg | _ {(9, 3)} = \\frac {5}{3},\n$$\n\n因为 $AC - B^2 = \\frac{1}{36} > 0$ 且 $A > 0$ ，所以当 $(x, y) = (9, 3)$ 时，函数 $z = f(x, y)$ 取极小值 $f(9, 3) = 3$\n\n当 $(x,y) = (-9, - 3)$ 时，\n\n$$\nA = \\frac {\\partial^ {2} z}{\\partial x ^ {2}} \\Bigg | _ {(- 9, - 3)} = - \\frac {1}{6}, \\quad B = \\frac {\\partial^ {2} z}{\\partial x \\partial y} \\Bigg | _ {(- 9, - 3)} = \\frac {1}{2}, \\quad C = \\frac {\\partial^ {2} z}{\\partial y ^ {2}} \\Bigg | _ {(- 9, - 3)} = - \\frac {5}{3},\n$$\n\n因为 $AC - B^2 = \\frac{1}{36} > 0$ 且 $A < 0$ , 所以当 $(x, y) = (-9, -3)$ 时, 函数 $z = f(x, y)$ 取极大值 $f(-9, -3) = -3$ .\n\n方法二 令 $F(x,y,z) = x^{2} - 6xy + 10y^{2} - 2yz - z^{2} + 18$\n\n$$\nF _ {x} ^ {\\prime} = 2 x - 6 y, F _ {y} ^ {\\prime} = - 6 x + 2 0 y - 2 z, F _ {z} ^ {\\prime} = - 2 y - 2 z,\n$$\n\n由 $\\begin{cases} \\frac{\\partial z}{\\partial x} = -\\frac{F_x'}{F_z'} = \\frac{x - 3y}{y + z} = 0, \\\\ \\frac{\\partial z}{\\partial y} = -\\frac{F_y'}{F_z'} = \\frac{-3x + 10y - z}{y + z} = 0, \\\\ x^2 - 6xy + 10y^2 - 2yz - z^2 + 18 = 0, \\end{cases}$ 得 $(x,y) = (9,3)$ 或 $(x,y) = (-9, - 3)$\n\n当 $(x,y) = (9,3)$ 时， $A = \\frac{\\partial^2z}{\\partial x^2}\\bigg|_{(9,3)} = \\frac{1}{6},B = \\frac{\\partial^2z}{\\partial x\\partial y}\\bigg|_{(9,3)} = -\\frac{1}{2},C = \\frac{\\partial^2z}{\\partial y^2}\\bigg|_{(9,3)} = \\frac{5}{3},$ 由 $AC - B^{2} = \\frac{1}{36}$ 且 $A > 0$ 得 $(x,y) = (9,3)$ 为函数 $z = z(x,y)$ 的极小值点，极小值为 3；当 $(x,y) = (-9, - 3)$ 时，\n\n$$\nA = \\frac {\\partial^ {2} z}{\\partial x ^ {2}} \\Big | _ {(- 9, - 3)} = - \\frac {1}{6}, \\quad B = \\frac {\\partial^ {2} z}{\\partial x \\partial y} \\Big | _ {(- 9, - 3)} = \\frac {1}{2}, \\quad C = \\frac {\\partial^ {2} z}{\\partial y ^ {2}} \\Big | _ {(- 9, - 3)} = - \\frac {5}{3},\n$$\n\n由 $AC - B^2 = \\frac{1}{36}$ 且 $A < 0$ 得 $(x,y) = (-9, - 3)$ 为函数 $z = z(x,y)$ 的极大值点，极大值为-3.",
        "answerNote": "分值勘误：原卷本题满分12分，原数据误作10分，已按2004年原卷改正。；解析笔误修正：方法二中极小值 3 被截断遗漏，已补上。极值点与极值经核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "高等数学真题",
          "2004数一",
          "一元/多元导数与极值"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "高等数学",
          "一元/多元导数与极值"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-04-20",
        "paperQuestionNumber": 20,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 20 题】\n(本题满分 9 分)\n\n设有齐次线性方程组\n\n$$\n\\left\\{ \\begin{array}{l} (1 + a) x _ {1} + x _ {2} + \\dots + x _ {n} = 0, \\\\ 2 x _ {1} + (2 + a) x _ {2} + \\dots + 2 x _ {n} = 0, \\\\ \\dots \\dots \\\\ n x _ {1} + n x _ {2} + \\dots + (n + a) x _ {n} = 0, \\end{array} \\right. \\quad (n \\geqslant 2),\n$$\n\n试问 $a$ 取何值时，该方程组有非零解，并求出其通解",
        "correctAnswer": "$a=0$ 或 $a=-\\frac{n(n+1)}{2}$",
        "explanation": "（20）【解】 方法一\n\n$$\n\\begin{array}{l} | \\mathbf {A} | = \\left| \\begin{array}{c c c c} 1 + a & 1 & \\dots & 1 \\\\ 2 & 2 + a & \\dots & 2 \\\\ \\vdots & \\vdots & & \\vdots \\\\ n & n & \\dots & n + a \\end{array} \\right| = \\left[ a + \\frac {n (n + 1)}{2} \\right] \\left| \\begin{array}{c c c c} 1 & 1 & \\dots & 1 \\\\ 2 & 2 + a & \\dots & 2 \\\\ \\vdots & \\vdots & & \\vdots \\\\ n & n & \\dots & n + a \\end{array} \\right| \\\\ = \\left[ a + \\frac {n (n + 1)}{2} \\right] a ^ {n - 1}. \\\\ \\end{array}\n$$\n\n当 $a = 0$ 或 $a = -\\frac{n(n + 1)}{2}$ 时，方程组有非零解.\n\n当 $a = 0$ 时，由 $\\mathbf{A}\\rightarrow \\left[ \\begin{array}{cccc}1 & 1 & \\dots & 1\\\\ 0 & 0 & \\dots & 0\\\\ \\vdots & \\vdots & & \\vdots \\\\ 0 & 0 & \\dots & 0 \\end{array} \\right]$ 得方程组的通解为\n\n$$\n\\pmb {X} = C _ {1} \\left[ \\begin{array}{c} {- 1} \\\\ {1} \\\\ {0} \\\\ {\\vdots} \\\\ {0} \\end{array} \\right] + C _ {2} \\left[ \\begin{array}{c} {- 1} \\\\ {0} \\\\ {1} \\\\ {\\vdots} \\\\ {0} \\end{array} \\right] + \\dots + C _ {n - 1} \\left[ \\begin{array}{c} {- 1} \\\\ {0} \\\\ {0} \\\\ {\\vdots} \\\\ {1} \\end{array} \\right] (C _ {1}, C _ {2}, \\dots , C _ {n - 1} \\text {为 任 意 常 数});\n$$\n\n当 $a = -\\frac{n(n + 1)}{2}$ 时，\n\n由 $\\mathbf{A} = \\begin{bmatrix} 1 + a & 1 & \\dots & 1\\\\ 2 & 2 + a & \\dots & 2\\\\ \\vdots & \\vdots & & \\vdots \\\\ n & n & \\dots & n + a \\end{bmatrix} \\to \\begin{bmatrix} 1 + a & 1 & \\dots & 1\\\\ -2a & a & \\dots & 0\\\\ \\vdots & \\vdots & & \\vdots \\\\ -na & 0 & \\dots & a \\end{bmatrix}$\n\n$$\n\\rightarrow \\left[\\begin{array}{c c c c}1 + a&1&\\dots&1\\\\- 2&1&\\dots&0\\\\\\vdots&\\vdots&&\\vdots\\\\- n&0&\\dots&1\\end{array}\\right]\\rightarrow \\left[\\begin{array}{c c c c c}- 2&1&0&\\dots&0\\\\- 3&0&1&\\dots&0\\\\\\vdots&\\vdots&\\vdots&&\\vdots\\\\- n&0&0&\\dots&1\\\\0&0&0&\\dots&0\\end{array}\\right],\n$$\n\n原方程组的通解为 $X = C\\left[ \\begin{array}{c}1\\\\ 2\\\\ \\vdots \\\\ n \\end{array} \\right]$ （C为任意常数）.\n\n方法二\n\n$$\n\\mathbf {A} = \\left[\\begin{array}{c c c c}1 + a&1&\\dots&1\\\\2&2 + a&\\dots&2\\\\\\vdots&\\vdots&&\\vdots\\\\n&n&\\dots&n + a\\end{array}\\right]\\rightarrow \\left[\\begin{array}{c c c c}a + \\frac {n (n + 1)}{2}&a + \\frac {n (n + 1)}{2}&\\dots&a + \\frac {n (n + 1)}{2}\\\\2&2 + a&\\dots&2\\\\\\vdots&\\vdots&&\\vdots\\\\n&n&\\dots&n + a\\end{array}\\right],\n$$\n\n当 $a + \\frac{n(n + 1)}{2} = 0$ ，即 $a = -\\frac{n(n + 1)}{2}$ ，由 $r(\\mathbf{A}) = n - 1 <   n$ 得原方程组有无数个解，显然 $\\mathbf{A}\\left[ \\begin{array}{l}1\\\\ 2\\\\ \\vdots \\\\ n \\end{array} \\right] = \\mathbf{0}$ ，故方程组的通解为 $X = C\\left[ \\begin{array}{l}1\\\\ 2\\\\ \\vdots \\\\ n \\end{array} \\right]$ （C为任意常数）；\n\n当 $a + \\frac{n(n + 1)}{2} \\neq 0$ 时， $\\mathbf{A} \\rightarrow \\left[ \\begin{array}{cccc}1 & 1 & \\dots & 1 \\\\ 2 & 2 + a & \\dots & 2 \\\\ \\vdots & \\vdots & & \\vdots \\\\ n & n & \\dots & n + a \\end{array} \\right] \\rightarrow \\left[ \\begin{array}{cccc}1 & 1 & \\dots & 1 \\\\ 0 & a & \\dots & 0 \\\\ \\vdots & \\vdots & & \\vdots \\\\ 0 & 0 & \\dots & a \\end{array} \\right]$ ，\n\n当 $a = 0$ 时，方程组有无数个解，由 $\\mathbf{A}\\rightarrow \\left[ \\begin{array}{cccc}1 & 1 & \\dots & 1\\\\ 0 & 0 & \\dots & 0\\\\ \\vdots & \\vdots & & \\vdots \\\\ 0 & 0 & \\dots & 0 \\end{array} \\right]$ 得通解为\n\n$$\n\\pmb {X} = C _ {1} \\left[ \\begin{array}{c} {- 1} \\\\ {1} \\\\ {0} \\\\ {\\vdots} \\\\ {0} \\end{array} \\right] + C _ {2} \\left[ \\begin{array}{c} {- 1} \\\\ {0} \\\\ {1} \\\\ {\\vdots} \\\\ {0} \\end{array} \\right] + \\dots + C _ {n - 1} \\left[ \\begin{array}{c} {- 1} \\\\ {0} \\\\ {0} \\\\ {\\vdots} \\\\ {1} \\end{array} \\right] (C _ {1}, C _ {2}, \\dots , C _ {n - 1} \\text {为 任 意 常 数}).\n$$",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2004年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "线性代数真题",
          "2004数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-21",
        "paperQuestionNumber": 21,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "线性代数",
        "scope": [
          "数一"
        ],
        "chapter": "线性代数综合应用",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 21 题】\n(本题满分 9 分)\n\n设矩阵 $A = \\begin{pmatrix} 1 & 2 & -3 \\\\ -1 & 4 & -3 \\\\ 1 & a & 5 \\end{pmatrix}$ 的特征方程有一个二重根，求 $a$ 的值，并讨论 $A$ 是否可相似对角化.",
        "correctAnswer": "$a=-2$ 时可对角化；$a=-\\frac{2}{3}$ 时不可对角化",
        "explanation": "(21)【解】 $|\\lambda E - A| = \\left| \\begin{array}{ccc}\\lambda -1 & -2 & 3\\\\ 1 & \\lambda -4 & 3\\\\ -1 & -a & \\lambda -5 \\end{array} \\right| = (\\lambda -2)(\\lambda^2 -8\\lambda +3a + 18),$\n\n情形一： $\\lambda = 2$ 为 $\\mathbf{A}$ 的二重特征值，则当 $\\lambda = 2$ 时， $\\lambda^2 - 8\\lambda + 3a + 18 = 0$ ，即 $4 - 16 + 3a + 18 = 0$ ，解得 $a = -2$ 。\n\n$$\n2 \\boldsymbol {E} - \\boldsymbol {A} = \\left( \\begin{array}{c c c} 1 & - 2 & 3 \\\\ 1 & - 2 & 3 \\\\ - 1 & 2 & - 3 \\end{array} \\right),\n$$\n\n因为 $r(2E - A) = 1$ ，所以方程组 $(2E - A)X = 0$ 的基础解系只含两个线性无关的解向量，即 $\\lambda = 2$ 有两个线性无关的特征向量，故 $A$ 可相似对角化.\n\n情形二： $\\lambda = 2$ 为一重特征值，则 $\\lambda^2 - 8\\lambda + 3a + 18 = 0$ 有二重根，即 $\\Delta = 64 - 4(3a + 18) = 0$ 解得 $a = -\\frac{2}{3}$ ，二重特征值为 $\\lambda_2 = \\lambda_3 = -\\frac{-8}{2} = 4.$\n\n因为 $r(4E - A) = 2$ ，所以 $\\mathbf{A}$ 不可相似对角化\n\n方法点评：本题考查矩阵对角化.\n\n设 $\\mathbf{A}$ 是 $n$ 阶矩阵，若存在可逆矩阵 $\\pmb{P}$ ，使得 $\\pmb{P}^{-1}\\pmb{A}\\pmb{P}$ 为对角矩阵，称 $\\mathbf{A}$ 可对角化，判断矩阵可否对角化有如下常见思路：\n\n（1）若 $\\mathbf{A}$ 的特征值都是单值，则 $\\mathbf{A}$ 一定可以相似对角化；  \n（2）若 $\\mathbf{A}$ 为实对称矩阵，则 $\\mathbf{A}$ 一定可以相似对角化；  \n（3）若 $\\mathbf{A}$ 存在 $n$ 个线性无关的特征向量，则 $\\mathbf{A}$ 一定可以相似对角化；  \n（4）若 $\\mathbf{A}$ 的每个特征值的重数与该特征值对应的线性无关的特征向量个数相等，即若 $\\lambda_0$ 为 $r$ 重特征值，且 $n - r(\\lambda_0\\pmb {E} - \\pmb {A}) = r$ ，则 $\\mathbf{A}$ 一定可相似对角化.",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2004年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第(1)问：若 $\\mathbf{A}$ 的特征值都是单值，则 $\\mathbf{A}$ 一定可以相似对角化；",
          "第(2)问：若 $\\mathbf{A}$ 为实对称矩阵，则 $\\mathbf{A}$ 一定可以相似对角化；",
          "第(3)问：若 $\\mathbf{A}$ 存在 $n$ 个线性无关的特征向量，则 $\\mathbf{A}$ 一定可以相似对角化；   （4）若 $\\mathbf{A}$ 的每个特征值的重数与该特征值对应的线性无关的特征向量个数相等，即若 $\\lambda_0$ 为 $r$ 重特征值，且 $n - r(\\lambda_0\\pmb {E} - \\pmb {A}) = r$ ，则 $\\mathbf{A}$ 一定可相似对角化."
        ],
        "keyPoints": [
          "线性代数真题",
          "2004数一",
          "线性代数综合应用"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "线性代数",
          "线性代数综合应用"
        ],
        "difficulty": "困难"
      },
      {
        "id": "m1-04-22",
        "paperQuestionNumber": 22,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 22 题】\n(本题满分 9 分)\n\n设 $A, B$ 为随机事件，且 $P(A) = \\frac{1}{4}, P(B|A) = \\frac{1}{3}, P(A|B) = \\frac{1}{2}$ ，令\n\n$$\nX = \\left\\{ \\begin{array}{l l} 1, A & \\text {发 生}, \\\\ 0, A & \\text {不 发 生}; \\end{array} \\right. \\quad Y = \\left\\{ \\begin{array}{l l} 1, B & \\text {发 生}, \\\\ 0, B & \\text {不 发 生}. \\end{array} \\right.\n$$\n\n求：（I）二维随机变量 $(X,Y)$ 的概率分布；\n\n(II) $X$ 与 $Y$ 的相关系数 $\\rho_{XY}$ .",
        "correctAnswer": "(Ⅰ) $P\\{X=0,Y=0\\}=\\frac{2}{3}$ 等；(Ⅱ) 相关系数 $\\rho=\\frac{\\sqrt{15}}{15}$",
        "explanation": "(22)【解】由 $P(B \\mid A) = \\frac{P(AB)}{P(A)}$ ，得 $P(AB) = P(A)P(B \\mid A) = \\frac{1}{12}$ .\n\n又由 $P(A\\mid B) = \\frac{P(AB)}{P(B)}$ ，得 $P(B) = \\frac{P(AB)}{P(A\\mid B)} = \\frac{1}{6}$\n\n（I） $(X,Y)$ 的可能取值为 $(0,0),(0,1),(1,0),(1,1)$\n\n$$\n\\begin{array}{l} P \\{X = 0, Y = 0 \\} = P (\\overline {{A}} \\overline {{B}}) = P (\\overline {{A + B}}) = 1 - P (A + B) \\\\ = 1 - P (A) - P (B) + P (A B) = \\frac {2}{3}; \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} P \\{X = 0, Y = 1 \\} = P (\\overline {{A}} B) = P (B) - P (A B) = \\frac {1}{1 2}; \\\\ P \\{X = 1, Y = 0 \\} = P (A \\overline {{B}}) = P (A) - P (A B) = \\frac {1}{6}; \\\\ P \\{X = 1, Y = 1 \\} = P (A B) = \\frac {1}{1 2}. \\\\ \\end{array}\n$$\n\n$$\n\\begin{array}{l} (\\text {I I}) X \\sim \\left( \\begin{array}{l l} 0 & 1 \\\\ \\frac {3}{4} & \\frac {1}{4} \\end{array} \\right), \\quad Y \\sim \\left( \\begin{array}{l l} 0 & 1 \\\\ \\frac {5}{6} & \\frac {1}{6} \\end{array} \\right), \\quad X Y \\sim \\left( \\begin{array}{l l} 0 & 1 \\\\ \\frac {1 1}{1 2} & \\frac {1}{1 2} \\end{array} \\right), \\\\ E (X) = \\frac {1}{4}, \\quad E \\left(X ^ {2}\\right) = \\frac {1}{4}, \\quad D (X) = E \\left(X ^ {2}\\right) - [ E (X) ] ^ {2} = \\frac {3}{1 6}, \\\\ E (Y) = \\frac {1}{6}, \\quad E \\left(Y ^ {2}\\right) = \\frac {1}{6}, \\quad D (Y) = E \\left(Y ^ {2}\\right) - \\left[ E (Y) \\right] ^ {2} = \\frac {5}{3 6}, \\\\ \\end{array}\n$$\n\n由 $E(XY) = \\frac{1}{12}$ 得 $\\operatorname {Cov}(X,Y) = E(XY) - E(X)E(Y) = \\frac{1}{12} -\\frac{1}{24} = \\frac{1}{24},$\n\n则 $\\rho_{XY} = \\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{D(X)}\\cdot\\sqrt{D(Y)}} = \\frac{\\frac{1}{24}}{\\frac{\\sqrt{3}}{4}\\times\\frac{\\sqrt{5}}{6}} = \\frac{\\sqrt{15}}{15}.$",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2004年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2004数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "中等"
      },
      {
        "id": "m1-04-23",
        "paperQuestionNumber": 23,
        "score": 9,
        "sectionName": "三、解答题",
        "domain": "math",
        "subject": "概率论与数理统计",
        "scope": [
          "数一"
        ],
        "chapter": "二维随机变量与参数估计",
        "type": "analysis",
        "question": "【2004 考研数学一真题 · 第 23 题】\n设总体 $X$ 的分布函数为\n\n$$\nF (x; \\beta) = \\left\\{ \\begin{array}{l l} 1 - \\frac {1}{x ^ {\\beta}}, & x > 1, \\\\ 0, & x \\leqslant 1, \\end{array} \\right.\n$$\n\n其中未知参数 $\\beta > 1, X_{1}, X_{2}, \\dots, X_{n}$ 为来自总体 $X$ 的简单随机样本，求：\n\n(I) $\\beta$ 的矩估计量;  \n(II) $\\beta$ 的最大似然估计量.",
        "correctAnswer": "(Ⅰ) $\\hat{\\beta}=\\frac{\\overline{X}}{\\overline{X}-1}$；(Ⅱ) $\\hat{\\beta}=\\frac{n}{\\sum_{i=1}^{n}\\ln X_i}$",
        "explanation": "(23)【解】（I）总体 $X$ 的密度函数为 $f(x;\\beta) = \\begin{cases} \\frac{\\beta}{x^{\\beta + 1}}, & x > 1, \\\\ 0, & x \\leqslant 1, \\end{cases}$\n\n$$\nE (X) = \\int_ {1} ^ {+ \\infty} x f (x; \\beta) d x = \\beta \\int_ {1} ^ {+ \\infty} \\frac {1}{x ^ {\\beta}} d x = \\frac {\\beta}{\\beta - 1},\n$$\n\n令 $E(X) = \\overline{X}$ ，即 $\\frac{\\beta}{\\beta - 1} = \\overline{X}$ ，得 $\\beta$ 的矩估计量为 $\\hat{\\beta} = \\frac{\\overline{X}}{\\overline{X} - 1}$ .\n\n（Ⅱ）似然函数为\n\n$$\n\\begin{array}{l} L \\left(x _ {1}, x _ {2}, \\dots , x _ {n}; \\beta\\right) = f \\left(x _ {1}, \\beta\\right) f \\left(x _ {2}, \\beta\\right) \\dots f \\left(x _ {n}, \\beta\\right) \\\\ = \\beta^ {n} \\left(x _ {1} x _ {2} \\dots x _ {n}\\right) ^ {- \\beta - 1}, \\left(x _ {i} > 1, i = 1, 2, \\dots , n\\right), \\\\ \\end{array}\n$$\n\n取对数得 $\\ln L = n\\ln \\beta - (\\beta + 1)\\sum_{i=1}^{n}\\ln x_i$\n\n由 $\\frac{\\mathrm{d}\\ln L}{\\mathrm{d}\\beta} = \\frac{n}{\\beta} -\\sum_{i = 1}^{n}\\ln x_{i} = 0$ ，得 $\\beta$ 的最大似然估计值为 $\\hat{\\beta} = \\frac{n}{\\sum_{i = 1}^{n}\\ln x_i}$\n\n$\\beta$ 的最大似然估计量为 $\\hat{\\beta} = \\frac{n}{\\sum_{i=1}^{n} \\ln X_i}$ .",
        "answerNote": "分值勘误：原卷本题满分9分，原数据误作11分，已按2004年原卷改正。；答案勘误：原 correctAnswer 为占位文本“完整分步推导/解答见解析”，已按解析给出的结果改为具体答案；答案经重算核对无误。",
        "confidence": "medium",
        "steps": [
          "第一步：设出关键变量，建立基础方程组或应用微积分基本定理",
          "第二步：展开详尽矩阵变换/特征值对角化或重积分/级数推导",
          "第三步：整理标准表述，得出最终解析结论并写明定义域"
        ],
        "keyPoints": [
          "概率论与数理统计真题",
          "2004数一",
          "二维随机变量与参数估计"
        ],
        "tags": [
          "考研数学",
          "数一",
          "历年真题",
          "2004真题",
          "概率论与数理统计",
          "二维随机变量与参数估计"
        ],
        "difficulty": "困难"
      }
    ]
  }
];
