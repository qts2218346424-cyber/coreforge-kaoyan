#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
pdf-to-webp.py · 考研真题原卷 PDF → WebP 页图（可选上传至华为云 OBS 私有桶）

输出布局（相对 --out，默认 ./build/papers-webp）：
    papers/{subject}/{year}/p001.webp           全图，约 1240px 宽，quality≈75（目标 100–200 KB）
    papers/{subject}/{year}/thumb/p001.webp     缩略图，约 400px 宽
    papers/{subject}/{year}/manifest.json       {"subject", "year", "pageCount", ...}
    papers/manifest.json                        本次处理的全部试卷索引

subject / year 的确定方式：
    1. 文件名形如 `{subject}_{year}.pdf` 或 `{subject}-{year}.pdf`（如 cs408_2020.pdf、math1-2019.pdf）
    2. 或通过 --subject 指定科目，年份从文件名中第一个 19xx/20xx 解析（如 "2020年408真题.pdf"）
    subject 必须是 ASCII slug（[A-Za-z0-9_-]，如 cs408 / math1 / math2），与服务端校验一致。

依赖：
    pip install pymupdf pillow            # 渲染与压缩
    pip install boto3                     # 仅 --upload 需要（OBS 兼容 S3 API）

用法：
    python scripts/pdf-to-webp.py ./raw-pdfs/408                       # 仅生成本地文件
    python scripts/pdf-to-webp.py ./raw-pdfs/408 --subject cs408       # 文件名只含年份时
    python scripts/pdf-to-webp.py ./a ./b --out ./build/papers-webp --upload

--upload 使用以下环境变量（切勿写入代码或提交到仓库）：
    OBS_AK        华为云访问密钥 AK
    OBS_SK        华为云访问密钥 SK
    OBS_BUCKET    桶名（默认 kaoyan）
    OBS_ENDPOINT  例如 obs.cn-south-1.myhuaweicloud.com（华南-广州）
    OBS_REGION    可选，默认从 endpoint 推断（cn-south-1）
上传时设置：Content-Type: image/webp（manifest 为 application/json），
           Cache-Control: public, max-age=31536000, immutable（manifest 为 no-cache）。
