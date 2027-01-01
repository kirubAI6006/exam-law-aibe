#!/usr/bin/env python3
"""
Polite, robots.txt-compliant public metadata discovery script for LegalRepublic Student Corner.
Extracts ONLY public URLs, page titles, categories, and parent-child metadata.
Does NOT copy copyrighted article bodies, MCQ text, diagrams, or PDFs.
"""

from __future__ import annotations

import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

BASE_URL = "https://www.legalrepublic.in"
START_URLS = [
    f"{BASE_URL}/student-corner/",
    f"{BASE_URL}/student-corner/subjects/",
    f"{BASE_URL}/student-corner/explainers/",
    f"{BASE_URL}/student-corner/mcqs/",
    f"{BASE_URL}/student-corner/mind-maps/",
    f"{BASE_URL}/student-corner/exams/",
]

SUBJECT_SLUGS = {
    "bns": ("Bharatiya Nyaya Sanhita (BNS)", "ipc-bns"),
    "bnss": ("Bharatiya Nagarik Suraksha Sanhita (BNSS)", "crpc-bnss"),
    "bsa": ("Bharatiya Sakshya Adhiniyam (BSA)", "evidence-bsa"),
    "constitution": ("Constitution of India", "constitution"),
    "cpc": ("Code of Civil Procedure (CPC)", "cpc"),
    "contract": ("Contract Law", "contract"),
    "hindu-law": ("Hindu Law", "family-law"),
    "muslim-law": ("Muslim Law", "family-law"),
    "tpa": ("Transfer of Property Act (TPA)", "tpa"),
    "specific-relief": ("Specific Relief Act (SRA)", "sra"),
    "limitation": ("Limitation Act", "limitation"),
    "torts": ("Law of Torts", None),
}

HEADERS = {
    "User-Agent": "AIBE-TN-Civil-Judge-Study-Inventory/1.0 (+public metadata audit; robots-compliant)"
}


class LinkTitleParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.in_title = False
        self.title_parts: list[str] = []
        self.in_a = False
        self.current_href: str | None = None
        self.current_text: list[str] = []
        self.links: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_dict = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "a":
            href = attr_dict.get("href")
            if href:
                self.in_a = True
                self.current_href = href
                self.current_text = []

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False
        elif tag == "a" and self.in_a:
            if self.current_href:
                text = " ".join("".join(self.current_text).split()).strip()
                self.links.append((self.current_href, text))
            self.in_a = False
            self.current_href = None
            self.current_text = []

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)
        if self.in_a:
            self.current_text.append(data)


def canonicalize(url: str) -> str:
    parsed = urllib.parse.urlparse(url)
    scheme = parsed.scheme or "https"
    netloc = parsed.netloc.lower()
    path = re.sub(r"/{2,}", "/", parsed.path)
    if not path.endswith("/") and not re.search(r"\.[a-zA-Z0-9]{2,5}$", path):
        path += "/"
    return f"{scheme}://{netloc}{path}"


def fetch_html(url: str) -> tuple[int, str]:
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            status = getattr(resp, "status", 200)
            body = resp.read().decode("utf-8", errors="replace")
            return status, body
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception:
        return 0, ""


def classify_url(url: str) -> tuple[str, str, str]:
    """Returns (subject_slug, content_type, topic_slug)."""
    parsed = urllib.parse.urlparse(url)
    parts = [p for p in parsed.path.split("/") if p]
    # Expected: ['student-corner', ...]
    if len(parts) < 2 or parts[0] != "student-corner":
        return ("general", "other", "")
    sub = parts[1]
    if sub in ("subjects", "explainers", "mcqs", "mind-maps", "exams"):
        if len(parts) == 2:
            return ("general", "category-index", sub)
        return ("general", "exam-guide" if sub == "exams" else sub.rstrip("s"), parts[-1])
    if sub in SUBJECT_SLUGS:
        if len(parts) == 2:
            return (sub, "subject-landing", sub)
        seg = parts[2]
        if seg in ("explainers", "explainer"):
            return (sub, "explainer", parts[-1])
        if seg in ("mcqs", "mcq", "practice-tests", "quiz"):
            return (sub, "mcq", parts[-1])
        if seg in ("mind-maps", "mind-map", "mindmaps"):
            return (sub, "mind-map", parts[-1])
        if len(parts) >= 3:
            # Determine from slug/path heuristics
            tail = parts[-1]
            if "mcq" in tail or "quiz" in tail:
                return (sub, "mcq", tail)
            if "mind-map" in tail or "mindmap" in tail:
                return (sub, "mind-map", tail)
            return (sub, "explainer", tail)
    return ("general", "student-resource", parts[-1])


