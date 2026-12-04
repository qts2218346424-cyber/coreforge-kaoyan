/**
 * 2001 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_2001_OWN_SOLUTIONS: Record<string, string> = {
  "m1-2001-01": "通解 $\\mathrm e^x(C_1\\sin x+C_2\\cos x)$ 对应特征根 $1\\pm i$，特征方程为 $(r-1)^2+1=0$，即 $r^2-2r+2=0$，故微分方程为 $y''-2y'+2y=0$。",
  "m1-2001-02": "$\\operatorname{grad}r=\\frac{(x,y,z)}r$，$\\operatorname{div}(\\operatorname{grad}r)=\\Delta r=\\frac2r$。在 $(1,-2,2)$ 处 $r=3$，故值为 $\\dfrac23$。",
  "m1-2001-03": "积分区域为 $y\\in[-1,0]$，$x\\in[2,1-y]$，即 $x\\in[1,2]$，$y\\in[1-x,0]$。注意原积分中 $x$ 从 $2$ 积到 $1-y<2$，交换次序后带负号：$-\\displaystyle\\int_1^2\\mathrm dx\\int_{1-x}^0 f(x,y)\\,\\mathrm dy$。",
  "m1-2001-04": "$(A-E)(A+2E)=A^2+A-2E=2E$，故 $(A-E)^{-1}=\\dfrac12(A+2E)$。",
  "m1-2001-05": "由切比雪夫不等式，$P\\{|X-E(X)|\\ge2\\}\\le\\frac{D(X)}{4}=\\frac24=\\dfrac12$。",
  "m1-2001-06": "看 $f$ 的单调性：$x<0$ 时 $f$ 单调递增，$x\\to0^-$ 时曲线陡峭上升，故 $f'>0$ 且 $x\\to0^-$ 时 $f'\\to+\\infty$；$x\\to-\\infty$ 时曲线趋平，$f'\\to0^+$。$x>0$ 时 $f$ 从 $-\\infty$ 陡峭上升，$f'\\to+\\infty$，在极大值点 $f'=0$，极大到极小之间 $f'<0$，极小值点 $f'=0$，之后 $f'>0$ 递增。只有 D 的图形符合：两侧在 $0$ 附近均为 $+\\infty$，右侧两次穿过零点。选 D。",
  "m1-2001-07": "曲线 $\\{z=f(x,y),y=0\\}$ 的参数为 $x$，切向量为 $(1,0,f_x(0,0))=(1,0,3)$。A 错在偏导数存在不能保证可微；B 的法向量应为 $(-3,-1,1)$。选 C。",
  "m1-2001-08": "B：令 $t=1-\\mathrm e^h$，则 $t/h\\to-1$，$\\lim_{h\\to0}\\frac{f(1-\\mathrm e^h)}h=-f'(0)$，且 $t$ 随 $h$ 取遍 $0$ 两侧，故极限存在当且仅当 $f'(0)$ 存在。A 只探查 $x>0$ 一侧，C 的极限恒为 $0$（分子 $\\sim f'(0)h^3/6$），D 的极限存在不能推出可导。选 B。",
  "m1-2001-09": "$A$ 与 $B$ 的特征值均为 $4,0,0,0$；$A$ 对称可对角化，$B$ 已对角化，故相似；两者正惯性指数均为 $1$，负惯性指数均为 $0$，故合同。选 A。",
  "m1-2001-10": "$X+Y=n$，故 $Y=n-X$，$\\operatorname{Cov}(X,Y)=-D(X)$，相关系数为 $-1$。选 A。",
  "m1-2001-11": "令 $t=\\mathrm e^x$，原积分 $=\\int\\frac{\\arctan t}{t^3}\\,\\mathrm dt$。分部积分：$-\\frac{\\arctan t}{2t^2}+\\frac12\\int\\left(\\frac1{t^2}-\\frac1{1+t^2}\\right)\\mathrm dt=-\\frac{\\arctan e^x}{2e^{2x}}-\\frac1{2e^x}-\\frac12\\arctan e^x+C$。",
  "m1-2001-12": "$\\varphi(x)=f(x,f(x,x))$。$\\varphi'(x)=f_x+3f_y\\cdot\\frac{\\mathrm d}{\\mathrm dx}f(x,x)$，其中 $\\frac{\\mathrm d}{\\mathrm dx}f(x,x)\\big|_{x=1}=f_x(1,1)+f_y(1,1)=5$。故 $\\varphi'(1)=2+3\\times5=17$，$\\left.\\dfrac{\\mathrm d}{\\mathrm dx}\\varphi^3(x)\\right|_{x=1}=3\\varphi(1)^2\\varphi'(1)=3\\times1\\times17=51$。",
  "m1-2001-13": "（1）$\\arctan x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n+1}}{2n+1}$，故 $f(x)=\\frac{1+x^2}{x}\\arctan x=1+2\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{1-4n^2}x^{2n}$，$-1\\le x\\le1$，收敛半径为 $1$，两个端点均绝对收敛。（2）令 $x=1$：$f(1)=\\frac\\pi2=1+2\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{1-4n^2}$，得 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{1-4n^2}=\\frac\\pi4-\\frac12$。",
  "m1-2001-14": "由斯托克斯公式，旋度为 $(-2y-4z,-2z-6x,-2x-2y)$。平面 $x+y+z=2$ 的单位法向量为 $(1,1,1)/\\sqrt3$，通量密度为 $\\frac{-8x-4y-6z}{\\sqrt3}$。在平面上 $z=2-x-y$，化为 $\\frac{-2x+2y-12}{\\sqrt3}$。区域 $|x|+|y|\\le1$ 的面积为 $2$，$\\mathrm dS=\\sqrt3\\,\\mathrm dA$，故 $I=-24$。",
  "m1-2001-15": "（1）由拉格朗日中值定理，$f(x)-f(0)=xf'(\\xi)$，$\\xi$ 在 $0$ 与 $x$ 之间，记 $\\xi=\\theta(x)x$，$\\theta(x)\\in(0,1)$；$f''\\ne0$ 说明 $f'$ 严格单调，故 $\\theta(x)$ 唯一。每个 $x\\in(-1,1)\\setminus\\{0\\}$ 都对应唯一的 $\\theta(x)\\in(0,1)$，使 $f(x)=f(0)+xf'(\\theta(x)x)$。（2）泰勒展开：$f(x)=f(0)+xf'(0)+\\frac{x^2}2f''(\\xi_1)$，$f'(\\theta x)=f'(0)+\\theta xf''(\\xi_2)$，比较得 $\\theta(x)=\\frac{f''(\\xi_1)}{2f''(\\xi_2)}\\to\\frac12$。",
  "m1-2001-16": "体积 $V=\\int_0^h\\pi r^2\\,\\mathrm dz=\\frac{\\pi h^3}4$；侧面积 $S=\\int_0^{h/\\sqrt2}2\\pi r\\sqrt{1+16r^2/h^2}\\,\\mathrm dr=\\frac{13\\pi h^2}{12}$。$\\frac{\\mathrm dV}{\\mathrm dt}=-0.9S$ 得 $\\frac{3\\pi h^2}4\\frac{\\mathrm dh}{\\mathrm dt}=-\\frac{0.9\\times13\\pi h^2}{12}$，即 $\\frac{\\mathrm dh}{\\mathrm dt}=-1.3$。高度为 $130$ 厘米的雪堆全部融化需要 $100$ 小时。",
  "m1-2001-17": "$\\boldsymbol\\beta_1,\\dots,\\boldsymbol\\beta_s$ 是 $\\boldsymbol\\alpha_1,\\dots,\\boldsymbol\\alpha_s$ 的线性组合，变换矩阵为循环矩阵，其行列式为 $t_1^s+(-1)^{s+1}t_2^s$。$\\boldsymbol\\beta$ 组为基础解系当且仅当行列式非零，即 $t_1^s+(-1)^{s+1}t_2^s\\ne0$。对实数参数，等价地说：$s$ 为奇数时 $t_1\\ne-t_2$；$s$ 为偶数时同时要求 $t_1\\ne t_2$、$t_1\\ne-t_2$；$s=1$ 时条件为 $t_1+t_2\\ne0$。",
  "m1-2001-18": "（1）$A\\boldsymbol x, A^2\\boldsymbol x$ 的像：$AP=(A\\boldsymbol x,A^2\\boldsymbol x,A^3\\boldsymbol x)=(A\\boldsymbol x,A^2\\boldsymbol x,3A\\boldsymbol x-2A^2\\boldsymbol x)=PB$，故 $B=\\begin{pmatrix}0&0&0\\\\1&0&3\\\\0&1&-2\\end{pmatrix}$。（2）$A$ 与 $B$ 相似，$|A+E|=|B+E|=\\begin{vmatrix}1&0&0\\\\1&1&3\\\\0&1&-1\\end{vmatrix}=-4$。",
  "m1-2001-19": "（1）在 $X=n$ 的条件下，每位乘客独立以概率 $p$ 下车，故 $P(Y=m\\mid X=n)=\\binom nm p^m(1-p)^{n-m}$（$0\\le m\\le n$），其余整数 $m$ 的条件概率为 $0$。（2）$P(X=n,Y=m)=P(X=n)P(Y=m\\mid X=n)=\\mathrm e^{-\\lambda}\\frac{\\lambda^n}{m!(n-m)!}p^m(1-p)^{n-m}$（$n=0,1,2,\\ldots$，$m=0,1,\\ldots,n$），其余情况为 $0$。",
  "m1-2001-20": "记 $Z_i=X_i+X_{n+i}$，则 $Z_i$ 独立同分布于 $N(2\\mu,2\\sigma^2)$，且 $2\\overline X=\\bar Z$。$Y=\\sum_{i=1}^n(Z_i-\\bar Z)^2$，故 $E(Y)=2(n-1)\\sigma^2$。",
}
