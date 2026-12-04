/**
 * 1988 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1988_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1988-01": "用比值判别法：相邻项绝对值之比趋于 $|x-3|/3$，故 $|x-3|<3$ 时绝对收敛，即 $0<x<6$ 时绝对收敛。端点 $x=0$ 处级数为 $\\sum(-1)^n/n$，条件收敛；$x=6$ 处为 $\\sum1/n$，发散。故收敛域为 $[0,6)$，其中 $0<x<6$ 时绝对收敛，$x=0$ 时条件收敛。",
  "m1-1988-02": "由 $f[\\varphi(x)]=\\mathrm e^{[\\varphi(x)]^2}=1-x$ 得 $[\\varphi(x)]^2=\\ln(1-x)$。$\\varphi(x)\\ge0$，故 $\\varphi(x)=\\sqrt{\\ln(1-x)}$。定义域要求 $1-x>0$，即 $x<0$；$x=0$ 时 $\\ln1=0$，$\\varphi(0)=0$ 也成立。故 $\\varphi(x)=\\sqrt{\\ln(1-x)}$，$x\\in(-\\infty,0]$。",
  "m1-1988-03": "用高斯公式化为三重积分。散度为 $3x^2+3y^2+3z^2=3(x^2+y^2+z^2)$。球坐标下 $I=3\\int_0^{2\\pi}\\mathrm d\\theta\\int_0^{\\pi}\\sin\\varphi\\,\\mathrm d\\varphi\\int_0^1r^2\\cdot r^2\\,\\mathrm dr=3\\cdot4\\pi\\cdot\\frac15=\\frac{12\\pi}{5}$。故 $I=\\dfrac{12\\pi}{5}$。",
  "m1-1988-04": "先求极限：$\\lim_{x\\to\\infty}(1+1/x)^{2tx}=\\mathrm e^{2t}$，故 $f(t)=t\\mathrm e^{2t}$。再求导：$f'(t)=\\mathrm e^{2t}+2t\\mathrm e^{2t}$，故 $f'(t)=(1+2t)\\mathrm e^{2t}$。",
  "m1-1988-05": "傅里叶级数在间断点收敛于左右极限的平均值。$x=1$ 处左极限 $f(1-0)=1$（$x^3$ 在 $1$ 处的值）；由周期 $2$，右极限 $f(1+0)=f(-1+0)=2$。平均值为 $(1+2)/2=\\dfrac32$。",
  "m1-1988-06": "对等式两边求导：$3x^2f(x^3-1)=1$。取 $x=2$，则 $x^3-1=7$，得 $12f(7)=1$，故 $f(7)=\\dfrac1{12}$。",
  "m1-1988-07": "$A+B=(\\alpha+\\beta,2\\gamma_2,2\\gamma_3,2\\gamma_4)$，行列式提公因数得 $|A+B|=8|\\alpha+\\beta,\\gamma_2,\\gamma_3,\\gamma_4|$。再按第一列拆开：$|\\alpha+\\beta,\\gamma_2,\\gamma_3,\\gamma_4|=|A|+|B|=4+1=5$。故 $|A+B|=8\\times5$，即 $|A+B|=40$。",
  "m1-1988-08": "微分 $\\mathrm dy=f'(x_0)\\Delta x=\\frac12\\Delta x$，与 $\\Delta x$ 的比值趋于 $\\frac12\\ne0$ 且有限，故是与 $\\Delta x$ 同阶的无穷小，不是等价无穷小。选 B。",
  "m1-1988-09": "$f'(x_0)=0$，由方程得 $f''(x_0)=2f'(x_0)-4f(x_0)=-4f(x_0)<0$。由二阶导数判别法，$f$ 在 $x_0$ 处取得极大值。选 A。",
  "m1-1988-10": "$\\Omega_1$ 是上半球，$\\Omega_2$ 是第一卦限。$z$ 关于 $x,y$ 为偶函数，上半球是第一卦限在 $x,y$ 四个象限的复制，故 $\\iiint_{\\Omega_1}z\\,\\mathrm dv=4\\iiint_{\\Omega_2}z\\,\\mathrm dv$。$x,y,xyz$ 在 $\\Omega_1$ 上关于 $x$ 或 $y$ 为奇函数，积分为 $0$，不等于 $4$ 倍。选 C。",
  "m1-1988-11": "级数在 $x=-1$ 处收敛，收敛半径 $R\\ge|-1-1|=2$。$x=2$ 到中心 $1$ 的距离为 $1<R$，故在 $x=2$ 处绝对收敛。选 B。",
  "m1-1988-12": "向量组线性无关当且仅当其中每个向量都不能由其余向量线性表示：若某向量可由其余表示，则有非零组合为零；反之若有非零组合为零，系数非零的向量就可由其余表示。A 只说存在一组不全为零的数使组合非零，任何向量组都满足；B、C 都比 D 弱。选 D。",
  "m1-1988-13": "直接求偏导：$u_x=f'(x/y)+g(y/x)-\\frac yx g'(y/x)$，$u_{xx}=\\frac1y f''(x/y)+\\frac{y^2}{x^3}g''(y/x)$，$u_{xy}=-\\frac{x}{y^2}f''(x/y)-\\frac{y}{x^2}g''(y/x)$。于是 $x\\frac{\\partial^2u}{\\partial x^2}+y\\frac{\\partial^2u}{\\partial x\\partial y}=\\frac xy f''+\\frac{y^2}{x^2}g''-\\frac xy f''-\\frac{y^2}{x^2}g''=0$。",
  "m1-1988-14": "特征方程 $r^2-3r+2=0$，根为 $1,2$，齐次通解为 $C_1\\mathrm e^x+C_2\\mathrm e^{2x}$。$r=1$ 是单根，设特解 $y_p=Ax\\mathrm e^x$，代入得 $-A\\mathrm e^x=2\\mathrm e^x$，即 $A=-2$。通解为 $y=C_1\\mathrm e^x+C_2\\mathrm e^{2x}-2x\\mathrm e^x$。$y(0)=1$ 得 $C_1+C_2=1$；$y'(0)=C_1+2C_2-2$，切线斜率与 $y=x^2-x+1$ 在 $0$ 处相同为 $-1$，得 $C_1+2C_2=1$。解得 $C_1=1$，$C_2=0$，故 $y(x)=(1-2x)\\mathrm e^x$。",
  "m1-1988-15": "引力 $\\boldsymbol F=k(A-M)/r^3$，其中 $r=|A-M|$。注意到 $(A-M)/r^3=\\nabla_M(1/r)$，故 $\\boldsymbol F$ 是保守场，功只与端点有关：$W=k[1/r]_B^O$。$r_O=1$，$r_B=\\sqrt{2^2+1^2}=\\sqrt5$，故引力所做的功为 $W=k\\left(1-\\frac1{\\sqrt5}\\right)$。",
  "m1-1988-16": "由 $AP=PB$ 得 $A=PBP^{-1}$。直接验算 $AP=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\2&0&-1\\end{pmatrix}=PB$，故 $A=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\6&-1&-1\\end{pmatrix}$。$B=\\operatorname{diag}(1,0,-1)$，$B^5=B$，故 $A^5=PB^5P^{-1}=PBP^{-1}=A=\\begin{pmatrix}1&0&0\\\\2&0&0\\\\6&-1&-1\\end{pmatrix}$。",
  "m1-1988-17": "（1）相似矩阵迹与行列式相等：$\\operatorname{tr}A=2+x=1+y=\\operatorname{tr}B$；$|A|=-2$，$|B|=-2y$，故 $y=1$，$x=0$。（2）$x=0$ 时 $A$ 的特征值为 $2,1,-1$，对应特征向量可取 $(1,0,0)^{\\mathrm T}$、$(0,1,1)^{\\mathrm T}$、$(0,1,-1)^{\\mathrm T}$，按 $B=\\operatorname{diag}(2,1,-1)$ 的顺序排成列，得 $P=\\begin{pmatrix}1&0&0\\\\0&1&-1\\\\0&1&1\\end{pmatrix}$，满足 $P^{-1}AP=B$。",
  "m1-1988-18": "记 $S_1(\\xi)=\\int_a^\\xi[f(\\xi)-f(x)]\\,\\mathrm dx$，$S_2(\\xi)=\\int_\\xi^b[f(x)-f(\\xi)]\\,\\mathrm dx$，令 $F(\\xi)=S_1(\\xi)-3S_2(\\xi)$。$f$ 递增，故 $F(a)=-3\\int_a^b[f(x)-f(a)]\\,\\mathrm dx<0$，$F(b)=\\int_a^b[f(b)-f(x)]\\,\\mathrm dx>0$，由连续性存在 $\\xi$ 使 $F(\\xi)=0$。又 $F'(\\xi)=[(\\xi-a)+3(b-\\xi)]f'(\\xi)>0$，$F$ 严格递增，零点唯一。故存在唯一的 $\\xi\\in(a,b)$ 使 $S_1(\\xi)=3S_2(\\xi)$。",
  "m1-1988-19": "$1-(1-p)^3=\\frac{19}{27}$，即 $(1-p)^3=\\frac8{27}$，开立方得 $1-p=\\frac23$，故 $p=\\dfrac13$。",
  "m1-1988-20": "在单位正方形内画直线 $x+y=6/5$，所求概率等于直线左下方区域的面积：$1-\\frac12\\cdot\\frac45\\cdot\\frac45=1-\\frac8{25}=\\frac{17}{25}$。故 $P\\left(X+Y<\\frac65\\right)=\\frac{17}{25}$。",
  "m1-1988-21": "标准化：$P(9.95<X\\le10.05)=\\Phi(2.5)-\\Phi(-2.5)=2\\Phi(2.5)-1=2\\times0.9938-1=0.9876$。故 $P(9.95<X\\le10.05)=0.9876$。",
  "m1-1988-22": "$Y=1-\\sqrt[3]{X}$ 严格递减，反函数为 $X=(1-Y)^3$，$|\\mathrm dx/\\mathrm dy|=3(1-y)^2$。由单调变换公式，$f_Y(y)=f_X((1-y)^3)\\cdot3(1-y)^2=\\frac{3(1-y)^2}{\\pi[1+(1-y)^6]}$，$-\\infty<y<\\infty$。",
}
