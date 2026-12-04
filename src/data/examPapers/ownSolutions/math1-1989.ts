/**
 * 1989 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1989_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1989-01": "把分母凑成导数定义的形式：$\\frac{f(3-h)-f(3)}{2h}=-\\frac12\\cdot\\frac{f(3-h)-f(3)}{-h}$。$h\\to0$ 时后一分式趋于 $f'(3)=2$，故极限为 $-\\frac12\\times2=-1$。",
  "m1-1989-02": "记常数 $C=\\int_0^1f(t)\\,\\mathrm dt$，则 $f(x)=x+2C$。两边在 $[0,1]$ 上积分：$C=\\int_0^1(x+2C)\\,\\mathrm dx=\\frac12+2C$，解得 $C=-\\frac12$。故 $f(x)=x-1$。",
  "m1-1989-03": "在 $L$ 上 $x^2+y^2=1$，被积函数恒为 $1$，积分等于 $L$ 的弧长。下半圆周长为 $\\pi$，故积分为 $\\pi$。",
  "m1-1989-04": "散度为 $\\frac{\\partial}{\\partial x}(xy^2)+\\frac{\\partial}{\\partial y}(y\\mathrm e^z)+\\frac{\\partial}{\\partial z}(x\\ln(1+z^2))=y^2+\\mathrm e^z+\\frac{2xz}{1+z^2}$。在 $(1,1,0)$ 处为 $1+1+0=2$，即 $\\operatorname{div}\\boldsymbol u(1,1,0)=2$。",
  "m1-1989-05": "$A-2E=\\begin{pmatrix}1&0&0\\\\1&2&0\\\\0&0&1\\end{pmatrix}$。用初等行变换求逆：第二行减第一行再除以 $2$，得 $(A-2E)^{-1}=\\begin{pmatrix}1&0&0\\\\-\\frac12&\\frac12&0\\\\0&0&1\\end{pmatrix}$.",
  "m1-1989-06": "$x\\to+\\infty$ 时 $\\sin\\frac1x\\sim\\frac1x$，故 $y=x\\sin\\frac1x\\to1$，有水平渐近线 $y=1$。$x\\to0^+$ 时 $y=x\\sin\\frac1x\\to0$，无铅直渐近线。故有且仅有水平渐近线。选 A。",
  "m1-1989-07": "曲面 $z=4-x^2-y^2$ 在 $P$ 处的法向量为 $(-2x,-2y,-1)$，平行于 $(2,2,1)$。故 $-2x: -2y: -1=2:2:1$，得 $x=1$，$y=1$，$z=4-1-1=2$。点 $P$ 为 $(1,1,2)$。选 C。",
  "m1-1989-08": "非齐次方程的通解等于一个特解加齐次通解。$y_1-y_3$ 与 $y_2-y_3$ 是齐次方程的两个线性无关解，故通解为 $C_1(y_1-y_3)+C_2(y_2-y_3)+y_3=C_1y_1+C_2y_2+(1-C_1-C_2)y_3$。选 D。",
  "m1-1989-09": "$S(x)$ 是 $f$ 的奇延拓的正弦级数和，故 $S$ 为奇函数，$S(-1/2)=-S(1/2)$。$x=1/2$ 是连续点，$S(1/2)=f(1/2)=1/4$，故 $S(-1/2)=-\\frac14$。选 B。",
  "m1-1989-10": "$|A|=0$ 说明 $A$ 的列向量组线性相关，即必有一列可由其余列线性表示。A、B 未必成立（零行列式不需要零列或成比例列）；D 太强（相关组中未必每一列都可由其余表示）。选 C。",
  "m1-1989-11": "先对 $x$ 求导：$z_x=2f'(2x-y)+g_1(x,xy)+yg_2(x,xy)$。再对 $y$ 求导，$f'$ 的链式法则给出 $-2f''(2x-y)$；$g_1$ 对 $y$ 求导得 $xg_{12}$；$yg_2$ 用乘积法则得 $g_2+xyg_{22}$（$g_{12}=g_{21}$）。故 $\\frac{\\partial^2z}{\\partial x\\partial y}=-2f''(2x-y)+xg_{12}(x,xy)+g_2(x,xy)+xyg_{22}(x,xy)$，其中 $g_{11},g_{12},g_{21},g_{22}$ 为 $g$ 的二阶偏导，例如 $g_{12}$ 与 $g_{21}$ 为两个次序的混合偏导，二者相等。",
  "m1-1989-12": "与路径无关当且仅当 $\\frac{\\partial}{\\partial y}(xy^2)=\\frac{\\partial}{\\partial x}(\\varphi(x)y)$，即 $2xy=\\varphi'(x)y$，得 $\\varphi'(x)=2x$，结合 $\\varphi(0)=0$ 得 $\\varphi(x)=x^2$。取折线 $(0,0)\\to(1,0)\\to(1,1)$：第一段积分为 $0$，第二段 $\\int_0^1 1^2\\cdot y\\,\\mathrm dy=\\frac12$。故 $\\varphi(x)=x^2$，所求曲线积分为 $\\frac12$。",
  "m1-1989-13": "区域关于 $yOz$ 面对称，$x$ 的积分为 $0$。用球坐标算 $z$ 的积分：锥面对应 $\\varphi=\\pi/4$，$\\iiint_\\Omega z\\,\\mathrm dv=\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{\\pi/4}\\sin\\varphi\\cos\\varphi\\,\\mathrm d\\varphi\\int_0^1r^3\\,\\mathrm dr=2\\pi\\cdot\\frac14\\cdot\\frac14=\\frac{\\pi}{8}$。故 $\\displaystyle\\iiint_\\Omega(x+z)\\,\\mathrm dv=\\frac{\\pi}{8}$。",
  "m1-1989-14": "先求导：$f'(x)=\\frac1{1+x^2}=\\sum_{n=0}^{\\infty}(-1)^nx^{2n}$（$|x|<1$）。逐项积分，$f(0)=\\arctan1=\\frac\\pi4$，得 $f(x)=\\frac{\\pi}{4}+\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}x^{2n+1}$，收敛域为 $-1\\le x<1$。级数本身在 $x=1$ 也收敛，但题设函数在该点没有定义。",
  "m1-1989-15": "对积分方程求导：$f'(x)=\\cos x-\\int_0^xf(t)\\,\\mathrm dt$，再求导得 $f''(x)=-\\sin x-f(x)$，即 $f''+f=-\\sin x$。齐次通解为 $C_1\\cos x+C_2\\sin x$；$\\sin x$ 是共振项，取特解 $y_p=\\frac x2\\cos x$。由 $f(0)=0$ 得 $C_1=0$；由 $f'(0)=1$ 得 $C_2=\\frac12$。故 $f(x)=\\frac12\\sin x+\\frac{x}{2}\\cos x$。",
  "m1-1989-16": "先算常数积分：$\\int_0^{\\pi}\\sqrt{1-\\cos2x}\\,\\mathrm dx=\\int_0^{\\pi}\\sqrt2\\sin x\\,\\mathrm dx=2\\sqrt2$（$[0,\\pi]$ 上 $\\sin x\\ge0$）。方程化为 $\\ln x=\\frac x{\\mathrm e}-2\\sqrt2$。令 $h(x)=\\ln x-\\frac x{\\mathrm e}+2\\sqrt2$，$h'(x)=\\frac1x-\\frac1{\\mathrm e}$，$h$ 在 $(0,\\mathrm e)$ 递增、$(\\mathrm e,+\\infty)$ 递减，$h(\\mathrm e)=2\\sqrt2>0$，两端极限均为 $-\\infty$。故方程在 $(0,+\\infty)$ 内恰有两个不同实根：一个在 $(0,\\mathrm e)$，另一个在 $(\\mathrm e,+\\infty)$。",
  "m1-1989-17": "把增广矩阵化简：第二行减 $4$ 倍第一行得 $x_2-2x_3=2-3\\lambda$；第三行减 $6$ 倍第一行得 $x_2-2x_3=3-4\\lambda$。两式相容当且仅当 $2-3\\lambda=3-4\\lambda$，即 $\\lambda=1$。此时 $x_2=2x_3-1$，$x_1=1-x_3$，令 $x_3=t$，一般解为 $\\begin{pmatrix}1\\\\-1\\\\0\\end{pmatrix}+t\\begin{pmatrix}-1\\\\2\\\\1\\end{pmatrix}$，$t\\in\\mathbb R$。",
  "m1-1989-18": "（1）$A\\boldsymbol\\alpha=\\lambda\\boldsymbol\\alpha$，$A$ 可逆故 $\\lambda\\ne0$；两边左乘 $A^{-1}$ 得 $\\boldsymbol\\alpha=\\lambda A^{-1}\\boldsymbol\\alpha$，即 $A^{-1}\\boldsymbol\\alpha=\\frac1\\lambda\\boldsymbol\\alpha$，故 $\\frac1\\lambda$ 是 $A^{-1}$ 的特征值，特征向量可取 $\\boldsymbol\\alpha$。（2）$A^*=|A|A^{-1}$，故 $A^*\\boldsymbol\\alpha=\\frac{|A|}{\\lambda}\\boldsymbol\\alpha$，$\\frac{|A|}{\\lambda}$ 是伴随矩阵 $A^*$ 的特征值，特征向量仍可取 $\\boldsymbol\\alpha$。",
  "m1-1989-19": "设球心 $C$ 在定球面上，$|OC|=a$。两球面交线确定的平面到 $C$ 的距离为 $R^2/(2a)$，故 $\\Sigma$ 在定球面内部的球冠高为 $h=R-R^2/(2a)$，面积 $S=2\\pi Rh=2\\pi R^2-\\pi R^3/a$。$S'(R)=4\\pi R-3\\pi R^2/a=0$ 得 $R=\\frac{4a}{3}$（二阶导数为负，是极大值）。此时最大面积为 $\\frac{32\\pi a^2}{27}$。",
  "m1-1989-20": "$P(AB)=P(B\\mid A)P(A)=0.8\\times0.5=0.4$，故 $P(A\\cup B)=P(A)+P(B)-P(AB)=0.5+0.6-0.4$，即 $P(A\\cup B)=0.7$。",
  "m1-1989-21": "目标被击中的概率为 $1-(1-0.6)(1-0.5)=0.8$。已知击中，它是甲击中的概率为 $0.6/0.8=0.75$。",
  "m1-1989-22": "方程有实根当且仅当判别式 $\\xi^2-4\\ge0$，即 $\\xi\\ge2$（$\\xi>0$）。$\\xi$ 在 $(1,6)$ 上均匀分布，故所求概率为 $(6-2)/(6-1)=\\frac45=0.8$。",
  "m1-1989-23": "$Z=2X-Y+3$ 仍服从正态分布：$E(Z)=2\\times1-0+3=5$，$D(Z)=4\\times2+1=9$，故 $Z\\sim N(5,9)$，概率密度函数为 $f_Z(z)=\\frac1{3\\sqrt{2\\pi}}\\exp\\left(-\\frac{(z-5)^2}{18}\\right)$，$-\\infty<z<+\\infty$。",
}
