/**
 * 1994 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1994_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1994-01": "$\\cot x\\left(\\frac1{\\sin x}-\\frac1x\\right)=\\frac{\\cos x\\,(x-\\sin x)}{x\\sin^2x}$。$x\\to0$ 时 $\\cos x\\to1$，$x-\\sin x\\sim\\frac{x^3}6$，$x\\sin^2x\\sim x^3$，故极限为 $\\displaystyle\\frac16$。",
  "m1-1994-02": "令 $F(x,y,z)=z-\\mathrm e^z+2xy-3$，$\\nabla F=(2y,2x,1-\\mathrm e^z)$。在 $(1,2,0)$ 处法向量为 $(4,2,0)$，切平面为 $4(x-1)+2(y-2)=0$，即 $2x+y-4=0$。",
  "m1-1994-03": "$u_x=-\\mathrm e^{-x}\\sin\\frac xy+\\frac{\\mathrm e^{-x}}y\\cos\\frac xy$。再对 $y$ 求导：$\\frac{\\partial^2u}{\\partial x\\partial y}=\\mathrm e^{-x}\\left(\\frac{x}{y^2}\\cos\\frac xy-\\frac{x}{y^3}\\sin\\frac xy-\\frac1{y^2}\\cos\\frac xy\\right)$。在 $\\left(2,\\frac1\\pi\\right)$ 处 $\\frac xy=2\\pi$，$\\sin\\frac xy=0$，$\\cos\\frac xy=1$，得 $\\mathrm e^{-2}(2\\pi^2-\\pi^2)=\\displaystyle\\frac{\\pi^2}{e^2}$。",
  "m1-1994-04": "用极坐标：$\\iint_Dx^2\\,\\mathrm dx\\,\\mathrm dy=\\iint_Dy^2\\,\\mathrm dx\\,\\mathrm dy=\\int_0^{2\\pi}\\cos^2\\theta\\,\\mathrm d\\theta\\int_0^Rr^3\\,\\mathrm dr=\\frac{\\pi R^4}4$。故原积分 $=\\displaystyle\\frac{\\pi R^4}{4}\\left(\\frac1{a^2}+\\frac1{b^2}\\right)$，其中题中分母要求 $a,b\\ne0$。",
  "m1-1994-05": "$\\boldsymbol\\beta\\boldsymbol\\alpha^{\\mathrm T}=1+1+1=3$，故 $A^2=\\boldsymbol\\alpha^{\\mathrm T}(\\boldsymbol\\beta\\boldsymbol\\alpha^{\\mathrm T})\\boldsymbol\\beta=3A$。归纳可得对正整数 $n$，$A^n=3^{n-1}A$。",
  "m1-1994-06": "$M$ 的被积函数为奇函数，$M=0$。$N=\\int_{-\\pi/2}^{\\pi/2}\\cos^4x\\,\\mathrm dx>0$（$\\sin^3x$ 积分为 $0$）。$P=-\\int_{-\\pi/2}^{\\pi/2}\\cos^4x\\,\\mathrm dx<0$（$x^2\\sin^3x$ 积分为 $0$）。故 $P<M<N$。选 D。",
  "m1-1994-07": "偏导数存在与连续互不蕴含：例如 $f(x,y)=\\frac{xy}{x^2+y^2}$（$f(0,0)=0$）在原点偏导数存在但不连续；连续函数也未必存在偏导数。故两个偏导数存在既非充分条件又非必要条件。选 D。",
  "m1-1994-08": "$\\frac{|a_n|}{\\sqrt{n^2+\\lambda}}\\le\\frac{|a_n|}{n}\\le\\frac12\\left(a_n^2+\\frac1{n^2}\\right)$，右端两级数均收敛，故原级数绝对收敛。选 C。",
  "m1-1994-09": "分子 $\\sim ax+\\frac b2x^2$，分母 $\\sim-2cx+dx^2$。极限为 $2$ 要求 $a\\ne0$ 且 $c\\ne0$，极限值 $=\\frac{a}{-2c}=2$，故 $a=-4c$。选 D。",
  "m1-1994-10": "设 $k_1(\\boldsymbol\\alpha_1+\\boldsymbol\\alpha_2)+k_2(\\boldsymbol\\alpha_2+\\boldsymbol\\alpha_3)+k_3(\\boldsymbol\\alpha_3+\\boldsymbol\\alpha_4)+k_4(\\boldsymbol\\alpha_4-\\boldsymbol\\alpha_1)=0$，由 $\\boldsymbol\\alpha_1,\\dots,\\boldsymbol\\alpha_4$ 线性无关得 $k_1-k_4=0$，$k_1+k_2=0$，$k_2+k_3=0$，$k_3+k_4=0$，解得 $k_1=k_2=k_3=k_4=0$，故 C 组线性无关。A、B、D 组均可找到非零系数使线性组合为零。选 C。",
  "m1-1994-11": "$\\frac{\\mathrm dx}{\\mathrm dt}=-2t\\sin(t^2)$。$\\frac{\\mathrm dy}{\\mathrm dt}=\\cos(t^2)-2t^2\\sin(t^2)-\\cos(t^2)=-2t^2\\sin(t^2)$。故 $\\frac{\\mathrm dy}{\\mathrm dx}=t$。在 $t=\\sqrt{\\pi/2}$ 时，$\\frac{\\mathrm dy}{\\mathrm dx}=\\sqrt{\\frac\\pi2}$；$\\frac{\\mathrm d^2y}{\\mathrm dx^2}=\\frac{1}{\\mathrm dx/\\mathrm dt}=\\frac1{-2t\\sin(t^2)}=-\\frac1{\\sqrt{2\\pi}}$。",
  "m1-1994-12": "求导：$f'(x)=\\frac1{2(1-x^2)}+\\frac1{2(1+x^2)}-1=\\frac1{1-x^4}-1=\\frac{x^4}{1-x^4}=\\sum_{n=1}^{\\infty}x^{4n}$（$|x|<1$）。逐项积分，$f(0)=0$，得 $f(x)=\\sum_{n=1}^{\\infty}\\frac{x^{4n+1}}{4n+1}=\\frac{x^5}{5}+\\frac{x^9}{9}+\\frac{x^{13}}{13}+\\cdots$，$-1<x<1$。",
  "m1-1994-13": "令 $t=\\tan\\frac x2$，则 $\\sin x=\\frac{2t}{1+t^2}$，$\\cos x=\\frac{1-t^2}{1+t^2}$，$\\mathrm dx=\\frac{2\\,\\mathrm dt}{1+t^2}$，$\\sin2x+2\\sin x=\\frac{8t}{(1+t^2)^2}$。原积分 $=\\int\\frac{1+t^2}{4t}\\,\\mathrm dt=\\frac14\\ln|t|+\\frac{t^2}8+C=\\frac18\\tan^2\\frac x2+\\frac14\\ln\\left|\\tan\\frac x2\\right|+C$。",
  "m1-1994-14": "顶面与底面的 $z^2\\,\\mathrm dx\\,\\mathrm dy$ 项相互抵消（$z=\\pm R$，法向相反）。侧面 $x^2+y^2=R^2$ 上：$\\iint\\frac{x\\,\\mathrm dy\\,\\mathrm dz}{R^2+z^2}=\\int_{-R}^{R}\\int_0^{2\\pi}\\frac{R^2\\cos^2\\theta}{R^2+z^2}\\,\\mathrm d\\theta\\,\\mathrm dz=\\pi R^2\\cdot\\frac1R\\cdot\\frac\\pi2=\\displaystyle\\frac{\\pi^2R}{2}$。",
  "m1-1994-15": "由全微分条件 $\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}$ 得 $f''(x)+f(x)=x^2$。齐次通解为 $C_1\\cos x+C_2\\sin x$，特解为 $x^2-2$。由 $f(0)=0$ 得 $C_1=2$；由 $f'(0)=1$ 得 $C_2=1$。故 $f(x)=2\\cos x+\\sin x+x^2-2$。原全微分方程的通解为 $-2y\\sin x+y\\cos x+2xy+\\frac{x^2y^2}{2}=C$。",
  "m1-1994-16": "由 $\\lim_{x\\to0}\\frac{f(x)}x=0$ 得 $f(0)=0$，$f'(0)=0$。泰勒展开：$f(1/n)=\\frac{f''(\\xi_n)}{2n^2}$，$\\xi_n\\in(0,1/n)$。$f''$ 在 $0$ 附近连续有界，故 $|f(1/n)|\\le\\frac{M}{2n^2}$，与收敛级数比较，级数 $\\displaystyle\\sum_{n=1}^{\\infty}f(1/n)$ 绝对收敛，即 $\\displaystyle\\sum_{n=1}^{\\infty}|f(1/n)|<\\infty$。",
  "m1-1994-17": "线段 $AB$ 参数化为 $(1-t,t,t)$，$t\\in[0,1]$。旋转后横截面半径平方为 $(1-t)^2+t^2$，$z=t$。体积 $V=\\pi\\int_0^1[(1-t)^2+t^2]\\,\\mathrm dt=\\pi\\int_0^1(2t^2-2t+1)\\,\\mathrm dt=\\displaystyle V=\\frac{2\\pi}{3}$。",
  "m1-1994-18": "（1）方程组①：$x_1=-x_2$，$x_4=x_2$，$x_3$ 自由，故一个基础解系为 $\\boldsymbol\\eta_1=(0,0,1,0)^{\\mathrm T}$，$\\boldsymbol\\eta_2=(-1,1,0,1)^{\\mathrm T}$。（2）设公共解为 $k_1(0,1,1,0)^{\\mathrm T}+k_2(-1,2,2,1)^{\\mathrm T}$，代入①的方程得 $k_1+k_2=0$，故 $k_1=-k_2$。两个方程组有非零公共解，所有非零公共解为 $k(-1,1,1,1)^{\\mathrm T}$，$k\\ne0$。",
  "m1-1994-19": "若 $|A|=0$，则 $AA^*=|A|E=0$，即 $AA^{\\mathrm T}=0$。取迹：$\\operatorname{tr}(AA^{\\mathrm T})=\\sum_{i,j}a_{ij}^2=0$，得 $A=0$，与 $A$ 为非零方阵矛盾。故 $|A|\\ne0$；在实矩阵范围内，事实上有 $|A|>0$。",
  "m1-1994-20": "$P(AB)=P(\\overline A\\,\\overline B)=1-P(A)-P(B)+P(AB)$，故 $P(A)+P(B)=1$，即 $P(B)=1-p$。",
  "m1-1994-21": "$P\\{Z=0\\}=P\\{X=0,Y=0\\}=\\frac14$；$P\\{Z=1\\}=1-\\frac14=\\frac34$。故 $Z=\\max\\{X,Y\\}$ 的分布律为 $P\\{Z=0\\}=\\frac14$，$P\\{Z=1\\}=\\frac34$。",
  "m1-1994-22": "$E(Z)=\\frac13E(X)+\\frac12E(Y)=\\frac13$。$D(Z)=\\frac19\\cdot9+\\frac14\\cdot16+2\\cdot\\frac13\\cdot\\frac12\\cdot\\left(-\\frac12\\right)\\cdot3\\cdot4=1+4-2=3$。故 $E(Z)=\\frac13$，$D(Z)=3$。进一步，$\\rho_{XZ}=\\frac{\\operatorname{Cov}(X,Z)}{\\sigma_X\\sigma_Z}=0$，且 $(X,Z)$ 服从二维正态分布，故 $X$ 与 $Z$ 相互独立。",
}
