/**
 * 1990 年数一真题自写解析（ownSolution 覆盖表）。
 * 与 math1Early1987_2002.ts 分离存放：重新生成试卷文件不会丢失这里的数据。
 * 键为题号 id，值为自写解析；原 explanation（参考题解）保留在试卷文件中不动。
 */
export const MATH1_1990_OWN_SOLUTIONS: Record<string, string> = {
  "m1-1990-01": "直线的方向向量为 $(-1,3,1)$，它就是所求平面的法向量。过 $M(1,2,-1)$ 的平面方程为 $-(x-1)+3(y-2)+(z+1)=0$，即 $x-3y-z+4=0$。",
  "m1-1990-02": "$\\left(\\frac{x+a}{x-a}\\right)^x=\\left(1+\\frac{2a}{x-a}\\right)^x$，取对数后 $x\\ln\\left(1+\\frac{2a}{x-a}\\right)\\sim x\\cdot\\frac{2a}{x-a}\\to2a$，故极限为 $\\mathrm e^{2a}$。",
  "m1-1990-03": "$f(x)$ 的取值只有 $0$ 和 $1$，且 $|f(x)|\\le1$ 恒成立，故 $f[f(x)]=1$，即对所有实数 $x$，均有 $f[f(x)]=1$。",
  "m1-1990-04": "交换积分次序：积分区域为 $0\\le x\\le y\\le2$，故原积分 $=\\int_0^2\\int_0^y\\mathrm e^{-y^2}\\,\\mathrm dx\\,\\mathrm dy=\\int_0^2y\\mathrm e^{-y^2}\\,\\mathrm dy=\\left[-\\frac12\\mathrm e^{-y^2}\\right]_0^2=\\displaystyle\\frac{1-\\mathrm e^{-4}}2$。",
  "m1-1990-05": "$\\boldsymbol\\alpha_2-\\boldsymbol\\alpha_1=\\boldsymbol\\alpha_3-\\boldsymbol\\alpha_2=(1,1,1,1)$，且 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 线性无关，故向量组可由 $\\boldsymbol\\alpha_1,\\boldsymbol\\alpha_2$ 线性表示，秩为 $2$。",
  "m1-1990-06": "变限积分求导：$F'(x)=f(\\mathrm e^{-x})\\cdot(-\\mathrm e^{-x})-f(x)=-\\mathrm e^{-x}f(\\mathrm e^{-x})-f(x)$。选 A。",
  "m1-1990-07": "逐阶求导找规律：$f'=f^2$，$f''=2ff'=2f^3$，$f'''=6f^2f'=6f^4$。归纳可得 $f^{(n)}(x)=n![f(x)]^{n+1}$。选 A。",
  "m1-1990-08": "$\\left|\\frac{\\sin n\\alpha}{n^2}\\right|\\le\\frac1{n^2}$，故第一项级数绝对收敛；第二项 $\\sum\\frac1{\\sqrt n}$ 发散。收敛级数与发散级数之差发散。选 C。",
  "m1-1990-09": "由 $\\lim_{x\\to0}\\frac{f(x)}{1-\\cos x}=2$ 及 $1-\\cos x\\sim\\frac{x^2}2$ 得 $f(x)\\sim x^2$，故在 $0$ 附近 $f(x)>0=f(0)$，$f$ 在 $x=0$ 处取得极小值。选 D。",
  "m1-1990-10": "通解等于一个特解加齐次通解。$\\frac{\\boldsymbol\\beta_1+\\boldsymbol\\beta_2}2$ 是 $AX=b$ 的解；$\\boldsymbol\\alpha_1$ 与 $\\boldsymbol\\alpha_1-\\boldsymbol\\alpha_2$ 线性无关，是齐次通解的基。故通解为 $k_1\\boldsymbol\\alpha_1+k_2(\\boldsymbol\\alpha_1-\\boldsymbol\\alpha_2)+\\frac{\\boldsymbol\\beta_1+\\boldsymbol\\beta_2}2$。选 B。",
  "m1-1990-11": "分部积分：取 $u=\\ln(1+x)$，$\\mathrm dv=\\frac{\\mathrm dx}{(2-x)^2}$，则 $v=\\frac1{2-x}$。原积分 $=\\left[\\frac{\\ln(1+x)}{2-x}\\right]_0^1-\\int_0^1\\frac{\\mathrm dx}{(2-x)(1+x)}=\\ln2-\\frac13\\int_0^1\\left(\\frac1{1+x}+\\frac1{2-x}\\right)\\mathrm dx=\\ln2-\\frac13\\cdot2\\ln2=\\displaystyle\\frac13\\ln2$。",
  "m1-1990-12": "记 $u=2x-y$，$v=y\\sin x$。$z_x=2f_u+y\\cos x\\cdot f_v$。再对 $y$ 求导：$2f_u$ 的导数为 $2(-f_{uu}+\\sin x\\,f_{uv})$；$y\\cos x\\cdot f_v$ 的导数为 $\\cos x\\cdot f_v+y\\cos x(-f_{uv}+\\sin x\\,f_{vv})$。合并得 $\\frac{\\partial^2z}{\\partial x\\partial y}=-2f_{uu}+(2\\sin x-y\\cos x)f_{uv}+\\cos x\\,f_v+y\\sin x\\cos x\\,f_{vv}$。",
  "m1-1990-13": "特征方程 $(r+2)^2=0$，$r=-2$ 为二重根，齐次通解为 $\\mathrm e^{-2x}(C_1+C_2x)$。右端 $\\mathrm e^{-2x}$ 与特征根共振，设特解为 $Ax^2\\mathrm e^{-2x}$，代入得 $A=\\frac12$。故通解为 $y(x)=\\mathrm e^{-2x}\\left(C_1+C_2x+\\frac{x^2}{2}\\right)$，$C_1,C_2$ 为任意常数。",
  "m1-1990-14": "$\\sum_{n=0}^{\\infty}x^n=\\frac1{1-x}$，$\\sum_{n=0}^{\\infty}nx^n=\\frac{x}{(1-x)^2}$（对几何级数求导）。故 $S(x)=2\\cdot\\frac{x}{(1-x)^2}+\\frac1{1-x}=\\frac{1+x}{(1-x)^2}$。收敛半径为 $1$，端点处通项不趋于 $0$，收敛域为 $(-1,1)$，和函数为 $S(x)=\\frac{1+x}{(1-x)^2}$，$-1<x<1$。",
  "m1-1990-15": "把上半球面与圆盘 $z=0$、$x^2+y^2\\le4$ 闭合（圆盘法向量向下）。被积向量场 $(0,yz,2)$ 的散度为 $z$，高斯公式给出闭合曲面积分 $=\\iiint z\\,\\mathrm dv=4\\pi$。圆盘上的积分为 $-2\\times4\\pi=-8\\pi$。故 $I=4\\pi-(-8\\pi)=12\\pi$。",
  "m1-1990-16": "因 $f$ 不恒为常数且 $f(a)=f(b)$，必存在 $c\\in(a,b)$ 使 $f(c)\\ne f(a)$。若 $f(c)>f(a)$，在 $[a,c]$ 上用拉格朗日中值定理，存在 $\\xi\\in(a,c)$ 使 $f'(\\xi)=\\frac{f(c)-f(a)}{c-a}>0$；若 $f(c)<f(a)$，在 $[c,b]$ 上用中值定理，存在 $\\xi\\in(c,b)$ 使 $f'(\\xi)=\\frac{f(b)-f(c)}{b-c}>0$。两种情形都给出 $(a,b)$ 内一点使 $f'(\\xi)>0$。",
  "m1-1990-17": "由 $A(E-C^{-1}B)^{\\mathrm T}C^{\\mathrm T}=E$，注意到 $(E-C^{-1}B)^{\\mathrm T}C^{\\mathrm T}=[C(E-C^{-1}B)]^{\\mathrm T}=(C-B)^{\\mathrm T}$，故 $E=A(C-B)^{\\mathrm T}$。$C-B=\\begin{pmatrix}1&2&3&4\\\\0&1&2&3\\\\0&0&1&2\\\\0&0&0&1\\end{pmatrix}$，其逆为 $\\begin{pmatrix}1&-2&1&0\\\\0&1&-2&1\\\\0&0&1&-2\\\\0&0&0&1\\end{pmatrix}$，故 $A=((C-B)^{-1})^{\\mathrm T}=\\begin{pmatrix}1&0&0&0\\\\-2&1&0&0\\\\1&-2&1&0\\\\0&1&-2&1\\end{pmatrix}$。",
  "m1-1990-18": "二次型的矩阵为 $A=\\begin{pmatrix}1&-2&2\\\\-2&4&-4\\\\2&-4&4\\end{pmatrix}$，秩为 $1$，迹为 $9$，故特征值为 $0,0,9$。$9$ 对应的单位特征向量为 $\\left(\\frac13,-\\frac23,\\frac23\\right)$；$0$ 对应的正交单位特征向量可取 $\\left(\\frac2{\\sqrt5},\\frac1{\\sqrt5},0\\right)$ 与 $\\left(-\\frac2{3\\sqrt5},\\frac4{3\\sqrt5},\\frac5{3\\sqrt5}\\right)$。取正交变换 $X=QY$，其中 $Q$ 以这三个向量为列，则标准形为 $f=9y_3^2$，即对角系数为 $0,0,9$。",
  "m1-1990-19": "由题意力场为 $\\boldsymbol F=(-y,x)$（大小为 $|OP|$，垂直于 $OP$，且 $F_y=x>0$）。做功 $W=\\int_C-y\\,\\mathrm dx+x\\,\\mathrm dy$，$C$ 为以 $AB$ 为直径的半圆弧。补线段 $BA$ 构成闭合曲线：由格林公式，闭合积分为 $\\iint 2\\,\\mathrm dA=2\\times\\frac{\\pi(\\sqrt2)^2}2=2\\pi$。线段 $BA$ 在直线 $y=x+1$ 上，$\\int_{BA}-y\\,\\mathrm dx+x\\,\\mathrm dy=\\int_3^1(-1)\\,\\mathrm dx=2$。故 $W=2\\pi-2=2(\\pi-1)$。",
  "m1-1990-20": "$x<0$ 时 $F(x)=\\int_{-\\infty}^x\\frac12\\mathrm e^t\\,\\mathrm dt=\\frac12\\mathrm e^x$；$x\\ge0$ 时 $F(x)=\\frac12+\\int_0^x\\frac12\\mathrm e^{-t}\\,\\mathrm dt=1-\\frac12\\mathrm e^{-x}$。故 $\\boxed{F(x)=\\begin{cases}\\dfrac12\\mathrm e^x,&x<0,\\\\1-\\dfrac12\\mathrm e^{-x},&x\\ge0.\\end{cases}}$",
  "m1-1990-21": "$P(AB)=P(A)+P(B)-P(A\\cup B)=0.4+0.3-0.6=0.1$，故 $P(A\\overline B)=P(A)-P(AB)=0.4-0.1$，即 $P(A\\overline B)=0.3$。",
  "m1-1990-22": "泊松分布 $X\\sim P(2)$ 的期望为 $2$，故 $E(Z)=3E(X)-2=3\\times2-2$，即 $E(Z)=4$。",
  "m1-1990-23": "区域 $D$ 是三角形，面积为 $1$，均匀分布密度为 $1$。$f_X(x)=\\int_{-x}^{x}1\\,\\mathrm dy=2x$（$0<x<1$），其余为 $0$。$E(X)=\\int_0^12x^2\\,\\mathrm dx=\\frac23$，$E(X^2)=\\int_0^12x^3\\,\\mathrm dx=\\frac12$，$D(X)=\\frac12-\\frac49=\\frac1{18}$，故 $D(Z)=4D(X)=\\frac29$。",
}
