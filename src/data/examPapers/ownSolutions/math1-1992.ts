/**
 * 1992 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1992_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1992-01": "对方程两边求导：$\\mathrm e^{x+y}(1+y')-\\sin(xy)(y+xy')=0$。整理得 $y'(\\mathrm e^{x+y}-x\\sin(xy))=y\\sin(xy)-\\mathrm e^{x+y}$，故 $y'=\\dfrac{e^{x+y}-y\\sin(xy)}{x\\sin(xy)-e^{x+y}}$（在分母非零、方程确定可微隐函数的点成立）。",
  "m1-1992-02": "$u=\\ln(x^2+y^2+z^2)$，$\\nabla u=\\left(\\frac{2x}{x^2+y^2+z^2},\\frac{2y}{x^2+y^2+z^2},\\frac{2z}{x^2+y^2+z^2}\\right)$。在 $M(1,2,-2)$ 处 $x^2+y^2+z^2=9$，故 $\\nabla u(M)=(2/9,4/9,-4/9)$。",
  "m1-1992-03": "由狄利克雷收敛定理，傅里叶级数在端点 $x=\\pi$ 处收敛于 $\\frac{f(\\pi^-)+f(-\\pi^+)}2=\\frac{(1+\\pi^2)+(-1)}2=\\pi^2/2$。",
  "m1-1992-04": "一阶线性方程：积分因子为 $\\mathrm e^{\\int\\tan x\\,\\mathrm dx}=\\frac1{\\cos x}$，得 $\\frac{\\mathrm d}{\\mathrm dx}\\left(\\frac{y}{\\cos x}\\right)=1$，故 $y=(x+C)\\cos x$，$C$ 为任意常数。",
  "m1-1992-05": "$A$ 的第 $i$ 行是 $a_i$ 乘以行向量 $(b_1,\\dots,b_n)$，即 $A=\\boldsymbol a\\boldsymbol b^{\\mathrm T}$，所有行成比例，故 $r(A)=1$。",
  "m1-1992-06": "$\\frac{x^2-1}{x-1}=x+1$。$x\\to1^+$ 时 $\\mathrm e^{1/(x-1)}\\to+\\infty$，函数趋于 $+\\infty$；$x\\to1^-$ 时 $\\mathrm e^{1/(x-1)}\\to0$，函数趋于 $0$。左右极限不等，极限不存在但不是 $\\infty$。选 D。",
  "m1-1992-07": "$1-\\cos\\frac{\\alpha}{n}\\sim\\frac{\\alpha^2}{2n^2}$，通项与 $\\frac1{n^2}$ 同阶，级数绝对收敛。选 C。",
  "m1-1992-08": "切向量为 $(1,-2t,3t^2)$。与平面平行当且仅当切向量与法向量 $(1,2,1)$ 垂直：$1-4t+3t^2=0$，解得 $t=\\frac13$ 或 $t=1$，共 $2$ 条切线。选 B。",
  "m1-1992-09": "$f(x)=3x^3+x^2|x|$，$f'(x)=9x^2+3x|x|$，$f''(x)=18x+6|x|$。$|x|$ 在 $0$ 处不可导，故 $f'''(0)$ 不存在；$f''(0)=0$ 存在。最高阶数为 $2$。选 C。",
  "m1-1992-10": "逐项检验：A 的行向量 $(-2,1,1)$ 与 $\\boldsymbol\\xi_1,\\boldsymbol\\xi_2$ 的内积均为 $0$（$-2+2=0$，$1-1=0$），故两者都是 $AX=0$ 的解。B、C、D 的某一行与 $\\boldsymbol\\xi_1$ 或 $\\boldsymbol\\xi_2$ 的内积不为 $0$。选 A。",
  "m1-1992-11": "分子 $\\mathrm e^x-\\sin x-1\\sim\\frac{x^2}2$（$\\mathrm e^x=1+x+\\frac{x^2}2+o(x^2)$，$\\sin x=x+o(x^2)$），分母 $1-\\sqrt{1-x^2}=\\frac{x^2}{1+\\sqrt{1-x^2}}\\sim\\frac{x^2}2$。故极限为 $1$。",
  "m1-1992-12": "记 $u=\\mathrm e^x\\sin y$，$v=x^2+y^2$，所有 $f$ 的导数在 $(u,v)=(e^x\\sin y,x^2+y^2)$ 处取值。$z_x=\\mathrm e^x\\sin y\\cdot f_u+2x\\cdot f_v$。再对 $y$ 求导：$\\frac{\\partial^2z}{\\partial x\\partial y}=\\frac12e^{2x}\\sin(2y)f_{11}+2e^x(y\\sin y+x\\cos y)f_{12}+e^x\\cos y\\,f_1+4xyf_{22}$。",
  "m1-1992-13": "换元 $t=x-2$：原积分 $=\\int_{-1}^1f(t)\\,\\mathrm dt=\\int_{-1}^0(1+t^2)\\,\\mathrm dt+\\int_0^1\\mathrm e^{-t}\\,\\mathrm dt=\\frac43+(1-\\mathrm e^{-1})=7/3-e^{-1}$。",
  "m1-1992-14": "特征根为 $1$ 与 $-3$，齐次通解为 $C_1\\mathrm e^{-3x}+C_2\\mathrm e^x$。右端 $\\mathrm e^{-3x}$ 与特征根 $-3$ 共振，设特解为 $Ax\\mathrm e^{-3x}$，代入得 $A=-\\frac14$。故通解为 $y=C_1e^{-3x}+C_2e^x-\\frac14xe^{-3x}$。",
  "m1-1992-15": "补圆盘 $z=0$、$x^2+y^2\\le a^2$（法向量向下）闭合上半球面。被积向量场的散度为 $3(x^2+y^2+z^2)$，高斯公式给出闭合曲面积分 $=3\\iiint r^2\\,\\mathrm dv=\\frac{6\\pi|a|^5}{5}$。圆盘上的通量为 $-a\\iint y^2\\,\\mathrm dA=-\\frac{\\pi a^5}{4}$。故 $I=\\frac{6\\pi|a|^5}{5}+\\frac{\\pi a^5}{4}$。若 $a>0$，化为 $29\\pi a^5/20$；若 $a<0$，化为 $19\\pi|a|^5/20$。",
  "m1-1992-16": "固定 $x_2>0$，令 $g(x)=f(x+x_2)-f(x)-f(x_2)$，则 $g(0)=0$，$g'(x)=f'(x+x_2)-f'(x)$。由 $f''(x)<0$ 知 $f'$ 严格递减，故 $x>0$ 时 $g'(x)<0$，$g$ 递减，得 $g(x_1)<0$。即对任意 $x_1,x_2>0$，均有 $f(x_1+x_2)<f(x_1)+f(x_2)$。",
  "m1-1992-17": "沿直线参数化 $(t\\xi,t\\eta,t\\zeta)$，$t\\in[0,1]$：$W=\\int_0^13t^2\\xi\\eta\\zeta\\,\\mathrm dt=\\xi\\eta\\zeta$。在约束 $\\frac{\\xi^2}{a^2}+\\frac{\\eta^2}{b^2}+\\frac{\\zeta^2}{c^2}=1$ 下用拉格朗日乘数法，极值点满足 $\\frac{\\xi^2}{a^2}=\\frac{\\eta^2}{b^2}=\\frac{\\zeta^2}{c^2}=\\frac13$。最大功为 $abc/(3\\sqrt3)$，在 $M=(a/\\sqrt3,b/\\sqrt3,c/\\sqrt3)$ 处取得，$a,b,c>0$。",
  "m1-1992-18": "（1）能。$\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 线性相关，存在不全为零的 $k_1,k_2,k_3$ 使 $k_1\\boldsymbol\\alpha_1+k_2\\boldsymbol\\alpha_2+k_3\\boldsymbol\\alpha_3=\\boldsymbol0$。若 $k_1=0$，则 $k_2\\boldsymbol\\alpha_2+k_3\\boldsymbol\\alpha_3=\\boldsymbol0$，由 $\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 线性无关得 $k_2=k_3=0$，矛盾。故 $k_1\\ne0$，$\\boldsymbol\\alpha_1$ 可由 $\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 线性表示。（2）不能。若 $\\boldsymbol\\alpha_4$ 可由 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 线性表示，结合（1）知 $\\boldsymbol\\alpha_4$ 可由 $\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 表示，与 $\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3,\\boldsymbol\\alpha_4$ 线性无关矛盾。",
  "m1-1992-19": "（1）设 $\\boldsymbol\\beta=k_1\\boldsymbol\\xi_1+k_2\\boldsymbol\\xi_2+k_3\\boldsymbol\\xi_3$，解得 $k_1=2$，$k_2=-2$，$k_3=1$，即 $\\boldsymbol\\beta=2\\boldsymbol\\xi_1-2\\boldsymbol\\xi_2+\\boldsymbol\\xi_3$。（2）$A^n\\boldsymbol\\beta=2\\cdot1^n\\boldsymbol\\xi_1-2\\cdot2^n\\boldsymbol\\xi_2+3^n\\boldsymbol\\xi_3=\\begin{pmatrix}2-2^{n+1}+3^n\\\\2-2^{n+2}+3^{n+1}\\\\2-2^{n+3}+3^{n+2}\\end{pmatrix}$。",
  "m1-1992-20": "$P(A\\cup B\\cup C)=\\frac34-0-\\frac1{12}-\\frac1{12}+0=\\frac7{12}$（$P(ABC)=0$，因 $ABC\\subset AB$）。故全不发生的概率为 $1-\\frac7{12}=5/12$。",
  "m1-1992-21": "$X$ 服从参数为 $1$ 的指数分布，$E(X)=1$；$E(\\mathrm e^{-2X})=\\int_0^{\\infty}\\mathrm e^{-2x}\\mathrm e^{-x}\\,\\mathrm dx=\\frac13$。故 $E(X+\\mathrm e^{-2X})=1+\\frac13=4/3$。",
  "m1-1992-22": "$Z=X+Y$ 的密度为卷积：$f_Z(z)=\\int_{-\\pi}^{\\pi}\\frac1{\\sqrt{2\\pi}\\sigma}\\mathrm e^{-\\frac{(z-y-\\mu)^2}{2\\sigma^2}}\\cdot\\frac1{2\\pi}\\,\\mathrm dy=\\frac1{2\\pi}\\left[\\Phi\\left(\\frac{z+\\pi-\\mu}{\\sigma}\\right)-\\Phi\\left(\\frac{z-\\pi-\\mu}{\\sigma}\\right)\\right]$，对任意 $z\\in\\mathbb R$ 成立。",
}
