/**
 * 1996 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1996_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1996-01": "$\\left(\\frac{x+2a}{x-a}\\right)^x=\\left(1+\\frac{3a}{x-a}\\right)^x$，取对数后指数部分趋于 $3a$，故极限为 $\\mathrm e^{3a}=8$，得 $a=\\ln 2$。",
  "m1-1996-02": "设平面法向量为 $\\boldsymbol n$，$\\boldsymbol n$ 垂直于 $(6,-3,2)$ 且垂直于 $(4,-1,2)$，取叉积 $(6,-3,2)\\times(4,-1,2)=(-4,-4,6)$，方向为 $(2,2,-3)$。过原点的平面为 $2x+2y-3z=0$。",
  "m1-1996-03": "特征方程 $(r-1)^2+1=0$，$r=1\\pm i$，齐次通解为 $\\mathrm e^x(C_1\\cos x+C_2\\sin x)$。右端 $\\mathrm e^x$ 不共振，设特解 $A\\mathrm e^x$，代入得 $A=1$。故通解为 $y=\\mathrm e^x(C_1\\cos x+C_2\\sin x)+\\mathrm e^x,$ $C_1,C_2$ 为任意常数。",
  "m1-1996-04": "在 $A(1,0,1)$ 处：$u_x=\\frac1{x+\\sqrt{y^2+z^2}}=\\frac12$，$u_y=0$，$u_z=\\frac12$。$\\overrightarrow{AB}=(2,-2,1)$，单位向量为 $(2/3,-2/3,1/3)$。方向导数 $=\\frac12\\cdot\\frac23+0+\\frac12\\cdot\\frac13=\\dfrac12$。",
  "m1-1996-05": "$\\det B=2\\times(1\\times3-2\\times(-1))=10\\ne0$，故 $B$ 可逆，$r(AB)=r(A)$，即 $r(AB)=2$。",
  "m1-1996-06": "全微分条件 $\\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}$：左端 $=\\frac{(a-2)x-ay}{(x+y)^3}$，右端 $=\\frac{-2y}{(x+y)^3}$。比较系数得 $a-2=0$，$a=2$。选 D。",
  "m1-1996-07": "$\\lim_{x\\to0}\\frac{f''(x)}{|x|}=1$ 说明 $f''(x)$ 与 $|x|$ 同号：$x<0$ 时 $f''(x)<0$，$x>0$ 时 $f''(x)>0$，故 $f'$ 先减后增，$f'(0)=0$ 为极小值点，$f'(x)>0$（$x\\ne0$ 附近），$f$ 在 $0$ 附近递增，$f(0)$ 是极小值。选 B。",
  "m1-1996-08": "$n\\tan\\frac{\\lambda}{n}\\to\\lambda$，故 $|(-1)^n(n\\tan\\frac{\\lambda}{n})a_{2n}|\\le C\\cdot a_{2n}$，而 $\\sum a_{2n}$ 收敛，所以原级数绝对收敛。选 A。",
  "m1-1996-09": "$F'(x)=2x\\int_0^xf(t)\\,\\mathrm dt$（两项 $x^2f(x)$ 相消）。$\\int_0^xf(t)\\,\\mathrm dt\\sim\\frac{f'(0)}2x^2$，故 $F'(x)\\sim f'(0)x^3$，与 $x^3$ 同阶，$k=3$。选 C。",
  "m1-1996-10": "行列式按位置分块：第 1、4 行只含 $a_1,b_1,a_4,b_4$，第 2、3 行只含 $a_2,b_2,a_3,b_3$，故行列式 $=(a_1a_4-b_1b_4)(a_2a_3-b_2b_3)$。选 D。",
  "m1-1996-11": "弧长微元 $\\mathrm ds=\\sqrt{r^2+r'^2}\\,\\mathrm d\\theta=a\\sqrt{2+2\\cos\\theta}\\,\\mathrm d\\theta=2a|\\cos\\frac\\theta2|\\,\\mathrm d\\theta$。心形线的全长为 $L=\\int_0^{2\\pi}2a|\\cos\\frac\\theta2|\\,\\mathrm d\\theta=8a$。",
  "m1-1996-12": "先证 $x_n>3$ 且单调递减：$x_1=10$，$x_2=4$；若 $x_n>3$，则 $x_{n+1}=\\sqrt{6+x_n}>3$，且 $x_{n+1}-x_n=\\frac{6+x_n-x_n^2}{\\sqrt{6+x_n}+x_n}<0$。单调有界故极限存在，设极限为 $L$，则 $L=\\sqrt{6+L}$，得 $L=3$，即 $3=\\displaystyle\\lim_{n\\to\\infty}x_n$。",
  "m1-1996-13": "补顶面 $z=1$（向上）与底面 $z=0$（向下）闭合曲面。向量场 $(2x+z,0,z)$ 的散度为 $3$，高斯公式给出闭合积分 $=3\\iiint\\mathrm dv=3\\cdot\\frac\\pi2$。顶面积分为 $\\pi$，底面为 $0$。抛物面法向与闭合曲面外法向相反，故曲面积分等于 $-(\\frac{3\\pi}2-\\pi)=-\\dfrac\\pi2$。",
  "m1-1996-14": "设 $u=x-2y$，$v=x+ay$，则 $\\frac{\\partial^2z}{\\partial x^2}=z_{uu}+2z_{uv}+z_{vv}$，$\\frac{\\partial^2z}{\\partial x\\partial y}=-2z_{uu}+(a-2)z_{uv}+az_{vv}$，$\\frac{\\partial^2z}{\\partial y^2}=4z_{uu}-4az_{uv}+a^2z_{vv}$。代入原方程得 $(5a+10)z_{uv}+(6+a-a^2)z_{vv}=0$。要化为 $z_{uv}=0$，需 $6+a-a^2=0$ 且 $5a+10\\ne0$，解得 $a=3$。",
  "m1-1996-15": "$\\frac1{n^2-1}=\\frac12\\left(\\frac1{n-1}-\\frac1{n+1}\\right)$。设 $S(x)=\\sum_{n=2}^{\\infty}\\frac{x^n}{n^2-1}$，则 $S(x)=\\frac12\\left(\\frac{x^2}{1-x}-\\frac{\\ln(1-x)+x}{x}\\right)$（由 $\\sum_{n\\ge2}\\frac{x^n}{n-1}=\\frac{x^2}{1-x}$ 与 $\\sum_{n\\ge2}\\frac{x^n}{n+1}=\\frac{-\\ln(1-x)-x-x^2/2}{x}$）。令 $x=\\frac12$ 得 $\\sum_{n=2}^{\\infty}\\frac1{(n^2-1)2^n}=\\frac58-\\frac34\\ln2$。",
  "m1-1996-16": "切线在 $y$ 轴上的截距为 $f(x)-xf'(x)$，条件给出 $f(x)-xf'(x)=\\frac1x\\int_0^xf(t)\\,\\mathrm dt$。两边对 $x$ 求导：$-xf''(x)=\\frac{f(x)}x-\\frac1{x^2}\\int_0^xf(t)\\,\\mathrm dt=f'(x)$，即 $xf''(x)+f'(x)=0$，$(xf'(x))'=0$，故 $f'(x)=\\frac{C_1}x$，$f(x)=C_1\\ln x+C_2$，$x>0$。",
  "m1-1996-17": "（1）在 $x=c$ 处带拉格朗日余项的一阶泰勒公式为 $f(x)=f(c)+f'(c)(x-c)+\\frac12f''(\\xi_x)(x-c)^2$，其中 $\\xi_x$ 在 $x$ 与 $c$ 之间。（2）分别取 $x=0$ 与 $x=1$：$f(0)=f(c)-cf'(c)+\\frac{c^2}2f''(\\xi_1)$，$f(1)=f(c)+(1-c)f'(c)+\\frac{(1-c)^2}2f''(\\xi_2)$。相减得 $f'(c)=f(1)-f(0)-\\frac{(1-c)^2}2f''(\\xi_2)+\\frac{c^2}2f''(\\xi_1)$，故 $|f'(c)|\\le2a+\\frac b2((1-c)^2+c^2)\\le2a+\\frac b2$。即对每个 $c\\in(0,1)$，均有 $\\displaystyle|f'(c)|\\le2a+\\frac b2$。",
  "m1-1996-18": "（1）$A^2=(E-\\boldsymbol\\xi\\boldsymbol\\xi^{\\mathrm T})^2=E-(2-\\boldsymbol\\xi^{\\mathrm T}\\boldsymbol\\xi)\\boldsymbol\\xi\\boldsymbol\\xi^{\\mathrm T}$。$A^2=A$ 当且仅当 $2-\\boldsymbol\\xi^{\\mathrm T}\\boldsymbol\\xi=1$，即 $\\xi^{\\mathrm T}\\xi=1$。（2）当 $\\xi^{\\mathrm T}\\xi=1$ 时，$A\\boldsymbol\\xi=\\boldsymbol\\xi-\\boldsymbol\\xi(\\boldsymbol\\xi^{\\mathrm T}\\boldsymbol\\xi)=\\boldsymbol0$，$\\boldsymbol\\xi\\ne\\boldsymbol0$ 是 $A$ 的零空间向量，故当 $\\xi^{\\mathrm T}\\xi=1$ 时，矩阵 $A$ 不可逆。",
  "m1-1996-19": "二次型矩阵 $A=\\begin{pmatrix}5&-1&3\\\\-1&5&-3\\\\3&-3&c\\end{pmatrix}$。秩为 $2$ 说明 $|A|=0$：$|A|=24c-72=0$，得 $c=3$。特征值之和为 $13$，两两乘积之和为 $36$，乘积为 $0$，故特征值 $0,4,9$。$f=1$ 化为标准形 $4y_2^2+9y_3^2=1$，表示椭圆柱面；轴线方向为 $0$ 特征值对应的特征向量方向 $(-1,1,2)$。",
  "m1-1996-20": "由贝叶斯公式：$P(A\\mid\\text{次品})=\\frac{0.6\\times0.01}{0.6\\times0.01+0.4\\times0.02}=\\frac{0.006}{0.014}=\\dfrac37$。",
  "m1-1996-21": "$\\xi-\\eta\\sim N(0,1)$（方差 $\\frac12+\\frac12=1$）。正态变量绝对值的期望为 $\\sqrt{\\frac2\\pi}$，故 $E(|\\xi-\\eta|)=\\sqrt{\\frac2\\pi}=\\frac2{\\sqrt{2\\pi}}$。",
  "m1-1996-22": "（1）$(X,Y)$ 的联合分布律：$X>Y$ 时 $P=\\frac29$，$X=Y$ 时 $P=\\frac19$，$X<Y$ 时 $P=0$。（2）$E(X)=1\\times\\frac19+2\\times\\frac39+3\\times\\frac59=\\dfrac{22}{9}$。",
}
