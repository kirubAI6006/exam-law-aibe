import json
import re
import sys
from pathlib import Path
from pypdf import PdfReader

BOILERPLATE = re.compile(
    r"(www\.DeFactoJudiciary\.in|www\.defactolaw\.in|De Facto IAS|Important Links for Judiciary)",
    re.IGNORECASE,
)


def clean_page(text: str) -> str:
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    lines = [ln for ln in lines if not BOILERPLATE.search(ln)]
    return "\n".join(lines)


def classify_doc(name: str) -> str:
    low = name.lower()
    if "essay" in low:
        return "essay"
    if "judgement" in low or "judgment" in low:
        return "judgment-writing"
    if "mains" in low or "law_i" in low:
        return "mains-theory"
    return "mcq-bank"


def run(input_dir: Path, out_dir: Path) -> None:
    if not input_dir.exists():
        raise FileNotFoundError(f"Input directory not found: {input_dir}")

    out_dir.mkdir(parents=True, exist_ok=True)
    index = []
    pdfs = sorted(input_dir.rglob("*.pdf"))

    errors = []
    for pdf in pdfs:
        rel_pdf = pdf.relative_to(input_dir)
        try:
            reader = PdfReader(str(pdf))
            pages = [
                {"page": i + 1, "text": clean_page(p.extract_text() or "")}
                for i, p in enumerate(reader.pages)
            ]
            record = {
                "sourceFile": pdf.name,
                "relativePath": str(rel_pdf),
                "folder": str(rel_pdf.parent) if str(rel_pdf.parent) != "." else "",
                "format": classify_doc(pdf.name),
                "pageCount": len(reader.pages),
                "pages": pages,
            }
            target = out_dir / rel_pdf.with_suffix(".json")
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(json.dumps(record, ensure_ascii=False, indent=2), encoding="utf-8")
            index.append({
                "file": str(rel_pdf.with_suffix(".json")),
                "sourceFile": pdf.name,
                "folder": record["folder"],
                "format": record["format"],
                "pages": record["pageCount"],
            })
        except Exception as exc:
            errors.append({"sourceFile": str(rel_pdf), "error": str(exc)})

    (out_dir / "manifest.json").write_text(json.dumps(index, indent=2), encoding="utf-8")
    if errors:
        (out_dir / "errors.json").write_text(json.dumps(errors, indent=2), encoding="utf-8")
    print(f"Extracted {len(index)}/{len(pdfs)} PDF(s) from {input_dir} -> {out_dir} (errors: {len(errors)})")


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    in_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "docs" / "civil-judge"
    out_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else in_dir / "extracted_json"
    run(in_dir, out_dir)
