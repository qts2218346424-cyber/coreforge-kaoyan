/**
 * 2002 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_2002_OWN_SOLUTIONS: Record<string, string> = {
  "m1-2002-01": "令 $t=\\ln x$，原积分 $=\\int_1^{\\infty}\\frac{\\mathrm dt}{t^2}=1$。",
  "m1-2002-02": "$x=0$ 时 $\\mathrm e^y=1$，$y(0)=0$。求导：$\\mathrm e^yy'+6y+6xy'+2x=0$，得 $y'(0)=0$。再求导：$\\mathrm e^yy'^2+\\mathrm e^yy''+12y'+6xy''+2=0$，在 $x=0$ 处得 $y''(0)=-2$。",
  "m1-2002-03": "$yy''+(y')^2=0$ 即 $(yy')'=0$，故 $yy'=C_1$。由初始条件 $C_1=\\frac12$，$y\\,\\mathrm dy=\\frac12\\,\\mathrm dx$，积分得 $y^2=x+1$。$y>0$，故特解为 $y=\\sqrt{x+1}$，$(-1,+\\infty)$ 为包含初始点的最大实数解区间。",
  "m1-2002-04": "矩阵 $A=\\begin{pmatrix}a&2&2\\\\2&a&2\\\\2&2&a\\end{pmatrix}$ 的特征值为 $a+4,a-2,a-2$。标准形为 $6y_1^2$ 说明特征值为 $6,0,0$，故 $a=2$。",
  "m1-2002-05": "方程无实根当且仅当判别式 $16-4X<0$，即 $X>4$。$P\\{X>4\\}=\\frac12$，由正态分布对称性得 $\\mu=4$。",
  "m1-2002-06": "偏导数连续可推出可微，可微可推出连续；可微可推出偏导数存在，但偏导数存在推不出连续。故 $②\\Rightarrow③\\Rightarrow①$。选 A。",
  "m1-2002-07": "$\\frac{n}{u_n}\\to1$ 说明 $u_n\\sim n$，故 $\\frac1{u_n}+\\frac1{u_{n+1}}\\sim\\frac2n\\to0$。$\\sum(-1)^{n+1}\\left(\\frac1{u_n}+\\frac1{u_{n+1}}\\right)$ 由莱布尼茨判别法收敛；$\\sum\\left(\\frac1{u_n}+\\frac1{u_{n+1}}\\right)$ 与 $\\sum\\frac1n$ 同阶发散，故条件收敛。选 C。",
  "m1-2002-08": "B：若 $\\lim_{x\\to+\\infty}f'(x)=L$ 存在，由拉格朗日中值定理 $f(x+1)-f(x)=f'(\\xi)\\to L$；$f$ 有界迫使 $L=0$。A、C、D 均有反例（如 $f(x)=\\frac{\\sin x^2}{x}$、$f(x)=x\\sin\\frac1x$、$f(x)=x$）。选 B。",
  "m1-2002-09": "系数矩阵与增广矩阵的秩都为 $2$，方程组有无穷多解，解集为一条直线，即三张平面交于同一条直线。图中只有 B 是三平面共线（书页形）；A 交于一点，C、D 无公共解。选 B。",
  "m1-2002-10": "$F_1(x)F_2(x)$ 是 $\\max\\{X_1,X_2\\}$ 的分布函数：$\\lim_{x\\to-\\infty}=0$，$\\lim_{x\\to+\\infty}=1$，单调右连续。A 的积分为 $2$，B 的积分一般不为 $1$，C 的极限为 $2$。选 D。",
  "m1-2002-11": "$af(h)+bf(2h)-f(0)=(a+b-1)f(0)+(a+2b)hf'(0)+o(h)$。为比 $h$ 高阶的无穷小，需 $a+b-1=0$ 且 $a+2b=0$，解得 $a=2,b=-1$。",
  "m1-2002-12": "记 $g(x)=\\int_0^{\\arctan x}\\mathrm e^{-t^2}\\,\\mathrm dt$，则 $g'(0)=1$，切线为 $y=x$。$f'(0)=g'(0)=1$，故 $\\lim_{n\\to\\infty}nf(2/n)=2f'(0)=2$。",
  "m1-2002-13": "由对称性，$\\iint_D\\mathrm e^{\\max\\{x^2,y^2\\}}=2\\int_0^1\\int_0^x\\mathrm e^{x^2}\\,\\mathrm dy\\,\\mathrm dx=2\\int_0^1x\\mathrm e^{x^2}\\,\\mathrm dx=\\mathrm e-1$。",
  "m1-2002-14": "（1）$\\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}=f(xy)+xyf'(xy)+\\frac1{y^2}$，故积分与路径无关；势函数可取 $\\Phi(x,y)=x/y+F(xy)$，其中 $F'=f$。（2）$I=\\Phi(c,d)-\\Phi(a,b)=\\frac cd-\\frac ab=\\frac{bc-ad}{bd}$（$F$ 的两项因 $ab=cd$ 抵消）。",
  "m1-2002-15": "（1）逐项求导验证：$y'=\\sum_{n\\ge1}\\frac{x^{3n-1}}{(3n-1)!}$，$y''=\\sum_{n\\ge1}\\frac{x^{3n-2}}{(3n-2)!}$，三者相加恰为 $\\mathrm e^x$ 的幂级数。（2）由（1），$y(x)$ 满足 $y''+y'+y=\\mathrm e^x$，$y(0)=1$，$y'(0)=0$，$y''(0)=0$。齐次通解为 $\\mathrm e^{-x/2}(C_1\\cos\\frac{\\sqrt3x}2+C_2\\sin\\frac{\\sqrt3x}2)$，特解为 $\\frac13\\mathrm e^x$；由初值得 $C_1=\\frac23$，$C_2=0$。故和函数为 $y(x)=\\frac13\\mathrm e^x+\\frac23\\mathrm e^{-x/2}\\cos\\frac{\\sqrt3x}{2}$，$x\\in\\mathbb R$。",
  "m1-2002-16": "（1）$\\nabla h=(y_0-2x_0,x_0-2y_0)$，最大方向导数为梯度的模 $g(x_0,y_0)=\\sqrt{(y_0-2x_0)^2+(x_0-2y_0)^2}=\\sqrt{5x_0^2+5y_0^2-8x_0y_0}$，非原点处沿梯度方向取得最大值；原点处所有方向的方向导数均为 $0$。（2）在边界 $x^2+y^2-xy=75$ 上，$g^2=375-3xy$，$xy$ 最小值为 $-25$，在 $(5,-5)$ 或 $(-5,5)$ 处取得，最大上山坡度为 $15\\sqrt2$。",
  "m1-2002-17": "$r(A)=3$（$\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3,\\boldsymbol\\alpha_4$ 线性无关），$Ax=0$ 的解空间维数为 $1$。$\\boldsymbol\\alpha_1=2\\boldsymbol\\alpha_2-\\boldsymbol\\alpha_3$，故 $(1,-2,1,0)^{\\mathrm T}$ 是基础解系；$(1,1,1,1)^{\\mathrm T}$ 是 $Ax=\\boldsymbol\\beta$ 的特解。故通解为 $\\mathbf x=\\begin{pmatrix}1\\\\1\\\\1\\\\1\\end{pmatrix}+k\\begin{pmatrix}1\\\\-2\\\\1\\\\0\\end{pmatrix}$，$k\\in\\mathbb R$。",
  "m1-2002-18": "（1）$B=P^{-1}AP$，则 $\\det(\\lambda E-B)=\\det(P^{-1}(\\lambda E-A)P)=\\det(\\lambda E-A)$，故 $A\\sim B$ 推出 $\\det(\\lambda E-A)=\\det(\\lambda E-B)$。（2）取 $A=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$、$B=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，特征多项式同为 $\\lambda^2$，但 $A\\ne B$ 且 $B$ 不可对角化，故不相似。（3）若 $A,B$ 都实对称且特征多项式相同，则 $A\\sim B$：实对称矩阵可正交对角化，特征多项式相同即特征值相同，故相似于同一对角阵。",
  "m1-2002-19": "$P\\{X>\\pi/3\\}=\\int_{\\pi/3}^{\\pi}\\frac12\\cos\\frac x2\\,\\mathrm dx=\\frac12$，故 $Y\\sim B(4,\\frac12)$，$E(Y^2)=D(Y)+E(Y)^2=1+4=5$。",
  "m1-2002-20": "（1）$E(X)=3-4\\theta$，样本均值 $\\bar X=2$，得矩估计值 $\\hat\\theta_{\\mathrm M}=\\frac{1}{4}$。（2）似然函数 $L\\propto\\theta^6(1-\\theta)^2(1-2\\theta)^4$，$\\frac{\\mathrm d\\ln L}{\\mathrm d\\theta}=\\frac6\\theta-\\frac2{1-\\theta}-\\frac8{1-2\\theta}=0$，即 $12\\theta^2-14\\theta+3=0$，在 $(0,\\frac12)$ 内的解为 $\\frac{7-\\sqrt{13}}{12}$。",
}
