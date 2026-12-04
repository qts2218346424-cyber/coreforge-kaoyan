/**
 * 1998 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1998_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1998-01": "泰勒展开：$\\sqrt{1+x}=1+\\frac x2-\\frac{x^2}8+o(x^2)$，$\\sqrt{1-x}=1-\\frac x2-\\frac{x^2}8+o(x^2)$，分子 $=-\\frac{x^2}4+o(x^2)$，故极限为 $-\\dfrac14$。",
  "m1-1998-02": "先对 $y$ 求导：$z_y=f'(xy)+\\varphi(x+y)+y\\varphi'(x+y)$。再对 $x$ 求导：$\\frac{\\partial^2z}{\\partial x\\partial y}=yf''(xy)+\\varphi'(x+y)+y\\varphi''(x+y)$（$x\\ne0$）。",
  "m1-1998-03": "在椭圆上 $3x^2+4y^2=12$。$\\oint_l2xy\\,\\mathrm ds=0$（被积函数关于 $x$、$y$ 均为奇函数，椭圆对称），故积分 $=\\oint_l12\\,\\mathrm ds=12a$。",
  "m1-1998-04": "$A$ 有特征值 $\\lambda$，则 $A^*$ 有特征值 $\\frac{|A|}{\\lambda}$，$(A^*)^2+E$ 有特征值 $\\left(\\dfrac{|A|}{\\lambda}\\right)^2+1$。",
  "m1-1998-05": "区域 $D$ 的面积为 $\\int_1^{\\mathrm e^2}\\frac{\\mathrm dx}{x}=2$，均匀分布密度为 $\\frac12$。$f_X(x)=\\frac12\\cdot\\frac1x$（$1<x<\\mathrm e^2$），故 $f_X(2)=\\dfrac14$。",
  "m1-1998-06": "换元 $u=x^2-t^2$，$\\int_0^xtf(x^2-t^2)\\,\\mathrm dt=\\frac12\\int_0^{x^2}f(u)\\,\\mathrm du$，求导得 $xf(x^2)$。选 A。",
  "m1-1998-07": "$f(x)=(x-2)(x+1)|x||x-1||x+1|$。$|x|$、$|x-1|$ 的零点处另一因子非零，故 $x=0$、$x=1$ 不可导；$x=-1$ 处 $(x+1)|x+1|$ 可导，故 $f$ 在 $x=-1$ 处可导。不可导点共 $2$ 个。选 B。",
  "m1-1998-08": "由增量条件得 $\\frac{\\mathrm dy}{\\mathrm dx}=\\frac{y}{1+x^2}$，解得 $\\ln y=\\arctan x+C$。$y(0)=\\pi$ 得 $C=\\ln\\pi$，故 $y(1)=\\pi\\mathrm e^{\\pi/4}$。选 D。",
  "m1-1998-09": "三点 $P_1,P_2,P_3$ 不共线（矩阵满秩），两直线都在平面 $P_1P_2P_3$ 内，方向向量 $P_1-P_2$ 与 $P_2-P_3$ 不平行，故两直线相交于一点。选 A。",
  "m1-1998-10": "由 $P(B\\mid A)=P(B\\mid\\overline A)$ 得 $\\frac{P(AB)}{P(A)}=\\frac{P(B)-P(AB)}{1-P(A)}$，化简得 $P(AB)=P(A)P(B)$，即 $A,B$ 独立。选 C。",
  "m1-1998-11": "过 $l$ 且垂直于 $\\pi$ 的平面法向量为 $(1,1,-1)\\times(1,-1,2)=(1,-3,-2)$，平面为 $x-3y-2z+1=0$。与 $\\pi$ 联立得 $x=2y$，$y+2z=1$，即 $l_0:\\frac{x-2}{4}=\\frac{y-1}{2}=\\frac{z}{-1}$。绕 $y$ 轴旋转：$r^2=x^2+z^2$，代入参数得曲面方程 $4x^2-17y^2+4z^2+2y-1=0$。",
  "m1-1998-12": "梯度条件 $\\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}$ 给出 $2(x^4+y^2)+2\\lambda(x^4+y^2)=0$，得 $\\lambda=-1$。此时 $u_x=\\frac{2xy}{x^4+y^2}$，积分得 $u=-\\arctan(y/x^2)+C$，其中 $x>0$，$C$ 为任意常数。",
  "m1-1998-13": "取向下为正方向，$g$ 为重力加速度，并记 $F=mg-B\\rho$。运动方程为 $m\\frac{\\mathrm dv}{\\mathrm dt}=F-kv$，即 $mv\\frac{\\mathrm dv}{\\mathrm dy}=F-kv$。分离变量积分，$y(0)=0$，$v(0)=0$，得 $y(v)=-\\frac{m}{k}v-\\frac{mF}{k^2}\\ln\\left(1-\\frac{kv}{F}\\right)$，$0\\le v<\\frac{F}{k}$。从静止开始下沉须有 $F=mg-B\\rho>0$。",
  "m1-1998-14": "在球面上 $\\sqrt{x^2+y^2+z^2}=a$。下半球面取上侧，法向量为 $-\\frac{(x,y,z)}a$。$\\iint_\\Sigma x\\,\\mathrm dydz=-\\frac1a\\iint x^2\\,\\mathrm dS=-\\frac{2\\pi a^3}3$；$\\iint_\\Sigma(z+a)^2\\,\\mathrm dxdy=\\frac1a\\iint_{x^2+y^2\\le a^2}(2a^2-r^2-2a\\sqrt{a^2-r^2})\\,\\mathrm dA=\\frac{\\pi a^3}6$。两者相加得 $-\\dfrac12\\pi a^3$。",
  "m1-1998-15": "第 $k$ 项 $\\frac{\\sin(k\\pi/n)}{n+1/k}=\\frac1n\\sin\\frac{k\\pi}n\\cdot\\frac{n}{n+1/k}$，当 $n\\to\\infty$ 时和式趋于定积分 $\\int_0^1\\sin\\pi x\\,\\mathrm dx=\\dfrac2\\pi$。",
  "m1-1998-16": "若 $a_n\\to0$，由莱布尼茨判别法 $\\sum(-1)^na_n$ 收敛，与已知发散矛盾，故 $a_n$ 不趋于 $0$，存在 $a>0$ 使 $a_n\\ge a$（单调减少有正下界）。于是 $\\left(\\frac1{a_n+1}\\right)^n\\le\\left(\\frac1{1+a}\\right)^n$，由比较判别法，级数 $\\displaystyle\\sum_{n=1}^\\infty\\left(\\frac1{a_n+1}\\right)^n$ 收敛。",
  "m1-1998-17": "（1）令 $F(x)=xf(x)-\\int_x^1f(t)\\,\\mathrm dt$，则 $F(0)=-\\int_0^1f\\le0$，$F(1)=f(1)\\ge0$。若 $f$ 不恒为零，$F(0)<0<F(1)$（端点为零的情形直接取端点），由介值定理存在 $x_0\\in(0,1)$ 使 $F(x_0)=0$，即题中矩形面积等于曲边梯形面积。（2）$F'(x)=2f(x)+xf'(x)>0$，故 $F$ 严格递增，$x_0$ 唯一。",
  "m1-1998-18": "二次型矩阵 $A=\\begin{pmatrix}1&b&1\\\\b&a&1\\\\1&1&1\\end{pmatrix}$。化为 $\\eta^2+4\\zeta^2=4$ 说明特征值为 $0,1,4$。迹 $2+a=5$ 得 $a=3$；行列式 $|A|=-(b-1)^2=0$ 得 $b=1$。特征向量：$\\lambda=0$ 对应 $(-1,0,1)$，$\\lambda=1$ 对应 $(1,-1,1)$，$\\lambda=4$ 对应 $(1,2,1)$，单位化得正交矩阵 $P=\\begin{pmatrix}-1/\\sqrt2&1/\\sqrt3&1/\\sqrt6\\\\0&-1/\\sqrt3&2/\\sqrt6\\\\1/\\sqrt2&1/\\sqrt3&1/\\sqrt6\\end{pmatrix}$。",
  "m1-1998-19": "设 $c_0\\boldsymbol\\alpha+c_1A\\boldsymbol\\alpha+\\cdots+c_{k-1}A^{k-1}\\boldsymbol\\alpha=\\boldsymbol0$。两边左乘 $A^{k-1}$ 得 $c_0A^{k-1}\\boldsymbol\\alpha=\\boldsymbol0$，由 $A^{k-1}\\boldsymbol\\alpha\\ne\\boldsymbol0$ 得 $c_0=0$；依次左乘 $A^{k-2},\\dots,A$ 得 $c_1=\\cdots=c_{k-1}=0$。故 $\\alpha,A\\alpha,\\ldots,A^{k-1}\\alpha$ 线性无关。",
  "m1-1998-20": "方程组（II）的系数矩阵 $B$ 的行向量是（I）的基础解系，故 $B$ 的行空间是（I）的解空间。$A$ 的 $n$ 个行向量满足（I）的方程（因 $B$ 的行向量是（I）的解），即与 $B$ 的行向量正交；$A$ 的行向量组线性无关（$A$ 的秩为 $n$），构成（II）解空间的一组基。故方程组（II）的通解为 $Y=\\sum_{i=1}^nc_i(a_{i1},a_{i2},\\ldots,a_{i,2n})^{\\mathrm T}$，$c_1,\\ldots,c_n\\in\\mathbb R$。",
  "m1-1998-21": "$X-Y\\sim N(0,1)$，$E|X-Y|=\\sqrt{\\frac2\\pi}$，$E(X-Y)^2=1$，故 $\\operatorname{Var}(|X-Y|)=1-\\dfrac2\\pi$。",
  "m1-1998-22": "$\\overline X\\sim N(3.4,36/n)$，$P\\{1.4<\\overline X<5.4\\}=2\\Phi(\\sqrt n/3)-1\\ge0.95$，查表得 $\\sqrt n/3\\ge1.96$，$n\\ge34.57$，故样本容量至少为 $n=35$。",
  "m1-1998-23": "检验 $H_0:\\mu=70$。$t=\\frac{66.5-70}{15/\\sqrt{36}}=-1.4$，$|t|=1.4<t_{0.975}(35)=2.0301$，故在显著性水平 $0.05$ 下不能拒绝 $H_0:\\mu=70$；本样本没有足够证据认为总体平均成绩与 $70$ 分不同。",
}