上传走 boto3 的 S3 兼容接口（SigV4、虚拟主机风格），桶保持私有，不设置公共 ACL。
"""
from __future__ import annotations

import argparse
import io
import json
import os
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

try:
    import pymupdf as fitz  # PyMuPDF >= 1.24
except ImportError:  # pragma: no cover
    try:
        import fitz  # type: ignore
    except ImportError:
        sys.exit("缺少依赖：pip install pymupdf pillow")

try:
    from PIL import Image
except ImportError:  # pragma: no cover
    sys.exit("缺少依赖：pip install pillow")

SUBJECT_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{0,31}$")
NAME_RE = re.compile(r"^([A-Za-z0-9][A-Za-z0-9-]*?)[_-]((?:19|20)\d{2})$")
YEAR_RE = re.compile(r"(?<!\d)((?:19|20)\d{2})(?!\d)")

IMMUTABLE_CACHE = "public, max-age=31536000, immutable"


def parse_args() -> argparse.Namespace:
    ap = argparse.ArgumentParser(description="考研真题原卷 PDF → WebP 页图（可选上传 OBS）")
    ap.add_argument("inputs", nargs="+", help="包含 PDF 的目录（也可直接传 PDF 文件）")
    ap.add_argument("--out", default="build/papers-webp", help="输出根目录（默认 build/papers-webp）")
    ap.add_argument("--subject", help="科目 slug（文件名不含科目时使用，如 cs408 / math1）")
    ap.add_argument("--width", type=int, default=1240, help="全图宽度 px（默认 1240）")
    ap.add_argument("--quality", type=int, default=75, help="全图 WebP 质量（默认 75）")
    ap.add_argument("--thumb-width", type=int, default=400, help="缩略图宽度 px（默认 400）")
    ap.add_argument("--thumb-quality", type=int, default=60, help="缩略图 WebP 质量（默认 60）")
    ap.add_argument("--max-kb", type=int, default=200, help="全图超过此大小时逐步降低质量（默认 200）")
    ap.add_argument("--min-quality", type=int, default=55, help="自动降质的下限（默认 55）")
    ap.add_argument("--upload", action="store_true", help="生成后上传到华为云 OBS（读取 OBS_* 环境变量）")
    ap.add_argument("--dry-run", action="store_true", help="只打印将处理的文件，不渲染")
    return ap.parse_args()


def collect_pdfs(inputs: list[str]) -> list[Path]:
    pdfs: list[Path] = []
    for raw in inputs:
        p = Path(raw)
        if p.is_file() and p.suffix.lower() == ".pdf":
            pdfs.append(p)
        elif p.is_dir():
            pdfs.extend(sorted(x for x in p.rglob("*") if x.is_file() and x.suffix.lower() == ".pdf"))
        else:
            print(f"[跳过] 不存在或不是 PDF/目录：{p}", file=sys.stderr)
    return pdfs


def resolve_subject_year(pdf: Path, subject_arg: str | None) -> tuple[str, int] | None:
    stem = pdf.stem
    m = NAME_RE.match(stem)
    if m and not subject_arg:
        return m.group(1), int(m.group(2))
    if subject_arg:
        y = YEAR_RE.search(stem)
        if y:
            return subject_arg, int(y.group(1))
    return None


def encode_webp(img: Image.Image, quality: int, max_kb: int | None = None, min_quality: int = 55) -> tuple[bytes, int]:
    q = quality
    while True:
        buf = io.BytesIO()
        img.save(buf, format="WEBP", quality=q, method=6)
        data = buf.getvalue()
        if max_kb is None or len(data) <= max_kb * 1024 or q <= min_quality:
            return data, q
        q = max(min_quality, q - 5)


def resize_to_width(img: Image.Image, width: int) -> Image.Image:
    if img.width == width:
        return img
    h = max(1, round(img.height * width / img.width))
    return img.resize((width, h), Image.LANCZOS)


def render_pdf(pdf: Path, subject: str, year: int, out_root: Path, args: argparse.Namespace) -> dict:
    rel_dir = Path("papers") / subject / str(year)
    page_dir = out_root / rel_dir
    thumb_dir = page_dir / "thumb"
    thumb_dir.mkdir(parents=True, exist_ok=True)

    doc = fitz.open(pdf)
    sizes: list[int] = []
    try:
        for idx, page in enumerate(doc, start=1):
            # 以目标宽度的 ~1.5 倍渲染再下采样，文字边缘更清晰
            zoom = (args.width * 1.5) / page.rect.width
            pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
            img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            full = resize_to_width(img, args.width)
            data, used_q = encode_webp(full, args.quality, args.max_kb, args.min_quality)
            name = f"p{idx:03d}.webp"
            (page_dir / name).write_bytes(data)
            thumb = resize_to_width(full, args.thumb_width)
            tdata, _ = encode_webp(thumb, args.thumb_quality)
            (thumb_dir / name).write_bytes(tdata)
            sizes.append(len(data))
            print(f"  {rel_dir / name}  {len(data) / 1024:.0f} KB (q={used_q})  thumb {len(tdata) / 1024:.0f} KB")
        page_count = doc.page_count
    finally:
        doc.close()

    manifest = {
        "subject": subject,
        "year": year,
        "pageCount": page_count,
        "width": args.width,
        "thumbWidth": args.thumb_width,
        "format": "webp",
        "source": pdf.name,
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }
    (page_dir / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    if sizes:
        avg = sum(sizes) / len(sizes) / 1024
        print(f"  → {page_count} 页，平均 {avg:.0f} KB，最大 {max(sizes) / 1024:.0f} KB")
    return manifest


def make_obs_client():
    try:
        import boto3
        from botocore.config import Config
    except ImportError:
        sys.exit("--upload 需要 boto3：pip install boto3")

    ak = os.environ.get("OBS_AK", "").strip()
    sk = os.environ.get("OBS_SK", "").strip()
    endpoint = os.environ.get("OBS_ENDPOINT", "").strip()
    bucket = os.environ.get("OBS_BUCKET", "kaoyan").strip() or "kaoyan"
    missing = [k for k, v in (("OBS_AK", ak), ("OBS_SK", sk), ("OBS_ENDPOINT", endpoint)) if not v]
    if missing:
        sys.exit(f"--upload 缺少环境变量：{', '.join(missing)}")
    host = re.sub(r"^https?://", "", endpoint).rstrip("/")
    m = re.match(r"^obs\.([a-z0-9-]+)\.myhuaweicloud\.com$", host)
    region = os.environ.get("OBS_REGION", "").strip() or (m.group(1) if m else "cn-south-1")

    cfg_kwargs = dict(signature_version="s3v4", s3={"addressing_style": "virtual"}, retries={"max_attempts": 5})
    try:
        # botocore >= 1.36 默认附加 CRC 校验头，非 AWS 的 S3 兼容服务可能不识别，改为按需
        cfg = Config(request_checksum_calculation="when_required",
                     response_checksum_validation="when_required", **cfg_kwargs)
    except TypeError:
        cfg = Config(**cfg_kwargs)

    client = boto3.client(
        "s3",
        aws_access_key_id=ak,
        aws_secret_access_key=sk,
        region_name=region,
        endpoint_url=f"https://{host}",
        config=cfg,
    )
    return client, bucket


def upload_tree(out_root: Path, manifests: list[dict]) -> None:
    client, bucket = make_obs_client()
    count = 0
    for m in manifests:
        base = out_root / "papers" / m["subject"] / str(m["year"])
        for f in sorted(base.rglob("*")):
            if not f.is_file():
                continue
            key = f.relative_to(out_root).as_posix()
            if f.suffix == ".json":
                extra = {"ContentType": "application/json; charset=utf-8", "CacheControl": "no-cache"}
            else:
                extra = {"ContentType": "image/webp", "CacheControl": IMMUTABLE_CACHE}
            client.upload_file(str(f), bucket, key, ExtraArgs=extra)
            count += 1
            print(f"  ↑ obs://{bucket}/{key}")
    print(f"上传完成：{count} 个对象 → 桶 {bucket}")


def main() -> int:
    args = parse_args()
    if args.subject and not SUBJECT_RE.match(args.subject):
        sys.exit(f"--subject 必须是 ASCII slug（如 cs408 / math1）：{args.subject}")

    out_root = Path(args.out)
    pdfs = collect_pdfs(args.inputs)
    if not pdfs:
        print("未找到任何 PDF", file=sys.stderr)
        return 1

    manifests: list[dict] = []
    for pdf in pdfs:
        sy = resolve_subject_year(pdf, args.subject)
        if not sy or not SUBJECT_RE.match(sy[0]):
            print(f"[跳过] 无法从文件名解析 subject/year（请用 {{subject}}_{{year}}.pdf 或 --subject）：{pdf}",
                  file=sys.stderr)
            continue
        subject, year = sy
        print(f"[{subject} {year}] {pdf}")
        if args.dry_run:
            continue
        manifests.append(render_pdf(pdf, subject, year, out_root, args))

    if args.dry_run or not manifests:
        return 0 if args.dry_run else 1

    index_path = out_root / "papers" / "manifest.json"
    existing: dict[tuple[str, int], dict] = {}
    if index_path.exists():
        try:
            for item in json.loads(index_path.read_text(encoding="utf-8")).get("papers", []):
                existing[(item["subject"], int(item["year"]))] = item
        except (ValueError, KeyError):
            pass
    for m in manifests:
        existing[(m["subject"], m["year"])] = {"subject": m["subject"], "year": m["year"], "pageCount": m["pageCount"]}
    index = {"papers": sorted(existing.values(), key=lambda x: (x["subject"], x["year"]))}
    index_path.parent.mkdir(parents=True, exist_ok=True)
    index_path.write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"索引已写入：{index_path}")

    if args.upload:
        upload_tree(out_root, manifests)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
