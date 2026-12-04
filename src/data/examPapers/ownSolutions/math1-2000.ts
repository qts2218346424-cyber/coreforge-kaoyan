/**
 * 2000 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_2000_OWN_SOLUTIONS: Record<string, string> = {
  "m1-2000-01": "$\\sqrt{2x-x^2}=\\sqrt{1-(x-1)^2}$，积分等于以 $(1,0)$ 为圆心、半径为 $1$ 的圆在 $[0,1]$ 上的四分之一圆面积，即 $\\displaystyle\\frac{\\pi}{4}$。",
  "m1-2000-02": "曲面 $F=x^2+2y^2+3z^2-21$ 的梯度为 $(2x,4y,6z)$，在 $(1,-2,2)$ 处为 $(2,-8,12)$，方向为 $(1,-4,6)$。法线方程为 $\\displaystyle\\frac{x-1}{1}=\\frac{y+2}{-4}=\\frac{z-2}{6}$。",
  "m1-2000-03": "令 $p=y'$，则 $xp'+3p=0$，$p=\\frac{C}{x^3}$。积分得 $y=\\frac{C_1}{x^2}+C_2$，在不含 $x=0$ 的区间上成立，其中 $C_1,C_2$ 为任意常数。",
  "m1-2000-04": "增广矩阵化简：第二行减 $2$ 倍第一行得 $(0,-1,a\\mid1)$，第三行减第一行得 $(0,a-2,-3\\mid-1)$。无解当且仅当系数矩阵秩小于增广矩阵秩：$3-a(a-2)=0$ 得 $a=3$ 或 $a=-1$；$a=3$ 时两行成比例有解，$a=-1$ 时矛盾，故 $a=-1$。",
  "m1-2000-05": "设 $P(A)=p$，$P(B)=q$。由 $p(1-q)=q(1-p)$ 得 $p=q$；由 $(1-p)(1-q)=\\frac19$ 得 $(1-p)^2=\\frac19$，故 $P(A)=\\frac23$。",
  "m1-2000-06": "$\\left(\\frac{f}{g}\\right)'=\\frac{f'g-fg'}{g^2}<0$，故 $\\frac{f}{g}$ 单调递减，$a<x<b$ 时 $\\frac{f(x)}{g(x)}>\\frac{f(b)}{g(b)}$，即 $f(x)g(b)>f(b)g(x)$。选 A。",
  "m1-2000-07": "$\\iint_Sx\\,\\mathrm dS=\\iint_Sy\\,\\mathrm dS=0$（奇函数），$\\iint_Sxyz\\,\\mathrm dS=0$。$z$ 关于 $x,y$ 为偶函数，$\\iint_Sz\\,\\mathrm dS=4\\iint_{S_1}z\\,\\mathrm dS$；又 $S_1$ 关于 $x,z$ 对称，$\\iint_{S_1}z\\,\\mathrm dS=\\iint_{S_1}x\\,\\mathrm dS$。故 $\\iint_Sz\\,\\mathrm dS=4\\iint_{S_1}x\\,\\mathrm dS$。选 C。",
  "m1-2000-08": "D 的部分和 $\\sum_{n=1}^N(u_n+u_{n+1})=S_N+S_{N+1}-u_1\\to2S-u_1$，收敛。A、B、C 均有反例：取 $u_n=(-1)^n/\\sqrt n$ 时 B 发散；取 $u_n=(-1)^n/n$ 时 A 发散（通项 $\\sim1/n$），C 发散（$u_{2n-1}-u_{2n}\\sim-1/n$）。选 D。",
  "m1-2000-09": "$\\boldsymbol\\beta_1,\\dots,\\boldsymbol\\beta_m$ 线性无关当且仅当 $r(B)=m$，即 $B$ 与 $A$ 等价（同为 $n\\times m$ 秩 $m$ 的矩阵）。选 D。",
  "m1-2000-10": "$\\operatorname{Cov}(\\xi,\\eta)=D(X)-D(Y)$，不相关当且仅当 $D(X)=D(Y)$，即 $E(X^2)-[E(X)]^2=E(Y^2)-[E(Y)]^2$。选 B。",
  "m1-2000-11": "分左右极限：$x\\to0^+$ 时第一项 $\\to0$，$\\frac{\\sin x}{|x|}\\to1$；$x\\to0^-$ 时第一项 $\\to2$，$\\frac{\\sin x}{|x|}\\to-1$。两侧极限均为 $1$，故所求极限为 $1$。",
  "m1-2000-12": "记 $u=xy$，$v=x/y$。$z_x=yf_u+\\frac1yf_v-\\frac{y}{x^2}g'$。再对 $y$ 求导（$f_{uv}$ 两项相消）：在 $x\\ne0,y\\ne0$ 且复合函数有定义的地方，$\\frac{\\partial^2z}{\\partial x\\partial y}=f_u-\\frac{f_v}{y^2}+xyf_{uu}-\\frac{x}{y^3}f_{vv}-\\frac{g'}{x^2}-\\frac{y}{x^3}g''$。",
  "m1-2000-13": "被积函数在原点外满足 $\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=0$。$L$ 包围原点（圆心 $(1,0)$，$R>1$），由格林公式，积分等于椭圆 $4x^2+y^2=1$ 上的积分。参数化 $x=\\frac12\\cos t$，$y=\\sin t$，$x\\,\\mathrm dy-y\\,\\mathrm dx=\\frac12\\,\\mathrm dt$，分母为 $1$，故 $I=\\pi$。",
  "m1-2000-14": "由高斯公式，散度 $xf'(x)+f(x)-xf(x)-\\mathrm e^{2x}$ 恒为 $0$，即 $xf'+(1-x)f=\\mathrm e^{2x}$。积分因子为 $x\\mathrm e^{-x}$，得 $x\\mathrm e^{-x}f=\\mathrm e^x+C$。由 $\\lim_{x\\to0^+}f(x)=1$ 得 $C=-1$，故 $\\displaystyle f(x)=\\frac{\\mathrm e^x(\\mathrm e^x-1)}{x}$，$x>0$。",
  "m1-2000-15": "$|a_n|^{1/n}\\to\\frac13$，收敛半径为 $3$。$x=3$ 时通项 $\\sim\\frac1n$，发散；$x=-3$ 时通项 $\\sim\\frac{(-1)^n}{n}$，条件收敛。故实际收敛区间为 $[-3,3)$；在 $(-3,3)$ 内绝对收敛，$x=-3$ 时条件收敛，$x=3$ 时发散。",
  "m1-2000-16": "由对称性 $\\bar x=\\bar y=0$。密度 $\\mu=k(x^2+y^2+(z-R)^2)$。$\\bar z=\\frac{\\iiint z\\mu\\,\\mathrm dV}{\\iiint\\mu\\,\\mathrm dV}=\\frac{-2R\\iiint z^2\\,\\mathrm dV}{\\iiint(x^2+y^2+z^2)\\,\\mathrm dV+R^2\\cdot\\frac{4\\pi R^3}3}=\\frac{-8\\pi R^6/15}{32\\pi R^5/15}=-\\frac R4$。重心在球心到 $P_0$ 的连线上，位于球心背向 $P_0$ 的一侧，距球心 $R/4$；若球心为原点、$P_0=(0,0,R)$，则重心坐标为 $(0,0,-R/4)$。",
  "m1-2000-17": "若 $f$ 在 $(0,\\pi)$ 内无零点，则 $f$ 不变号，$\\int_0^\\pi f\\ne0$，矛盾；若恰有一个零点 $c$，则 $f$ 在 $c$ 两侧不变号。由 $\\int_0^\\pi f=0$ 与 $\\int_0^\\pi f\\cos x=0$ 得 $\\int_0^\\pi f(x)(\\cos x-\\cos c)\\,\\mathrm dx=0$。$\\cos x-\\cos c$ 在 $c$ 两侧异号，而 $f$ 在 $c$ 两侧同号（或一侧为零），故被积函数不变号且不恒为零，积分非零，矛盾。故在 $(0,\\pi)$ 内至少有两个不同的零点 $\\xi_1,\\xi_2$，满足 $f(\\xi_1)=f(\\xi_2)=0$。",
  "m1-2000-18": "$|A^*|=8$，故 $|A|^3=8$，$|A|=2$，$A^{-1}=A^*/2$，$A=2(A^*)^{-1}=\\begin{pmatrix}2&0&0&0\\\\0&2&0&0\\\\-2&0&2&0\\\\0&3/4&0&1/4\\end{pmatrix}$。由 $ABA^{-1}=BA^{-1}+3E$ 右乘 $A$ 得 $AB=B+3A$，即 $(A-E)B=3A$，解得 $B=\\begin{pmatrix}6&0&0&0\\\\0&6&0&0\\\\6&0&6&0\\\\0&3&0&-1\\end{pmatrix}$。",
  "m1-2000-19": "（1）$x_{n+1}=\\frac56x_n+\\frac25(y_n+\\frac16x_n)=\\frac9{10}x_n+\\frac25y_n$，$y_{n+1}=\\frac35(y_n+\\frac16x_n)=\\frac1{10}x_n+\\frac35y_n$，故 $A=\\begin{pmatrix}\\frac9{10}&\\frac25\\\\\\frac1{10}&\\frac35\\end{pmatrix}$。（2）$A\\boldsymbol\\eta_1=(4,1)^{\\mathrm T}$，$A\\boldsymbol\\eta_2=\\frac12(-1,1)^{\\mathrm T}$，故 $\\boldsymbol\\eta_1=(4,1)^{\\mathrm T}$ 与 $\\boldsymbol\\eta_2=(-1,1)^{\\mathrm T}$ 线性无关，分别对应特征值 $\\lambda_1=1$、$\\lambda_2=1/2$。（3）$\\binom{1/2}{1/2}=\\frac15\\boldsymbol\\eta_1+\\frac3{10}\\boldsymbol\\eta_2$，对 $n\\ge1$，$\\binom{x_{n+1}}{y_{n+1}}=\\frac15\\boldsymbol\\eta_1+\\frac3{10}\\cdot\\frac1{2^n}\\boldsymbol\\eta_2=\\frac1{10}\\begin{pmatrix}8-\\frac3{2^n}\\\\2+\\frac3{2^n}\\end{pmatrix}$。",
  "m1-2000-20": "$X$ 服从几何分布 $P\\{X=k\\}=p(1-p)^{k-1}$。$E(X)=\\frac1p$；$E(X^2)=\\frac{2-p}{p^2}$，故 $D(X)=\\frac{1-p}{p^2}$。",
  "m1-2000-21": "似然函数 $L(\\theta)=2^n\\mathrm e^{-2\\sum(x_i-\\theta)}$（$\\theta\\le\\min x_i$），关于 $\\theta$ 单调递增，故最大似然估计值为 $\\widehat\\theta_{\\mathrm{ML}}=\\min_{1\\le i\\le n}x_i$。",
}
