#!/usr/bin/env python3
"""合并 /workspace/work/figures/map_*.json（或命令行给的目录）→ src/data/examPapers/figureData.ts"""
import glob, json, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src_dir = sys.argv[1] if len(sys.argv) > 1 else '/workspace/work/figures'
data, repl, report = {}, {}, []
for f in sorted(glob.glob(os.path.join(src_dir, 'map_*.json'))):
    for it in json.load(open(f)):
        report.append(it)
        for k, v in (it.get('replaceUrls') or {}).items():
            repl[k] = v
        if it.get('status') != 'fixed':
            continue
        imgs = []
        for im in it.get('images') or []:
            path = os.path.join(root, 'public', im['src'].lstrip('/'))
            if not os.path.exists(path):
                sys.exit(f'missing image {path}')
            if im['src'] not in [x['src'] for x in imgs]:
                imgs.append({'src': im['src'], 'alt': im.get('alt', '原题配图'), 'target': im.get('target', 'question')})
        if imgs:
            data.setdefault(it['questionId'], [])
            data[it['questionId']] += [i for i in imgs if i['src'] not in [x['src'] for x in data[it['questionId']]]]
for v in repl.values():
    if v.startswith('/') and not os.path.exists(os.path.join(root, 'public', v.lstrip('/'))):
        sys.exit(f'missing replacement image {v}')
out = ["// 由 scripts/build-figure-data.py 生成，请勿手改。", "import type { ExamFigure } from './figures'", "",
       "export const EXAM_FIGURE_DATA: Record<string, ExamFigure[]> = " + json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True), "",
       "export const EXAM_FIGURE_URL_REPLACEMENTS: Record<string, string> = " + json.dumps(repl, ensure_ascii=False, indent=2, sort_keys=True), ""]
open(os.path.join(root, 'src/data/examPapers/figureData.ts'), 'w').write('\n'.join(out))
print(f'questions with figures: {len(data)}, url replacements: {len(repl)}')
