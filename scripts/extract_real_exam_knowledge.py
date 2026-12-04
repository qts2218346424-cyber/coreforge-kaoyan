#!/usr/bin/env python3
"""
内部真题提取分析与知识库考情内化脚本（离线运行，零运行时开销）。
读取近 20 年全科统考真题（408 / 数学一 / 数学二），与 CORE_SYLLABUS 考纲节点对齐，
生成轻量级结构化考情索引 `server/data/real-exam-insights.ts`，
并检查题型专项分类覆盖率。
"""

import json
import os
import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

PAPER_FILES = [
    ROOT / "src/data/examPapers/real/cs408Real.ts",
    ROOT / "src/data/examPapers/real/math1Extra.ts",
    ROOT / "src/data/examPapers/real/math2Real.ts",
    ROOT / "src/data/examPapers/math1Mature2004_2015.ts",
    ROOT / "src/data/examPapers/classicMathPapers.ts",
]

SYLLABUS_FILE = ROOT / "server/data/syllabus.ts"
OUT_FILE = ROOT / "server/data/real-exam-insights.ts"


def load_papers_from_ts(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8")
    m = re.search(r"export const [A-Z0-9_]+\s*(?::\s*ExamPaper\[\])?\s*=\s*\[", text)
    if not m:
        raise ValueError(f"无法定位数组导出: {path}")
    start = m.end() - 1
    depth = 0
    in_str = False
    esc = False
    end = -1
    for i in range(start, len(text)):
        ch = text[i]
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == '"':
                in_str = False
        else:
            if ch == '"':
                in_str = True
            elif ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
                if depth == 0:
                    end = i + 1
                    break
    if end == -1:
        raise ValueError(f"数组括号未闭合: {path}")
    arr_str = text[start:end]
    arr_str = re.sub(r",(\s*[\]}])", r"\1", arr_str)
    return json.loads(arr_str)


def load_syllabus_nodes(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8")
    m = re.search(r"export const CORE_SYLLABUS:\s*SyllabusNode\[\]\s*=\s*(\[[\s\S]*?\])\s*\n(?:/\*|export|\Z)", text)
    if not m:
        raise ValueError("无法定位 CORE_SYLLABUS")
    block = m.group(1)

    nodes = []
    # 逐个对象块匹配
    obj_pattern = re.compile(r"\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}", re.S)
    for om in obj_pattern.finditer(block):
        body = om.group(1)
        id_m = re.search(r"id:\s*['\"]([^'\"]+)['\"]", body)
        dom_m = re.search(r"domain:\s*['\"]([^'\"]+)['\"]", body)
        sub_m = re.search(r"subject:\s*['\"]([^'\"]+)['\"]", body)
        l1_m = re.search(r"level1:\s*['\"]([^'\"]+)['\"]", body)
        l2_m = re.search(r"level2:\s*['\"]([^'\"]+)['\"]", body)
        l3_m = re.search(r"level3:\s*['\"]([^'\"]+)['\"]", body)
        kw_m = re.search(r"keywords:\s*\[([^\]]*)\]", body)
        if not (id_m and dom_m and sub_m and l2_m):
            continue
        keywords = re.findall(r"['\"]([^'\"]+)['\"]", kw_m.group(1)) if kw_m else []
        nodes.append(
            {
                "id": id_m.group(1),
                "domain": dom_m.group(1),
                "subject": sub_m.group(1),
                "level1": l1_m.group(1) if l1_m else "",
                "level2": l2_m.group(1),
                "level3": l3_m.group(1) if l3_m else "",
                "keywords": keywords,
            }
        )
    return nodes


def clean_brief(raw: str, max_len: int = 46) -> str:
    s = re.sub(r"^【[^】]{2,40}】", "", raw or "")
    s = re.sub(r"\$\$?([^$]+)\$\$?", r"\1", s)
    s = re.sub(r"\\[a-zA-Z]+", " ", s)
    s = re.sub(r"[\r\n\t]+", " ", s)
    s = re.sub(r"\s{2,}", " ", s).strip()
    if len(s) > max_len:
        return s[: max_len - 1].rstrip() + "…"
    return s


def normalize_subject(sub: str, domain: str) -> str:
    s = (sub or "").strip()
    if "数据结构" in s:
        return "数据结构"
    if "组成" in s or "计组" in s:
        return "计算机组成原理"
    if "操作系统" in s:
        return "操作系统"
    if "网络" in s:
        return "计算机网络"
    if "高数" in s or "高等数学" in s:
        return "高等数学"
    if "线代" in s or "线性代数" in s:
        return "线性代数"
    if "概率" in s:
        return "概率论与数理统计"
    return s


def match_syllabus(q: dict, paper: dict, nodes_by_subject: dict[str, list[dict]], all_nodes: list[dict]) -> dict | None:
    domain = q.get("domain") or paper.get("domain") or ""
    subject = normalize_subject(q.get("subject", ""), domain)
    candidates = nodes_by_subject.get(subject)
    if not candidates:
        candidates = [n for n in all_nodes if n["domain"] == domain]
    if not candidates:
        return None

    chapter = (q.get("chapter") or "").lower()
    kps = [str(k).lower() for k in (q.get("keyPoints") or []) if k]
    tags = [str(t).lower() for t in (q.get("tags") or []) if t]
    stem = (q.get("question") or "").lower()
    exp = (q.get("explanation") or "")[:160].lower()

    best_node = None
    best_score = 0

    for node in candidates:
        score = 0
        l1 = node["level1"].lower()
        l2 = node["level2"].lower()
        l3 = node["level3"].lower()

        # 章节匹配
        if chapter and chapter not in ("核心考点综合", "填空题核心考点"):
            ch_clean = re.sub(r"[·•\-—\s]+", "", chapter)
            l1_clean = re.sub(r"^[一二三四五六七八九十]+、", "", l1)
            if l2 in chapter or chapter in l2:
                score += 18
            elif l1_clean and (l1_clean in ch_clean or ch_clean in l1_clean):
                score += 10

        # 关键词匹配
        for kw in node["keywords"]:
            kw_l = kw.lower().strip()
            if len(kw_l) < 2:
                continue
            if any(kw_l == kp or kw_l in kp or kp in kw_l for kp in kps):
                score += 14
            if kw_l in chapter:
                score += 10
            if any(kw_l in tg for tg in tags):
                score += 6
            if kw_l in stem:
                score += 5
            if kw_l in exp:
                score += 3

        # level2 标题直接命中
        if len(l2) >= 2:
            if any(l2 in kp or kp in l2 for kp in kps):
                score += 16
            if l2 in stem:
                score += 8

        # 微弱兜底分：level3 中的双字词命中
        if score == 0:
            for kp in kps:
                if len(kp) >= 2 and (kp in l3 or kp in l2 or kp in l1):
                    score += 6

        if score > best_score:
            best_score = score
            best_node = node

    return best_node if best_score >= 5 else None


def is_noise_kp(kp: str) -> bool:
    s = kp.strip()
    if not s or len(s) < 2 or len(s) > 22:
        return True
    if re.match(r"^\d{4}", s):
        return True
    noise = {
        "高等数学真题",
        "线性代数真题",
        "概率论真题",
        "数学一",
        "数学二",
        "考研数学",
        "填空题核心突破",
        "核心考点综合",
        "历年真题",
        "408真题",
        "数据结构",
        "计算机组成原理",
        "操作系统",
        "计算机网络",
        "高等数学",
        "线性代数",
        "概率论与数理统计",
    }
    return s in noise


def main():
    all_nodes = load_syllabus_nodes(SYLLABUS_FILE)
    nodes_by_subject: dict[str, list[dict]] = defaultdict(list)
    for n in all_nodes:
        nodes_by_subject[n["subject"]].append(n)

    papers: list[dict] = []
    seen_paper_keys = set()
    # real 文件优先，再补旧经典卷
    for pfile in PAPER_FILES:
        loaded = load_papers_from_ts(pfile)
        for p in loaded:
            if p.get("paperType") == "mock":
                continue
            pkey = (p.get("category"), p.get("year"))
            if pkey in seen_paper_keys:
                continue
            seen_paper_keys.add(pkey)
            papers.append(p)

    total_q = 0
    matched_q = 0
    bucket: dict[str, dict] = {}
    unmatched_samples = []

    for paper in papers:
        year = int(paper["year"])
        category = paper.get("category", "")
        for q in paper.get("questions", []):
            total_q += 1
            node = match_syllabus(q, paper, nodes_by_subject, all_nodes)
            if not node:
                if len(unmatched_samples) < 15:
                    unmatched_samples.append((paper["id"], q.get("subject"), q.get("chapter"), q.get("keyPoints", [])))
                continue

            matched_q += 1
            sid = node["id"]
            if sid not in bucket:
                bucket[sid] = {
                    "syllabusId": sid,
                    "years": set(),
                    "totalCount": 0,
                    "recent5YearsCount": 0,
                    "angles": Counter(),
                    "samples": [],
                }
            entry = bucket[sid]
            entry["totalCount"] += 1
            if year >= 2022:
                entry["recent5YearsCount"] += 1
            entry["years"].add(year)

            for kp in q.get("keyPoints") or []:
                kp_s = str(kp).strip()
                if not is_noise_kp(kp_s):
                    entry["angles"][kp_s] += 1

            entry["samples"].append(
                {
                    "id": q.get("id", ""),
                    "year": year,
                    "category": category,
                    "questionNumber": q.get("paperQuestionNumber"),
                    "type": q.get("type", "choice"),
                    "brief": clean_brief(q.get("question", "")),
                }
            )

    insights_out: dict[str, dict] = {}
    for sid, entry in sorted(bucket.items()):
        total = entry["totalCount"]
        rec5 = entry["recent5YearsCount"]
        if total >= 8 or rec5 >= 3:
            heat = "必考高频"
        elif total >= 3 or rec5 >= 1:
            heat = "常考重点"
        else:
            heat = "低频轮考"

        # 优先选不同年份的较新代表真题，最多 4 条
        samples_sorted = sorted(entry["samples"], key=lambda x: (-x["year"], x.get("questionNumber") or 99))
        picked_samples = []
        used_years = set()
        for sp in samples_sorted:
            if sp["year"] not in used_years:
                picked_samples.append(sp)
                used_years.add(sp["year"])
            if len(picked_samples) >= 4:
                break
        if len(picked_samples) < 4:
            for sp in samples_sorted:
                if sp not in picked_samples:
                    picked_samples.append(sp)
                if len(picked_samples) >= 4:
                    break

        top_angles = [k for k, _ in entry["angles"].most_common(5)]

        insights_out[sid] = {
            "syllabusId": sid,
            "totalCount": total,
            "recent5YearsCount": rec5,
            "years": sorted(entry["years"], reverse=True),
            "heatLevel": heat,
            "topAngles": top_angles,
            "sampleQuestions": picked_samples,
        }

    ts_header = """/**
 * 由 scripts/extract_real_exam_knowledge.py 从近 20 年统考真题离线提取生成。
 * 将历年真题考频、出题年份、高频命题角度与代表真题索引内化进考纲知识库节点。
 */

export interface RealExamSampleRef {
  id: string
  year: number
  category: string
  questionNumber?: number
  type: string
  brief: string
}

export interface SyllabusRealExamInsight {
  syllabusId: string
  totalCount: number
  recent5YearsCount: number
  years: number[]
  heatLevel: '必考高频' | '常考重点' | '低频轮考'
  topAngles: string[]
  sampleQuestions: RealExamSampleRef[]
}

export const REAL_EXAM_INSIGHTS_BY_SYLLABUS: Record<string, SyllabusRealExamInsight> = """

    ts_footer = """

export function getSyllabusRealExamInsight(syllabusId: string): SyllabusRealExamInsight | undefined {
  if (!syllabusId) return undefined
  return REAL_EXAM_INSIGHTS_BY_SYLLABUS[syllabusId]
}
"""

    OUT_FILE.write_text(
        ts_header + json.dumps(insights_out, ensure_ascii=False, indent=2) + ts_footer,
        encoding="utf-8",
    )

    coverage = (matched_q / total_q * 100) if total_q else 0
    print(f"Papers processed: {len(papers)}")
    print(f"Questions matched to CORE_SYLLABUS: {matched_q}/{total_q} ({coverage:.1f}%)")
    print(f"Syllabus nodes with exam insights: {len(insights_out)}/{len(all_nodes)}")
    print(f"Output size: {OUT_FILE.stat().st_size / 1024:.1f} KB")
    if unmatched_samples:
        print("Sample unmatched:")
        for u in unmatched_samples[:8]:
            print(" ", u)


if __name__ == "__main__":
    main()
