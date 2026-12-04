import { MATH1_2026_OWN_SOLUTIONS } from './math1-2026'
import { MATH1_2007_OWN_SOLUTIONS } from './math1-2007'
import { MATH1_2008_OWN_SOLUTIONS } from './math1-2008'
import { MATH1_2009_OWN_SOLUTIONS } from './math1-2009'
import { MATH1_2010_OWN_SOLUTIONS } from './math1-2010'
import { MATH1_2011_OWN_SOLUTIONS } from './math1-2011'
import { MATH1_2012_OWN_SOLUTIONS } from './math1-2012'
import { MATH1_2013_OWN_SOLUTIONS } from './math1-2013'
import { MATH1_2014_OWN_SOLUTIONS } from './math1-2014'
import { MATH1_2015_OWN_SOLUTIONS } from './math1-2015'
import { MATH1_2016_OWN_SOLUTIONS } from './math1-2016'
import { MATH1_2017_OWN_SOLUTIONS } from './math1-2017'
import { MATH1_2018_OWN_SOLUTIONS } from './math1-2018'
import { MATH1_2019_OWN_SOLUTIONS } from './math1-2019'
import { MATH1_2020_OWN_SOLUTIONS } from './math1-2020'
import { MATH1_2021_OWN_SOLUTIONS } from './math1-2021'
import { MATH1_2022_OWN_SOLUTIONS } from './math1-2022'
import { MATH1_2023_OWN_SOLUTIONS } from './math1-2023'

/**
 * 数一真题自写解析覆盖表：题号 id -> ownSolution。
 * 按年分文件存放（math1-YYYY.ts），这里汇总；试卷数据层在 examPapers/index.ts 按题号合并进试卷。
 */
export const MATH1_OWN_SOLUTIONS: Record<string, string> = {
  ...MATH1_2026_OWN_SOLUTIONS,
  ...MATH1_2007_OWN_SOLUTIONS,
  ...MATH1_2008_OWN_SOLUTIONS,
  ...MATH1_2009_OWN_SOLUTIONS,
  ...MATH1_2010_OWN_SOLUTIONS,
  ...MATH1_2011_OWN_SOLUTIONS,
  ...MATH1_2012_OWN_SOLUTIONS,
  ...MATH1_2013_OWN_SOLUTIONS,
  ...MATH1_2014_OWN_SOLUTIONS,
  ...MATH1_2015_OWN_SOLUTIONS,
  ...MATH1_2016_OWN_SOLUTIONS,
  ...MATH1_2017_OWN_SOLUTIONS,
  ...MATH1_2018_OWN_SOLUTIONS,
  ...MATH1_2019_OWN_SOLUTIONS,
  ...MATH1_2020_OWN_SOLUTIONS,
  ...MATH1_2021_OWN_SOLUTIONS,
  ...MATH1_2022_OWN_SOLUTIONS,
  ...MATH1_2023_OWN_SOLUTIONS,
}