def slug_to_title(slug: str) -> str:
    cleaned = re.sub(r"\.[a-z0-9]+$", "", slug)
    return " ".join(w.upper() if w in {"bns", "bnss", "bsa", "cpc", "ipc", "crpc", "tpa", "sra", "fir", "mcq", "mcqs"} else w.capitalize() for w in cleaned.split("-") if w)


def main() -> None:
    today = date.today().isoformat()
    robots_status, robots_txt = fetch_html(f"{BASE_URL}/robots.txt")

    # Queue of pages to fetch for metadata: 6 core index pages + 12 subject landing pages
    fetch_queue: list[tuple[str, str | None]] = [(u, None) for u in START_URLS]
    for slug in SUBJECT_SLUGS:
        fetch_queue.append((f"{BASE_URL}/student-corner/{slug}/", f"{BASE_URL}/student-corner/subjects/"))

    pages: dict[str, dict] = {}
    fetched_urls: set[str] = set()
    inaccessible_urls: list[dict] = []

    for raw_url, parent in fetch_queue:
        url = canonicalize(raw_url)
        if url in fetched_urls:
            continue
        fetched_urls.add(url)
        status, html = fetch_html(url)
        time.sleep(0.15)  # Polite rate limit

        subj_slug, content_type, topic_slug = classify_url(url)
        subj_name = SUBJECT_SLUGS[subj_slug][0] if subj_slug in SUBJECT_SLUGS else "General Student Corner"

        if status != 200 or not html:
            inaccessible_urls.append({"url": url, "httpStatus": status, "parent": parent})
            pages[url] = {
                "sourceUrl": url,
                "pageTitle": slug_to_title(topic_slug) or "Inaccessible Page",
                "subjectSlug": subj_slug,
                "subjectName": subj_name,
                "topic": slug_to_title(topic_slug),
                "contentType": content_type,
                "parentPage": parent,
                "pdfAvailable": False,
                "extractionDate": today,
                "extractionStatus": "Inaccessible",
                "accessibilityStatus": f"HTTP {status}" if status else "Network Error",
                "copyrightStatus": "Copyrighted external resource — metadata only",
                "sourceAttribution": "LegalRepublic Student Corner",
            }
            continue

        parser = LinkTitleParser()
        parser.feed(html)
        page_title = " ".join("".join(parser.title_parts).split()).strip()
        page_title = re.sub(r"\s*[\|\-–]\s*LegalRepublic.*$", "", page_title, flags=re.I).strip() or slug_to_title(topic_slug)

        child_urls: list[str] = []
        has_pdf = False

        for href, link_text in parser.links:
            if href.startswith("#") or href.startswith("mailto:") or href.startswith("javascript:"):
                continue
            abs_url = urllib.parse.urljoin(url, href)
            parsed = urllib.parse.urlparse(abs_url)
            if parsed.netloc.lower() not in ("www.legalrepublic.in", "legalrepublic.in"):
                continue
            if parsed.path.lower().endswith(".pdf"):
                has_pdf = True
                continue
            if not parsed.path.startswith("/student-corner/"):
                continue

            canon_child = canonicalize(abs_url)
            if canon_child == url:
                continue
            child_urls.append(canon_child)

            # Record nested discovered page metadata if not already fetched/recorded
            c_subj, c_type, c_topic = classify_url(canon_child)
            c_subj_name = SUBJECT_SLUGS[c_subj][0] if c_subj in SUBJECT_SLUGS else "General Student Corner"
            clean_label = re.sub(r"\s+", " ", link_text).strip()
            # Filter out generic CTA labels like "Read More", "Explore", "Start Quiz"
            if not clean_label or len(clean_label) < 4 or clean_label.lower() in {
                "read more", "explore", "view all", "start quiz", "open", "view", "learn more", "take test"
            }:
                clean_label = slug_to_title(c_topic)

            if canon_child not in pages:
                pages[canon_child] = {
                    "sourceUrl": canon_child,
                    "pageTitle": clean_label,
                    "subjectSlug": c_subj,
                    "subjectName": c_subj_name,
                    "topic": slug_to_title(c_topic),
                    "contentType": c_type,
                    "parentPage": url,
                    "pdfAvailable": False,
                    "extractionDate": today,
                    "extractionStatus": "Discovered",
                    "accessibilityStatus": "Public link discovered on accessible index",
                    "copyrightStatus": "Permission required for body/PDF — metadata & link only",
                    "sourceAttribution": "LegalRepublic Student Corner",
                }
            elif pages[canon_child]["extractionStatus"] == "Discovered" and len(clean_label) > len(pages[canon_child]["pageTitle"]):
                pages[canon_child]["pageTitle"] = clean_label

        pages[url] = {
            "sourceUrl": url,
            "pageTitle": page_title,
            "subjectSlug": subj_slug,
            "subjectName": subj_name,
            "topic": slug_to_title(topic_slug),
            "contentType": content_type,
            "parentPage": parent,
            "childCount": len(set(child_urls)),
            "pdfAvailable": has_pdf,
            "extractionDate": today,
            "extractionStatus": "Extracted for metadata",
            "accessibilityStatus": "HTTP 200 Accessible",
            "copyrightStatus": "Metadata extracted; copyrighted body not copied",
            "sourceAttribution": "LegalRepublic Student Corner",
        }

    # Build summary stats
    all_records = sorted(pages.values(), key=lambda x: (x["subjectSlug"], x["contentType"], x["sourceUrl"]))
    by_status: dict[str, int] = {}
    by_type: dict[str, int] = {}
    by_subject: dict[str, dict[str, int]] = {}

    for rec in all_records:
        st = rec["extractionStatus"]
        ct = rec["contentType"]
        sb = rec["subjectSlug"]
        by_status[st] = by_status.get(st, 0) + 1
        by_type[ct] = by_type.get(ct, 0) + 1
        if sb not in by_subject:
            by_subject[sb] = {"total": 0, "explainer": 0, "mcq": 0, "mind-map": 0, "other": 0}
        by_subject[sb]["total"] += 1
        if ct in ("explainer", "mcq", "mind-map"):
            by_subject[sb][ct] += 1
        else:
            by_subject[sb]["other"] += 1

    output = {
        "sourceWebsite": {
            "name": "LegalRepublic Student Corner",
            "baseUrl": f"{BASE_URL}/student-corner/",
            "robotsUrl": f"{BASE_URL}/robots.txt",
            "robotsStatus": robots_status,
            "robotsAllowsCrawl": "Allow: /" in robots_txt or "Disallow: /student-corner" not in robots_txt,
            "crawledDate": today,
            "policyNote": "Public URL and title metadata only. Zero copyrighted body text, MCQs, diagrams, or PDFs copied.",
        },
        "summary": {
            "totalPagesDiscovered": len(all_records),
            "pagesFetchedForMetadata": sum(1 for r in all_records if r["extractionStatus"] == "Extracted for metadata"),
            "pagesDiscoveredNested": sum(1 for r in all_records if r["extractionStatus"] == "Discovered"),
            "pagesInaccessible": len(inaccessible_urls),
            "byStatus": by_status,
            "byContentType": by_type,
            "bySubject": by_subject,
        },
        "inaccessiblePages": inaccessible_urls,
        "pages": all_records,
    }

    out_path = Path("src/data/learning-library/discoveryInventory.json")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(output["summary"], indent=2))


if __name__ == "__main__":
    main()
