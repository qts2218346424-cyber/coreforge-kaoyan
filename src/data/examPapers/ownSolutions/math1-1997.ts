/**
 * 1997 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1997_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1997-01": "分子 $3\\sin x+x^2\\cos\\frac1x\\sim3x$（第二项为 $o(x)$），分母 $(1+\\cos x)\\ln(1+x)\\sim2x$，故极限为 $3/2$。",
  "m1-1997-02": "$\\sum na_n(x-1)^{n+1}=(x-1)^2\\sum na_n(x-1)^{n-1}$，逐项求导不改变收敛半径 $3$，故 $|x-1|<3$，收敛的开区间为 $(-2,4)$；仅由收敛半径不能判断两个端点。",
  "m1-1997-03": "在 $\\theta=\\frac\\pi2$ 处点为 $(0,\\mathrm e^{\\pi/2})$。切线斜率 $\\frac{\\mathrm dy}{\\mathrm dx}=\\frac{\\rho'\\sin\\theta+\\rho\\cos\\theta}{\\rho'\\cos\\theta-\\rho\\sin\\theta}=-1$，故切线方程为 $y=-x+e^{\\pi/2}$。",
  "m1-1997-04": "$AB=0$ 且 $B\\ne0$ 说明 $A$ 的列向量组线性相关，即 $|A|=0$。$|A|=7t+21=0$，得 $t=-3$。",
  "m1-1997-05": "由全概率公式：第二人取黄球的概率 $=\\frac{20}{50}\\cdot\\frac{19}{49}+\\frac{30}{50}\\cdot\\frac{20}{49}=\\frac{20}{50}=2/5$（与第一人结果无关）。",
  "m1-1997-06": "沿 $y=x$ 趋于原点，$f\\to\\frac12\\ne f(0,0)=0$，故不连续；但 $f(x,0)=f(0,y)=0$，偏导数 $f_x(0,0)=f_y(0,0)=0$ 存在。选 C。",
  "m1-1997-07": "$f$ 递减下凸：$S_2=f(b)(b-a)$ 为右端点矩形面积最小；$S_3$ 为梯形面积；$S_1$ 为曲边梯形面积，凸函数图像在弦下方，故 $S_1<S_3$。$S_2<S_1$ 因 $f(x)>f(b)$。故 $S_2<S_1<S_3$。选 B。",
  "m1-1997-08": "$F'(x)=\\mathrm e^{\\sin(x+2\\pi)}\\sin(x+2\\pi)-\\mathrm e^{\\sin x}\\sin x=0$，故 $F$ 为常数。$F(0)=\\int_0^{\\pi}(\\mathrm e^{\\sin t}-\\mathrm e^{-\\sin t})\\sin t\\,\\mathrm dt>0$，故 $F(x)$ 为正常数。选 A。",
  "m1-1997-09": "三直线交于一点当且仅当系数矩阵秩与增广矩阵秩均为 $2$。增广矩阵的转置为 $(\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3)$，秩为 $2$ 当且仅当三向量线性相关且其中两向量线性无关；系数矩阵的列向量正是 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$，秩为 $2$ 当且仅当 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 线性无关。故充要条件是 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 线性相关，$\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 线性无关。选 D。",
  "m1-1997-10": "独立变量方差：$D(3X-2Y)=9D(X)+4D(Y)=9\\times4+4\\times2=44$。选 D。",
  "m1-1997-11": "用柱坐标：$\\iiint_\\Omega(x^2+y^2)\\,\\mathrm dv=\\int_0^8\\int_0^{\\sqrt{2z}}r^2\\cdot2\\pi r\\,\\mathrm dr\\,\\mathrm dz=\\int_0^82\\pi z^2\\,\\mathrm dz=1024\\pi/3$。",
  "m1-1997-12": "由斯托克斯公式：旋度为 $(0,0,2)$。$C$ 从 $z$ 轴正向看为顺时针，法向量取向下的 $(-1,1,-1)/\\sqrt3$，其 $z$ 分量为 $-1/\\sqrt3$。椭圆面积为 $\\pi\\sqrt3$，故积分为 $2\\cdot(-1/\\sqrt3)\\cdot\\pi\\sqrt3=-2\\pi$。",
  "m1-1997-13": "逻辑斯谛方程 $\\frac{\\mathrm dx}{\\mathrm dt}=kx(N-x)$。分离变量：$\\frac{\\mathrm dx}{x(N-x)}=k\\,\\mathrm dt$，积分得 $\\ln\\frac{x}{N-x}=kNt+C$。由 $x(0)=x_0$ 定出常数，解得 $x(t)=\\dfrac{Nx_0e^{kNt}}{N-x_0+x_0e^{kNt}}$。",
  "m1-1997-14": "曲面在 $(1,-2,5)$ 处的切平面为 $z-5=2(x-1)-4(y+2)$，即 $z=2x-4y-5$。直线 $l$ 在此平面上：由 $y=-x-b$，$z=(1-a)x-ab-3$，代入切平面方程比较系数得 $1-a=6$，$-ab-3=4b-5$，解得 $a=-5,b=-2$。",
  "m1-1997-15": "记 $u=\\mathrm e^x\\sin y$。$z_x=u_xf'$，$z_{xx}=u_xf'+u_x^2f''$；$z_{yy}=u_{yy}f'+u_y^2f''$。$u_x^2+u_y^2=\\mathrm e^{2x}$，$u_{xx}+u_{yy}=0$，故 $z_{xx}+z_{yy}=\\mathrm e^{2x}f''$。方程化为 $f''(u)-f(u)=0$，得 $f(u)=C_1e^u+C_2e^{-u}$，$C_1,C_2$ 为任意常数。",
  "m1-1997-16": "$x\\ne0$ 时 $\\varphi(x)=\\frac1x\\int_0^xf(u)\\,\\mathrm du$，求导得 $\\varphi'(x)=\\frac{xf(x)-\\int_0^xf(u)\\,\\mathrm du}{x^2}$。由 $\\lim_{x\\to0}\\frac{f(x)}x=A$ 得 $f(0)=0$，$\\varphi'(0)=\\lim_{x\\to0}\\frac{\\varphi(x)}x=\\frac A2$。又 $\\lim_{x\\to0}\\varphi'(x)=\\frac A2=\\varphi'(0)$，故 $\\varphi'$ 在 $0$ 连续。",
  "m1-1997-17": "（1）$a_{n+1}-1=\\frac{(a_n-1)^2}{2a_n}\\ge0$，故 $a_n\\ge1$；$a_{n+1}-a_n=\\frac{1-a_n^2}{2a_n}\\le0$，故 $\\{a_n\\}$ 单调递减有下界，极限存在，设为 $L$，则 $L=\\frac12(L+1/L)$，得 $L=1$，即 $1=\\lim a_n$。（2）$\\frac{a_n}{a_{n+1}}-1=\\frac{a_n-a_{n+1}}{a_{n+1}}=\\frac{a_n^2-1}{2a_na_{n+1}}\\sim\\frac{a_n-1}{2}$，而 $a_{n+1}-1=\\frac{(a_n-1)^2}{2a_n}$ 说明 $a_n-1$ 平方收敛，$\\sum(a_n-1)$ 收敛，故所给级数收敛。",
  "m1-1997-18": "$\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2,\\boldsymbol\\alpha_3$ 中 $\\boldsymbol\\alpha_3=2\\boldsymbol\\alpha_1-3\\boldsymbol\\alpha_2$，解空间维数为 $2$。取 $\\boldsymbol\\gamma_1=\\frac{(1,1,2,3)^{\\mathrm T}}{\\sqrt{15}}$；$\\boldsymbol\\alpha_2$ 减去其在 $\\boldsymbol\\gamma_1$ 上的投影得 $(-2,1,5,-3)^{\\mathrm T}$ 的倍数，单位化得 $\\boldsymbol\\gamma_2=\\frac{(-2,1,5,-3)^{\\mathrm T}}{\\sqrt{39}}$。故一个标准正交基为 $\\boldsymbol\\gamma_1,\\boldsymbol\\gamma_2$。",
  "m1-1997-19": "（I）$A\\boldsymbol\\xi=(-1,2+a,1+b)^{\\mathrm T}=\\lambda(1,1,-1)^{\\mathrm T}$，比较得 $\\lambda=-1$，$a=-3,b=0$。（II）此时 $A$ 的特征值全为 $-1$（迹为 $-3$，行列式为 $-1$），但 $r(A+E)=2$，几何重数为 $1<3$，故 $A$ 不能相似对角化。",
  "m1-1997-20": "（1）$B=E_{ij}A$，其中 $E_{ij}$ 为交换 $i,j$ 两行的初等矩阵，$|E_{ij}|=-1\\ne0$，故 $B$ 可逆。（2）$B^{-1}=A^{-1}E_{ij}^{-1}=A^{-1}E_{ij}$，故 $AB^{-1}=E_{ij}$，即 $P=AB^{-1}$ 为交换第 $i,j$ 行的初等矩阵。",
  "m1-1997-21": "$X$ 为 $3$ 次独立试验中红灯次数，$X\\sim B(3,2/5)$。分布律：$P(X=0,1,2,3)$ 依次为 $27/125,54/125,36/125,8/125$。分布函数 $F(x)=\\begin{cases}0,&x<0,\\\\27/125,&0\\le x<1,\\\\81/125,&1\\le x<2,\\\\117/125,&2\\le x<3,\\\\1,&x\\ge3.\\end{cases}$ 数学期望 $E(X)=6/5$。",
  "m1-1997-22": "矩估计：$E(X)=\\frac{\\theta+1}{\\theta+2}=\\overline X$，解得矩估计量 $\\widehat\\theta_{\\mathrm M}=(2\\overline X-1)/(1-\\overline X)$。极大似然：$\\ln L=n\\ln(\\theta+1)+\\theta\\sum_{i=1}^n\\ln X_i$，求导得 $\\frac{n}{\\theta+1}+\\sum_{i=1}^n\\ln X_i=0$，故 $\\widehat\\theta_{\\mathrm{ML}}=-1-n/\\sum_{i=1}^n\\ln X_i$。",
}
