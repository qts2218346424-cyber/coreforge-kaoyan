/**
 * 1995 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1995_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1995-01": "取对数：$\\frac2{\\sin x}\\ln(1+3x)\\sim\\frac2x\\cdot3x=6$，故极限为 $\\mathrm e^6$。",
  "m1-1995-02": "被积函数含参变量 $x$：$\\frac{\\mathrm d}{\\mathrm dx}\\int_{x^2}^0x\\cos t^2\\,\\mathrm dt=\\int_{x^2}^0\\cos t^2\\,\\mathrm dt+x\\cdot(-\\cos(x^4)\\cdot2x)=-\\int_0^{x^2}\\cos(t^2)\\,\\mathrm dt-2x^2\\cos(x^4)$.",
  "m1-1995-03": "展开：$[(\\boldsymbol a+\\boldsymbol b)\\times(\\boldsymbol b+\\boldsymbol c)]\\cdot(\\boldsymbol c+\\boldsymbol a)=(\\boldsymbol a\\times\\boldsymbol b+\\boldsymbol a\\times\\boldsymbol c+\\boldsymbol b\\times\\boldsymbol c)\\cdot(\\boldsymbol c+\\boldsymbol a)$。只有 $(\\boldsymbol a\\times\\boldsymbol b)\\cdot\\boldsymbol c=2$ 与 $(\\boldsymbol b\\times\\boldsymbol c)\\cdot\\boldsymbol a=2$ 两项非零，其余含重复向量为 $0$，故结果为 $4$。",
  "m1-1995-04": "通项系数 $\\frac{n}{2^n+(-3)^n}$，相邻系数比的极限为 $3$，故关于 $x^2$ 的收敛半径为 $\\frac13$，即 $|x|<\\frac1{\\sqrt3}$，收敛半径 $R=\\sqrt3$。",
  "m1-1995-05": "设 $B=(b_{ij})$。$A^{-1}=\\operatorname{diag}(3,4,7)$，比较 $A^{-1}BA=6A+BA$ 两边：$i\\ne j$ 时 $b_{ij}=0$；$i=j$ 时 $b_{ii}=6a_i+b_{ii}a_i$，即 $b_{ii}=\\frac{6a_i}{1-a_i}$，得 $b_{11}=3$，$b_{22}=2$，$b_{33}=1$。故 $B=\\begin{pmatrix}3&0&0\\\\0&2&0\\\\0&0&1\\end{pmatrix}$.",
  "m1-1995-06": "直线方向向量为 $(1,3,2)\\times(2,-1,-10)=(-28,14,-7)$，与平面法向量 $(4,-2,1)$ 平行，故直线 $L$ 垂直于平面 $\\pi$。选 C。",
  "m1-1995-07": "$f''(x)>0$ 说明 $f'$ 递增；由拉格朗日中值定理，$f(1)-f(0)=f'(\\xi)$，$\\xi\\in(0,1)$，故 $f'(0)<f(1)-f(0)<f'(1)$。选 B。",
  "m1-1995-08": "$F(x)=f(x)+f(x)|\\sin x|$。$F$ 在 $0$ 处可导当且仅当 $f(0)=0$：若 $f(0)\\ne0$，$f(x)|\\sin x|$ 在 $0$ 处的差商含 $f(0)\\cdot|x|/x$，左右极限不等；若 $f(0)=0$，$\\frac{f(x)|\\sin x|}{x}\\to0$，$F'(0)=f'(0)$ 存在。故 $f(0)=0$ 是充分必要条件。选 A。",
  "m1-1995-09": "$u_n=(-1)^n\\ln(1+1/\\sqrt n)\\sim(-1)^n/\\sqrt n$，交错级数收敛；$u_n^2\\sim1/n$，级数发散。故 $\\sum u_n$ 收敛而 $\\sum u_n^2$ 发散。选 C。",
  "m1-1995-10": "$P_2A$ 是把 $A$ 的第一行加到第三行；$P_1P_2A$ 再交换第一、二行，恰得 $B$ 的三行 $(a_{21},a_{22},a_{23})$、$(a_{11},a_{12},a_{13})$、$(a_{31}+a_{11},a_{32}+a_{12},a_{33}+a_{13})$。故 $P_1P_2A=B$。选 C。",
  "m1-1995-11": "$\\varphi(x^2,\\mathrm e^y,z)=0$，$y=\\sin x$。对 $x$ 求导：$2x\\varphi_1+\\mathrm e^{\\sin x}\\cos x\\cdot\\varphi_2+\\varphi_3\\cdot\\frac{\\mathrm dz}{\\mathrm dx}=0$，得 $\\frac{\\mathrm dz}{\\mathrm dx}=-\\frac{2x\\varphi_1+\\mathrm e^{\\sin x}\\cos x\\,\\varphi_2}{\\varphi_3}$。故 $\\frac{\\mathrm du}{\\mathrm dx}=f_x+f_y\\cos x-\\frac{f_z}{\\varphi_3}\\left(2x\\varphi_1+\\mathrm e^{\\sin x}\\cos x\\,\\varphi_2\\right)$，这里 $f_x,f_y,f_z$ 在 $(x,\\sin x,z(x))$ 处取值，$\\varphi_i$ 表示 $\\varphi$ 对第 $i$ 个自变量的偏导数，在 $(x^2,\\mathrm e^{\\sin x},z(x))$ 处取值。",
  "m1-1995-12": "记 $I=\\int_0^1\\mathrm dx\\int_x^1f(x)f(y)\\,\\mathrm dy$。交换积分次序得 $I=\\int_0^1\\mathrm dy\\int_0^yf(x)f(y)\\,\\mathrm dx$。两者相加：$2I=\\int_0^1\\int_0^1f(x)f(y)\\,\\mathrm dx\\,\\mathrm dy=A^2$，故 $I=\\dfrac{A^2}{2}$。",
  "m1-1995-13": "锥面上 $z=r$，$\\mathrm dS=\\sqrt2\\,\\mathrm dA$。区域为圆 $x^2+y^2\\le2x$，用极坐标：$\\iint_\\Sigma z\\,\\mathrm dS=\\sqrt2\\int_{-\\pi/2}^{\\pi/2}\\int_0^{2\\cos\\theta}r^2\\,\\mathrm dr\\,\\mathrm d\\theta=\\sqrt2\\cdot\\frac83\\cdot\\frac43=\\dfrac{32\\sqrt2}{9}$。",
  "m1-1995-14": "作周期为 $4$ 的偶延拓：$a_0/2=\\frac12\\int_0^2(x-1)\\,\\mathrm dx=0$；$a_n=\\int_0^2(x-1)\\cos\\frac{n\\pi x}2\\,\\mathrm dx$，偶数项为 $0$，奇数项 $a_{2k+1}=-\\frac8{(2k+1)^2\\pi^2}$。故在 $0\\le x\\le2$ 上，$x-1=-\\frac8{\\pi^2}\\sum_{k=0}^{\\infty}\\frac1{(2k+1)^2}\\cos\\frac{(2k+1)\\pi x}{2}$，该余弦级数对应的周期为 $4$。",
  "m1-1995-15": "设 $M(x,y)$，切线与 $y$ 轴交于 $A(0,y-xy')$。$|MA|=|x|\\sqrt{1+y'^2}$，$|OA|=|y-xy'|$。由 $|MA|=|OA|$ 得 $x^2=y^2-2xyy'$，即 $y'=\\frac{y^2-x^2}{2xy}$。令 $y=tx$，分离变量得 $\\frac{2t}{t^2+1}\\,\\mathrm dt=-\\frac{\\mathrm dx}{x}$，积分得 $x^2+y^2=Cx$。过点 $(3/2,3/2)$ 得 $C=3$。第一象限内的曲线为 $x^2+y^2=3x$，$x>0$，$y>0$，也就是 $y=\\sqrt{3x-x^2}$，$0<x<3$。",
  "m1-1995-16": "与路径无关当且仅当 $\\frac{\\partial Q}{\\partial x}=2x$，故 $Q(x,y)=x^2+g(y)$。比较两条路径的积分：$\\int_{(0,0)}^{(t,1)}=t^2+\\int_0^1g(y)\\,\\mathrm dy$，$\\int_{(0,0)}^{(1,t)}=t+\\int_0^tg(y)\\,\\mathrm dy$。两式相等对 $t$ 求导得 $2t=1+g(t)$，故 $g(y)=2y-1$，$Q(x,y)=x^2+2y-1$。",
  "m1-1995-17": "（1）若存在 $c\\in(a,b)$ 使 $g(c)=0$，由 $g(a)=g(c)=g(b)=0$ 及罗尔定理，$g'$ 在 $(a,c)$、$(c,b)$ 内各有零点，再对 $g'$ 用罗尔定理得 $g''(\\xi)=0$，与 $g''\\ne0$ 矛盾。故对所有 $x\\in(a,b)$，都有 $g(x)\\ne0$。（2）令 $F(x)=f(x)g'(x)-f'(x)g(x)$，则 $F(a)=F(b)=0$，存在 $\\xi\\in(a,b)$ 使 $F'(\\xi)=0$，即 $f(\\xi)g''(\\xi)-f''(\\xi)g(\\xi)=0$，故 $\\frac{f(\\xi)}{g(\\xi)}=\\frac{f''(\\xi)}{g''(\\xi)}$。",
  "m1-1995-18": "$A$ 为实对称矩阵，$\\lambda=1$ 的特征子空间是 $\\xi_1$ 的正交补。$A=I-2\\cdot\\frac{\\xi_1\\xi_1^{\\mathrm T}}{|\\xi_1|^2}=\\begin{pmatrix}1&0&0\\\\0&0&-1\\\\0&-1&0\\end{pmatrix}$，验证：$A\\xi_1=-\\xi_1$，$A$ 在 $(0,1,-1)$、$(1,0,0)$ 上为恒等。",
  "m1-1995-19": "$AA^{\\mathrm T}=E$ 得 $|A|^2=1$，结合 $|A|<0$ 得 $|A|=-1$。又 $|A+E|=|A|\\cdot|E+A^{-1}|=|A|\\cdot|E+A^{\\mathrm T}|=|A|\\cdot|A+E|$，故 $|A+E|(1-|A|)=0$，$1-|A|=2\\ne0$，得 $|A+E|=0$。",
  "m1-1995-20": "$X\\sim B(10,0.4)$，$E(X)=4$，$D(X)=2.4$，故 $E(X^2)=D(X)+E(X)^2=2.4+16$，即 $E(X^2)=18.4$。",
  "m1-1995-21": "$P\\{\\max(X,Y)\\ge0\\}=P\\{X\\ge0\\}+P\\{Y\\ge0\\}-P\\{X\\ge0,Y\\ge0\\}=\\frac47+\\frac47-\\frac37=\\dfrac57$。",
  "m1-1995-22": "$Y=\\mathrm e^X\\ge1$。$y\\ge1$ 时，$f_Y(y)=f_X(\\ln y)\\cdot\\frac1y=\\frac{\\mathrm e^{-\\ln y}}{y}=\\frac1{y^2}$；$y<1$ 时 $f_Y(y)=0$。故 $f_Y(y)=\\begin{cases}\\dfrac1{y^2},&y\\ge1,\\\\0,&y<1.\\end{cases}$",
}
